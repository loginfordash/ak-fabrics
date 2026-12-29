(function () {
  "use strict";
  const { qs } = window.AK.dom;

  const init = () => {
    const form = qs("[data-module='newsletter']");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = qs("[data-newsletter-email]", form);
      if (!email || !email.value) return;
      const subject = encodeURIComponent("Subscribe to AK Fabrics");
      const body = encodeURIComponent(`Please subscribe: ${email.value}`);
      window.location.href = `mailto:${window.AK_SITE.contact.email}?subject=${subject}&body=${body}`;
    });
  };

  window.AK = window.AK || {};
  window.AK.modules = window.AK.modules || {};
  window.AK.modules.newsletter = { init };
})();