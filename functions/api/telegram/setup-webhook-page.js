export async function onRequestGet() {
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>CRICZONE Webhook Repair</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#0b1220;color:#eef3ff;font:16px system-ui,sans-serif;min-height:100vh;display:grid;place-items:center;padding:20px}
main{width:100%;max-width:460px;background:#141f33;border:1px solid #2b3b57;border-radius:18px;padding:24px;box-shadow:0 18px 55px #0006}
h1{font-size:23px;margin:0 0 8px}p{color:#aebbd0;line-height:1.5}
label{display:block;margin:20px 0 8px;font-weight:650}input{width:100%;padding:15px;border-radius:11px;border:1px solid #405575;background:#0b1424;color:white;font-size:16px}
button{width:100%;margin-top:16px;padding:15px;border:0;border-radius:11px;background:#27c28a;color:#06251a;font-size:16px;font-weight:750}
#result{white-space:pre-wrap;overflow-wrap:anywhere;margin-top:18px;padding:14px;border-radius:10px;background:#0b1424;color:#d9e7ff;display:none}
small{display:block;color:#93a5bf;margin-top:15px;line-height:1.45}
</style></head>
<body><main>
<h1>CRICZONE Telegram Repair</h1>
<p>Enter the exact <b>TELEGRAM_WEBHOOK_SECRET</b> saved in Cloudflare Production. This page never asks for your bot token.</p>
<form id="repair">
<label for="secret">Webhook secret</label>
<input id="secret" type="password" autocomplete="off" required placeholder="Paste Cloudflare secret">
<button id="go" type="submit">Repair Telegram Webhook</button>
</form>
<div id="result" role="status"></div>
<small>Keep this secret private. Do not share screenshots showing the secret.</small>
</main>
<script>
const form=document.getElementById('repair'),secret=document.getElementById('secret'),result=document.getElementById('result'),go=document.getElementById('go');
form.addEventListener('submit',async e=>{
 e.preventDefault();go.disabled=true;go.textContent='Repairing...';result.style.display='block';result.textContent='Contacting Telegram securely...';
 try{
  const r=await fetch('/api/telegram/setup-webhook',{method:'POST',headers:{'X-Webhook-Setup-Key':secret.value}});
  const data=await r.json();
  result.textContent=JSON.stringify(data,null,2);
  if(data.ok){result.textContent='SUCCESS — Telegram webhook configured.\\n\\n'+JSON.stringify(data,null,2);secret.value='';}
 }catch(err){result.textContent='Request failed: '+err.message;}
 finally{go.disabled=false;go.textContent='Repair Telegram Webhook';}
});
</script></body></html>`;
  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}
