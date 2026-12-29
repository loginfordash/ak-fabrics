(function () {
  "use strict";

  const buildMessage = () => {
    const items = window.AK.cart.items();
    if (!items.length) return null;

    const lines = items
      .map((item) => {
        const p = window.AK.catalog.byId(item.productId);
        if (!p) return "";
        return `• ${p.name} (${item.size}) × ${item.qty} — ${window.AK.format.price(p.price * item.qty)}`;
      })
      .filter(Boolean);

    return `${window.AK_HANDOFF.message}\n\n${lines.join("\n")}\n\nSubtotal: ${window.AK.format.price(window.AK.cart.subtotal())}`;
  };

  const whatsappUrl = () => {
    const msg = buildMessage();
    if (!msg) return null;
    return `https://wa.me/${window.AK_HANDOFF.whatsapp}?text=${encodeURIComponent(msg)}`;
  };

  const emailUrl = () => {
    const msg = buildMessage();
    if (!msg) return null;
    const subject = encodeURIComponent("Order from AK Fabrics");
    const body = encodeURIComponent(msg);
    return `mailto:${window.AK_HANDOFF.email}?subject=${subject}&body=${body}`;
  };

  window.AK = window.AK || {};
  window.AK.orderHandoff = { whatsappUrl, emailUrl };
})();