(function () {
  "use strict";

  const init = () => {
    document.querySelectorAll("[data-image-key]").forEach((el) => {
      const entry = (window.AK_IMAGES || {})[el.dataset.imageKey];
      if (entry && entry.fallback && !el.style.background) {
        el.style.background = entry.fallback;
      }
    });
  };

  window.AK = window.AK || {};
  window.AK.modules = window.AK.modules || {};
  window.AK.modules.imageFallback = { init };
})();