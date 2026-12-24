// Optional Cloudflare Worker starter.
// Set ALLOWED_HOSTS in wrangler.toml to exact hostnames you control or trust.
// Add authentication, rate limits and strict CORS before production use.
const ALLOWED_HOSTS = ["api.example.com"];

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders(request) });
    }
    const target = url.searchParams.get("url");
    if (!target) return new Response("Missing ?url=", { status: 400 });
    let remote;
    try { remote = new URL(target); } catch { return new Response("Invalid URL", { status: 400 }); }
    if (remote.protocol !== "https:" || !ALLOWED_HOSTS.includes(remote.hostname)) {
      return new Response("Destination not allowed", { status: 403 });
    }
    const upstream = await fetch(remote.toString(), { headers: { "Accept": "application/json" } });
    const headers = new Headers(upstream.headers);
    for (const [key, value] of Object.entries(corsHeaders(request))) headers.set(key, value);
    return new Response(upstream.body, { status: upstream.status, headers });
  }
};

function corsHeaders(request) {
  const origin = request.headers.get("Origin") || "";
  return {
    "Access-Control-Allow-Origin": origin,
    "Vary": "Origin",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  };
}
