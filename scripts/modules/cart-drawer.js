(function () {
  "use strict";
  const { qs, qsa, on, create } = window.AK.dom;

  let untrap = null;

  const setOpen = (root, open) => {
    root.dataset.open = open ? "true" : "false";
    document.body.classList.toggle("u-no-scroll", open);
    const panel = qs(".drawer__panel", root);

    if (open) {
      render(root);
      if (panel) untrap = window.AK.focusTrap.trap(panel);
      const closeBtn = qs("[data-close='cart']", root);
      if (closeBtn) closeBtn.focus();
    } else if (untrap) {
      untrap();
      untrap = null;
    }
  };

  const buildItem = (item, index) => {
    const product = window.AK.catalog.byId(item.productId);
    if (!product) return null;

    const imgContainer = create("div", {
      class: "cart-item__image image-fallback",
      dataset: { imageKey: product.imageKey }
    });

    const info = create("div", { class: "cart-item__info" }, [
      create("div", { class: "cart-item__name" }, [product.name]),
      create("div", { class: "cart-item__meta" }, [`Size ${item.size}`]),
      create("div", { class: "cart-item__price" }, [window.AK.format.price(product.price * item.qty)])
    ]);

    const qtyWrap = document.createElement("div");
    qtyWrap.className = "cart-item__qty";

    const dec = document.createElement("button");
    dec.type = "button";
    dec.setAttribute("aria-label", "Decrease quantity");
    dec.textContent = "−";
    dec.addEventListener("click", () => window.AK.cart.updateQty(index, item.qty - 1));

    const qtyLabel = document.createElement("span");
    qtyLabel.textContent = String(item.qty);

    const inc = document.createElement("button");
    inc.type = "button";
    inc.setAttribute("aria-label", "Increase quantity");
    inc.textContent = "+";
    inc.addEventListener("click", () => window.AK.cart.updateQty(index, item.qty + 1));

    qtyWrap.appendChild(dec);
    qtyWrap.appendChild(qtyLabel);
    qtyWrap.appendChild(inc);

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "cart-item__remove";
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", () => window.AK.cart.remove(index));

    info.appendChild(qtyWrap);
    info.appendChild(removeBtn);

    const li = create("li", { class: "cart-item" }, [imgContainer, info]);

    requestAnimationFrame(() => {
      window.AK.imageService.mount(imgContainer, product.imageKey, { width: 200 });
    });

    return li;
  };

  const render = (root) => {
    const panel = qs(".drawer__panel", root);
    const body = qs(".drawer__body", root);
    if (!body || !panel) return;

    let footer = qs(".drawer__footer", root);
    if (!footer) {
      footer = document.createElement("div");
      footer.className = "drawer__footer";
      panel.appendChild(footer);
    }

    const items = window.AK.cart.items();

    if (!items.length) {
      body.innerHTML = '<div class="empty-state"><div class="empty-state__title">Your cart is empty.</div><p class="empty-state__text">Add a piece from the shop to begin.</p></div>';
      footer.innerHTML = "";
      return;
    }

    body.innerHTML = "";

    const list = document.createElement("ul");
    list.className = "cart-items";

    items.forEach((item, index) => {
      const li = buildItem(item, index);
      if (li) list.appendChild(li);
    });

    body.appendChild(list);

    footer.innerHTML = "";

    const subtotalRow = document.createElement("div");
    subtotalRow.className = "cart-summary";
    const subtotalLabel = document.createElement("span");
    subtotalLabel.textContent = "Subtotal";
    const subtotalValue = document.createElement("span");
    subtotalValue.textContent = window.AK.format.price(window.AK.cart.subtotal());
    subtotalRow.appendChild(subtotalLabel);
    subtotalRow.appendChild(subtotalValue);

    const actions = document.createElement("div");
    actions.className = "cart-actions";

    const waUrl = window.AK.orderHandoff.whatsappUrl();
    const emailUrl = window.AK.orderHandoff.emailUrl();

    if (waUrl) {
      const wa = document.createElement("a");
      wa.href = waUrl;
      wa.target = "_blank";
      wa.rel = "noopener";
      wa.className = "btn";
      wa.textContent = "Order via WhatsApp";
      actions.appendChild(wa);
    }

    if (emailUrl) {
      const em = document.createElement("a");
      em.href = emailUrl;
      em.className = "btn btn--secondary";
      em.textContent = "Order via Email";
      actions.appendChild(em);
    }

    footer.appendChild(subtotalRow);
    footer.appendChild(actions);
  };

  const init = () => {
    const root = qs("[data-module='cart-drawer']");
    if (!root) return;

    window.AK.events.on("cart:open", () => setOpen(root, true));
    window.AK.events.on("cart:close", () => setOpen(root, false));
    window.AK.events.on("ui:close-all", () => {
      if (root.dataset.open === "true") setOpen(root, false);
    });

    window.AK.events.on("cart:updated", () => {
      if (root.dataset.open === "true") render(root);
    });

    qsa("[data-close='cart']", root).forEach((btn) => {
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
  window.AK.modules.cartDrawer = { init };
})();