const CODE_RE = /^[A-Za-z0-9-]{3,32}$/;
const RESERVED = new Set(["api","short","s","admin","assets","favicon"]);
const LINK_TTL_SECONDS = 12 * 60 * 60;
const LINK_TTL_MS = LINK_TTL_SECONDS * 1000;
function isExpired(record) {
  const created = Date.parse(record && record.createdAt);
  return !Number.isFinite(created) || Date.now() >= created + LINK_TTL_MS;
}
const json = (data, status = 200, headers = {}) => new Response(JSON.stringify(data), {
  status, headers: {"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store",...headers}
});
const validUrl = (value) => {
  try { const u = new URL(value); return ["http:","https:"].includes(u.protocol) && !u.username && !u.password; }
  catch { return false; }
};

export async function onRequest(context) {
  const {request, env} = context;
  if (!env.SHORT_URLS) return json({error:"Short URL storage is not configured. Add the SHORT_URLS KV binding in Cloudflare Pages."}, 503);
  if (request.method === "POST") {
    let body;
    try { body = await request.json(); } catch { return json({error:"Invalid JSON request."},400); }
    const destination = typeof body.url === "string" ? body.url.trim() : "";
    const custom = typeof body.customCode === "string" ? body.customCode.trim() : "";
    if (!validUrl(destination) || destination.length > 2048) return json({error:"Enter a valid HTTP or HTTPS destination URL (maximum 2048 characters)."},400);
    if (custom && (!CODE_RE.test(custom) || RESERVED.has(custom.toLowerCase()))) return json({error:"Alias must be 3–32 letters, numbers or hyphens and cannot be a reserved word."},400);

    // Lightweight per-IP creation limit to reduce automated abuse.
    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    const bucket = "rate:" + await hash(ip);
    const now = Date.now();
    let rate = {};
    try { rate = await env.SHORT_URLS.get(bucket,"json") || {}; } catch {}
    if ((rate.count || 0) >= 20 && now - (rate.started || 0) < 3600000) return json({error:"Creation limit reached. Please try again in an hour."},429);
    if (!rate.started || now - rate.started >= 3600000) rate = {started:now,count:0};
    rate.count++;
    await env.SHORT_URLS.put(bucket,JSON.stringify(rate),{expirationTtl:3600});

    let code = custom;
    if (!code) {
      for (let i=0;i<5;i++) {
        code = randomCode(7);
        if (!await env.SHORT_URLS.get("link:"+code)) break;
        code = "";
      }
      if (!code) return json({error:"Could not reserve a unique short code. Please retry."},503);
    } else if (await env.SHORT_URLS.get("link:"+code)) {
      return json({error:"That custom alias is already taken. Try another one."},409);
    }
    const record = {url:destination,createdAt:new Date().toISOString(),clicks:0};
    await env.SHORT_URLS.put("link:"+code,JSON.stringify(record),{expirationTtl:LINK_TTL_SECONDS});
    const base = new URL(request.url).origin;
    return json({code,shortUrl:base+"/s/"+encodeURIComponent(code),destination:destination,createdAt:record.createdAt},201);
  }
  if (request.method === "GET") {
    const code = (new URL(request.url).searchParams.get("code") || "").trim();
    if (!CODE_RE.test(code)) return json({error:"Provide a valid short code."},400);
    const raw = await env.SHORT_URLS.get("link:"+code);
    if (!raw) return json({error:"Short link not found."},404);
    const record = JSON.parse(raw);
    if (isExpired(record)) {
      await env.SHORT_URLS.delete("link:"+code);
      return json({error:"This short link has expired after 12 hours."},404);
    }
    return json({code,clicks:record.clicks || 0,createdAt:record.createdAt,expiresAt:new Date(Date.parse(record.createdAt)+LINK_TTL_MS).toISOString(),destination:record.url});
  }
  return json({error:"Method not allowed."},405,{Allow:"GET, POST"});
}
function randomCode(length) {
  const chars="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  const bytes=new Uint8Array(length); crypto.getRandomValues(bytes);
  return Array.from(bytes,b=>chars[b%chars.length]).join("");
}
async function hash(value) {
  const bytes=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(value));
  return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,"0")).join("");
}