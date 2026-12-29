(function () {
  "use strict";
  const { qs, qsa, on } = window.AK.dom;

  const setOpen = (root, open) => {
    root.dataset.open = open ? "true" : "false";
    document.body.classList.toggle("u-no-scroll", open);
    if (open) {
      const first = qs("a, button", root);
      if (first) first.focus();
    }
  };

  const init = () => {
    const root = qs("[data-module='mobile-nav']");
    if (!root) return;

    window.AK.events.on("mobile-nav:open", () => setOpen(root, true));
    window.AK.events.on("ui:close-all", () => {
      if (root.dataset.open === "true") setOpen(root, false);
    });

    qsa("[data-close='mobile-nav']", root).forEach((btn) => {
      on(btn, "click", () => setOpen(root, false));
    });

    on(document, "keydown", (e) => {
      if (e.key === "Escape" && root.dataset.open === "true") setOpen(root, false);
    });

    const list = qs("[data-mobile-nav-list]", root);
    const cats = window.AK_CATEGORIES || [];
    if (list && cats.length) {
      cats.forEach((c) => {
        const a = document.createElement("a");
        a.href = `shop.html?category=${c.id}`;
        a.textContent = c.label;
        a.addEventListener("click", () => setOpen(root, false));
        list.appendChild(a);
      });
    }
  };

  window.AK = window.AK || {};
  window.AK.modules = window.AK.modules || {};
  window.AK.modules.mobileNav = { init };
})();