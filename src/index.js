
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Dashboard
    if (request.method === "GET" && url.pathname === "/") {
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
          </style>
        </head>
        <body>
          <h2>🎬 My AI Video Agency</h2>
          <p>Autonomous Cartoon Video Studio</p>
          <div class="card">📹 Daily Target: 3 Videos</div>
          <div class="card">⏱️ Video Length: 45 Seconds</div>
          <div class="card">🎨 Style: 2D Funny Cartoon</div>
          <div class="card">🤖 Telegram Bot: Connected in setup</div>
          <p>Video publishing requires your approval.</p>
        </body>
        </html>
      `, {
        headers: {
          "Content-Type": "text/html; charset=UTF-8"
        }
      });
    }

    // Health check
    if (url.pathname === "/health") {
      return Response.json({
        status: "online",
        agency: "My AI Video Agency"
      });
    }

    // Telegram webhook
    if (request.method === "POST" &&
        url.pathname === "/telegram-webhook") {

      const update = await request.json();
      const message = update.message;

      if (message?.text && message.chat?.id) {
        const chatId = message.chat.id;
        let reply = "नमस्ते! My AI Video Agency में आपका स्वागत है।";

        if (message.text === "/start") {
          reply = "🎬 आपका AI Video Agency Bot चालू है! जल्द ही वीडियो बनाने की सुविधाएँ जुड़ेंगी।";
        }

       
const telegramResponse = await fetch(
  `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`,
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      chat_id: chatId,
      text: reply
    })
  }
);

const telegramResult = await telegramResponse.text();

console.log(
  "Telegram API Status:",
  telegramResponse.status,
  telegramResult
);

      }

      return Response.json({ ok: true });
    }

    return Response.json({ error: "Not found" }, { status: 404 });
  }
};
