(function () {
  "use strict";

  const all = () => window.AK_PRODUCTS || [];

  const byId = (id) => all().find((p) => p.id === id);

  const byCategory = (cat) => all().filter((p) => p.category === cat);

  const search = (query) => {
    const q = (query || "").toLowerCase().trim();
    if (!q) return all();
    return all().filter((p) =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  };

  window.AK = window.AK || {};
  window.AK.catalog = { all, byId, byCategory, search };
})();