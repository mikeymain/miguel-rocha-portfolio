// Player activity data for the inactive Opener: parses InactiveSearch analyse
// pages, fetches them politely (cached per day) and keeps a local village history.
(() => {
	const IO = (globalThis.IO = globalThis.IO || {});

	const UID_RE = /^\d+$/;
	const DATE_COL_RE = /^\d{1,2}\/\d{1,2}$/;
	const ISO_DATE_RE = /\d{4}-\d{2}-\d{2}/;
	const MS_PER_DAY = 86400000;
	// Chart points are rounded to 2 decimals, so a pop change smaller than ~0.01% of
	// the chart range can read as flat. Only a drop in y larger than this counts.
	const CHART_EPSILON = 0.001;
	const CONCURRENCY = 2;
	const START_GAP_MS = 300;
	const BACKOFF_BASE_MS = 1000;
	const BACKOFF_CAP_MS = 30000;
	const MAX_RETRIES = 5;
	const SAVE_EVERY = 10;
	const HISTORY_KEEP_DAYS = 30;
	const PLAYERS_KEY = "isPlayers_";
	const HISTORY_KEY = "isHistory_";

	const jitter = (ms) => Math.round(ms * (0.7 + Math.random() * 0.8));
	const sleep = (ms) => new Promise((r) => globalThis.setTimeout(r, ms));
	const storage = () => (globalThis.browser ?? chrome).storage.local; // eslint-disable-line no-undef
	const todayUtc = () => new Date().toISOString().slice(0, 10);

	// A game-server hostname such as ts1.x1.europe.travian.com or ts5.travian.com.br.
	function isTravianHost(host) {
		return /^(?:[a-z0-9-]+\.)+travian\.(?:[a-z]{2,3}|co\.[a-z]{2}|com\.[a-z]{2})$/i.test(host);
	}

	async function readKey(key) {
		const got = await storage().get(key);
		return got?.[key];
	}

	/**
	 * Whole days from date a to date b (UTC YYYY-MM-DD strings); negative when b is earlier.
	 * @param {string} a
	 * @param {string} b
	 * @returns {number}
	 */
	function daysBetween(a, b) {
		return Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / MS_PER_DAY);
	}

	// Days since the last increase in a series ordered oldest first, where smaller
	// values mean more pop (chart y). A rise in value (a pop drop) is not activity.
	function chartInactive(ys) {
		if (ys.length < 2) return { days: 0, openEnded: true };
		let lastIncrease = -1;
		for (let i = 1; i < ys.length; i++) if (ys[i] < ys[i - 1] - CHART_EPSILON) lastIncrease = i;
		if (lastIncrease < 0) return { days: ys.length - 1, openEnded: true };
		return { days: ys.length - 1 - lastIncrease, openEnded: false };
	}

	// Days since a village's pop last increased; pops are ordered newest first.
	function tableInactive(pops) {
		for (let j = 0; j < pops.length - 1; j++) if (pops[j] > pops[j + 1]) return { days: j, openEnded: false };
		return { days: Math.max(0, pops.length - 1), openEnded: true };
	}

	function parseVillageHistory(rows) {
		const out = {};
		const table = rows[0]?.closest("table");
		if (!table) return out;
		let cols = [];
		for (const tr of table.querySelectorAll("tr")) {
			cols = [...tr.querySelectorAll("th")].filter((th) => DATE_COL_RE.test(th.textContent.trim())).map((th) => th.cellIndex);
			if (cols.length) break;
		}
		if (!cols.length) return out;
		for (const tr of rows) {
			// Analyse-page village ids differ from the results-page ids, so key by "x|y"
			// when the row has coordinates (vid only as a fallback).
			const coords = /^(-?\d{1,4})\|(-?\d{1,4})$/.exec((tr.dataset.coords || "").trim());
			const vid = coords ? `${coords[1]}|${coords[2]}` : tr.dataset.vid;
			if (!vid) continue;
			const pops = [];
			for (const c of cols) {
				const n = parseInt(tr.cells[c]?.textContent.trim(), 10);
				if (Number.isNaN(n)) break;
				pops.push(n);
			}
			if (pops.length) out[vid] = tableInactive(pops);
		}
		return out;
	}

	/**
	 * Read an analyse player page.
	 * @param {Document} doc
	 * @returns {{uid: string|null, accountPop: number, villages: number, inactiveDays: number,
	 *   inactiveOpenEnded: boolean, trackedSince: string|null,
	 *   villageInactive: Object<string, {days: number, openEnded: boolean}>}}
	 */
	function parsePlayerPage(doc) {
		const rows = [...doc.querySelectorAll("tr.village")];
		const line = doc.querySelector(".history-chart polyline.hc-line:not(.hc-line--alt)");
		const ys = (line?.getAttribute("points") || "")
			.trim()
			.split(/\s+/)
			.map((p) => parseFloat(p.split(",")[1]))
			.filter(Number.isFinite);
		const chart = chartInactive(ys);
		const since = /since\s+(\d{4}-\d{2}-\d{2})/i.exec(doc.body?.textContent || "");
		const label = ISO_DATE_RE.exec(doc.querySelector(".history-chart")?.textContent || "");
		return {
			uid: rows[0]?.dataset.uid || null,
			accountPop: rows.reduce((sum, tr) => sum + (parseInt(tr.dataset.pop, 10) || 0), 0),
			villages: rows.length,
			inactiveDays: chart.days,
			inactiveOpenEnded: chart.openEnded,
			trackedSince: since?.[1] || label?.[0] || null,
			villageInactive: parseVillageHistory(rows),
		};
	}

	// One player: parsed info, or {uid, unknown: true}; null when cancelled mid-retry.
	async function fetchOne(uid, server, isCancelled) {
		const unknown = { uid, unknown: true };
		const url = new URL(`/analyse/${server}/player/${uid}`, globalThis.location.origin);
		for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
			if (isCancelled()) return null;
			let res = null;
			try {
				res = await globalThis.fetch(url, { credentials: "include" });
			} catch {
				// network error: treated like a busy site
			}
			if (res?.ok) {
				try {
					const info = parsePlayerPage(new globalThis.DOMParser().parseFromString(await res.text(), "text/html"));
					return info.villages ? { ...info, uid } : unknown;
				} catch {
					return unknown;
				}
			}
			if (res && res.status !== 429 && res.status !== 503) return unknown;
			if (attempt === MAX_RETRIES) break;
			const retryAfter = parseInt(res?.headers?.get("Retry-After"), 10) || 0;
			const wait = retryAfter > 0 ? Math.min(retryAfter * 1000, BACKOFF_CAP_MS) : Math.min(BACKOFF_BASE_MS * 2 ** attempt, BACKOFF_CAP_MS);
			await sleep(jitter(wait));
		}
		return unknown;
	}

	/**
	 * Fetch analyse data for players, reusing today's cache. Unknown players are returned
	 * as {uid, unknown: true} and not cached.
	 * @param {string[]} uids
	 * @param {string} server Travian host, e.g. ts1.x1.europe.travian.com
	 * @param {{onProgress?: (done: number, total: number) => void, isCancelled?: () => boolean, today?: string}} [opts]
	 * @returns {Promise<Map<string, object>>}
	 */
	async function fetchPlayers(uids, server, { onProgress, isCancelled = () => false, today = todayUtc() } = {}) {
		const result = new Map();
		if (!isTravianHost(server)) return result;
		const wanted = [...new Set(uids.map(String))].filter((u) => UID_RE.test(u));
		const key = PLAYERS_KEY + server;
		const stored = await readKey(key);
		const cache = stored?.date === today && stored.players ? { ...stored.players } : {};
		const todo = [];
		for (const uid of wanted) (cache[uid] ? result.set(uid, cache[uid]) : todo.push(uid));
		let done = result.size;
		let fetched = 0;
		const save = () => storage().set({ [key]: { date: today, players: cache } });
		let gate = Promise.resolve();
		const nextStart = () => (gate = gate.then(() => sleep(jitter(START_GAP_MS))));
		const worker = async () => {
			while (todo.length && !isCancelled()) {
				const uid = todo.shift();
				await nextStart();
				const info = await fetchOne(uid, server, isCancelled);
				if (!info) return;
				result.set(uid, info);
				if (!info.unknown) {
					cache[uid] = info;
					if (++fetched % SAVE_EVERY === 0) await save();
				}
				onProgress?.(++done, wanted.length);
			}
		};
		await Promise.all(Array.from({ length: CONCURRENCY }, worker));
		if (fetched) await save();
		return result;
	}

	/**
	 * Track per-village pop locally. `since` is the first day this pop or lower was seen:
	 * an increase resets it, a drop keeps it. Entries unseen for 30 days are pruned.
	 * @param {string} server
	 * @param {Array<{vid: string|null, pop: number}>} rows
	 * @param {string} today UTC YYYY-MM-DD
	 * @returns {Promise<Map<string, {since: string}>>}
	 */
	async function updateLocalHistory(server, rows, today) {
		const key = HISTORY_KEY + server;
		const hist = { ...((await readKey(key)) || {}) };
		for (const vid of Object.keys(hist)) if (daysBetween(hist[vid].seen, today) > HISTORY_KEEP_DAYS) delete hist[vid];
		const result = new Map();
		for (const { vid, pop } of rows) {
			if (!vid || !Number.isFinite(pop)) continue;
			const prev = hist[vid];
			const since = prev && pop <= prev.pop ? prev.since : today;
			hist[vid] = { pop, since, seen: today };
			result.set(vid, { since });
		}
		await storage().set({ [key]: hist });
		return result;
	}

	Object.assign(IO, { daysBetween, parsePlayerPage, fetchPlayers, updateLocalHistory });
})();
