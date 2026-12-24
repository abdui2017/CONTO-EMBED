# CONTO EMBED

A static developer dashboard and JavaScript SDK for adding browser capability helpers to websites.

## Included
- `index.html`, `style.css`, `app.js`: responsive dashboard and embed-code builder.
- `embed/conto.js`: browser SDK for camera, microphone, geolocation, notifications, screen sharing, permission status and `fetch`.
- `api/worker.js`: optional Cloudflare Worker starter for allowlisted HTTPS API requests.
- `docs/permissions.md`: permission, iframe and security notes.

## Publish with GitHub Pages
1. Create a GitHub repository named `CONTO-EMBED`.
2. Upload the contents of this ZIP so `index.html` is at the repository root.
3. Open **Settings → Pages**.
4. Select **Deploy from a branch**, choose `main` and `/ (root)`, then save.
5. Wait for GitHub Pages to publish the HTTPS URL.

The embed builder uses a placeholder SDK URL. Replace `https://YOUR-SITE.example/embed/conto.js` with your real hosted SDK URL. For a repository at `https://USERNAME.github.io/CONTO-EMBED/`, use `https://USERNAME.github.io/CONTO-EMBED/embed/conto.js`.

## Embed example
```html
<script src="https://YOUR-SITE.example/embed/conto.js"></script>
<button id="camera">Enable camera</button>
<video id="camera-preview" autoplay playsinline muted></video>
<script>
document.querySelector('#camera').addEventListener('click', async () => {
  try {
    const stream = await CONTO.requestCamera();
    document.querySelector('#camera-preview').srcObject = stream;
  } catch (error) { console.error(error); }
});
</script>
```
Other methods: `CONTO.requestMicrophone()`, `CONTO.getLocation()`, `CONTO.requestNotifications()`, `CONTO.shareScreen()`. Stop media tracks with `CONTO.stopStream(stream)`.

## Important limitations
CONTO EMBED is a browser SDK, not a replacement browser engine. The visitor's browser owns permission prompts and device access. It cannot silently enable camera, microphone or location, bypass prompts, or make unsupported APIs available. Most device APIs require HTTPS or localhost.

A website generally cannot force another site to load inside an iframe: the destination may block embedding using CSP `frame-ancestors` or `X-Frame-Options`. This project does not bypass those protections.

`CONTO.apiRequest()` is ordinary browser `fetch()`. The remote API must permit your page's origin with CORS. Use a backend for secrets.

## Optional Cloudflare Worker
The Worker is a starter, not an unrestricted public proxy. Set exact allowed hostnames in `wrangler.toml`, then deploy using Wrangler:
```sh
npm install -g wrangler
wrangler login
wrangler deploy
```
Before production, set exact CORS origins, add authentication and rate limits, keep the host allowlist narrow, and store secrets in Worker environment secrets (never frontend JavaScript).
