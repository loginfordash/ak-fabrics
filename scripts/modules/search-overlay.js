(function () {
  "use strict";
  const { qs, on } = window.AK.dom;

  const setOpen = (root, open) => {
    root.dataset.open = open ? "true" : "false";
    document.body.classList.toggle("u-no-scroll", open);
    if (open) {
      const input = qs("[data-search-input]", root);
      if (input) {
        input.value = "";
        input.focus();
        renderResults(root, "");
      }
    }
  };

  const renderResults = (root, query) => {
    const results = window.AK.searchService.search(query);
    const container = qs("[data-search-results]", root);
    if (!container) return;

    container.innerHTML = "";

    if (!results.length) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.innerHTML = '<div class="empty-state__title">Nothing found.</div><p class="empty-state__text">Try a different word.</p>';
      container.appendChild(empty);
      return;
    }

    results.forEach((p) => {
      const row = document.createElement("button");
      row.type = "button";
      row.className = "search-result";

      const info = document.createElement("div");
      info.className = "search-result__info";

      const name = document.createElement("div");
      name.className = "search-result__name";
      name.textContent = p.name;

      const meta = document.createElement("div");
      meta.className = "search-result__meta";
      meta.textContent = `${p.category} · ${window.AK.format.price(p.price)}`;

      info.appendChild(name);
      info.appendChild(meta);
      row.appendChild(info);

      row.addEventListener("click", () => {
        window.AK.ui.open("product", { product: p });
      });

      container.appendChild(row);
    });
  };

  const init = () => {
    const root = qs("[data-module='search-overlay']");
    if (!root) return;

    window.AK.events.on("search:open", () => setOpen(root, true));
    window.AK.events.on("search:close", () => setOpen(root, false));
    window.AK.events.on("ui:close-all", () => {
      if (root.dataset.open === "true") setOpen(root, false);
    });

    root.querySelectorAll("[data-close='search']").forEach((btn) => {
      on(btn, "click", () => setOpen(root, false));
    });

    const overlay = qs(".search-overlay__overlay", root);
    on(overlay, "click", () => setOpen(root, false));

    on(document, "keydown", (e) => {
      if (e.key === "Escape" && root.dataset.open === "true") setOpen(root, false);
    });

    const input = qs("[data-search-input]", root);
    if (input) {
      input.addEventListener("input", window.AK.debounce((e) => {
        renderResults(root, e.target.value);
      }, 150));
    }
  };

  window.AK = window.AK || {};
  window.AK.modules = window.AK.modules || {};
  window.AK.modules.searchOverlay = { init };
})();