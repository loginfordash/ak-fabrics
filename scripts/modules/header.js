(function () {
  "use strict";
  const { qs, on } = window.AK.dom;

  const init = () => {
    const header = qs("[data-module='header']");
    if (!header) return;

    const brand = qs("[data-header-brand]", header);
    if (brand && window.AK_SITE) brand.textContent = window.AK_SITE.name;

    const openMobile = qs("[data-open='mobile-nav']", header);
    on(openMobile, "click", () => window.AK.ui.open("mobile-nav"));

    const openCart = qs("[data-open='cart']", header);
    on(openCart, "click", () => window.AK.ui.open("cart"));

    const openSearch = qs("[data-open='search']", header);
    on(openSearch, "click", () => window.AK.ui.open("search"));
  };

  window.AK = window.AK || {};
  window.AK.modules = window.AK.modules || {};
  window.AK.modules.header = { init };
})();