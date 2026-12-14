# samirabilhasanli.cv

Personal portfolio site. Plain static files in `public/`, served by a Cloudflare Worker with static assets (`wrangler.jsonc`). Every push to `main` deploys through Cloudflare Workers Builds.

- `public/` the site: `index.html`, images, `cv.pdf`, `404.html`.
- `tools/cv-src.html` the source of `public/cv.pdf`. After editing it, rebuild the PDF with Chromium (print to A4) and commit both.

Dates and titles follow LinkedIn. Keep the CV, the site and LinkedIn in step.
