(function () {
  "use strict";

  const render = (root) => {
    const limit = root.dataset.limit ? Number(root.dataset.limit) : null;
    const filters = window.AK.filters.get();
    const products = window.AK.filterService.apply(window.AK.catalog.all(), filters);
    const list = limit ? products.slice(0, limit) : products;

    root.innerHTML = "";

    if (!list.length) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.innerHTML = '<div class="empty-state__title">Nothing here.</div><p class="empty-state__text">Try a different filter or category.</p>';
      root.appendChild(empty);
      return;
    }

    list.forEach((p) => {
      root.appendChild(window.AK.productCard.build(p));
    });

    if (window.AK.lazyImage) window.AK.lazyImage.init();
  };

  const init = () => {
    document.querySelectorAll("[data-module='product-grid']").forEach((root) => {
      render(root);
    });

    window.AK.events.on("filter:changed", () => {
      document.querySelectorAll("[data-module='product-grid']").forEach((root) => {
        if (root.dataset.limit) return;
        render(root);
      });
    });
  };

  window.AK = window.AK || {};
  window.AK.modules = window.AK.modules || {};
  window.AK.modules.productGrid = { init, render };
})();