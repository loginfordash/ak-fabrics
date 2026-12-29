(function () {
  "use strict";
  const listeners = new Map();

  const on = (name, fn) => {
    if (!listeners.has(name)) listeners.set(name, new Set());
    listeners.get(name).add(fn);
    return () => listeners.get(name).delete(fn);
  };

  const emit = (name, detail) => {
    const set = listeners.get(name);
    if (!set) return;
    set.forEach((fn) => {
      try { fn(detail); } catch (e) { console.error("listener failed", name, e); }
    });
  };

  window.AK = window.AK || {};
  window.AK.events = { on, emit };
})();