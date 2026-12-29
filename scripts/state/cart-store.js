(function () {
  "use strict";

  const KEY = "ak-cart";
  let items = [];

  const load = () => {
    const saved = window.AK.storage.get(KEY, []);
    items = Array.isArray(saved) ? saved : [];
  };

  const save = () => {
    window.AK.storage.set(KEY, items);
  };

  const emit = () => {
    window.AK.events.emit("cart:updated", { items: items.slice() });
  };

  const add = (productId, size, qty) => {
    const amount = typeof qty === "number" && qty > 0 ? qty : 1;
    const existing = items.find((i) => i.productId === productId && i.size === size);
    if (existing) existing.qty += amount;
    else items.push({ productId, size, qty: amount });
    save();
    emit();
  };

  const updateQty = (index, qty) => {
    if (qty <= 0) items.splice(index, 1);
    else if (items[index]) items[index].qty = qty;
    save();
    emit();
  };

  const remove = (index) => {
    items.splice(index, 1);
    save();
    emit();
  };

  const clear = () => {
    items = [];
    save();
    emit();
  };

  const count = () => items.reduce((sum, i) => sum + i.qty, 0);

  const subtotal = () => {
    return items.reduce((sum, i) => {
      const p = window.AK.catalog.byId(i.productId);
      return sum + (p ? p.price * i.qty : 0);
    }, 0);
  };

  load();

  window.AK = window.AK || {};
  window.AK.cart = {
    add,
    updateQty,
    remove,
    clear,
    count,
    subtotal,
    items: () => items.slice()
  };
})();