(function () {
  "use strict";

  const buildUrl = (entry, width) => {
    const params = new URLSearchParams(entry.params || "");
    if (width) params.set("w", String(width));
    return `${entry.url}?${params.toString()}`;
  };

  const buildImg = (entry, options = {}) => {
    const img = document.createElement("img");
    img.src = buildUrl(entry, options.width);
    img.alt = entry.alt || "";
    img.loading = options.loading || "lazy";
    img.decoding = "async";
    if (entry.cors) img.crossOrigin = entry.cors;
    return img;
  };

  const mount = (container, key, options = {}) => {
    const entry = (window.AK_IMAGES || {})[key];
    if (!entry) return null;

    if (entry.fallback && !container.style.background) {
      container.style.background = entry.fallback;
    }

    const img = buildImg(entry, options);

    img.addEventListener("error", () => {
      container.dataset.state = "error";
      container.dataset.alt = entry.alt || "";
      img.remove();
      window.AK.events.emit("image:error", { key });
    });

    img.addEventListener("load", () => {
      container.dataset.state = "loaded";
      window.AK.events.emit("image:load", { key });
    });

    container.appendChild(img);
    return img;
  };

  window.AK = window.AK || {};
  window.AK.imageService = { buildUrl, buildImg, mount };
})();