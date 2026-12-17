// Parses inactivesearch.com result rows into plain Row objects.
// Plain script (no modules): attaches to globalThis.IO.
globalThis.IO = globalThis.IO || {};

(function (IO) {
	/** Tribe id -> display name. Unknown ids render as "Tribe N" at the call site. */
	IO.TRIBES = {
		1: "Romans", 2: "Teutons", 3: "Gauls", 4: "Nature", 5: "Natars",
		6: "Egyptians", 7: "Huns", 8: "Spartans", 9: "Vikings",
	};

	const COORDS_RE = /\(?\s*(-?\d{1,4})\s*\|\s*(-?\d{1,4})\s*\)?/;
	const DIGITS_RE = /^\d+$/;
	const TRIBE_CLASS_RE = /^tribe-(\d+)$/;
	const STATE_CLASS_RE = /^badge-state--(.+)$/;
	const POP_SEPARATOR = "·";

	const text = (el) => (el ? el.textContent.trim() : "");

	function classMatch(el, re) {
		if (!el) return null;
		for (const cls of el.classList) {
			const m = cls.match(re);
			if (m) return m[1];
		}
		return null;
	}

	function leadingInt(str) {
		const n = parseInt(String(str).trim(), 10);
		return Number.isFinite(n) ? n : null;
	}

	function queryParam(anchor, name) {
		if (!anchor) return null;
		try {
			const value = new URL(anchor.getAttribute("href") || "", "https://x.invalid/").searchParams.get(name);
			return value !== null && DIGITS_RE.test(value) ? value : null;
		} catch {
			return null;
		}
	}

	function popHistory(tr) {
		const title = tr.querySelector(".activity-dots[title]")?.getAttribute("title");
		const source = title
			? title.split(POP_SEPARATOR)
			: [...tr.querySelectorAll("td.pop")].map((td) => td.textContent);
		return source.map(leadingInt).filter((n) => n !== null);
	}

	function digitsAttr(el) {
		const value = el?.getAttribute("data-vid");
		return value && DIGITS_RE.test(value) ? value : null;
	}

	function parseRow(tr, isLive) {
		const coords = text(tr.querySelector("td.coords")).match(COORDS_RE);
		if (!coords) return null;
		const villageLink = [...tr.querySelectorAll("a.tv-link")].find((a) => (a.getAttribute("href") || "").includes("position_details.php"));
		const playerLink = tr.querySelector('a[href*="spieler.php"]');
		const allianceLink = tr.querySelector('a[href*="allianz.php"]');
		const aid = queryParam(allianceLink, "aid");
		const add = tr.querySelector(".add-to-farmlist");
		const pops = popHistory(tr);
		return {
			vid: digitsAttr(add) ?? digitsAttr(tr.matches("[data-vid]") ? tr : tr.querySelector("[data-vid]")),
			x: parseInt(coords[1], 10),
			y: parseInt(coords[2], 10),
			distance: parseFloat(text(tr.querySelector("td.distance"))) || 0,
			village: villageLink ? text(villageLink) : text(tr.cells?.[2]),
			pop: leadingInt(tr.querySelector("td.pop")?.textContent) ?? 0,
			popHistory: pops,
			tribe: parseInt(classMatch(tr.querySelector("span.tribe"), TRIBE_CLASS_RE) ?? classMatch(tr, TRIBE_CLASS_RE) ?? "0", 10),
			uid: queryParam(playerLink, "uid"),
			player: text(playerLink),
			aid: aid === "0" ? null : aid,
			alliance: text(allianceLink),
			status: classMatch(tr.querySelector(".badge-state"), STATE_CLASS_RE) ?? "",
			listed: tr.classList.contains("hide-farm") || !!add?.classList.contains("hidden"),
			el: isLive ? tr : null,
		};
	}

	/**
	 * Parse every result row of a results page.
	 * @param {Document} doc results page (live or fetched)
	 * @returns {Array<object>} Row[]; rows without coordinates are skipped. `el` is set only for the live document.
	 */
	IO.parseRows = function parseRows(doc) {
		if (!doc) return [];
		const isLive = doc === globalThis.document;
		const rows = [];
		for (const tr of doc.querySelectorAll("table.table-inactives tbody > tr")) {
			try {
				const row = parseRow(tr, isLive);
				if (row) rows.push(row);
			} catch {
				// A malformed row must not break the run.
			}
		}
		return rows;
	};
})(globalThis.IO);
