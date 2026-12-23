// Northgate Global root router (ngro.store)
// Root/www: serve the Northgate Global pilot from R2 prefix "northgate/".
// Other subdomains: legacy behavior unchanged until the layered shutdown
// (Pages + DNS + R2) is executed. Backup: bucket paginas-backup-2026-12-22,
// GitHub branch backup-2026-12-22.
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
};
function contentType(key) {
  for (const [ext, type] of Object.entries(TYPES)) if (key.endsWith(ext)) return type;
  return "application/octet-stream";
}
async function serve(env, key, status = 200) {
  const obj = await env.PAGINAS.get(key);
  if (!obj) return null;
  return new Response(obj.body, {
    status,
    headers: {
      "Content-Type": contentType(key),
      "Cache-Control": "public, max-age=300",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
    },
  });
}
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const hostname = url.hostname.toLowerCase();
    if (hostname === "www.ngro.store") {
      url.hostname = "ngro.store";
      return Response.redirect(url.toString(), 301);
    }
    if (hostname === "ngro.store") {
      let path = decodeURIComponent(url.pathname);
      if (path === "/") path = "/index.html";
      else if (path.endsWith("/")) path += "index.html";
      else if (!path.includes(".")) {
        url.pathname = path + "/";
        return Response.redirect(url.toString(), 301);
      }
      const res = await serve(env, "northgate" + path);
      if (res) return res;
      const notFound = await serve(env, "northgate/404.html", 404);
      return notFound || new Response("Not found", { status: 404 });
    }
    // Legacy subdomains (unchanged until layered shutdown).
    const subdomain = hostname.split(".")[0];
    const res = await serve(env, `${subdomain}.html`);
    if (res) return res;
    return new Response("Página no encontrada: " + subdomain + ".html", {
      status: 404,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  },
};
