(function () {
  "use strict";

  const open = (name, detail) => {
    window.AK.events.emit("ui:close-all");
    window.AK.events.emit(`${name}:open`, detail);
  };

  const close = (name) => {
    window.AK.events.emit(`${name}:close`);
  };

  window.AK = window.AK || {};
  window.AK.ui = { open, close };
})();