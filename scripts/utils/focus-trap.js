(function () {
  "use strict";

  const SELECTOR = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

  const trap = (container) => {
    const handler = (e) => {
      if (e.key !== "Tab") return;
      const focusable = Array.from(container.querySelectorAll(SELECTOR));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    container.addEventListener("keydown", handler);
    return () => container.removeEventListener("keydown", handler);
  };

  window.AK = window.AK || {};
  window.AK.focusTrap = { trap };
})();