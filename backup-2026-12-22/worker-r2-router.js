--24676a3c5adde41a7b2c33741a66380571ab999c5584cd56026cb3780cdb
Content-Disposition: form-data; name="worker.js"

// worker.mjs
var worker_default = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const hostname = url.hostname;
    const parts = hostname.split(".");
    const subdomain = parts[0];
    if (subdomain === "ngro" || subdomain === "www") {
      const obj = await env.PAGINAS.get("index.html");
      if (obj) {
        return new Response(obj.body, {
          headers: {
            "Content-Type": "text/html; charset=utf-8",
            "Cache-Control": "public, max-age=3600"
          }
        });
      }
      return new Response("Portal no configurado", { status: 404 });
    }
    const key = `${subdomain}.html`;
    try {
      const object = await env.PAGINAS.get(key);
      if (object === null) {
        return new Response("P\xE1gina no encontrada: " + key, {
          status: 404,
          headers: { "Content-Type": "text/plain" }
        });
      }
      let contentType = "text/html; charset=utf-8";
      if (key.endsWith(".css")) contentType = "text/css";
      if (key.endsWith(".js")) contentType = "application/javascript";
      if (key.endsWith(".json")) contentType = "application/json";
      if (key.endsWith(".png")) contentType = "image/png";
      if (key.endsWith(".jpg") || key.endsWith(".jpeg")) contentType = "image/jpeg";
      if (key.endsWith(".svg")) contentType = "image/svg+xml";
      return new Response(object.body, {
        headers: {
          "Content-Type": contentType,
          "Cache-Control": "public, max-age=3600",
          "Access-Control-Allow-Origin": "*"
        }
      });
    } catch (err) {
      return new Response("Error: " + err.message, { status: 500 });
    }
  }
};
export {
  worker_default as default
};
//# sourceMappingURL=worker.js.map
