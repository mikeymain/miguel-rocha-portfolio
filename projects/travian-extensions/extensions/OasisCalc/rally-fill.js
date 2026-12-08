/**
 * rally-fill.js — On the rally point's send-troops page opened by a map panel
 * Send link, fill the unit amount fields with the counts the link stored
 * (stashRallyPayload in utils.js). Never submits: the user checks and sends.
 */
(() => {
  const browser = globalThis.browser ?? chrome; // eslint-disable-line no-undef
  const params = new URLSearchParams(location.search);
  const targetMapId = params.get("targetMapId");
  if (params.get("gid") !== "16" || params.get("tt") !== "2" || !/^\d+$/.test(targetMapId || "")) return;

  // Same key as rallyKey() in utils.js.
  const key = "_tp" + location.hostname.replace(/\./g, "").slice(0, 4) + "_" + targetMapId;
  const MAX_AGE_MS = 10 * 60 * 1000;
  const HERO_SLOT = 11;
  // The map page writes the payload as the link opens this tab; look again
  // briefly in case that write lands after this page loads.
  const RETRY_MS = 400;
  const MAX_TRIES = 5;

  function fill(payload) {
    const counts = { ...(payload.troops || {}) };
    if (payload.hero) counts[HERO_SLOT] = 1;
    for (const [slot, raw] of Object.entries(counts)) {
      const count = parseInt(raw, 10);
      if (!/^\d+$/.test(slot) || !(count > 0)) continue;
      const input = document.querySelector(`input[name="troop[t${slot}]"]`);
      if (!input || input.disabled) continue;
      input.value = String(count);
    }
  }

  async function run(tries) {
    let payload = null;
    try {
      payload = (await browser.storage.local.get(key))[key];
    } catch {
      return;
    }
    if (!payload) {
      if (tries < MAX_TRIES) setTimeout(() => run(tries + 1), RETRY_MS);
      return;
    }
    browser.storage.local.remove(key).catch(() => {});
    if (Date.now() - (Number(payload.ts) || 0) > MAX_AGE_MS) return;
    fill(payload);
  }

  run(1);
})();
