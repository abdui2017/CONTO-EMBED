# CONTO EMBED permissions and browser limitations

- Camera and microphone require HTTPS (or localhost), a user action, browser support and visitor permission.
- Geolocation requires HTTPS (or localhost) and visitor permission.
- Notifications require browser support and permission. Some browsers restrict notification prompts to top-level contexts.
- Screen sharing requires HTTPS (or localhost), browser support and a user gesture; the visitor chooses what to share.
- Embedded cross-origin frames may need `allow="camera; microphone; geolocation; display-capture"` and suitable Permissions-Policy headers from the host page.
- A script cannot bypass the browser's same-origin policy, CORS, CSP, X-Frame-Options or site login protections.
- A JavaScript SDK cannot become a full browser engine or make every website embeddable.
