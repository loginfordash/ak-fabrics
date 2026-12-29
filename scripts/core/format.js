(function () {
  "use strict";

  const price = (value) => {
    try {
      return new Intl.NumberFormat("en-PK", {
        style: "currency",
        currency: "PKR",
        maximumFractionDigits: 0
      }).format(value);
    } catch {
      return `PKR ${value}`;
    }
  };

  window.AK = window.AK || {};
  window.AK.format = { price };
})();