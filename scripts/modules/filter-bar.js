(function () {
  "use strict";

  const SORT_OPTIONS = [
    { value: "newest", label: "Newest" },
    { value: "price-asc", label: "Price: low to high" },
    { value: "price-desc", label: "Price: high to low" }
  ];

  const render = (root) => {
    const filters = window.AK.filters.get();
    const categories = [{ id: null, label: "All" }].concat(window.AK_CATEGORIES || []);

    root.innerHTML = "";

    const catGroup = document.createElement("div");
    catGroup.className = "filter-bar__group";

    const catLabel = document.createElement("span");
    catLabel.className = "label";
    catLabel.textContent = "Category";
    catGroup.appendChild(catLabel);

    const chipWrap = document.createElement("div");
    chipWrap.className = "filter-bar__chips";

    categories.forEach((c) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-chip";
      btn.textContent = c.label;
      if ((c.id || null) === filters.category) btn.classList.add("is-active");
      btn.addEventListener("click", () => {
        window.AK.filters.set({ category: c.id || null });
      });
      chipWrap.appendChild(btn);
    });

    catGroup.appendChild(chipWrap);
    root.appendChild(catGroup);

    const sortGroup = document.createElement("div");
    sortGroup.className = "filter-bar__group";

    const sortLabel = document.createElement("span");
    sortLabel.className = "label";
    sortLabel.textContent = "Sort";
    sortGroup.appendChild(sortLabel);

    const sortSelect = document.createElement("select");
    sortSelect.className = "filter-bar__sort";
    sortSelect.setAttribute("aria-label", "Sort products");

    SORT_OPTIONS.forEach((o) => {
      const opt = document.createElement("option");
      opt.value = o.value;
      opt.textContent = o.label;
      if (o.value === filters.sort) opt.selected = true;
      sortSelect.appendChild(opt);
    });

    sortSelect.addEventListener("change", () => {
      window.AK.filters.set({ sort: sortSelect.value });
    });

    sortGroup.appendChild(sortSelect);
    root.appendChild(sortGroup);
  };

  const init = () => {
    document.querySelectorAll("[data-module='filter-bar']").forEach((root) => {
      render(root);
      window.AK.events.on("filter:changed", () => render(root));
    });
  };

  window.AK = window.AK || {};
  window.AK.modules = window.AK.modules || {};
  window.AK.modules.filterBar = { init };
})();