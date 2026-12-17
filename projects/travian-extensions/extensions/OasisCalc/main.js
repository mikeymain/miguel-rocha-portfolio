/**
 * main.js — Entry point: initialise the panel when on the map page
 */
if (location.pathname.includes("karte.php") || location.pathname === "/map") {
  applyServerTroopData();
  _loadCoverage();
  createUI();
  stampServerActive();
}

// Last time this server's map was used. background.js deletes the data of
// servers unused for SERVER_IDLE_DAYS. Stamped at most twice a day.
function stampServerActive() {
  const key = "la_" + _host;
  browser.storage.local.get(key).then((data) => {
    const last = Number(data?.[key]) || 0;
    if (!(Date.now() - last < 12 * 60 * 60 * 1000)) browser.storage.local.set({ [key]: Date.now() });
  }).catch(() => {});
}
