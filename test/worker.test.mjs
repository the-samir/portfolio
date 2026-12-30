// node --test test/*.test.mjs
import {test} from 'node:test';
import assert from 'node:assert';
import worker from '../src/worker.js';

const env = {ASSETS: {fetch: async () => new Response('page')}};
const get = (url) => worker.fetch(new Request(url), env);

test('http and www go to the https address and keep the path', async () => {
  for (const from of ['http://samirabilhasanli.cv', 'http://www.samirabilhasanli.cv', 'https://www.samirabilhasanli.cv']) {
    const r = await get(`${from}/cv.pdf?a=1`);
    assert.strictEqual(r.status, 301, from);
    assert.strictEqual(r.headers.get('Location'), 'https://samirabilhasanli.cv/cv.pdf?a=1');
  }
});

test('https pages are served with the safety headers', async () => {
  const r = await get('https://samirabilhasanli.cv/');
  assert.strictEqual(r.status, 200);
  assert.match(r.headers.get('Content-Security-Policy'), /frame-ancestors 'none'/);
  assert.strictEqual(r.headers.get('X-Content-Type-Options'), 'nosniff');
  assert.strictEqual(r.headers.get('Strict-Transport-Security'), 'max-age=86400');
});

test('a local run stays on http and never sets the https rule', async () => {
  const r = await get('http://localhost:8787/');
  assert.strictEqual(r.status, 200);
  assert.strictEqual(r.headers.get('Strict-Transport-Security'), null);
});
