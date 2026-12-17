// lib/filters.js - client-side filters for inactive Opener. Plain script, attaches to globalThis.IO.
(function () {
	"use strict";
	const IO = (globalThis.IO = globalThis.IO || {});
	const store = () => (globalThis.browser ?? chrome).storage.local; // eslint-disable-line no-undef
	const STORAGE_KEY = "isFilters";
	const NATARS_TRIBE = 5;
	const ALLIANCE_MODES = ["any", "only", "exclude", "none"];
	const MODE_LABELS = { any: "Any", only: "Only", exclude: "Exclude", none: "No alliance" };
	const REASON_ORDER = ["farmlist", "inactive", "pop", "villages", "alliance", "tribe", "nodata"];
	const MS_PER_DAY = 86400000;

	/** Default filter values. */
	IO.DEFAULT_FILTERS = Object.freeze({
		excludeFarmlist: true, excludeNatars: true,
		minVillageInactive: 0, minPlayerInactive: 0,
		accountPopMin: null, accountPopMax: null,
		villagesMin: null, villagesMax: null,
		tribes: null, allianceMode: "any", alliances: "",
	});

	// --- validation ---
	const isNum = (v) => typeof v === "number" && Number.isFinite(v) && v >= 0;
	const pickBool = (v, d) => (typeof v === "boolean" ? v : d);
	const pickNum = (v, d) => (isNum(v) ? v : d);
	const pickNullNum = (v, d) => (v === null || isNum(v) ? v : d);

	function sanitize(raw) {
		const d = IO.DEFAULT_FILTERS, r = raw && typeof raw === "object" ? raw : {};
		const tribes = Array.isArray(r.tribes) && r.tribes.every(Number.isInteger) ? [...r.tribes] : null;
		return {
			excludeFarmlist: pickBool(r.excludeFarmlist, d.excludeFarmlist),
			excludeNatars: pickBool(r.excludeNatars, d.excludeNatars),
			minVillageInactive: pickNum(r.minVillageInactive, d.minVillageInactive),
			minPlayerInactive: pickNum(r.minPlayerInactive, d.minPlayerInactive),
			accountPopMin: pickNullNum(r.accountPopMin, null), accountPopMax: pickNullNum(r.accountPopMax, null),
			villagesMin: pickNullNum(r.villagesMin, null), villagesMax: pickNullNum(r.villagesMax, null),
			tribes,
			allianceMode: ALLIANCE_MODES.includes(r.allianceMode) ? r.allianceMode : d.allianceMode,
			alliances: typeof r.alliances === "string" ? r.alliances : d.alliances,
		};
	}

	/** @returns {Promise<object>} stored filters merged with defaults; invalid values fall back. */
	IO.loadFilters = async function loadFilters() {
		try {
			const res = await store().get(STORAGE_KEY);
			return sanitize(res && res[STORAGE_KEY]);
		} catch (e) {
			return sanitize(null);
		}
	};

	/** @param {object} f filters to persist. */
	IO.saveFilters = async function saveFilters(f) {
		await store().set({ [STORAGE_KEY]: sanitize(f) });
	};

	// --- pure filtering ---
	const daysBetween = (a, b) => (IO.daysBetween ? IO.daysBetween(a, b) : Math.round((Date.parse(b) - Date.parse(a)) / MS_PER_DAY));
	const playerOf = (row, players) => {
		const info = players && row.uid != null ? players.get(row.uid) : undefined;
		return info && !info.unknown ? info : null;
	};

	/**
	 * Village inactivity from the player table, extended by local history.
	 * @returns {{days:number, openEnded:boolean}|null}
	 */
	IO.villageInactive = function villageInactive(row, players, history, today) {
		// Keyed by "x|y" (analyse-page vids differ from results-page vids); vid is a fallback.
		const table = players && row.uid != null ? players.get(row.uid)?.villageInactive : null;
		const entry = table ? (table[`${row.x}|${row.y}`] ?? table[row.vid]) : null;
		if (!entry) return null;
		const since = history?.get(row.vid)?.since;
		const local = since ? daysBetween(since, today) : 0;
		return { days: Math.max(entry.days, local), openEnded: !!entry.openEnded };
	};

	const parseTags = (s) => String(s).split(",").map((t) => t.trim().toLowerCase()).filter(Boolean);

	function allianceDrops(row, f, tags) {
		const own = (row.alliance || "").trim().toLowerCase();
		if (f.allianceMode === "none") return own !== "";
		if (!tags.length) return false;
		if (f.allianceMode === "only") return !tags.includes(own);
		if (f.allianceMode === "exclude") return tags.includes(own);
		return false;
	}

	const outOfRange = (v, min, max) => (min !== null && v < min) || (max !== null && v > max);
	const hasRange = (min, max) => min !== null || max !== null;

	/** First reason a row is dropped by a player-based filter, or null. */
	function playerReason(row, info, f, players, history, today) {
		const needsInactive = f.minVillageInactive > 0 || f.minPlayerInactive > 0;
		const needsPop = hasRange(f.accountPopMin, f.accountPopMax);
		const needsVillages = hasRange(f.villagesMin, f.villagesMax);
		if (!needsInactive && !needsPop && !needsVillages) return null;
		if (!info) return "nodata";
		if (needsInactive) {
			if (f.minPlayerInactive > 0) {
				if (!isNum(info.inactiveDays)) return "nodata";
				if (info.inactiveDays < f.minPlayerInactive) return "inactive";
			}
			if (f.minVillageInactive > 0) {
				const vi = IO.villageInactive(row, players, history, today);
				if (!vi) return "nodata";
				if (vi.days < f.minVillageInactive) return "inactive";
			}
		}
		if (needsPop) {
			if (!isNum(info.accountPop)) return "nodata";
			if (outOfRange(info.accountPop, f.accountPopMin, f.accountPopMax)) return "pop";
		}
		if (needsVillages) {
			if (!isNum(info.villages)) return "nodata";
			if (outOfRange(info.villages, f.villagesMin, f.villagesMax)) return "villages";
		}
		return null;
	}

	/**
	 * First reason a single row is dropped, or null when it is kept.
	 * @returns {string|null}
	 */
	IO.dropReason = function dropReason(row, players, history, f, today) {
		return rowReason(row, players, history, f, today, parseTags(f.alliances));
	};

	function rowReason(row, players, history, f, today, tags) {
		if (f.excludeFarmlist && row.listed) return "farmlist";
		if ((f.excludeNatars && row.tribe === NATARS_TRIBE) || (Array.isArray(f.tribes) && !f.tribes.includes(row.tribe))) return "tribe";
		if (allianceDrops(row, f, tags)) return "alliance";
		return playerReason(row, playerOf(row, players), f, players, history, today);
	}

	/**
	 * Applies filters without mutating inputs.
	 * @returns {{kept: object[], dropped: Object<string, number>}}
	 */
	IO.applyFilters = function applyFilters(rows, players, history, f, today) {
		const tags = parseTags(f.alliances);
		const kept = [], dropped = {};
		for (const row of rows) {
			const reason = rowReason(row, players, history, f, today, tags);
			if (reason) dropped[reason] = (dropped[reason] || 0) + 1; else kept.push(row);
		}
		return { kept, dropped };
	};

	/** @returns {string} e.g. "Kept 41 / 120 · farmlist 30 · inactive 12" */
	IO.formatDropped = function formatDropped(kept, total, dropped) {
		const parts = REASON_ORDER.filter((r) => dropped && dropped[r] > 0).map((r) => `${r} ${dropped[r]}`);
		return [`Kept ${kept} / ${total}`, ...parts].join(" · ");
	};

	// --- panel ---
	const css = (el, style) => Object.assign(el.style, style);
	const el = (tag, props = {}, style = {}) => { const e = document.createElement(tag); Object.assign(e, props); css(e, style); return e; };
	const ROW = { display: "flex", alignItems: "center", gap: "5px", minHeight: "24px" };
	const NUM = { width: "52px", minHeight: "24px", boxSizing: "border-box" };

	function injectPanelStyle() {
		if (document.getElementById("io-filters-style")) return;
		const s = el("style", { id: "io-filters-style" });
		s.textContent = ".io-filters select:focus-visible,.io-filters input:focus-visible,.io-filters button:focus-visible{outline:2px solid #1a5fa8;outline-offset:2px}";
		(document.head || document.documentElement).appendChild(s);
	}

	function checkbox(text, checked, onToggle) {
		const label = el("label", { className: "io-check" }, ROW);
		const box = el("input", { type: "checkbox", checked });
		box.addEventListener("change", () => onToggle(box.checked, box));
		label.append(box, document.createTextNode(text));
		return label;
	}

	function numberInput(label, value, onValue) {
		const input = el("input", { type: "number", min: "0", className: "io-num", value: value === null ? "" : String(value) }, NUM);
		input.setAttribute("aria-label", label);
		input.addEventListener("input", () => {
			const n = input.value.trim() === "" ? null : Number(input.value);
			onValue(n !== null && Number.isFinite(n) && n >= 0 ? n : null);
		});
		return input;
	}

	function numberRow(text, inputs) {
		const row = el("div", { className: "io-row" }, ROW);
		row.append(document.createTextNode(text), ...inputs);
		return row;
	}

	/**
	 * Builds the collapsible "Filters" section.
	 * @param {HTMLElement} container
	 * @param {object} f initial filters
	 * @param {(f: object) => void} onChange receives an immutable copy
	 * @param {{alliances?: string[], tribes?: number[]}} [opts]
	 * @returns {{update: (f: object, opts?: object) => void}}
	 */
	IO.buildFilterPanel = function buildFilterPanel(container, f, onChange, opts = {}) {
		injectPanelStyle();
		let cur = Object.freeze(sanitize(f)), options = opts;
		const emit = (patch) => {
			cur = Object.freeze({ ...cur, ...patch });
			IO.saveFilters(cur).catch(() => {});
			onChange(cur);
		};
		const section = el("div", { className: "io-filters" }, { display: "flex", flexDirection: "column", gap: "6px" });
		const toggle = el("button", { type: "button", className: "io-filters-toggle" }, {
			minHeight: "24px", textAlign: "left", background: "#fff", color: "#222",
			border: "1px solid #767676", borderRadius: "4px", fontWeight: "bold", cursor: "pointer",
		});
		const body = el("div", { id: "io-filters-body", className: "io-filters-body" }, { display: "none", flexDirection: "column", gap: "6px" });
		toggle.setAttribute("aria-controls", body.id);
		const setOpen = (open) => {
			toggle.setAttribute("aria-expanded", String(open));
			toggle.textContent = `${open ? "−" : "+"} Filters`;
			body.style.display = open ? "flex" : "none";
		};
		toggle.onclick = () => setOpen(toggle.getAttribute("aria-expanded") !== "true");
		setOpen(false);

		const dynamic = el("div", { className: "io-dynamic" }, { display: "flex", flexDirection: "column", gap: "6px" });
		const render = () => {
			dynamic.textContent = "";
			const tribes = options.tribes || [];
			const label = (t) => (IO.TRIBES && IO.TRIBES[t]) || `Tribe ${t}`;
			if (tribes.length) {
				const box = el("div", { className: "io-tribes" }, { display: "flex", flexWrap: "wrap", columnGap: "10px" });
				for (const t of tribes) {
					box.appendChild(checkbox(label(t), cur.tribes === null || cur.tribes.includes(t), (on) => {
						const base = cur.tribes === null ? tribes : cur.tribes;
						const next = on ? [...new Set([...base, t])] : base.filter((x) => x !== t);
						emit({ tribes: tribes.every((x) => next.includes(x)) ? null : next });
					}));
				}
				dynamic.appendChild(box);
			}
			const modeRow = el("label", { className: "io-row" }, ROW);
			const select = el("select", { className: "io-mode" }, { minHeight: "24px" });
			for (const m of ALLIANCE_MODES) select.appendChild(el("option", { value: m, textContent: MODE_LABELS[m], selected: cur.allianceMode === m }));
			select.addEventListener("change", () => emit({ allianceMode: select.value }));
			modeRow.append(document.createTextNode("Alliance"), select);
			const listId = "io-alliance-list";
			const tags = el("input", { type: "text", className: "io-tags", value: cur.alliances }, { minHeight: "24px", boxSizing: "border-box", width: "100%" });
			tags.setAttribute("aria-label", "Alliance tags");
			tags.setAttribute("list", listId);
			tags.addEventListener("input", () => emit({ alliances: tags.value }));
			const list = el("datalist", { id: listId });
			for (const a of options.alliances || []) list.appendChild(el("option", { value: a }));
			dynamic.append(modeRow, tags, list);
		};

		const renderAll = () => {
			body.textContent = "";
			body.append(
			checkbox("Exclude my farmlist", cur.excludeFarmlist, (on) => emit({ excludeFarmlist: on })),
			checkbox("Exclude Natars", cur.excludeNatars, (on) => emit({ excludeNatars: on })),
			numberRow("Village inactive ≥ d", [numberInput("Village inactive days", cur.minVillageInactive || null, (n) => emit({ minVillageInactive: n ?? 0 }))]),
			numberRow("Player inactive ≥ d", [numberInput("Player inactive days", cur.minPlayerInactive || null, (n) => emit({ minPlayerInactive: n ?? 0 }))]),
			numberRow("Account pop", [
				numberInput("Account pop min", cur.accountPopMin, (n) => emit({ accountPopMin: n })),
				document.createTextNode("–"),
				numberInput("Account pop max", cur.accountPopMax, (n) => emit({ accountPopMax: n })),
			]),
			numberRow("Villages", [
				numberInput("Villages min", cur.villagesMin, (n) => emit({ villagesMin: n })),
				document.createTextNode("–"),
				numberInput("Villages max", cur.villagesMax, (n) => emit({ villagesMax: n })),
			]),
			dynamic,
			);
			render();
		};
		renderAll();
		section.append(toggle, body);
		container.appendChild(section);

		return {
			update(next, nextOpts) {
				cur = Object.freeze(sanitize(next));
				if (nextOpts) options = nextOpts;
				renderAll();
			},
		};
	};
})();
