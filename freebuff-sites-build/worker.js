// Every route has a pre-built HTML file, so a missing asset means a missing
// page. Answer those with the not-found page and a real 404 instead of the
// SPA fallback's 200.
export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    if (response.status !== 404) return response;

    const notFound = await env.ASSETS.fetch(new URL("/404.html", request.url));
    if (notFound.status !== 200) return response;

    const headers = new Headers(notFound.headers);
    headers.set("x-robots-tag", "noindex");

    return new Response(request.method === "HEAD" ? null : notFound.body, {
      status: 404,
      statusText: "Not Found",
      headers,
    });
  },
};
