const CODE_RE = /^[A-Za-z0-9-]{3,32}$/;
const LINK_TTL_MS = 12 * 60 * 60 * 1000;
export async function onRequest(context) {
  const {params,env,request}=context;
  const code=String(params.code || "");
  if (!CODE_RE.test(code) || !env.SHORT_URLS) return new Response("Short link not found.",{status:404,headers:{"Content-Type":"text/plain; charset=utf-8"}});
  const key="link:"+code;
  const raw=await env.SHORT_URLS.get(key);
  if (!raw) return new Response("This CRICZONE short link does not exist or may have been removed.",{status:404,headers:{"Content-Type":"text/plain; charset=utf-8","Cache-Control":"no-store"}});
  let record;
  try { record=JSON.parse(raw); } catch { return new Response("This short link is unavailable.",{status:410}); }
  if (!record || typeof record.url!=="string") return new Response("This short link is unavailable.",{status:410});
  const createdAt=Date.parse(record.createdAt || "");
  const expiresAt=createdAt+LINK_TTL_MS;
  if (!Number.isFinite(createdAt) || Date.now()>=expiresAt) {
    await env.SHORT_URLS.delete(key);
    return new Response("This CRICZONE short link has expired after 12 hours.",{status:410,headers:{"Content-Type":"text/plain; charset=utf-8","Cache-Control":"no-store"}});
  }
  let destination;
  try { destination=new URL(record.url); } catch { return new Response("This short link is unavailable.",{status:410}); }
  if (!["http:","https:"].includes(destination.protocol)) return new Response("This short link is unavailable.",{status:410});
  // KV analytics are eventually consistent; counts are approximate under concurrent traffic.
  record.clicks=(record.clicks || 0)+1;
  record.lastClickedAt=new Date().toISOString();
  const remainingSeconds=Math.ceil((expiresAt-Date.now())/1000);
  // Preserve the original 12-hour expiry when updating the click counter.
  if (remainingSeconds >= 60) {
    context.waitUntil(env.SHORT_URLS.put(key,JSON.stringify(record),{expirationTtl:remainingSeconds}));
  }
  return Response.redirect(destination.toString(),302);
}