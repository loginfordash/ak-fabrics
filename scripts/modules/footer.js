(function () {
  "use strict";
  const { qs } = window.AK.dom;

  const init = () => {
    const root = qs("[data-module='footer']");
    if (!root || !window.AK_SITE) return;

    const brand = qs("[data-footer-brand]", root);
    if (brand) brand.textContent = window.AK_SITE.name;

    const year = qs("[data-footer-year]", root);
    if (year) year.textContent = String(new Date().getFullYear());

    const email = qs("[data-footer-email]", root);
    if (email) {
      email.textContent = window.AK_SITE.contact.email;
      email.href = `mailto:${window.AK_SITE.contact.email}`;
    }
  };

  window.AK = window.AK || {};
  window.AK.modules = window.AK.modules || {};
  window.AK.modules.footer = { init };
})();