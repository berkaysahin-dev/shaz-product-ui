const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');

const ROOT = path.join(__dirname, '..');
const BLOCKS_DIR = path.join(ROOT, 'extensions', 'vision-ui', 'blocks');
const LOCALES_DIR = path.join(ROOT, 'extensions', 'vision-ui', 'locales');

test('all liquid blocks have valid schema JSON', () => {
  const files = fs.readdirSync(BLOCKS_DIR).filter((f) => f.endsWith('.liquid'));
  assert.ok(files.length >= 21, `Expected at least 21 blocks, found ${files.length}`);

  for (const file of files) {
    const content = fs.readFileSync(path.join(BLOCKS_DIR, file), 'utf8');
    const match = content.match(/\{%\s*schema\s*%\}([\s\S]*?)\{%\s*endschema\s*%\}/);
    assert.ok(match, `${file} is missing {% schema %} block`);
    const schema = JSON.parse(match[1]);
    assert.ok(schema.name, `${file} schema missing name`);
    assert.ok(schema.target, `${file} schema missing target`);
  }
});

test('frequently_bought_together uses dynamic Liquid money calculation', () => {
  const fbt = fs.readFileSync(path.join(BLOCKS_DIR, 'frequently_bought_together.liquid'), 'utf8');
  assert.equal(fbt.includes('380,80 TL'), false);
  assert.equal(fbt.includes('448,00 TL'), false);
  assert.ok(fbt.includes('discounted_total | money'));
  assert.ok(fbt.includes('original_total | money'));
});

test('locale schema files are valid JSON', () => {
  for (const file of ['en.default.schema.json', 'tr.schema.json']) {
    const raw = fs.readFileSync(path.join(LOCALES_DIR, file), 'utf8');
    const parsed = JSON.parse(raw);
    assert.equal(typeof parsed, 'object');
  }
});

test('express admin server endpoints and security headers', async () => {
  const app = require('../web/index.js');
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    const healthRes = await fetch(`${baseUrl}/health`);
    assert.equal(healthRes.status, 200);
    const health = await healthRes.json();
    assert.equal(health.status, 'ok');
    assert.ok(health.blockCount >= 20);

    const blocksRes = await fetch(`${baseUrl}/api/blocks`);
    assert.equal(blocksRes.status, 200);
    const blocksData = await blocksRes.json();
    assert.equal(blocksData.count, health.blockCount);
    assert.ok(blocksData.blocks.some((b) => b.id === 'faq_accordion'));
    assert.ok(blocksData.blocks.some((b) => b.id === 'announcement_cards'));

    const homeRes = await fetch(`${baseUrl}/`);
    assert.equal(homeRes.status, 200);
    assert.ok(homeRes.headers.get('content-security-policy').includes('https://admin.shopify.com'));
    assert.equal(homeRes.headers.get('x-content-type-options'), 'nosniff');

    const notFoundRes = await fetch(`${baseUrl}/non-existent-route`);
    assert.equal(notFoundRes.status, 404);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
