# CRICZONE Short URL

A lightweight short-link service for the CRICZONE Cloudflare Pages site.

## Features
- Random short codes and custom aliases
- HTTP/HTTPS destination validation
- Redirects at `/s/:code`
- Click counter endpoint
- QR code generation and download in the UI
- Responsive CRICZONE-themed interface
- Basic per-IP creation throttling

## Required Cloudflare setup

This project uses Cloudflare Pages Functions and a KV namespace.

1. In Cloudflare Dashboard, open **Workers & Pages → your CRICZONE Pages project → Settings → Bindings**.
2. Add a **KV namespace binding** with the variable name **`SHORT_URLS`**.
3. Create a KV namespace (for example, `criczone-short-urls`) and select it for the binding.
4. Deploy the repository to Cloudflare Pages.

The binding name is case-sensitive. The Pages Functions live in the repository-root `functions/` directory; the UI lives in `short/`.

## Routes
- `/short/` — short-link generator
- `/api/short` — POST to create a link; GET with `?code=abc123` to read basic stats
- `/s/abc123` — redirect to the saved destination

### Create request
```http
POST /api/short
Content-Type: application/json

{"url":"https://example.com/a/long/path","customCode":"my-link"}
```

Omit `customCode` to generate a random code.

### Stats request
```http
GET /api/short?code=my-link
```

## Notes
- Click counts are approximate because Cloudflare KV is eventually consistent and concurrent updates can overwrite one another.
- QR images are fetched from QRServer when the result is displayed.
- The creation endpoint is public and includes basic per-IP throttling, not a full anti-abuse or moderation system. For a public high-traffic launch, add CAPTCHA/Turnstile and stronger abuse controls.
- Configure the KV binding before expecting create and redirect routes to work. Without it, the API intentionally returns a setup error.
