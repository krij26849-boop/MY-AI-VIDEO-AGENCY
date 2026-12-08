
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/") {
      return new Response(`
        <!DOCTYPE html>
        <html lang="hi">
        <head>
          <meta name="viewport" content="width=device-width, initial-scale=1">
          <title>My AI Video Agency</title>
          <style>
            body {
              background:#101827;
              color:white;
              font-family:Arial;
              padding:20px;
            }
            .card {
              background:#1e293b;
              padding:18px;
              margin:12px 0;
              border-radius:12px;
            }
            button {
              background:#16a34a;
              color:white;
              padding:15px;
              border:0;
              border-radius:10px;
              width:100%;
              font-size:17px;
            }
          </style>
        </head>
        <body>
          <h2>🎬 My AI Video Agency</h2>
          <p>Autonomous Cartoon Video Studio</p>
          <div class="card">📹 Daily Target: 3 Videos</div>
          <div class="card">⏱️ Video Length: 45 Seconds</div>
          <div class="card">🎨 Style: 2D Funny Cartoon</div>
          <div class="card">🤖 AI Agents: Ready for setup</div>
          <button onclick="alert('Agency dashboard is running!')">
            Start Agency
          </button>
          <p>Video publishing requires your approval.</p>
        </body>
        </html>
      `, {
        headers: { "Content-Type": "text/html; charset=UTF-8" }
      });
    }

    if (url.pathname === "/health") {
      return Response.json({
        status: "online",
        agency: "My AI Video Agency"
      });
    }

    return Response.json({ error: "Not found" }, { status: 404 });
  }
};
