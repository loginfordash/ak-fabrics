(function () {
  "use strict";
  const { qs, qsa, on } = window.AK.dom;

  let untrap = null;

  const setOpen = (root, open, product) => {
    root.dataset.open = open ? "true" : "false";
    document.body.classList.toggle("u-no-scroll", open);
    const panel = qs(".drawer__panel", root);

    if (open) {
      if (product) render(root, product);
      if (panel) untrap = window.AK.focusTrap.trap(panel);
      const closeBtn = qs("[data-close='product']", root);
      if (closeBtn) closeBtn.focus();
    } else if (untrap) {
      untrap();
      untrap = null;
    }
  };

  const render = (root, product) => {
    const body = qs(".drawer__body", root);
    if (!body) return;

    let selectedSize = product.sizes[0] || null;
    let qty = 1;

    const renderContent = () => {
      body.innerHTML = "";

      const imgContainer = document.createElement("div");
      imgContainer.className = "product-detail__image image-fallback";

      const info = document.createElement("div");
      info.className = "product-detail__info";

      const name = document.createElement("h3");
      name.className = "product-detail__name";
      name.textContent = product.name;

      const price = document.createElement("div");
      price.className = "product-detail__price";
      price.textContent = window.AK.format.price(product.price);

      const desc = document.createElement("p");
      desc.className = "product-detail__desc";
      desc.textContent = product.description;

      const sizesWrap = document.createElement("div");
      sizesWrap.className = "product-detail__sizes";
      product.sizes.forEach((s) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "size-chip";
        btn.textContent = s;
        if (s === selectedSize) btn.classList.add("is-active");
        btn.addEventListener("click", () => {
          selectedSize = s;
          renderContent();
        });
        sizesWrap.appendChild(btn);
      });

      const qtyWrap = document.createElement("div");
      qtyWrap.className = "product-detail__qty";

      const dec = document.createElement("button");
      dec.type = "button";
      dec.setAttribute("aria-label", "Decrease quantity");
      dec.textContent = "−";
      dec.addEventListener("click", () => {
        if (qty > 1) {
          qty -= 1;
          renderContent();
        }
      });

      const qtyLabel = document.createElement("span");
      qtyLabel.textContent = String(qty);

      const inc = document.createElement("button");
      inc.type = "button";
      inc.setAttribute("aria-label", "Increase quantity");
      inc.textContent = "+";
      inc.addEventListener("click", () => {
        qty += 1;
        renderContent();
      });

      qtyWrap.appendChild(dec);
      qtyWrap.appendChild(qtyLabel);
      qtyWrap.appendChild(inc);

      const addBtn = document.createElement("button");
      addBtn.type = "button";
      addBtn.className = "btn";
      addBtn.textContent = "Add to cart";
      addBtn.addEventListener("click", () => {
        if (!selectedSize) return;
        window.AK.cart.add(product.id, selectedSize, qty);
        window.AK.ui.open("cart");
      });

      info.appendChild(name);
      info.appendChild(price);
      info.appendChild(desc);
      info.appendChild(sizesWrap);
      info.appendChild(qtyWrap);
      info.appendChild(addBtn);

      body.appendChild(imgContainer);
      body.appendChild(info);

      requestAnimationFrame(() => {
        window.AK.imageService.mount(imgContainer, product.imageKey, { width: 600 });
      });
    };

    renderContent();
  };

  const init = () => {
    const root = qs("[data-module='product-drawer']");
    if (!root) return;

    window.AK.events.on("product:open", (detail) => {
      const product = detail && detail.product;
      setOpen(root, true, product);
    });

    window.AK.events.on("product:close", () => setOpen(root, false));
    window.AK.events.on("ui:close-all", () => {
      if (root.dataset.open === "true") setOpen(root, false);
    });

    qsa("[data-close='product']", root).forEach((btn) => {
      on(btn, "click", () => setOpen(root, false));
    });

    const overlay = qs(".drawer__overlay", root);
    on(overlay, "click", () => setOpen(root, false));

    on(document, "keydown", (e) => {
      if (e.key === "Escape" && root.dataset.open === "true") setOpen(root, false);
    });
  };

  window.AK = window.AK || {};
  window.AK.modules = window.AK.modules || {};
  window.AK.modules.productDrawer = { init };
})();