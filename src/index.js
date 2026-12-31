export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      return Response.json({
        status: "online",
        assistant: "NEX",
        project: "NYX JARVIS",
        version: "1.0"
      });
    }

    return new Response(
      "NEX JARVIS - Cerebro en construccion",
      {
        headers: {
          "Content-Type": "text/plain; charset=utf-8"
        }
      }
    );
  }
};
