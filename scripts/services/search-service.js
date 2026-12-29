(function () {
  "use strict";

  const search = (query) => window.AK.catalog.search(query);

  window.AK = window.AK || {};
  window.AK.searchService = { search };
})();