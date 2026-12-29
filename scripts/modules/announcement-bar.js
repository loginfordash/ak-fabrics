(function () {
  "use strict";

  const init = () => {
    const el = document.querySelector("[data-module='announcement-bar']");
    if (!el) return;
    const text = (window.AK_SITE && window.AK_SITE.announcement) || "";
    el.textContent = text;
  };

  window.AK = window.AK || {};
  window.AK.modules = window.AK.modules || {};
  window.AK.modules.announcementBar = { init };
})();