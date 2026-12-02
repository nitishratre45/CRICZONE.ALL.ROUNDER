# CRICZONE — IPL 2027 Live (folder ac)

Static IPL 2027 livestream page plus a self-hosted RTMP-to-HLS ingest setup for OBS.

## 1. Start the streaming server

Use a VPS/server with Docker and a public IP or domain. Cloudflare Pages/GitHub Pages cannot receive RTMP ingest.

Run from this folder on the VPS:

    docker compose up -d
    docker compose logs -f mediamtx

Allow TCP 1935 for OBS ingest and 8888 for initial HLS testing. In production, put HLS behind an HTTPS reverse proxy and apply firewall rules.

## 2. Configure OBS

OBS → Settings → Stream:
- Service: Custom
- Server: rtmp://YOUR-SERVER-IP:1935
- Stream Key: ipl2027

Click Start Streaming. The HLS path will be /ipl2027/index.m3u8.

Suggested starting OBS settings: 1280×720, 30 FPS, H.264 video, AAC audio, CBR 3500–4500 Kbps, keyframe interval 2 seconds. Tune to your upload speed and server capacity.

## 3. Configure website playback

Initial test URL: http://YOUR-SERVER-IP:8888/ipl2027/index.m3u8

For public production, configure HTTPS on a domain using Nginx/Caddy or another reverse proxy. Then edit config.js:

    window.CRICZONE_CONFIG = {
      hlsUrl: "https://stream.example.com/ipl2027/index.m3u8",
      telegramUrl: "https://t.me/YOUR_CHANNEL",
      retryIntervalMs: 10000
    };

Chrome/Edge/Firefox use hls.js; Safari uses native HLS. Browsers cannot play RTMP directly, so MediaMTX converts OBS RTMP into HLS.

## 4. Deploy the website

Deploy as a static site with the publish/root directory set to repository folder ac. No build command is needed. If the entire repository is already deployed at its root, open /ac/.

## 5. Security checklist

- The example stream key/path ipl2027 is only a placeholder. Use a long, unique path and rotate it if exposed.
- Never put server passwords, private keys or admin credentials in config.js or browser JavaScript.
- Serve HLS over HTTPS to avoid mixed-content blocking on an HTTPS website.
- Restrict RTMP port 1935 to trusted publisher IPs where practical; add ingest authentication before public production.
- Add TLS, firewall rules, monitoring and capacity planning before a large audience event.
- HLS has a few seconds of delay depending on settings and network.

## Files

- index.html — responsive live page
- style.css — charcoal and gold theme
- app.js — HLS playback, live status and retry
- config.js — public playback URL and Telegram link
- docker-compose.yml and mediamtx.yml — RTMP-to-HLS server
