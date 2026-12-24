interface Env {
  SOURCE_SHA: string;
}

// The one route answers the estate stamp; everything else is 404.
export default {
  fetch(request: Request, env: Env): Response {
    if (request.method !== "GET" || new URL(request.url).pathname !== "/stamp") {
      return new Response("Not Found", { status: 404 });
    }

    return Response.json({
      estate: "test",
      project: "proof-site",
      tier: "dev",
      source_sha: env.SOURCE_SHA,
    });
  },
};
