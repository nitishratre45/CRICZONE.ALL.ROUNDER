# CRICZONE Short URL

A lightweight short-link service for the CRICZONE Cloudflare Pages site.

## Features
- Random short codes and custom aliases
- HTTP/HTTPS destination validation
- Redirects at `/s/:code`
- Click counter endpoint
- Automatic 12-hour link expiry (KV TTL; expired links return 404/410)
- QR code generation and download in the UI
- Responsive CRICZONE-themed interface
- Basic per-IP creation throttling

## Cloudflare deployment

The production Pages project `criczone` is connected to this repository and has the KV binding configured:

- Binding variable: `SHORT_URLS`
- KV namespace: `criczone-short-urls`
- Binding is configured for production and preview environments.

If setting up another Pages environment, create a KV namespace and add it under **Settings → Bindings** using the exact variable name `SHORT_URLS`, then redeploy.

The Pages Functions live in the repository-root `functions/` directory; the generator UI lives in `short/`.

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
- Every short link expires 12 hours after creation. Cloudflare KV TTL removes the stored key automatically; the API and redirect handler also reject and delete expired records.
- Click counts are approximate because Cloudflare KV is eventually consistent and concurrent updates can overwrite one another.
- QR images are fetched from QRServer when the result is displayed.
- The creation endpoint is public and includes basic per-IP throttling, not a full anti-abuse or moderation system. For a public high-traffic launch, add CAPTCHA/Turnstile and stronger abuse controls.
- Do not remove or rename the `SHORT_URLS` binding without updating the Pages Functions configuration.
