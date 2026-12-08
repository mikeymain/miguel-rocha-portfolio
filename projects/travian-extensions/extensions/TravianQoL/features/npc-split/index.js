// NPC split.
// In the NPC merchant dialog, a small panel picks a target (unit, building
// level, a resource ratio or a mix of units) and fills the four "desired" boxes so
// the warehouse total buys as many whole targets as possible. Math lives in
// core.js, cost tables in data.js.
//
// Compliance note: writes input values with the native setter and dispatches
// input/change so the game refreshes its own Sum/Rest. No clicks on game
// controls, no submit, no network calls, no storage. The panel carries no
// extension class, id or attribute; it is tracked in this closure and removed
// on destroy or when the dialog closes. Lock buttons added by other scripts
// next to the inputs are never touched.
(function () {
	const SCAN_DELAY_MS = 150;
	const FALLBACK_MAX_LEVEL = 20;
	const RES_NAMES = ['Wood', 'Clay', 'Iron', 'Crop'];
	const TYPES = [['unit', 'Unit'], ['building', 'Building'], ['ratio', 'Ratio'], ['mix', 'Mix']];
	const LEFTOVER = [['ratio', 'Ratio'], ['keep', 'Keep'], ['wood', 'Wood'], ['clay', 'Clay'], ['iron', 'Iron'], ['crop', 'Crop']];

	const nativeValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');

	let panel = null;
	let readout = null;
	let observer = null;
	let timer = null;
	let lastTribe = null; // memory only
	const state = { type: 'unit', tribe: null, unit: 0, building: 0, level: 1, ratio: [0, 0, 0, 0], mix: [], leftover: 'ratio' };

	const toInt = (v) => {
		const n = Math.floor(Number(v));
		return Number.isFinite(n) ? n : 0;
	};
	const digits = (text) => Number(String(text ?? '').replace(/[^\d]/g, '')) || 0;
	const data = () => window.TravianQoLNpcData;
	const core = () => window.TravianQoLNpcSplit;

	// --- page reads ---

	const currentStock = () => [...document.querySelectorAll('#npc td.all')].slice(0, 4).map((c) => digits(c.textContent));

	function capacity() {
		const wh = document.querySelector('#stockBar .warehouse .capacity .value');
		const gr = document.querySelector('#stockBar .granary .capacity .value');
		if (!wh || !gr) return undefined;
		const w = digits(wh.textContent);
		const g = digits(gr.textContent);
		return w && g ? [w, w, w, g] : undefined;
	}

	function tribeFromPage() {
		const D = data();
		const bases = D.TRIBE_BASE || {};
		const names = Array.isArray(D.TRIBES) ? D.TRIBES : Object.keys(D.UNITS);
		for (const img of document.querySelectorAll('img.unit')) {
			const id = Number(img.className.match(/\bu(\d+)\b/)?.[1]);
			if (!id) continue;
			for (let i = 0; i < names.length; i++) {
				const base = Array.isArray(bases) ? bases[i] : bases[names[i]];
				if (Number.isFinite(base) && id >= base && id < base + 10 && D.UNITS[names[i]]) return names[i];
			}
		}
		return null;
	}

	// --- model ---

	const title = (s) => s.charAt(0).toUpperCase() + s.slice(1);
	const tribeNames = () => Object.keys(data().UNITS);
	const unitsOf = (tribe) => data().UNITS[tribe] || [];

	function mixItems() {
		return state.mix.map((row) => {
			const [tribe, idx] = row.key.split('|');
			const unit = unitsOf(tribe)[Number(idx)];
			return unit ? { cost: unit.cost, count: row.count } : null;
		}).filter(Boolean);
	}

	// -> { cost, name } or null while the selection is incomplete.
	function target() {
		const D = data();
		if (state.type === 'unit') {
			const unit = unitsOf(state.tribe)[state.unit];
			return unit ? { cost: unit.cost, name: unit.name } : null;
		}
		if (state.type === 'building') {
			const b = D.BUILDINGS[state.building];
			return b ? { cost: core().buildingCost(b, state.level), name: `${b.name} ${state.level}` } : null;
		}
		const items = mixItems().filter((i) => i.count > 0);
		return items.length ? { cost: core().mixCost(items), name: 'mix' } : null;
	}

	// -> { line, left, fill } for the readout and Fill, or null.
	function compute() {
		const current = currentStock();
		const pool = current.reduce((a, b) => a + b, 0);
		if (state.type === 'ratio') {
			const fill = core().ratioSplit({ pool, ratio: state.ratio, capacity: capacity() });
			return fill ? { line: `Ratio ${state.ratio.join(':')}`, left: '', fill } : null;
		}
		const t = target();
		if (!t || !t.cost.some((c) => c > 0)) return null;
		const r = core().split({ pool, cost: t.cost, mode: state.leftover, current, capacity: capacity() });
		return r ? { line: `${r.count} × ${t.name}`, left: `Leftover: ${r.leftover.toLocaleString()}`, fill: r.fill } : null;
	}

	// --- DOM helpers ---

	// Inline styles reset what game CSS sets on inputs (block display, full width, floats).
	const CTRL = 'display:inline-block;float:none;box-sizing:border-box;height:26px;margin:0;padding:0 6px;font-size:12px;line-height:24px;vertical-align:middle;';
	const ROW = 'display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:0;float:none;';

	function el(tag, css, props) {
		const node = document.createElement(tag);
		if (css) node.style.cssText = css;
		if (props) Object.assign(node, props);
		return node;
	}

	function select(options, value, onChange, label) {
		const node = el('select', `${CTRL}width:auto;min-width:84px;max-width:180px;`);
		node.setAttribute('aria-label', label);
		for (const [v, text] of options) node.append(el('option', '', { value: String(v), textContent: text }));
		node.value = String(value);
		node.addEventListener('change', () => onChange(node.value));
		return node;
	}

	function numberInput(value, min, max, onChange, label) {
		const node = el('input', `${CTRL}width:72px;`, { type: 'number', value: String(value) });
		node.min = String(min);
		if (max != null) node.max = String(max);
		node.setAttribute('aria-label', label);
		node.addEventListener('input', () => onChange(node));
		// Show the clamped value once editing ends.
		node.addEventListener('change', () => { node.value = String(onChange(node)); });
		return node;
	}

	const unitOptions = (tribe) => unitsOf(tribe).map((u, i) => [i, u.name]);

	function allUnitOptionGroups() {
		return tribeNames().map((tribe) => {
			const group = el('optgroup');
			group.label = title(tribe);
			unitsOf(tribe).forEach((u, i) => group.append(el('option', '', { value: `${tribe}|${i}`, textContent: u.name })));
			return group;
		});
	}

	// --- controls per type ---

	function unitControls(box) {
		const unitSel = select(unitOptions(state.tribe), state.unit, (v) => { state.unit = Number(v); refresh(); }, 'Unit');
		const tribeSel = select(tribeNames().map((t) => [t, title(t)]), state.tribe, (v) => {
			state.tribe = lastTribe = v;
			state.unit = 0;
			renderControls(box);
			refresh();
		}, 'Tribe');
		box.append(tribeSel, unitSel);
	}

	function buildingControls(box) {
		const list = data().BUILDINGS;
		const maxOf = () => list[state.building]?.maxLevel || FALLBACK_MAX_LEVEL;
		const level = numberInput(state.level, 1, maxOf(), (node) => {
			state.level = Math.min(maxOf(), Math.max(1, toInt(node.value) || 1));
			refresh();
			return state.level;
		}, 'Level');
		const sel = select(list.map((b, i) => [i, b.name]), state.building, (v) => {
			state.building = Number(v);
			state.level = Math.min(state.level, maxOf());
			level.value = String(state.level);
			level.max = String(maxOf());
			refresh();
		}, 'Building');
		box.append(sel, level);
	}

	function ratioControls(box) {
		state.ratio.forEach((value, i) => {
			const node = numberInput(value, 0, null, (input) => {
				const n = Number(input.value);
				state.ratio[i] = Number.isFinite(n) && n > 0 ? n : 0;
				refresh();
				return state.ratio[i];
			}, RES_NAMES[i]);
			node.step = 'any';
			const cell = el('span', 'display:inline-flex;align-items:center;gap:4px;');
			cell.append(el('i', '', { className: `r${i + 1}` }), node);
			box.append(cell);
		});
	}

	function mixControls(box) {
		state.mix.forEach((row, index) => {
			const line = el('div', `${ROW}width:100%;`);
			const sel = el('select', `${CTRL}width:auto;min-width:84px;max-width:180px;`);
			sel.setAttribute('aria-label', 'Unit');
			allUnitOptionGroups().forEach((g) => sel.append(g));
			sel.value = row.key;
			sel.addEventListener('change', () => { row.key = sel.value; refresh(); });
			const count = numberInput(row.count, 0, null, (node) => {
				row.count = Math.max(0, toInt(node.value));
				refresh();
				return row.count;
			}, 'Count');
			const remove = el('button', `${CTRL}width:26px;padding:0;cursor:pointer;`, { type: 'button', textContent: '−' });
			remove.setAttribute('aria-label', 'Remove');
			remove.addEventListener('click', () => {
				state.mix.splice(index, 1);
				renderControls(box);
				refresh();
			});
			line.append(sel, count, remove);
			box.append(line);
		});
		const add = el('button', `${CTRL}width:26px;padding:0;cursor:pointer;`, { type: 'button', textContent: '+' });
		add.setAttribute('aria-label', 'Add');
		add.addEventListener('click', () => {
			state.mix.push({ key: `${state.tribe}|0`, count: 1 });
			renderControls(box);
			refresh();
		});
		box.append(add);
	}

	const CONTROLS = { unit: unitControls, building: buildingControls, ratio: ratioControls, mix: mixControls };

	function renderControls(box) {
		box.textContent = '';
		CONTROLS[state.type](box);
	}

	// --- readout / fill ---

	function setText(node, text) {
		if (node.textContent !== text) node.textContent = text;
	}

	function refresh() {
		if (!readout) return;
		const out = compute();
		setText(readout.line, out ? out.line : '—');
		setText(readout.left, out ? out.left : '');
		readout.fill.disabled = !out;
		readout.fill.style.opacity = out ? '' : '0.5';
		readout.mode.disabled = state.type === 'ratio';
		readout.mode.parentNode.style.visibility = state.type === 'ratio' ? 'hidden' : '';
	}

	function writeInput(input, value) {
		nativeValue.set.call(input, String(value));
		input.dispatchEvent(new Event('input', { bubbles: true }));
		input.dispatchEvent(new Event('change', { bubbles: true }));
	}

	function fill() {
		const out = compute();
		const inputs = [0, 1, 2, 3].map((i) => document.querySelector(`#npc input[name="desired${i}"]`));
		if (!out || inputs.some((x) => !x)) return;
		inputs.forEach((input, i) => writeInput(input, out.fill[i]));
		refresh();
	}

	// --- panel ---

	function buildPanel() {
		const root = el('div', 'display:flex;flex-direction:column;gap:8px;box-sizing:border-box;width:100%;clear:both;float:none;margin:8px 0 0;padding:8px 10px;border:1px solid rgba(128,128,128,.45);border-radius:4px;text-align:left;font-size:12px;');
		// Enter in a panel field must not submit the game's NPC form.
		root.addEventListener('keydown', (e) => { if (e.key === 'Enter') e.preventDefault(); });
		const top = el('div', ROW);
		const box = el('div', ROW);
		top.append(
			select(TYPES, state.type, (v) => {
				state.type = v;
				if (v === 'mix' && !state.mix.length) state.mix.push({ key: `${state.tribe}|0`, count: 1 });
				renderControls(box);
				refresh();
			}, 'Type'),
		);
		const mode = select(LEFTOVER, state.leftover, (v) => { state.leftover = v; refresh(); }, 'Leftover');
		const modeLabel = el('label', 'display:inline-flex;align-items:center;gap:6px;margin:0 0 0 auto;', { textContent: 'Leftover' });
		modeLabel.append(mode);
		top.append(modeLabel);
		const line = el('b');
		const left = el('span', 'opacity:.8;');
		const button = el('button', `${CTRL}margin-left:auto;padding:0 22px;font-weight:bold;cursor:pointer;color:#3a2c00;background:linear-gradient(#fbe78a,#e3b93a);border:1px solid #a8862a;border-radius:4px;`, { type: 'button', textContent: 'Fill' });
		button.addEventListener('click', fill);
		const bottom = el('div', ROW);
		bottom.append(line, left, button);
		root.append(top, box, bottom);
		readout = { line, left, fill: button, mode };
		renderControls(box);
		return root;
	}

	function removePanel() {
		panel?.remove();
		panel = null;
		readout = null;
	}

	function sync() {
		const npc = document.getElementById('npc');
		if (!npc) return removePanel();
		// #npc is the dialog's <table>: the panel sits right after it, never inside.
		if (panel?.isConnected && panel.previousElementSibling === npc) return refresh();
		removePanel();
		if (!data() || !core() || !npc.querySelector('input[name="desired0"]')) return;
		if (!state.tribe || !data().UNITS[state.tribe]) state.tribe = lastTribe || tribeFromPage() || tribeNames()[0];
		lastTribe = lastTribe || state.tribe;
		panel = buildPanel();
		npc.after(panel);
		refresh();
	}

	function schedule(records) {
		if (panel && records.every((r) => panel.contains(r.target))) return;
		if (timer) return;
		timer = setTimeout(() => {
			timer = null;
			sync();
		}, SCAN_DELAY_MS);
	}

	window.TravianQoL.register({
		id: 'npc-split',
		label: 'NPC split',
		description: 'In the NPC merchant dialog, fills the desired boxes so your stock buys whole units, buildings or a mix.',
		init() {
			sync();
			observer = new MutationObserver(schedule);
			observer.observe(document.body, { childList: true, subtree: true, characterData: true });
		},
		destroy() {
			observer?.disconnect();
			observer = null;
			clearTimeout(timer);
			timer = null;
			removePanel();
			lastTribe = null;
			state.tribe = null;
			state.mix = [];
		},
	});
})();
