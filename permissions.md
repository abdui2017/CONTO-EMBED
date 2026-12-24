# Permissions, iframes and browser security

## Permission ownership
Permissions are enforced by the visitor's browser, generally for the embedding page's origin. CONTO can call web APIs and report outcomes; it cannot grant permission itself or independently persist browser permission decisions.

## Secure contexts
Camera, microphone, geolocation and screen capture generally require HTTPS or localhost.

## Iframes
If your CONTO-enabled app is inside an iframe, the top-level site may need to delegate features:
```html
<iframe src="https://your-app.example" allow="camera; microphone; geolocation; display-capture"></iframe>
```
The server's Permissions-Policy header must also permit the feature. The browser still asks the visitor. An iframe cannot override a restrictive top-level policy.

## Notifications
Notifications are associated with an origin and browser permission. Support and behavior vary, especially on mobile. Ask after a clear user gesture and provide an in-page fallback.

## Cross-origin API calls
The SDK API helper is ordinary `fetch()`. The remote API must allow the page's origin using CORS. Use a backend for secrets. Protect the optional Worker relay with authentication, rate limits, strict CORS and a narrow outbound host allowlist.
