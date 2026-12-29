# Module Contract

Each module:

1. Has a single root element `<section data-module="name">` (or `<div>`, `<nav>`, `<header>`, `<footer>`).
2. Registers as `window.AK.modules.<camelName> = { init }`.
3. Reads data from global `AK_*` objects.
4. Emits through `AK.events.emit(name, detail)`.
5. Listens through `AK.events.on(name, handler)`.
6. Never queries DOM outside its own root.

## Events (Phase 1)

- `mobile-nav:open`
- `cart:open`
- `cart:close`
- `product:open`
- `product:close`
- `search:open`
- `image:load`
- `image:error`