(function () {
  "use strict";

  const apply = (products, filters) => {
    let out = products.slice();

    if (filters.category) {
      out = out.filter((p) => p.category === filters.category);
    }

    if (filters.size) {
      out = out.filter((p) => p.sizes.includes(filters.size));
    }

    if (filters.query) {
      const q = filters.query.toLowerCase();
      out = out.filter((p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }

    if (filters.sort === "price-asc") {
      out.sort((a, b) => a.price - b.price);
    } else if (filters.sort === "price-desc") {
      out.sort((a, b) => b.price - a.price);
    }

    return out;
  };

  window.AK = window.AK || {};
  window.AK.filterService = { apply };
})();