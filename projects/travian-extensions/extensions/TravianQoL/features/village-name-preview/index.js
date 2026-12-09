// Village name preview.
// The rally point's village field is narrow, so long or decorative names are
// cut off. While the field has focus, a box under it shows the full value.
//
// Compliance note: reacts only to the user focusing and typing in the field.
// Reads the field's own value; no fetches, no timers, no synthetic input.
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
			'white-space:pre-wrap',
			'word-break:break-all',
			'box-shadow:0 2px 6px rgba(0,0,0,.35)',
			'pointer-events:none',
			'display:none',
		].join(';');
		document.body.appendChild(box);
		return box;
	}

	function render() {
		if (!field) return;
		const value = field.value.trim();
		const el = ensureBox();
		if (!value) {
			el.style.display = 'none';
			return;
		}
		el.textContent = value;
		const rect = field.getBoundingClientRect();
		el.style.left = `${rect.left + window.scrollX}px`;
		el.style.top = `${rect.bottom + window.scrollY + GAP_PX}px`;
		el.style.display = 'block';
	}

	function onFocusIn(e) {
		const target = e.target;
		if (!(target instanceof HTMLInputElement) || !target.matches(FIELD_SELECTOR)) return;
		field = target;
		render();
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
		description: 'Shows the full village name under the rally point village field while it has focus.',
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
