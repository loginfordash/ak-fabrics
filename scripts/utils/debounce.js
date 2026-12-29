(function () {
  "use strict";

  const debounce = (fn, wait = 200) => {
    let t;
    return (...args) => {
      clearTimeout(t);
      t = setTimeout(() => fn(...args), wait);
    };
  };

  window.AK = window.AK || {};
  window.AK.debounce = debounce;
})();