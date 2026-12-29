(function () {
  "use strict";

  const isDesktop = () => window.matchMedia("(min-width: 960px)").matches;
  const isMobile = () => !isDesktop();

  window.AK = window.AK || {};
  window.AK.breakpoint = { isDesktop, isMobile };
})();