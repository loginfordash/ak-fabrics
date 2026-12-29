# AK Fabrics — Architecture

Static site. HTML, CSS, vanilla JS. No build step, no framework, no bundler.

## Layers

- `styles/tokens` — design tokens exposed as CSS custom properties.
- `styles/base` — reset, typography, accessibility.
- `styles/layout` — container, grid, stack, cluster primitives.
- `styles/modules` — one file per UI module.
- `styles/pages` — page-specific overrides.
- `styles/utilities` — small utility layer plus the `.btn`.
- `data/*.js` — data as global objects. Works on `file://` with no fetch.
- `scripts/core` — event bus, storage, DOM helpers, formatters.
- `scripts/services` — image resolution.
- `scripts/utils` — lazy image, breakpoints.
- `scripts/modules` — one JS module per UI module.
- `scripts/main.js` — boots `AK.app.init()`.

## Module contract

Every module:

1. Lives inside a `[data-module="name"]` root element.
2. Exposes `window.AK.modules.<camelName> = { init }`.
3. Reads data from `AK_SITE`, `AK_CATEGORIES`, `AK_PRODUCTS`, `AK_IMAGES`.
4. Communicates via `AK.events.emit/on`.
5. Never touches another module's DOM.

## Boot sequence

1. Data scripts run, set `window.AK_*`.
2. Core scripts build `window.AK`.
3. Services and module scripts register on `window.AK.modules`.
4. `app.js` calls every module's `init()`.
5. `main.js` triggers `app.init()` on DOM ready.