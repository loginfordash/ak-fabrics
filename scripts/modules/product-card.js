(function () {
  "use strict";
  const { create } = window.AK.dom;

  const build = (product) => {
    const imgContainer = create("div", {
      class: "product-card__image image-fallback",
      dataset: { imageKey: product.imageKey, imageWidth: "600" }
    });

    const body = create("div", { class: "product-card__body" }, [
      create("div", { class: "product-card__name" }, [product.name]),
      create("div", { class: "product-card__price" }, [window.AK.format.price(product.price)])
    ]);

    const card = create("article", {
      class: "product-card",
      tabindex: "0",
      role: "button",
      "aria-label": `View ${product.name}`,
      dataset: { productId: product.id }
    }, [imgContainer, body]);

    const open = () => window.AK.ui.open("product", { product });

    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });

    return card;
  };

  window.AK = window.AK || {};
  window.AK.productCard = { build };
})();