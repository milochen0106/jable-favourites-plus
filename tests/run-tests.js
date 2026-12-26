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

// storage migration Phase A: key inventory, byte length, hash, map comparison
assert.strictEqual(m.STORAGE_DATA_KEYS.length, 15);
assert.ok(m.STORAGE_DATA_KEYS.indexOf('jfp_dataset_v1') !== -1);
assert.ok(m.STORAGE_DATA_KEYS.indexOf('jfp_ratings_v1') !== -1);
assert.strictEqual(new Set(m.STORAGE_DATA_KEYS).size, 15);
assert.strictEqual(m.utf8ByteLength('abc'), 3);
assert.strictEqual(m.utf8ByteLength('收藏'), 6);
assert.strictEqual(m.utf8ByteLength('🐰'), 4);
assert.strictEqual(m.hashRawString('same'), m.hashRawString('same'));
assert.notStrictEqual(m.hashRawString('same'), m.hashRawString('diff'));

const cmpOk = m.compareStorageMaps(
  ['a', 'b', 'c'],
  { a: '{"x":1}', b: null, c: '收藏' },
  { a: '{"x":1}', b: null, c: '收藏' });
assert.strictEqual(cmpOk.summary.ok, true);
assert.strictEqual(cmpOk.summary.matched, 2);
assert.strictEqual(cmpOk.summary.bothAbsent, 1);
assert.strictEqual(cmpOk.summary.totalLocalBytes, cmpOk.summary.totalGmBytes);

const cmpBad = m.compareStorageMaps(
  ['a', 'b', 'c', 'd'],
  { a: '1', b: '2', c: null, d: 'x' },
  { a: '1', b: null, c: '3', d: 'y' });
assert.strictEqual(cmpBad.summary.ok, false);
assert.strictEqual(cmpBad.summary.mismatched, 3);
assert.deepStrictEqual(
  cmpBad.rows.map(r => r.status),
  ['match', 'local-only', 'gm-only', 'mismatch']);

// synthetic 2,241-item dataset: copy-compare must match byte-for-byte
const bigItems = Array.from({ length: 2241 }, (_, i) => ({
  slug: 'synth-' + i, code: 'SYN-' + i, title: '合成標題 ' + i,
  url: 'https://jable.tv/videos/synth-' + i + '/'
}));
const bigRaw = JSON.stringify({ items: bigItems, total: 2241, complete: true });
const cmpBig = m.compareStorageMaps(
  ['jfp_dataset_v1'], { jfp_dataset_v1: bigRaw }, { jfp_dataset_v1: bigRaw });
assert.strictEqual(cmpBig.summary.ok, true);
assert.ok(cmpBig.summary.totalLocalBytes > 200000);
const cmpBigBad = m.compareStorageMaps(
  ['jfp_dataset_v1'],
  { jfp_dataset_v1: bigRaw },
  { jfp_dataset_v1: bigRaw.slice(0, -2) + '9}' });
assert.strictEqual(cmpBigBad.summary.ok, false);

console.log('Storage migration tests passed.');

// --- dual-write logic with mocked localStorage / GM storage / document ---
(function () {
  const local = new Map();
  const gm = new Map();
  global.localStorage = {
    getItem: k => (local.has(k) ? local.get(k) : null),
    setItem: (k, v) => local.set(k, String(v)),
    removeItem: k => local.delete(k)
  };
  global.GM_setValue = (k, v) => gm.set(k, String(v));
  global.GM_getValue = (k, d) => (gm.has(k) ? gm.get(k) : d);
  global.GM_deleteValue = k => gm.delete(k);
  global.GM_listValues = () => Array.from(gm.keys());
  const tips = [];
  global.document = {
    addEventListener: () => {},
    querySelectorAll: sel => (sel === '.jfp-dd-tip' ? tips.slice() : []),
    querySelector: () => null,
    getElementById: () => null,
    createElement: () => ({
      style: {}, classList: { add: () => {} }, appendChild: () => {},
      querySelector: () => null, setAttribute: () => {},
      addEventListener: () => {}, remove: () => {}
    }),
    head: { appendChild: () => {} },
    body: { appendChild: () => {}, style: {} }
  };
  global.window = { addEventListener: () => {}, innerWidth: 1280 };
  global.location = { pathname: '/', href: '' };
  delete require.cache[require.resolve('../jable-favourites-plus.user.js')];
  const s = require('../jable-favourites-plus.user.js');

  // seed existing user data (2241 items) in localStorage only
  const dataset = { items: bigItems, total: 2241, complete: true };
  local.set('jfp_dataset_v1', JSON.stringify(dataset));
  local.set('jfp_ratings_v1', JSON.stringify({ 'synth-1': 5, 'synth-2': 4 }));
  local.set('jfp_cols', '4');
  gm.set('jfp_dataset_v1', 'stale-garbage');
  gm.set('jfp_queue_v1', 'stale-queue'); // local absent -> must be deleted

  assert.strictEqual(s.gmStorageAvailable(), true);
  assert.strictEqual(s.dualWriteEnabled(), false);

  // before migration: writes stay local-only
  assert.strictEqual(s.saveJSON('jfp_ratings_v1', { 'synth-1': 5 }), true);
  assert.strictEqual(gm.has('jfp_ratings_v1'), false);

  // migration copy + verify
  const result = s.enableDualWrite();
  assert.strictEqual(result.ok, true);
  assert.strictEqual(result.items, 2241);
  assert.strictEqual(result.ratings, 1);
  assert.strictEqual(gm.get('jfp_dataset_v1'), local.get('jfp_dataset_v1'));
  assert.strictEqual(gm.has('jfp_queue_v1'), false);
  assert.strictEqual(s.dualWriteEnabled(), true);

  // after migration: JSON and raw writes mirror, removals mirror
  s.saveJSON('jfp_ratings_v1', { 'synth-1': 5, 'synth-9': 3 });
  assert.strictEqual(gm.get('jfp_ratings_v1'), local.get('jfp_ratings_v1'));
  s.setRaw('jfp_cols', '5');
  assert.strictEqual(gm.get('jfp_cols'), '5');
  s.setRaw('jfp_sync_last_at', '123');
  s.removeRaw('jfp_sync_last_at');
  assert.strictEqual(local.has('jfp_sync_last_at'), false);
  assert.strictEqual(gm.has('jfp_sync_last_at'), false);
  // reads still come from localStorage even if GM is tampered with
  gm.set('jfp_ratings_v1', '{"tampered":1}');
  assert.deepStrictEqual(s.loadJSON('jfp_ratings_v1', {}), { 'synth-1': 5, 'synth-9': 3 });

  // tooltip cleanup removes every orphaned tip
  let removed = 0;
  tips.push({ remove: () => removed++ }, { remove: () => removed++ });
  s.hideDropdownTips();
  assert.strictEqual(removed, 2);

  console.log('Dual-write mock tests passed.');
})();

// GM write failure: migration must abort, localStorage untouched, no dual phase
(function () {
  const local = new Map([['jfp_dataset_v1', '{"items":[1]}']]);
  global.localStorage = {
    getItem: k => (local.has(k) ? local.get(k) : null),
    setItem: (k, v) => local.set(k, String(v)),
    removeItem: k => local.delete(k)
  };
  global.GM_setValue = () => { throw new Error('gm down'); };
  global.GM_getValue = (k, d) => d;
  global.GM_deleteValue = () => {};
  delete require.cache[require.resolve('../jable-favourites-plus.user.js')];
  const s = require('../jable-favourites-plus.user.js');
  const result = s.enableDualWrite();
  assert.strictEqual(result.ok, false);
  assert.strictEqual(s.dualWriteEnabled(), false);
  assert.strictEqual(local.get('jfp_dataset_v1'), '{"items":[1]}');
  assert.strictEqual(local.has('jfp_storage_state_v1'), false);
  // normal saves still work local-only
  assert.strictEqual(s.saveJSON('jfp_ratings_v1', { a: 5 }), true);
  console.log('GM failure abort tests passed.');
})();

// --- Phase B: switch read source to GM, mirror local, self-heal, rollback ---
(function () {
  const local = new Map();
  const gm = new Map();
  let localFail = false;
  global.localStorage = {
    getItem: k => (local.has(k) ? local.get(k) : null),
    setItem: (k, v) => {
      if (localFail && k !== 'jfp_storage_state_v1') throw new Error('quota');
      local.set(k, String(v));
    },
    removeItem: k => local.delete(k)
  };
  global.GM_setValue = (k, v) => gm.set(k, String(v));
  global.GM_getValue = (k, d) => (gm.has(k) ? gm.get(k) : d);
  global.GM_deleteValue = k => gm.delete(k);
  global.GM_listValues = () => Array.from(gm.keys());
  delete require.cache[require.resolve('../jable-favourites-plus.user.js')];
  const s = require('../jable-favourites-plus.user.js');

  local.set('jfp_dataset_v1', JSON.stringify({ items: bigItems, total: 2241, complete: true }));
  local.set('jfp_ratings_v1', JSON.stringify({ 'synth-1': 5 }));

  // switch before dual-write must refuse
  assert.strictEqual(s.switchReadToGM().ok, false);
  assert.strictEqual(s.enableDualWrite().ok, true);
  assert.strictEqual(s.readFromGM(), false);

  const switched = s.switchReadToGM();
  assert.strictEqual(switched.ok, true);
  assert.strictEqual(switched.items, 2241);
  assert.strictEqual(s.readFromGM(), true);
  // phase stays 'dual' so v1.25.0 rollback still dual-writes
  assert.strictEqual(s.dualWriteEnabled(), true);
  const state = JSON.parse(local.get('jfp_storage_state_v1'));
  assert.strictEqual(state.phase, 'dual');
  assert.strictEqual(state.readSource, 'gm');
  assert.strictEqual(gm.get('jfp_storage_state_v1'), local.get('jfp_storage_state_v1'));

  // reads now come from GM even if local mirror differs
  local.set('jfp_ratings_v1', '{"stale":1}');
  assert.deepStrictEqual(s.loadJSON('jfp_ratings_v1', {}), { 'synth-1': 5 });

  // writes go to GM and mirror back to local
  assert.strictEqual(s.saveJSON('jfp_ratings_v1', { 'synth-1': 5, 'synth-3': 2 }), true);
  assert.strictEqual(gm.get('jfp_ratings_v1'), local.get('jfp_ratings_v1'));
  s.setRaw('jfp_cols', '3');
  assert.strictEqual(gm.get('jfp_cols'), '3');
  assert.strictEqual(local.get('jfp_cols'), '3');
  assert.strictEqual(s.getRaw('jfp_cols'), '3');

  // local mirror quota failure no longer fails the save (GM is truth)
  localFail = true;
  assert.strictEqual(s.saveJSON('jfp_ratings_v1', { 'synth-1': 4 }), true);
  assert.deepStrictEqual(JSON.parse(gm.get('jfp_ratings_v1')), { 'synth-1': 4 });
  localFail = false;
  // resync mirror from GM
  assert.strictEqual(s.copyGMToLocalAndVerify().ok, true);
  assert.strictEqual(local.get('jfp_ratings_v1'), gm.get('jfp_ratings_v1'));

  // GM key missing -> self-heal from local mirror
  gm.delete('jfp_cols');
  assert.strictEqual(s.getRaw('jfp_cols'), '3');
  assert.strictEqual(gm.get('jfp_cols'), '3');

  // GM corrupt -> fall back to local copy and repair GM
  gm.set('jfp_ratings_v1', '{corrupt');
  assert.deepStrictEqual(s.loadJSON('jfp_ratings_v1', {}), { 'synth-1': 4 });
  assert.strictEqual(gm.get('jfp_ratings_v1'), local.get('jfp_ratings_v1'));

  // removal clears both
  s.removeRaw('jfp_cols');
  assert.strictEqual(gm.has('jfp_cols'), false);
  assert.strictEqual(local.has('jfp_cols'), false);

  console.log('Phase B mock tests passed.');
})();

// --- Phase C: clear local mirror, GM-only writes, restore mirror ---
(function () {
  const local = new Map();
  const gm = new Map();
  global.localStorage = {
    getItem: k => (local.has(k) ? local.get(k) : null),
    setItem: (k, v) => local.set(k, String(v)),
    removeItem: k => local.delete(k)
  };
  global.GM_setValue = (k, v) => gm.set(k, String(v));
  global.GM_getValue = (k, d) => (gm.has(k) ? gm.get(k) : d);
  global.GM_deleteValue = k => gm.delete(k);
  global.GM_listValues = () => Array.from(gm.keys());
  delete require.cache[require.resolve('../jable-favourites-plus.user.js')];
  const s = require('../jable-favourites-plus.user.js');

  local.set('jfp_dataset_v1', JSON.stringify({ items: bigItems, total: 2241, complete: true }));
  local.set('jfp_ratings_v1', JSON.stringify({ 'synth-1': 5 }));
  local.set('jfp_cols', '4');

  // cannot finish Phase C before Phase B
  assert.strictEqual(s.finishPhaseC().ok, false);
  assert.strictEqual(s.enableDualWrite().ok, true);
  assert.strictEqual(s.finishPhaseC().ok, false); // still reading local
  assert.strictEqual(s.switchReadToGM().ok, true);

  const done = s.finishPhaseC();
  assert.strictEqual(done.ok, true);
  assert.strictEqual(done.items, 2241);
  assert.ok(done.freedBytes > 200000);
  // local data keys cleared, state key kept, GM intact
  assert.strictEqual(local.has('jfp_dataset_v1'), false);
  assert.strictEqual(local.has('jfp_ratings_v1'), false);
  assert.strictEqual(local.has('jfp_cols'), false);
  assert.strictEqual(local.has('jfp_storage_state_v1'), true);
  assert.strictEqual(JSON.parse(gm.get('jfp_dataset_v1')).items.length, 2241);
  const state = JSON.parse(gm.get('jfp_storage_state_v1'));
  assert.strictEqual(state.phase, 'dual'); // v1.26 rollback still reads GM
  assert.strictEqual(state.readSource, 'gm');
  assert.strictEqual(state.localMirror, false);
  assert.strictEqual(s.readFromGM(), true);

  // writes now GM-only, local stays clean
  assert.strictEqual(s.saveJSON('jfp_ratings_v1', { 'synth-1': 5, 'synth-2': 3 }), true);
  assert.strictEqual(local.has('jfp_ratings_v1'), false);
  assert.deepStrictEqual(JSON.parse(gm.get('jfp_ratings_v1')), { 'synth-1': 5, 'synth-2': 3 });
  assert.deepStrictEqual(s.loadJSON('jfp_ratings_v1', {}), { 'synth-1': 5, 'synth-2': 3 });
  s.setRaw('jfp_cols', '5');
  assert.strictEqual(local.has('jfp_cols'), false);
  assert.strictEqual(s.getRaw('jfp_cols'), '5');

  // idempotent
  assert.strictEqual(s.finishPhaseC().ok, true);

  // restore mirror from GM
  const restored = s.restoreLocalMirror();
  assert.strictEqual(restored.ok, true);
  assert.strictEqual(local.get('jfp_ratings_v1'), gm.get('jfp_ratings_v1'));
  assert.strictEqual(local.get('jfp_cols'), '5');
  assert.strictEqual(JSON.parse(local.get('jfp_storage_state_v1')).localMirror, true);
  // mirror writes resume
  s.saveJSON('jfp_ratings_v1', { 'synth-1': 1 });
  assert.strictEqual(local.get('jfp_ratings_v1'), gm.get('jfp_ratings_v1'));

  console.log('Phase C mock tests passed.');
})();

// --- durationSec survives JSON export/import and heals from duration text ---
(function () {
  delete require.cache[require.resolve('../jable-favourites-plus.user.js')];
  const s = require('../jable-favourites-plus.user.js');
  const json = JSON.parse(s.buildJSON(
    [{ slug: 'abc-001', code: 'ABC-001', title: 't', url: 'https://jable.tv/videos/abc-001/',
       thumb: null, duration: '2:36:20', durationSec: 9380, views: 1, hearts: 2, order: 0 },
     { slug: 'abc-002', code: 'ABC-002', title: 't', url: 'https://jable.tv/videos/abc-002/',
       thumb: null, duration: '36:20', views: 1, hearts: 2, order: 1 }],
    {}, {}));
  assert.strictEqual(json.items[0].durationSec, 9380);
  assert.strictEqual(json.items[1].durationSec, 2180); // derived when missing
  const imported = s.sanitizeImportedItems([
    { slug: 'abc-003', duration: '1:02:03' },
    { slug: 'abc-004', duration: '2:00:00', durationSec: 7200 },
    { slug: 'abc-005' }
  ]);
  assert.strictEqual(imported[0].durationSec, 3723);
  assert.strictEqual(imported[1].durationSec, 7200);
  assert.strictEqual(imported[2].durationSec, null);
  console.log('durationSec roundtrip tests passed.');
})();

// --- XLSX hyperlink cached values; embedded images drop IMAGE formula ---
(function () {
  delete require.cache[require.resolve('../jable-favourites-plus.user.js')];
  const s = require('../jable-favourites-plus.user.js');
  const items = [{ slug: 'abc-001', code: 'ABC-001', title: 't',
    url: 'https://jable.tv/videos/abc-001/', thumb: 'https://assets-cdn.jable.tv/x.jpg',
    duration: '1:00:00', views: 1, hearts: 2, order: 0 }];
  const plain = Buffer.from(s.buildXLSX(items, {})).toString('utf8');
  // cached hyperlink text (language-dependent since i18n phase 2)
  assert.ok(plain.includes('<v>開啟</v>') || plain.includes('<v>Open</v>'));
  assert.ok(plain.includes('<v>圖片</v>') || plain.includes('<v>Image</v>'));
  assert.ok(plain.includes('_xlfn.IMAGE')); // no embedded images -> IMAGE formula kept
  assert.ok(plain.includes('fullCalcOnLoad'));
  const withImg = Buffer.from(s.buildXLSX(items, {},
    [{ slug: 'abc-001', data: new Uint8Array([0xff, 0xd8, 0xff]) }])).toString('latin1');
  assert.ok(!withImg.includes('_xlfn.IMAGE')); // embedded drawing replaces formula
  console.log('XLSX hyperlink/image tests passed.');
})();

// --- i18n: every t()/tf() key, scanButton label and BUTTON_TIPS text has
//     en, zh-CN and ja dictionary entries ---
(function () {
  const fs = require('fs');
  const src = fs.readFileSync(require('path').join(__dirname, '..',
    'jable-favourites-plus.user.js'), 'utf8');
  const keys = new Set();
  const unescape = k => JSON.parse('"' + k.replace(/"/g, '\\"') + '"');
  for (const m of src.matchAll(/\btf?\("([^"]*[\u4e00-\u9fff][^"]*)"/g)) keys.add(unescape(m[1]));
  for (const m of src.matchAll(/\btf?\('([^']*[\u4e00-\u9fff][^']*)'/g)) keys.add(unescape(m[1]));
  // scanButton labels are translated inside scanButton via t(label)
  for (const m of src.matchAll(/scanButton\('([^']*[\u4e00-\u9fff][^']*)'/g)) keys.add(m[1]);
  // BUTTON_TIPS values are translated in applyButtonTip via t(tip)
  const tipsBlock = src.slice(src.indexOf('var BUTTON_TIPS'),
    src.indexOf('function applyButtonTip'));
  for (const m of tipsBlock.matchAll(/:\s*'([^']*[\u4e00-\u9fff][^']*)'/g)) keys.add(m[1]);
  assert.ok(keys.size > 400, 'expected >400 i18n keys, got ' + keys.size);
  // Exempt: star labels are identical in zh-CN (星), en+ja entries only.
  const exempt = new Set(['1 星', '2 星', '3 星', '4 星', '5 星']);
  const missing = [...keys].filter(k => {
    const needle = JSON.stringify(k) + ':';
    const count = src.split(needle).length - 1;
    return exempt.has(k) ? count < 2 : count < 3;
  });
  assert.deepStrictEqual(missing, [],
    'i18n keys missing en/zh-CN/ja entries: ' + missing.join(' | '));
  console.log('i18n coverage tests passed (' + keys.size + ' keys, en+zh-CN+ja).');
})();

// regression: forEach(applyButtonTip) passes index as 2nd arg; must not recur
(function () {
  const fs = require('fs');
  const src = fs.readFileSync(require('path').join(__dirname, '..',
    'jable-favourites-plus.user.js'), 'utf8');
  assert.ok(!src.includes('forEach(applyButtonTip)'),
    'forEach(applyButtonTip) passes index into zhLabel and throws');
  assert.ok(src.includes("typeof zhLabel === 'string'"),
    'applyButtonTip must guard zhLabel type');
  console.log('applyButtonTip regression test passed.');
})();


// --- v1.31.2 external-audit fixes ---
(function () {
  delete require.cache[require.resolve('../jable-favourites-plus.user.js')];
  const s = require('../jable-favourites-plus.user.js');

  // scan coverage guard
  assert.strictEqual(s.scanCoverageProblem(100, 100, 100), null);
  assert.strictEqual(s.scanCoverageProblem(99, 100, 100), 'total-mismatch');
  assert.strictEqual(s.scanCoverageProblem(101, 100, 100), 'total-mismatch');
  assert.strictEqual(s.scanCoverageProblem(79, null, 100), 'shrunk');
  assert.strictEqual(s.scanCoverageProblem(80, null, 100), null);
  assert.strictEqual(s.scanCoverageProblem(5, null, 0), null);

  // shuffle: recent skipped temporarily, not removed from remaining
  let picked = s.pickFromRemaining(['a', 'b', 'c'], { a: true });
  assert.strictEqual(picked.slug, 'b');
  assert.deepStrictEqual(picked.remaining, ['a', 'c']);
  picked = s.pickFromRemaining(['a', 'b'], { a: true, b: true });
  assert.strictEqual(picked.slug, 'a'); // all recent: still picks
  assert.deepStrictEqual(picked.remaining, ['b']);
  assert.strictEqual(s.pickFromRemaining([], {}), null);

  // previous: consecutive presses walk back, no bouncing
  let target = s.previousTarget(['a', 'b', 'c'], 'c');
  assert.strictEqual(target.slug, 'b');
  assert.deepStrictEqual(target.history, ['a']);
  target = s.previousTarget(target.history, 'b');
  assert.strictEqual(target.slug, 'a');
  assert.deepStrictEqual(target.history, []);
  assert.strictEqual(s.previousTarget([], 'a'), null);
  assert.strictEqual(s.previousTarget(['a'], 'a'), null);
  target = s.previousTarget(['a', 'b'], 'x'); // current not in history
  assert.strictEqual(target.slug, 'b');
  assert.deepStrictEqual(target.history, ['a']);

  // storage state: newer timestamp wins, GM wins ties / no timestamps
  const older = { phase: 'dual', verifiedAt: '2026-01-01T00:00:00Z' };
  const newer = { phase: 'dual', cleanedAt: '2026-02-01T00:00:00Z' };
  assert.strictEqual(s.pickStorageState(newer, older), newer);
  assert.strictEqual(s.pickStorageState(older, newer), newer);
  const noTsLocal = { phase: 'pending' };
  const noTsGm = { phase: 'dual' };
  assert.strictEqual(s.pickStorageState(noTsLocal, noTsGm), noTsGm);
  assert.strictEqual(s.pickStorageState(null, noTsGm), noTsGm);
  assert.strictEqual(s.pickStorageState(noTsLocal, null), noTsLocal);
  assert.deepStrictEqual(s.pickStorageState(null, null), {});

  // ZIP entry dedupe
  const used = {};
  assert.strictEqual(s.uniqueZipEntryName('ABC-001', used), 'images/ABC-001.jpg');
  assert.strictEqual(s.uniqueZipEntryName('ABC-001', used), 'images/ABC-001-2.jpg');
  assert.strictEqual(s.uniqueZipEntryName('ABC-001', used), 'images/ABC-001-3.jpg');
  assert.strictEqual(s.uniqueZipEntryName('XYZ-9', used), 'images/XYZ-9.jpg');

  // CSV formula injection
  assert.strictEqual(s.csvEscape('=SUM(A1)'), "'=SUM(A1)");
  assert.strictEqual(s.csvEscape('+cmd'), "'+cmd");
  assert.strictEqual(s.csvEscape('-cmd'), "'-cmd");
  assert.strictEqual(s.csvEscape('@cmd'), "'@cmd");
  assert.strictEqual(s.csvEscape('normal'), 'normal');
  assert.strictEqual(s.csvEscape(-5), '-5'); // numbers untouched
  assert.ok(s.buildCSV([{ code: '=X', title: '@t', url: 'u' }], {})
    .includes("'=X,'@t,u"));

  // XLSX formula argument quote doubling
  const xlsx = Buffer.from(s.buildXLSX(
    [{ slug: 'a', code: 'A', title: 't', url: 'https://jable.tv/videos/a/?q="x"',
       thumb: null, duration: '', views: 1, hearts: 2, order: 0 }], {}))
    .toString('utf8');
  assert.ok(xlsx.includes('q=&quot;&quot;x&quot;&quot;'),
    'HYPERLINK argument quotes must be doubled');

  // import validation: folders/meta/ratings value types
  assert.strictEqual(s.validateImportData({
    ratings: { a: 5 },
    folders: { list: [{ id: 'f1', name: 'F' }], assign: { a: ['f1'] } },
    meta: { a: { v: 2, tags: ['x'], actresses: [{ id: 'i', name: 'n' }] } }
  }), null);
  assert.ok(s.validateImportData({ ratings: { a: '5' } }));
  assert.ok(s.validateImportData({ ratings: { a: 9 } }));
  assert.ok(s.validateImportData({ folders: { list: [{ id: 'f1' }] } }));
  assert.ok(s.validateImportData({ folders: { list: [{ id: 1, name: 'F' }] } }));
  assert.ok(s.validateImportData({ folders: { assign: { a: 'f1' } } }));
  assert.ok(s.validateImportData({ folders: { assign: { a: [1] } } }));
  assert.ok(s.validateImportData({ meta: { a: 'x' } }));
  assert.ok(s.validateImportData({ meta: { a: { tags: 'x' } } }));
  assert.ok(s.validateImportData({ meta: { a: { actresses: [{ id: 1 }] } } }));
  assert.ok(s.validateImportData({ meta: { a: { removedTags: [null] } } }));


  // writeBoth: GM write failure must not write the local mirror
  (function () {
    const local = new Map();
    const gm = new Map();
    let failGM = false;
    global.localStorage = {
      getItem: k => (local.has(k) ? local.get(k) : null),
      setItem: (k, v) => local.set(k, String(v)),
      removeItem: k => local.delete(k)
    };
    global.GM_setValue = (k, v) => {
      if (failGM && k === 'jfp_ratings_v1') throw new Error('gm fail');
      gm.set(k, String(v));
    };
    global.GM_getValue = (k, d) => (gm.has(k) ? gm.get(k) : d);
    global.GM_deleteValue = k => gm.delete(k);
    global.GM_listValues = () => Array.from(gm.keys());
    global.document = {
      addEventListener: () => {},
      querySelectorAll: () => [],
      querySelector: () => null,
      getElementById: () => null,
      createElement: () => ({
        style: {}, classList: { add: () => {} }, appendChild: () => {},
        querySelector: () => null, setAttribute: () => {},
        addEventListener: () => {}, remove: () => {}
      }),
      head: { appendChild: () => {} },
      body: { appendChild: () => {}, style: {} }
    };
    global.window = { addEventListener: () => {}, innerWidth: 1280 };
    global.location = { pathname: '/', href: '' };
    delete require.cache[require.resolve('../jable-favourites-plus.user.js')];
    const s2 = require('../jable-favourites-plus.user.js');
    local.set('jfp_dataset_v1',
      JSON.stringify({ items: [{ slug: 'a' }], complete: true }));
    assert.strictEqual(s2.enableDualWrite().ok, true);
    assert.strictEqual(s2.switchReadToGM().ok, true);
    failGM = true;
    assert.strictEqual(s2.saveJSON('jfp_ratings_v1', { a: 5 }), false);
    assert.strictEqual(local.has('jfp_ratings_v1'), false,
      'mirror must not be written when GM write fails');
    assert.strictEqual(gm.has('jfp_ratings_v1'), false);
  })();

  console.log('v1.31.2 audit-fix tests passed.');
})();

// --- Safari Userscripts: async (Promise) GM API must fall back to localStorage ---
(function () {
  const local = new Map();
  let gmWrites = 0;
  global.localStorage = {
    getItem: k => (local.has(k) ? local.get(k) : null),
    setItem: (k, v) => local.set(k, String(v)),
    removeItem: k => local.delete(k)
  };
  // quoid/userscripts style: every GM call returns a Promise
  global.GM_setValue = () => { gmWrites++; return Promise.resolve(); };
  global.GM_getValue = (k, d) => Promise.resolve(d);
  global.GM_deleteValue = () => Promise.resolve();
  global.GM_listValues = () => Promise.resolve([]);
  delete require.cache[require.resolve('../jable-favourites-plus.user.js')];
  const s = require('../jable-favourites-plus.user.js');

  assert.strictEqual(s.gmStorageAvailable(), false,
    'async GM must not be judged sync-available');
  assert.strictEqual(s.dualWriteEnabled(), false);
  // reads/writes go to localStorage only, never "[object Promise]"
  assert.strictEqual(s.saveJSON('jfp_ratings_v1', { a: 5 }), true);
  assert.deepStrictEqual(s.loadJSON('jfp_ratings_v1', {}), { a: 5 });
  s.setRaw('jfp_cols', '4');
  assert.strictEqual(s.getRaw('jfp_cols'), '4');
  assert.strictEqual(local.get('jfp_cols'), '4');
  s.removeRaw('jfp_cols');
  assert.strictEqual(local.has('jfp_cols'), false);
  assert.strictEqual(gmWrites, 0, 'async GM must never be written to');
  console.log('Async GM (Safari Userscripts) fallback tests passed.');
})();

// --- Mobile build: separate identity, identical code, mobile layout CSS ---
(function () {
  const fs = require('fs');
  const path = require('path');
  const main = fs.readFileSync(
    path.join(__dirname, '..', 'jable-favourites-plus.user.js'), 'utf8');
  const mobile = fs.readFileSync(
    path.join(__dirname, '..', 'jable-favourites-plus-mobile.user.js'), 'utf8');
  // code after the metadata block must be byte-identical (run build-mobile.js)
  const body = s => s.slice(s.indexOf('// ==/UserScript=='));
  assert.strictEqual(body(mobile), body(main),
    'mobile code must match main; re-run node build-mobile.js');
  assert.ok(mobile.includes('@namespace    https://github.com/milochen0106/jable-favourites-plus-mobile'));
  assert.ok(mobile.includes('@updateURL    https://raw.githubusercontent.com/milochen0106/jable-favourites-plus/main/jable-favourites-plus-mobile.user.js'));
  assert.ok(mobile.includes('Jable Favourites Plus Mobile'));
  const vMain = main.match(/\/\/ @version\s+(\S+)/)[1];
  const vMobile = mobile.match(/\/\/ @version\s+(\S+)/)[1];
  assert.strictEqual(vMobile, vMain, 'mobile version must match main');
  assert.ok(main.includes('@media(max-width:640px)'),
    'mobile layout media query must exist');
  console.log('Mobile build tests passed.');
})();


// --- Mobile dropdown bottom sheet styles ---
(function () {
  const sheet = m.panelSheetStyles();
  assert.strictEqual(sheet.position, 'fixed');
  assert.strictEqual(sheet.left, '8px');
  assert.strictEqual(sheet.right, '8px');
  assert.strictEqual(sheet.top, 'auto');
  assert.ok(sheet.bottom.includes('safe-area-inset-bottom'));
  assert.strictEqual(sheet.maxHeight, '60vh');
  assert.ok(Number(sheet.zIndex) >= 100001, 'sheet above overlay/toolbar');
  const fs = require('fs');
  const path = require('path');
  const main = fs.readFileSync(
    path.join(__dirname, '..', 'jable-favourites-plus.user.js'), 'utf8');
  // scroll must not close panels on mobile (tap/focus scroll killed dropdowns)
  assert.ok(!/addEventListener\('scroll'[\s\S]{0,200}closeAllDropdowns/.test(main),
    'scroll handler must not close dropdowns');
  assert.ok(main.includes('document.body.appendChild(panel)'),
    'mobile panel must move to body');
  console.log('Mobile dropdown sheet tests passed.');
})();

// --- Column options by width (mobile 2/3 only, iPad/desktop 2-5) ---
(function () {
  assert.deepStrictEqual(m.colOptionsForWidth(390), ['2', '3']);
  assert.deepStrictEqual(m.colOptionsForWidth(640), ['2', '3']);
  assert.deepStrictEqual(m.colOptionsForWidth(641), ['2', '3', '4', '5']);
  assert.deepStrictEqual(m.colOptionsForWidth(820), ['2', '3', '4', '5']); // iPad portrait
  assert.deepStrictEqual(m.colOptionsForWidth(1440), ['2', '3', '4', '5']);
  assert.strictEqual(m.effectiveCols('5', 390), 3);
  assert.strictEqual(m.effectiveCols('2', 390), 2);
  assert.strictEqual(m.effectiveCols('4', 820), 4);
  assert.strictEqual(m.effectiveCols('5', 1440), 5);
  assert.strictEqual(m.effectiveCols('', 390), 2);
  assert.strictEqual(m.effectiveCols('', 1440), 4);
  const fs = require('fs');
  const path = require('path');
  const main = fs.readFileSync(
    path.join(__dirname, '..', 'jable-favourites-plus.user.js'), 'utf8');
  assert.ok(main.includes('syncColOptions'), 'resize must sync column options');
  assert.ok(!main.includes('window.innerWidth > 860'),
    'iPad portrait must not be capped by the 860px branch');
  console.log('Column options tests passed.');
})();

// toast timers from mock tests would otherwise hold the process ~4s
process.exit(0);
