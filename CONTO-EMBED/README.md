# CONTO EMBED

A static developer dashboard and JavaScript SDK for adding browser capabilities to websites.

## Files
- `index.html`, `style.css`, `app.js`: landing page, live permission demo and embed-code builder.
- `conto.js`: SDK hosted at the repository root.
- `embed/conto.js`: same SDK at the optional `/embed/` path for backwards compatibility.
- `api/worker.js`: optional Cloudflare Worker starter.
- `docs/permissions.md`: permission, iframe and security notes.

## GitHub Pages
1. Upload the contents of this ZIP into the root of `abdui2017/CONTO-EMBED`.
2. Ensure `index.html` is in the repository root.
3. In Settings → Pages, deploy `main` from `/(root)`.
4. The SDK is available at:
   `https://abdui2017.github.io/CONTO-EMBED/conto.js`
   and
   `https://abdui2017.github.io/CONTO-EMBED/embed/conto.js`

## Embed
Use the builder on the website to generate a complete HTML sample. It includes the required buttons and video element, and references the correct SDK URL.

## Important limitations
CONTO is a JavaScript SDK, not a replacement browser engine. The visitor's browser owns permission prompts and device access. It cannot silently enable camera, microphone or location, bypass prompts, or override same-origin/CORS rules. Websites may block iframe embedding using CSP `frame-ancestors` or `X-Frame-Options`.

`CONTO.apiRequest()` is ordinary browser `fetch()`. The remote API must permit your page's origin with CORS. Use a backend for secrets. Never put private API keys in frontend JavaScript.
