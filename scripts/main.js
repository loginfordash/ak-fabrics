(function () {
  "use strict";

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => window.AK.app.init());
  } else {
    window.AK.app.init();
  }
})();