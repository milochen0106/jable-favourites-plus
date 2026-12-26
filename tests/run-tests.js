// Synthetic unit tests for pure helpers exported by the userscript.
// Run: node tests/run-tests.js
const assert = require('assert');
const m = require('../jable-favourites-plus.user.js');

// actress name cleaning / validation
assert.strictEqual(m.cleanActressName('宍戸里帆 出演的AV在線看'), '宍戸里帆');
assert.strictEqual(m.isValidActressName('選片'), false);
assert.strictEqual(m.isValidActressName('最近更新'), false);
assert.strictEqual(m.isValidActressName('田中寧寧'), true);
assert.strictEqual(
  m.pickActressNameFromTexts([{ text: '田中寧寧 - Jable', source: 'title' }]).name,
  '田中寧寧');
assert.strictEqual(
  m.pickActressNameFromTexts([{ text: 'Himari Asahi 出演的AV在線看', source: 'title' }]).name,
  'Himari Asahi');

// tag AND filtering
assert.strictEqual(m.matchesAllTags(['巨乳', '中出'], ['巨乳', '中出']), true);
assert.strictEqual(m.matchesAllTags(['巨乳'], ['巨乳', '中出']), false);
assert.strictEqual(m.matchesAllTags(null, []), true);

// preview URL derivation / repair
assert.strictEqual(
  m.derivePreviewUrl('https://assets-cdn.jable.tv/contents/videos_screenshots/1000/12345/320x180/1.jpg'),
  'https://assets-cdn.jable.tv/contents/videos_screenshots/1000/12345/12345_preview.mp4');
assert.strictEqual(
  m.fixPreviewUrl('https://assets-cdn.jable.tv/contents/videos_screenshots/1000/12345/preview.mp4'),
  'https://assets-cdn.jable.tv/contents/videos_screenshots/1000/12345/12345_preview.mp4');

// actress audit: homonyms, unresolved, suspicious truncated IDs
const items = [{ slug: 'a' }, { slug: 'b' }, { slug: 'c' }, { slug: 'd' }];
const meta = {
  a: { actresses: [{ id: 'himari', name: 'Himari' }] },
  b: { actresses: [{ id: 'himari-2', name: 'Himari', idVerified: true }] },
  c: { actresses: [{ id: 'nene', name: '' }] },
  d: { actresses: [{ id: 'x1y2z3w4', name: '田中寧寧' }] }
};
const audit = m.computeActressAudit(items, meta, {});
assert.strictEqual(audit.homonyms.length, 1);
assert.strictEqual(audit.unresolvedIds.length, 1);
assert.ok(audit.suspiciousIds.some(x => x.id === 'himari'));
assert.ok(audit.suspiciousIds.some(x => x.id === 'nene'));
assert.strictEqual(m.isSuspiciousActressId('x1y2z3w4'), false);

console.log('All synthetic tests passed.');

// import validation
assert.strictEqual(m.validateImportData({ items: [{ slug: 'abc-123', title: 'x' }] }), null);
assert.ok(m.validateImportData({ items: [{ slug: '../etc' }] }));
assert.ok(m.validateImportData({}));
assert.ok(m.validateImportData([]));

// DOM fixture: video page actress/tag parsing (anonymized structure)
function fakeEl(tag, attrs, text, parent) {
  return {
    tagName: tag.toUpperCase(),
    parentNode: parent || null,
    textContent: text || '',
    getAttribute: function (k) { return (attrs || {})[k] || null; },
    querySelector: function () { return null; },
    querySelectorAll: function () { return []; }
  };
}
const h6 = fakeEl('h6');
const modelLink = fakeEl('a', { href: '/models/nene-tanaka/', title: '田中寧寧' }, '田', h6);
const modelLink2 = fakeEl('a', { href: '/models/himari_asahi/' }, 'H', h6);
const aside = fakeEl('aside');
const drawerTag = fakeEl('a', { href: '/tags/巨乳/' }, '# 巨乳', aside);
const h5 = fakeEl('h5');
const tagLink = fakeEl('a', { href: '/tags/中出/' }, '# 中出', h5);
h5.querySelectorAll = function () { return [tagLink]; };
const videoDoc = {
  querySelectorAll: function (sel) {
    if (sel.indexOf('/models/') !== -1) return [modelLink, modelLink2];
    if (sel === 'h5') return [h5];
    return [];
  }
};
const parsed = m.parseMeta(videoDoc);
assert.strictEqual(parsed.actresses.length, 2);
assert.strictEqual(parsed.actresses[0].id, 'nene-tanaka'); // full slug, not truncated
assert.strictEqual(parsed.actresses[0].name, '田中寧寧');
assert.deepStrictEqual(parsed.tags, ['中出']);

// DOM fixture: model page name extraction
const modelDoc = {
  title: '田中寧寧 出演的AV在線看 - Jable',
  querySelector: function () { return null; },
  querySelectorAll: function () { return []; }
};
assert.strictEqual(m.extractModelName(modelDoc).picked.name, '田中寧寧');

// import url validation
assert.ok(m.validateImportData({ items: [{ slug: 'abc', url: 'javascript:alert(1)' }] }));
assert.strictEqual(
  m.validateImportData({ items: [{ slug: 'abc', url: 'https://jable.tv/videos/abc/' }] }),
  null);

// import merge: dedupe by ID, manual wins, removed applied, tags union
const mergedMeta = m.mergeImportedMeta(
  { actresses: [{ id: 'a', name: '本機手動', manual: true }, { id: 'b', name: 'B' }],
    tags: ['x'], manualTags: ['m1'], removedTags: ['gone'], removedActressIds: ['c'] },
  { actresses: [{ id: 'a', name: '備份站方' }, { id: 'c', name: 'C' }, { id: 'd', name: '備份手動', manual: true }],
    tags: ['y', 'gone'], manualTags: ['m2'] });
assert.strictEqual(mergedMeta.actresses.length, 3); // a,b,d (c removed)
assert.strictEqual(mergedMeta.actresses[0].name, '本機手動');
assert.deepStrictEqual(mergedMeta.tags.sort(), ['m1', 'm2', 'x', 'y']);
assert.deepStrictEqual(mergedMeta.manualTags.sort(), ['m1', 'm2']);

// sanitize imported items fills code/title/url from slug
const sanitized = m.sanitizeImportedItems([{ slug: 'ABC-123' }]);
assert.strictEqual(sanitized[0].slug, 'abc-123');
assert.strictEqual(sanitized[0].code, 'ABC-123');
assert.strictEqual(sanitized[0].url, 'https://jable.tv/videos/abc-123/');

// merge priority: backup manual beats local site data
const m2 = m.mergeImportedMeta(
  { actresses: [{ id: 'a', name: '站方名' }], tags: [] },
  { actresses: [{ id: 'a', name: '手動名', manual: true }], tags: [] });
assert.strictEqual(m2.actresses[0].name, '手動名');

// local manual immune to backup removal lists
const m3 = m.mergeImportedMeta(
  { actresses: [{ id: 'x', name: '本機手動', manual: true }],
    tags: ['keep'], manualTags: ['keep'] },
  { actresses: [], tags: [], removedTags: ['keep'], removedActressIds: ['x'] });
assert.strictEqual(m3.actresses.length, 1);
assert.ok(m3.tags.indexOf('keep') !== -1);

// legacy string actress entries preserved
const m4 = m.mergeImportedMeta({}, { actresses: ['舊格式名'], tags: [] });
assert.strictEqual(m4.actresses.length, 1);
assert.strictEqual(m4.actresses[0].name, '舊格式名');

// thumb only from site CDN
assert.strictEqual(m.sanitizeImportedItems([{ slug: 'a-1', thumb: 'https://evil.example/x.jpg' }])[0].thumb, null);
assert.ok(m.validateImportData({ items: [{ slug: 'a-1', thumb: '=cmd|calc' }] }));

// scope key order-independent
assert.strictEqual(
  m.scopeKeyOf([{ slug: 'a' }, { slug: 'b' }]),
  m.scopeKeyOf([{ slug: 'b' }, { slug: 'a' }]));
