// lib/annotate.js - marks result rows on the live page with inactive badges and filter state.
// Plain script, attaches to globalThis.IO.
(function () {
	"use strict";
	const IO = (globalThis.IO = globalThis.IO || {});
	const MARKER_SELECTOR = ".io-badge, .io-listed";

	const formatSpan = (e) => (!e ? "?" : e.openEnded ? `≥${e.days}d` : `${e.days}d`);

	/** @returns {string} e.g. "V 9d · P 14d"; "≥6d" when open-ended, "?" when unknown. */
	IO.formatInactive = function formatInactive(row, players, history, today) {
		const info = players && row.uid != null ? players.get(row.uid) : null;
		const player = info && !info.unknown ? { days: info.inactiveDays, openEnded: !!info.inactiveOpenEnded } : null;
		const village = IO.villageInactive(row, players, history, today);
		return `V ${formatSpan(village)} · P ${formatSpan(player)}`;
	};

	const rowKey = (row) => row.vid ?? `${row.x}|${row.y}`;

	function villageCell(tr) {
		const link = [...tr.querySelectorAll("a.tv-link")].find((a) => (a.getAttribute("href") || "").includes("position_details.php"));
		return link?.closest("td") ?? tr.cells?.[2] ?? null;
	}

	function mark(tr, text, className) {
		const span = tr.ownerDocument.createElement("span");
		span.className = className;
		span.textContent = text;
		return span;
	}

	function annotateOne(tr, row, reason, label) {
		const cell = villageCell(tr);
		if (cell) {
			cell.querySelectorAll(MARKER_SELECTOR).forEach((n) => n.remove());
			cell.appendChild(mark(tr, label, "io-badge"));
			if (row.listed) cell.appendChild(mark(tr, "In farmlist", "io-listed"));
		}
		tr.classList.toggle("io-dropped", !!reason);
		if (reason) tr.setAttribute("title", reason);
		else tr.removeAttribute("title");
	}

	/**
	 * Annotate the rows present on the live document; rows from other pages are skipped.
	 * Replaces earlier badges, dims dropped rows and sets their title to the reason.
	 * @param {object[]} rows scanned rows (el is not needed)
	 */
	IO.annotateRows = function annotateRows(rows, players, history, f, today, doc = document) {
		const live = new Map(IO.parseRows(doc).filter((r) => r.el).map((r) => [rowKey(r), r.el]));
		for (const row of rows) {
			const tr = live.get(rowKey(row));
			if (!tr) continue;
			annotateOne(tr, row, IO.dropReason(row, players, history, f, today), IO.formatInactive(row, players, history, today));
		}
	};
})();
