#!/usr/bin/env node
'use strict';
/*
 * 由主檔產生手機版 jable-favourites-plus-mobile.user.js。
 * 兩版程式碼完全相同（手機版面由主檔內的 ≤640px media query 提供），
 * 差別只在腳本身分：@name 加 Mobile、@namespace 加 -mobile、
 * @updateURL/@downloadURL 指向 mobile raw、@description 註明手機版。
 * 手機版是獨立腳本，資料與桌面版分開，靠 JSON 匯出/匯入互通。
 * 改完主檔後跑 `node build-mobile.js` 重新產生，不要手改 mobile 檔。
 */
const fs = require('fs');
const path = require('path');

const dir = __dirname;
const src = fs.readFileSync(path.join(dir, 'jable-favourites-plus.user.js'), 'utf8');

const RAW = 'https://raw.githubusercontent.com/milochen0106/jable-favourites-plus/main/';
let out = src;
function replaceOnce(oldText, newText) {
  const count = out.split(oldText).length - 1;
  if (count !== 1) {
    throw new Error('expected exactly 1 occurrence, got ' + count + ': ' + oldText.slice(0, 80));
  }
  out = out.replace(oldText, newText);
}

// @name 系列加 Mobile（保持各語言原名）
replaceOnce('// @name         Jable Favourites Plus（收藏匯出／評級／隨機播放）',
  '// @name         Jable Favourites Plus Mobile（手機版：收藏匯出／評級／隨機播放）');
replaceOnce('// @name:en      Jable Favourites Plus (export / ratings / random playback)',
  '// @name:en      Jable Favourites Plus Mobile (export / ratings / random playback)');
replaceOnce('// @name:zh-CN   Jable Favourites Plus（收藏导出／评级／随机播放）',
  '// @name:zh-CN   Jable Favourites Plus Mobile（手机版：收藏导出／评级／随机播放）');
replaceOnce('// @name:ja      Jable Favourites Plus（お気に入りエクスポート／評価／ランダム再生）',
  '// @name:ja      Jable Favourites Plus Mobile（モバイル版：お気に入りエクスポート／評価／ランダム再生）');

// 獨立腳本身分：GM 儲存與桌面版分開
replaceOnce('// @namespace    https://github.com/milochen0106/jable-favourites-plus',
  '// @namespace    https://github.com/milochen0106/jable-favourites-plus-mobile');

// 更新來源指向 mobile 檔本身
replaceOnce('// @updateURL    ' + RAW + 'jable-favourites-plus.user.js',
  '// @updateURL    ' + RAW + 'jable-favourites-plus-mobile.user.js');
replaceOnce('// @downloadURL  ' + RAW + 'jable-favourites-plus.user.js',
  '// @downloadURL  ' + RAW + 'jable-favourites-plus-mobile.user.js');

// @description 開頭註明手機版（四語）
replaceOnce('// @description  Jable 會員收藏增強：',
  '// @description  【手機版】Jable 會員收藏增強（窄螢幕橫移版面，資料與桌面版分開、靠 JSON 互通）：');
replaceOnce('// @description:en  Jable favourites manager:',
  '// @description:en  [Mobile] Jable favourites manager (narrow-screen layout; data separate from desktop, sync via JSON):');
replaceOnce('// @description:zh-CN  Jable 会员收藏增强：',
  '// @description:zh-CN  【手机版】Jable 会员收藏增强（窄屏横移版面，数据与桌面版分开、靠 JSON 互通）：');
replaceOnce('// @description:ja  Jable お気に入り管理：',
  '// @description:ja  【モバイル版】Jable お気に入り管理（狭い画面向けレイアウト、データはデスクトップ版と分離・JSONで同期）：');

const dest = path.join(dir, 'jable-favourites-plus-mobile.user.js');
fs.writeFileSync(dest, out);
const version = (out.match(/\/\/ @version\s+(\S+)/) || [])[1];
console.log('wrote jable-favourites-plus-mobile.user.js v' + version +
  ' (' + Buffer.byteLength(out) + ' bytes)');
