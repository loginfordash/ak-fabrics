(function () {
  "use strict";

  const init = () => {
    const modules = window.AK.modules || {};
    Object.values(modules).forEach((mod) => {
      if (mod && typeof mod.init === "function") {
        try { mod.init(); }
        catch (e) { console.error("module init failed", e); }
      }
    });
    if (window.AK.lazyImage) window.AK.lazyImage.init();
  };

  window.AK = window.AK || {};
  window.AK.app = { init };
})();