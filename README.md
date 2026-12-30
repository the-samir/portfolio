# samirabilhasanli.cv

Personal portfolio site. Plain static files in `public/`, served by a small Cloudflare Worker (`src/worker.js`, `wrangler.jsonc`) that moves http and www to https and adds safety headers. Every push to `main` deploys through Cloudflare Workers Builds.

- `public/` the site: `index.html`, images, `cv.pdf`, `404.html`, and `fonts/` (our own copies, so nothing loads from Google).
- `test/` checks for the Worker: `node --test test/*.test.mjs`. To see the site: `npx wrangler dev`.
- `tools/cv-src.html` the source of `public/cv.pdf`. After editing it, rebuild the PDF with Chromium (print to A4) and commit both.

Dates and titles follow LinkedIn. Keep the CV, the site and LinkedIn in step.
