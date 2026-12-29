(function () {
  "use strict";

  const safeParse = (raw) => {
    try { return JSON.parse(raw); }
    catch { return null; }
  };

  const get = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      const parsed = raw === null ? null : safeParse(raw);
      return parsed === null ? fallback : parsed;
    } catch {
      return fallback;
    }
  };

  const set = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); }
    catch (e) { console.warn("storage set failed", e); }
  };

  window.AK = window.AK || {};
  window.AK.storage = { get, set };
})();