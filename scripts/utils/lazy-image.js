(function () {
  "use strict";

  const init = () => {
    const nodes = document.querySelectorAll("[data-image-key]");
    if (!nodes.length) return;

    const observer = "IntersectionObserver" in window
      ? new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            window.AK.imageService.mount(el, el.dataset.imageKey, {
              width: el.dataset.imageWidth ? Number(el.dataset.imageWidth) : undefined
            });
            observer.unobserve(el);
          });
        }, { rootMargin: "200px 0px" })
      : null;

    nodes.forEach((el) => {
      if (el.dataset.loaded === "true") return;
      el.dataset.loaded = "true";
      if (observer) observer.observe(el);
      else window.AK.imageService.mount(el, el.dataset.imageKey);
    });
  };

  window.AK = window.AK || {};
  window.AK.lazyImage = { init };
})();