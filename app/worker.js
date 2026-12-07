// Serves the built app (dist/) and keeps www.implicit.sh as the canonical host.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.protocol === "http:") {
      url.protocol = "https:";
      return Response.redirect(url.toString(), 308);
    }
    if (url.hostname === "implicit.sh") {
      url.hostname = "www.implicit.sh";
      return Response.redirect(url.toString(), 307);
    }
    return env.ASSETS.fetch(request);
  },
};
