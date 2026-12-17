export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    const pathname = new URL(request.url).pathname;

    let contentType;
    if (pathname.endsWith(".framework.js.br")) {
      contentType = "application/javascript";
    } else if (pathname.endsWith(".wasm.br")) {
      contentType = "application/wasm";
    } else if (pathname.endsWith(".data.br")) {
      contentType = "application/octet-stream";
    }

    if (!contentType || !response.ok) {
      return response;
    }

    const headers = new Headers(response.headers);
    headers.set("Content-Encoding", "br");
    headers.set("Content-Type", contentType);

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
      encodeBody: "manual"
    });
  }
};
