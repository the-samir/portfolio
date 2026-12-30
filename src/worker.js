// Serves the static site and does two more things:
// - http:// and www. send everyone to https://samirabilhasanli.cv
// - every page gets a few safety headers
const HOST = 'samirabilhasanli.cv';

const HEADERS = {
  // Nobody may show this site inside their own page.
  'Content-Security-Policy': "frame-ancestors 'none'; base-uri 'none'; object-src 'none'",
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
};

// Browsers remember to use https here for a day. Only this host, not its
// subdomains. Start short: browsers keep it even if the site takes it back.
const HTTPS_ONLY = 'max-age=86400';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    // Previews and a local run keep the address they were opened with.
    const ours = url.hostname === HOST || url.hostname === `www.${HOST}`;
    if (ours && (url.hostname !== HOST || url.protocol !== 'https:')) {
      url.hostname = HOST;
      url.protocol = 'https:';
      url.port = '';
      return Response.redirect(url.toString(), 301);
    }
    const res = await env.ASSETS.fetch(request);
    const out = new Response(res.body, res);
    for (const [k, v] of Object.entries(HEADERS)) out.headers.set(k, v);
    if (ours) out.headers.set('Strict-Transport-Security', HTTPS_ONLY);
    return out;
  },
};
