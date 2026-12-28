import test from 'node:test';
import assert from 'node:assert/strict';
import matter from 'gray-matter';
import { dateSchema, postFrontmatterSchema } from '../lib/content/schema.ts';
import {
  estimateReadingTime,
  extractFrontmatterBlock,
  extractToc,
  formatPostDate,
  isValidSlug,
  MATTER_OPTIONS,
} from '../lib/content/helpers.ts';
import { markdownToHtml, slugifyTurkish } from '../lib/content/markdown.ts';

test('dateSchema accepts valid Date instances, YYYY-MM-DD, and ISO datetime', () => {
  const fromDate = dateSchema.safeParse(new Date('2026-12-28T00:00:00.000Z'));
  assert.equal(fromDate.success, true);
  assert.equal(fromDate.data.toISOString(), '2026-12-28T00:00:00.000Z');

  const fromYmd = dateSchema.safeParse('2026-12-28');
  assert.equal(fromYmd.success, true);
  assert.equal(fromYmd.data.toISOString(), '2026-12-28T00:00:00.000Z');

  const fromIso = dateSchema.safeParse('2026-12-28T10:30:00+03:00');
  assert.equal(fromIso.success, true);
  assert.equal(fromIso.data.toISOString(), '2026-12-28T07:30:00.000Z');
});

test('dateSchema rejects null, booleans, numbers, empty strings, and invalid calendar dates', () => {
  const invalidValues = [
    null,
    undefined,
    true,
    false,
    0,
    2026,
    12345,
    '',
    '   ',
    '2026-02-31',
    '2026-13-01',
    '2026-00-10',
    'not-a-date',
    new Date('invalid'),
  ];

  for (const val of invalidValues) {
    assert.equal(
      dateSchema.safeParse(val).success,
      false,
      `Expected ${String(val)} to be rejected`,
    );
  }
});

test('postFrontmatterSchema validates realistic frontmatter', () => {
  const res = postFrontmatterSchema.safeParse({
    title: 'İlk Yazı',
    description: 'Kısa açıklama',
    date: '2026-12-28',
    tags: ['nextjs'],
    draft: false,
  });
  assert.equal(res.success, true);
});

test('formatPostDate is deterministic across timezones (UTC)', () => {
  const date = new Date('2026-12-28T00:00:00.000Z');
  const prevTz = process.env.TZ;

  try {
    process.env.TZ = 'UTC';
    assert.equal(formatPostDate(date), '28 Aralık 2026');

    process.env.TZ = 'America/Los_Angeles';
    assert.equal(formatPostDate(date), '28 Aralık 2026');

    process.env.TZ = 'Europe/Istanbul';
    assert.equal(formatPostDate(date), '28 Aralık 2026');
  } finally {
    if (prevTz === undefined) {
      delete process.env.TZ;
    } else {
      process.env.TZ = prevTz;
    }
  }
});

test('gray-matter rejects ---js frontmatter with MATTER_OPTIONS', () => {
  const malicious = '---js\n(() => ({ title: "pwned" }))()\n---\nHello';
  assert.throws(() => matter(malicious, MATTER_OPTIONS), /JavaScript frontmatter devre dışı/);
  assert.throws(
    () => matter('---javascript\n({ title: "pwned" })\n---\nHello', MATTER_OPTIONS),
    /JavaScript frontmatter devre dışı/,
  );
});

test('extractFrontmatterBlock slices only the opening frontmatter block', () => {
  const raw = '---\ntitle: Test\ndate: 2026-12-28\n---\n\nBody paragraph\n---\nSecond rule\n';
  assert.equal(extractFrontmatterBlock(raw), '---\ntitle: Test\ndate: 2026-12-28\n---\n');
  assert.equal(extractFrontmatterBlock('No frontmatter here'), '');
});

test('isValidSlug accepts kebab-case ASCII and rejects traversal or uppercase', () => {
  assert.equal(isValidSlug('ilk-yazi'), true);
  assert.equal(isValidSlug('post-2026'), true);
  assert.equal(isValidSlug('a'), true);

  assert.equal(isValidSlug(''), false);
  assert.equal(isValidSlug('README'), false);
  assert.equal(isValidSlug('../secret'), false);
  assert.equal(isValidSlug('a/b'), false);
  assert.equal(isValidSlug('ilk_yazi'), false);
  assert.equal(isValidSlug('turkce-ışık'), false);
  assert.equal(isValidSlug('-leading'), false);
  assert.equal(isValidSlug('trailing-'), false);
});

test('slugifyTurkish normalizes Turkish characters without combining dot U+0307', () => {
  const slug = slugifyTurkish('İstanbul ve Şeker');
  assert.equal(slug, 'istanbul-ve-seker');
  assert.equal(slug.includes('\u0307'), false);
  assert.equal(slugifyTurkish('Çeşitli Özellikler ve Işık'), 'cesitli-ozellikler-ve-isik');
});

test('markdownToHtml strips XSS payloads, demotes headings, uses Turkish slugs, and appends anchors', async () => {
  const md = [
    '# Ana Başlık',
    '## İstanbul ve Şeker',
    '## İstanbul ve Şeker',
    '[xss](javascript:alert(1))',
    '![svg](data:image/svg+xml,<svg onload=alert(1)>)',
    '<script>alert(1)</script>',
    '<img src="x" onerror="alert(1)">',
  ].join('\n\n');

  const html = await markdownToHtml(md);

  // Heading demotion (h1 -> h2, h2 -> h3)
  assert.equal(html.includes('<h1'), false);
  assert.match(
    html,
    /<h2 id="ana-baslik">Ana Başlık<a class="heading-anchor"[^>]*href="#ana-baslik">#<\/a><\/h2>/,
  );
  assert.match(
    html,
    /<h3 id="istanbul-ve-seker">İstanbul ve Şeker<a class="heading-anchor"[^>]*href="#istanbul-ve-seker">#<\/a><\/h3>/,
  );
  assert.match(
    html,
    /<h3 id="istanbul-ve-seker-1">İstanbul ve Şeker<a class="heading-anchor"[^>]*href="#istanbul-ve-seker-1">#<\/a><\/h3>/,
  );
  assert.equal(html.includes('\u0307'), false);

  // XSS neutralization
  assert.equal(/<script/i.test(html), false);
  assert.equal(/onerror=/i.test(html), false);
  assert.equal(/javascript:/i.test(html), false);
  assert.equal(/<img[^>]*data:/i.test(html), false);
});

test('frozen processor isolates slug deduplication across concurrent calls', async () => {
  const [first, second] = await Promise.all([
    markdownToHtml('## Tekrar'),
    markdownToHtml('## Tekrar'),
  ]);

  assert.match(first, /id="tekrar"/);
  assert.match(second, /id="tekrar"/);
  assert.equal(first.includes('id="tekrar-1"'), false);
  assert.equal(second.includes('id="tekrar-1"'), false);
});

test('markdownToHtml preserves allowed raw HTML while keeping XSS stripping active', async () => {
  const md = [
    '<details><summary>Detay</summary><p><mark>Vurgulu</mark> ve <u>altı çizili</u></p></details>',
    '<h2 id="raw-baslik">Raw Başlık</h2>',
    '<div onclick="alert(1)"><img src="/test.png" alt="Test" width="120" height="60" loading="lazy"></div>',
  ].join('\n\n');

  const html = await markdownToHtml(md);
  assert.match(html, /<details><summary>Detay<\/summary>/);
  assert.match(html, /<mark>Vurgulu<\/mark>/);
  assert.match(html, /<u>altı çizili<\/u>/);
  assert.match(html, /<h3 id="raw-baslik">Raw Başlık/);
  assert.match(html, /<img[^>]*src="\/test\.png"[^>]*>/);
  assert.equal(/onclick=/i.test(html), false);
});

test('extractToc extracts h2-h4 headings, strips anchors, and decodes entities', () => {
  const html = [
    '<h2 id="giris">Giriş &amp; Kapsam<a class="heading-anchor" href="#giris">#</a></h2>',
    '<h3 id="kurulum">Kurulum <code>pnpm</code><a class="heading-anchor" href="#kurulum">#</a></h3>',
    '<h4 id="detay">Alt Detay<a class="heading-anchor" href="#detay">#</a></h4>',
    '<h5 id="ignored">Atlanmalı<a class="heading-anchor" href="#ignored">#</a></h5>',
  ].join('\n');

  assert.deepEqual(extractToc(html), [
    { id: 'giris', text: 'Giriş & Kapsam', level: 2 },
    { id: 'kurulum', text: 'Kurulum pnpm', level: 3 },
    { id: 'detay', text: 'Alt Detay', level: 4 },
  ]);
});

test('estimateReadingTime ignores preformatted code blocks and enforces minimum 1 minute', () => {
  assert.equal(estimateReadingTime('<p>Kısa metin</p>'), 1);

  const prose = `<p>${'kelime '.repeat(400)}</p>`;
  const code = `<pre><code>${'const x = 1;\n'.repeat(500)}</code></pre>`;
  assert.equal(estimateReadingTime(`${prose}${code}`), 2);
});
