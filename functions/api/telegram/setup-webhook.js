const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  }
});

export async function onRequestPost({ request, env }) {
  const secret = env.TELEGRAM_WEBHOOK_SECRET;
  const botToken = env.BOT_TOKEN;

  if (!secret || !botToken) {
    return json({
      ok: false,
      error: "Missing BOT_TOKEN or TELEGRAM_WEBHOOK_SECRET production secret."
    }, 503);
  }

  // Protect this one-time setup endpoint with the same secret stored in Cloudflare.
  // Never log or return the secret or bot token.
  const suppliedSecret = request.headers.get("X-Webhook-Setup-Key");
  if (!suppliedSecret || suppliedSecret !== secret) {
    return json({ ok: false, error: "Unauthorized setup request." }, 401);
  }

  const webhookUrl = new URL("/api/telegram/webhook", request.url).toString();
  const allowedUpdates = [
    "message",
    "callback_query",
    "chat_member",
    "chat_join_request"
  ];

  try {
    const setResponse = await fetch(`https://api.telegram.org/bot${botToken}/setWebhook`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        url: webhookUrl,
        secret_token: secret,
        allowed_updates: allowedUpdates,
        drop_pending_updates: false,
        max_connections: 40
      })
    });

    const setResult = await setResponse.json();
    if (!setResponse.ok || !setResult.ok) {
      console.error("Telegram setWebhook failed", {
        status: setResponse.status,
        description: setResult?.description
      });
      return json({
        ok: false,
        error: "Telegram rejected setWebhook.",
        telegram_description: setResult?.description || "Unknown Telegram API error."
      }, 502);
    }

    const infoResponse = await fetch(`https://api.telegram.org/bot${botToken}/getWebhookInfo`);
    const infoResult = await infoResponse.json();
    if (!infoResponse.ok || !infoResult.ok) {
      return json({
        ok: true,
        webhook_configured: true,
        verification: "Could not read webhook info."
      });
    }

    const info = infoResult.result || {};
    return json({
      ok: true,
      webhook_configured: true,
      url: info.url,
      pending_update_count: info.pending_update_count,
      last_error_date: info.last_error_date || null,
      last_error_message: info.last_error_message || null,
      allowed_updates: info.allowed_updates || allowedUpdates,
      drop_pending_updates: false
    });
  } catch (error) {
    console.error("Telegram webhook setup failed", error);
    return json({ ok: false, error: "Webhook setup request failed." }, 502);
  }
}

export async function onRequestGet() {
  return json({
    ok: true,
    service: "CRICZONE Telegram webhook setup",
    method: "POST required"
  });
}
