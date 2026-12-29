# Remote Image & CORS Policy

- All images load from `images.unsplash.com` (CORS-open CDN).
- Standard `<img>` display does not require CORS. `crossOrigin="anonymous"` is set for future flexibility.
- No JS byte-fetching of images. No canvas pixel reads.
- Every image entry in `data/image-manifest.js` records: url, params, alt, credit, license, aspect ratio, fallback color, cors mode, module.
- On load error, the container keeps its fallback color and shows the alt text.
- Explicit aspect ratios on containers prevent layout shift.
- Preconnect to `images.unsplash.com`, `fonts.googleapis.com`, `fonts.gstatic.com`.