(function () {
  "use strict";

  const params = new URLSearchParams(window.location.search);

  const state = {
    category: params.get("category") || null,
    size: null,
    sort: "newest",
    query: ""
  };

  const get = () => ({ ...state });

  const set = (partial) => {
    Object.assign(state, partial);
    window.AK.events.emit("filter:changed", get());
  };

  const reset = () => {
    state.category = null;
    state.size = null;
    state.sort = "newest";
    state.query = "";
    window.AK.events.emit("filter:changed", get());
  };

  window.AK = window.AK || {};
  window.AK.filters = { get, set, reset };
})();