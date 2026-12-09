// Village name preview.
// The rally point's village field is narrow, so long or decorative names are
// cut off. While the field has focus, a box under it shows the full value
// and your villages (from the sidebar); clicking one fills the field.
//
// Compliance note: reacts only to the user focusing and typing in the field.
// Reads the field's value and the stored sidebar list; no fetches or timers.
// A village row fills the field only on the user's own mouse press.
(function () {
	const FIELD_SELECTOR = 'input[name="villagename"], input[name="dname"], input.text.village';
	const BOX_ID = '_qol-vnp';
	const GAP_PX = 4;

	let box = null;
	let field = null;

	function ensureBox() {
		if (box) return box;
		box = document.createElement('div');
		box.id = BOX_ID;
		box.style.cssText = [
			'position:absolute',
			'z-index:10000',
			'max-width:420px',
			'padding:4px 8px',
			'border:1px solid #6b5a3a',
			'border-radius:4px',
			'background:#fffbe9',
			'color:#222',
			'font-size:14px',
			'line-height:1.4',
			'min-width:180px',
			'box-shadow:0 2px 6px rgba(0,0,0,.35)',
			'max-height:320px',
			'overflow-y:auto',
			'display:none',
		].join(';');
		// Pressing anywhere in the box (rows, scrollbar) keeps focus in the field.
		box.addEventListener('mousedown', (e) => e.preventDefault());
		document.body.appendChild(box);
		return box;
	}

	const VILLAGES_KEY = 'travianQoL.villages';
	let villages = [];

	function loadVillages() {
		chrome.storage.local.get(VILLAGES_KEY, (res) => {
			villages = res[VILLAGES_KEY]?.list || [];
			render();
		});
	}

	function pick(village) {
		if (!field) return;
		field.value = village.name;
		field.dispatchEvent(new Event('input', { bubbles: true }));
		render();
	}

	function villageRow(village) {
		const row = document.createElement('div');
		row.style.cssText = 'cursor:pointer;padding:2px 4px;border-radius:3px;display:flex;justify-content:space-between;gap:12px';
		const name = document.createElement('span');
		name.textContent = village.name;
		const coords = document.createElement('span');
		coords.style.cssText = 'color:#777;white-space:nowrap';
		coords.textContent = `(${village.x}|${village.y})`;
		row.append(name, coords);
		row.addEventListener('mouseenter', () => { row.style.background = '#f0e2b6'; });
		row.addEventListener('mouseleave', () => { row.style.background = ''; });
		// mousedown, not click: keeps focus in the field so the box stays open.
		row.addEventListener('mousedown', (e) => {
			e.preventDefault();
			pick(village);
		});
		return row;
	}

	function render() {
		if (!field) return;
		const value = field.value.trim();
		const needle = value.toLowerCase();
		const matches = villages.filter((v) => v.name !== value && v.name.toLowerCase().includes(needle));
		const el = ensureBox();
		if (!value && !matches.length) {
			el.style.display = 'none';
			return;
		}
		el.replaceChildren();
		if (value) {
			const full = document.createElement('div');
			full.style.cssText = 'font-weight:bold;word-break:break-all';
			full.textContent = value;
			el.append(full);
		}
		if (value && matches.length) {
			const sep = document.createElement('div');
			sep.style.cssText = 'border-top:1px solid #c9b68a;margin:4px 0';
			el.append(sep);
		}
		for (const v of matches) el.append(villageRow(v));
		const rect = field.getBoundingClientRect();
		el.style.left = `${rect.left + window.scrollX}px`;
		el.style.top = `${rect.bottom + window.scrollY + GAP_PX}px`;
		el.style.display = 'block';
	}

	const COORD_SELECTOR = 'input[name="x"], input[name$="[x]"], #xCoordInput, input.coordinateX';
	const LABEL_RE = /village/i;

	// The field's markup differs between game versions, so match it by name,
	// by sitting in the same box as the X/Y inputs, or by a "Village" label.
	function isVillageField(el) {
		if (!(el instanceof HTMLInputElement)) return false;
		if (el.type && el.type !== 'text' && el.type !== 'search') return false;
		if (el.matches(COORD_SELECTOR) || /^(y|.*\[y\])$/.test(el.name)) return false;
		if (el.matches(FIELD_SELECTOR)) return true;
		const label = (el.id && document.querySelector(`label[for="${CSS.escape(el.id)}"]`))
			|| el.closest('label')
			|| el.previousElementSibling;
		if (label && LABEL_RE.test(label.textContent || '')) return true;
		const box = el.parentElement?.parentElement;
		return !!(box && box.querySelector(COORD_SELECTOR));
	}

	function onFocusIn(e) {
		const target = e.target;
		if (!isVillageField(target)) return;
		field = target;
		loadVillages();
	}

	function onFocusOut(e) {
		if (e.target !== field) return;
		field = null;
		if (box) box.style.display = 'none';
	}

	function onInput(e) {
		if (e.target === field) render();
	}

	window.TravianQoL.register({
		id: 'village-name-preview',
		label: 'Village name preview',
		description: 'While the rally point village field has focus, shows its full value and your villages; click one to fill it.',
		init() {
			document.addEventListener('focusin', onFocusIn);
			document.addEventListener('focusout', onFocusOut);
			document.addEventListener('input', onInput);
			document.addEventListener('change', onInput);
		},
		destroy() {
			document.removeEventListener('focusin', onFocusIn);
			document.removeEventListener('focusout', onFocusOut);
			document.removeEventListener('input', onInput);
			document.removeEventListener('change', onInput);
			box?.remove();
			box = null;
			field = null;
		},
	});
})();
