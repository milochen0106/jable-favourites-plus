// ==UserScript==
// @name         Jable Favourites Plus Mobile（手機版：收藏匯出／評級／隨機播放）
// @name:en      Jable Favourites Plus Mobile (export / ratings / random playback)
// @name:zh-CN   Jable Favourites Plus Mobile（手机版：收藏导出／评级／随机播放）
// @name:ja      Jable Favourites Plus Mobile（モバイル版：お気に入りエクスポート／評価／ランダム再生）
// @namespace    https://github.com/milochen0106/jable-favourites-plus-mobile
// @author       milochen0106
// @license      MIT
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAJbElEQVR42u1bbWxb1Rl+3nPOtX39kdhp44q1AiaKqKBspWZpaAcusAE/RtEkDD8m8WPaj4EECNgAoaHyLaFuYlDY+BBMYy0CvI/uA1UT0iBCQMtmxiItLZ1URqGN2iROYse+du45590P22mc0LRoNLWRX+n8cO69jp/nvO9zvu4DzAlGRhKOHalUykGLRiqVcuq/j070GWoGDyKAAYD7ruraO1ngxrVVS5bCeedPRV3/vH79+tjYWOuAl3KCh4aGphqf0+m0GhgYMKjjWZAABgiZjKBs1uw/56IrpRC3WaC/zBYACwbZBAmxU/DuLeHg2z1EG1jIddYaC5BoDQp4mgjPGmOnpqZKz+zd+/d692wWwP32OARsFgL328Fz+nfElXONYUbFGggiMAADIG4tfhMO4dehAEKlIopeCUIIMHNLwBdCIBZLQCkFY0ye2W4tlbwnhoZ25VOplJPL5fzPJIAzGUnZrBlc1Z/uEc6bBasNg0Eg0YBmwOiBwDOmYn82NWrjxoppawUR0CL4QUQgIh0KuRQOx1QsFocQIq919YZc7q3XAAgA8zJBZQHsW3lVUPPkgwbMYGYiUnMFQhChUq1IrbUkoaCUaJn657p4EdjxvDI8r8Tj4yM6mVzeEw7HdvT1bXzImOIjuVyuXvFHdUFcl80aIB8EsK7MlphIHofl+j/llmkAw1pGxWcoJSGEImZ2jhw5yPn8YaFU8D4hYr8DYNPpdBM+AQBGKmaC1zp9+vnCWCDiCpx/Vgglz0IINDqK8vkjdPDgR9NKOVdfcMElVw8MDGggI5sIqCdSW+KXgjDlWVx0votHfpiEFIC1R4XJcQJULpecYnFCB4PB369de8nFQJYzmRoJ7drpTQKgBPCDTQlc9LUwTluqoDWjXqlgZkgp6PDhQ6hWy0pK9eBsMWwrAgQBStJMCwYIRc/i8m9EsGFNGFYBmy6OYapiEQqIWfcKCAE1OnpYSynSF164MZ3NZk0mk5GqXcATAeUqo1jSkLMm68YAt16/BFIA0IyNayPYsm0MB0f8WfcwYhEBomnyfZ+FEA/29/dfCWBatUvPlyoWF6+J4KoNUYzlNQIOwdbFb915LqpVBgFIrw1jy83LUK7UxHDaZyzpUfjrO1N4M1cU5XKBYrFE365dvt61K2vaggAGEHQE9v63ip98fyn6v90NjOiZ66WCmVnEWAPcdsPSow/3Kux6fRI/fymPYEDA88omFltiU6nIxlwOr4s20TkoBYxOamy6/QAeeOgQJsY1vCmLyXE9I3iNUpmsX5sY13jgoUPYdPsBjE5oBJQgzytbIrhE4rKWEcHGBGtumx3WAuGggFSEzU8fwY2PDmOaGY6ipuk4M+AowjQzbnx0GJufPgKpCOEgwTLPfC8Rl1qCAGstfF9D6+bm+xrWNk/dLdcAnrk8gJd3TuDx7aMId0sYyzAW9cYId0s8vn0UL++cwJnLA2CuPducVbVVrDq1qc0IhUIIBAL1SqdZVU/wfR+VSqUpG4gAr2qR7HXQd64LXWUYAyS6BUBAoWigq4y+81wkex14VYuFFm2njAClFEZGRnHPPXfhjjtuxfh4EUrJ+rBlEY9HsW3bK7jrrrsRiUSassEYRjwm0b86DL9qkfhKAH/eOQFfM665vAt+hbHu3DC6IgITRQOljr1B1BIZEI1GYS1BKVUHaBCNhuG67oL7DSpAEER4+KnDePLVMYwXDb77RhdefGAFpD2xXbGW0ABmnqcBzDxPAxpz//GixU3X9uDfB31s+vEB3PvLwwCApd0Kf3ijgO/c8jH2HPJx07U9GC9aSNGiGfBZo8DcZfc8whiIugJv5Ep46tU8PhnxsWKZg2mfoQ1jaVzhzX+W8L0fHcC5ZwURdcU8AWw5Aj5fxjDcEGHg/RKCAYHeuMK0fxShNozeuELBsxh4v4RwSDStDtuegMZYH3EFmGuA54Y2DClq91h7HDFu11Xw8YAxn9h+ZfvvB/y/C60OAR0COgR0COgQ0CGgQ0CHgA4BHQI6BHQI6BDQIaBDQIeAxYz6WywL3MFfXgKYGUophMPuMe+ZnvYX3NBs+wwIBoNYuXIlrEXTNnjjMKRQKEBrH0KI9ieAqHby02j5fB6rV6/Ghg3rUS57kFLOulfAGMann356zPOBLyrUYoHXWmNsLA8pBQKBINas+Toee+yniERclMuVpl6WUmJqqoQPPvgXgsHQZ54QtQ0BRLVT3mXLkrjllpvhuiGcccYZ2LgxjXi8G+Wy1wS+di4Ywbvv7saePXsQCgXbnwCtNZLJJO69924AtT19z6vMA9+ofSEEXnjhVyiXy+ju7oYx5stRAiMjeTiOU393TzaBt9bCWotEogvbtr2MHTv+iFgsdtLAM/PiviBBRJBSQko5cyJcOwFmCEFwXReBgMQrr/wWd955NxzHOWm/AwALgcqiE9AYAWpzAAkpFaQEfN/gww//g2effQ7bt78EISSUkl+oF6GWhYZjsYQDcKlYVM8tKgHGGExOFuA4CpVKBYVCAYcODWPfvn3YvXs33nrrbYyNjaGrq6tJD77ApIcQAq4bhrW2GgiMLU4GWGsRDAaxf/9HuPTSy+p/45n3f0qlmvMkHA4jHo+fzJqHlFJHIjHHGLN1cHCwnEqlnEXPgLmakEgkZog6WeBrQ7Hmnp4eYa3Nl0reEwA4l8vpUzYTbMz8jDEwxpw07xERwVqLaDSme3tPk8aYrQ0fERbbIzDf6XHSaYe1BkSkk8nlUmv/L74/viWTychcLqebNIAYBMKXJho9TyR0MrlcEaH8ySeT1w8PD5YHBwdFY61dt8w4zIBPJ8hqK4NuhNY+h0Jh//TTz1bhcCRvjL5ueDjn1Z0iRw0T/0ilnNVDAyWAnogIyQBPL8yq5sbcvGFYOvWtNsxprZmZWQihE4kkrVjxVQfAa8Xi8Nl16xyy2WyT0lLDLvvx+d9MlH1zsEsqd9z4lhiWQAzUjZPMeCEg1TPGo1BpikvVsqZWMY2CQSQoEulSrhtGJNIFa80YgK3vvfe3hwHoTCYj54KfyWcGxH0Arl/V960oOXdYoitcEjhqnAR6APxCMZ4PBYvd1sasaLXtRAYzlwBUjOEnPa/mGp2Fkxcs6NnG6f2r1l8REnLdpDHWkJXEwiSkkB9Cv3etEW+f3eVsgHT6jLGG2cpTXPc1qyehau3k854XrQwNDUwBJ26gnolXj2Odb5dIp9PqRNX6f0UCLCejkaKvAAAAAElFTkSuQmCC
// @homepageURL  https://github.com/milochen0106/jable-favourites-plus
// @supportURL   https://github.com/milochen0106/jable-favourites-plus/issues
// @updateURL    https://raw.githubusercontent.com/milochen0106/jable-favourites-plus/main/jable-favourites-plus-mobile.user.js
// @downloadURL  https://raw.githubusercontent.com/milochen0106/jable-favourites-plus/main/jable-favourites-plus-mobile.user.js
// @version      1.32.2
// @description  【手機版】Jable 會員收藏增強（窄螢幕橫移版面，資料與桌面版分開、靠 JSON 互通）：掃描全部收藏、女優/標籤分類與稽核、搜尋篩選、五星評級、資料夾、隨機播放、hover 預覽、Excel/CSV/JSON/TXT/圖片包匯出。資料存於 Tampermonkey 儲存（GM_setValue），遷移過渡期雙寫 localStorage 鏡像、完成後清除舊副本；僅向 jable.tv 與其 CDN 發送節流後的同站請求，不處理帳密，不修改站方收藏。
// @description:en  [Mobile] Jable favourites manager (narrow-screen layout; data separate from desktop, sync via JSON): full scan, actress/tag classification and audit, search and filters, five-star ratings, folders, random playback, hover previews, Excel/CSV/JSON/TXT/cover-ZIP export. Data stays in Tampermonkey storage (GM_setValue); only throttled same-site requests to jable.tv and its CDN; never handles passwords or modifies site favourites.
// @description:zh-CN  【手机版】Jable 会员收藏增强（窄屏横移版面，数据与桌面版分开、靠 JSON 互通）：扫描全部收藏、女优/标签分类与稽核、搜索筛选、五星评级、资料夹、随机播放、hover 预览、Excel/CSV/JSON/TXT/图片包导出。数据存于 Tampermonkey 储存（GM_setValue）；仅向 jable.tv 与其 CDN 发送节流后的同站请求，不处理帐密，不修改站方收藏。
// @description:ja  【モバイル版】Jable お気に入り管理（狭い画面向けレイアウト、データはデスクトップ版と分離・JSONで同期）：全件スキャン、女優／タグ分類と監査、検索・フィルター、5段階評価、フォルダ、ランダム再生、ホバープレビュー、Excel/CSV/JSON/TXT/カバーZIPエクスポート。データは Tampermonkey ストレージ（GM_setValue）に保存。jable.tv とその CDN へのスロットル付き同一サイトリクエストのみ。パスワードは扱わず、サイトのお気に入りは変更しません。
// @match        https://jable.tv/my/favourites/*
// @match        https://jable.tv/videos/*
// @run-at       document-idle
// @grant        GM_xmlhttpRequest
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_deleteValue
// @grant        GM_listValues
// @grant        unsafeWindow
// @connect      assets-cdn.jable.tv
// @connect      assets.jable.tv
// ==/UserScript==

(function () {
  'use strict';
  var SCRIPT_VERSION = (typeof GM_info !== 'undefined' && GM_info.script &&
    GM_info.script.version) || '1.32.2';

  /* ============================================================
   * 常數與本機儲存鍵
   * ============================================================ */
  var KEYS = {
    dataset: 'jfp_dataset_v1', // {items:[], total, complete, nextPage, updated_at}
    ratings: 'jfp_ratings_v1', // {slug: 1..5}
    queue: 'jfp_queue_v1',     // {mode, scopeKey, remaining:[slug], history:[slug], autoNext}
    folders: 'jfp_folders_v1', // {list:[{id,name}], assign:{slug:[folderId]}}
    meta: 'jfp_meta_v1',       // {slug:{actresses:[{id,name}],tags:[],v:2,at}} 站方女優/標籤快取
    scanCheckpoint: 'jfp_scan_checkpoint_v1' // 掃描中的暫存，完成才覆蓋 dataset
  };
  var PAGE_THROTTLE_MIN = 1200;  // 翻頁間隔下限 ms（1.1.0 放慢，降低站方節流機率）
  var PAGE_THROTTLE_MAX = 1800;  // 翻頁間隔上限 ms
  var PAGE_WAIT_TIMEOUT = 15000; // 等待分頁內容更換的逾時 ms（單次嘗試）
  var RENDER_BATCH = 48;         // overlay 每次渲染卡片數
  var EXCLUDE_RECENT = 30;       // 隨機播放排除最近播過的數量

  /* ============================================================
   * 純函式工具（不碰 DOM，可獨立測試）
   * ============================================================ */

  // 從 href 取出 slug：/videos/{slug}/，slug 為小寫番號型態
  function extractSlug(href) {
    if (!href) return null;
    var m = String(href).match(/\/videos\/([A-Za-z0-9][A-Za-z0-9-]*)\/?(?:[?#]|$)/);
    return m ? m[1].toLowerCase() : null;
  }

  // 番號 = slug 大寫
  function deriveCode(slug) {
    return slug ? String(slug).toUpperCase() : '';
  }

  // 標題通常以大寫番號開頭（例：ABCD-123 標題文字）。
  // 回傳 {code, title}：title 為去掉番號前綴後的乾淨標題；
  // 若標題前綴與 slug 推導番號不一致，以 slug 為準（連結是唯一鍵），標題原樣保留。
  function parseCodeTitle(rawTitle, slug) {
    var code = deriveCode(slug);
    var title = String(rawTitle || '').replace(/\s+/g, ' ').trim();
    if (code && title.toUpperCase().indexOf(code) === 0) {
      var rest = title.slice(code.length).replace(/^[\s\-–—:：|]+/, '').trim();
      if (rest) title = rest;
    }
    return { code: code, title: title };
  }

  // 從任意文字找片長 mm:ss 或 hh:mm:ss
  function findDuration(text) {
    var m = String(text || '').match(/\b(\d{1,2}):([0-5]\d)(?::([0-5]\d))?\b/);
    if (!m) return null;
    var a = parseInt(m[1], 10), b = parseInt(m[2], 10);
    var sec = m[3] !== undefined ? a * 3600 + b * 60 + parseInt(m[3], 10) : a * 60 + b;
    return { text: m[0], seconds: sec };
  }

  function durationToSeconds(text) {
    var d = findDuration(text);
    return d ? d.seconds : null;
  }

  // 解析觀看數/愛心數這類緊湊數字：1,234 / 12.3K / 1.2M / 3.4萬
  function parseCompactNumber(text) {
    if (text === null || text === undefined) return null;
    var s = String(text).replace(/[\s,]/g, '').trim();
    var m = s.match(/(\d+(?:\.\d+)?)\s*([KkMm萬万億亿])?/);
    if (!m) return null;
    var n = parseFloat(m[1]);
    var unit = m[2] || '';
    if (unit === 'K' || unit === 'k') n *= 1e3;
    else if (unit === 'M' || unit === 'm') n *= 1e6;
    else if (unit === '萬' || unit === '万') n *= 1e4;
    else if (unit === '億' || unit === '亿') n *= 1e8;
    return Math.round(n);
  }

  // CSV 欄位跳脫：含逗號/引號/換行時以雙引號包覆，內部引號加倍
  function csvEscape(value) {
    if (value === null || value === undefined) return '';
    var s = String(value);
    // 公式注入防護：字串欄位以 = + - @（或 tab/CR）開頭時前綴單引號，
    // Excel/Sheets 不會把它當公式執行；數字型別不受影響。
    if (typeof value === 'string' && /^[=+\-@\t\r]/.test(s)) s = "'" + s;
    if (/[",\n\r]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function buildCSV(items, ratings) {
    ratings = ratings || {};
    var lines = [[t('番號'), t('標題'), t('連結'), t('片長'), t('觀看數'), t('愛心數'), t('喜愛等級')].join(',')];
    items.forEach(function (it) {
      lines.push([
        csvEscape(it.code),
        csvEscape(it.title),
        csvEscape(it.url),
        csvEscape(it.duration || ''),
        csvEscape(it.views === null || it.views === undefined ? '' : it.views),
        csvEscape(it.hearts === null || it.hearts === undefined ? '' : it.hearts),
        csvEscape(ratings[it.slug] || '')
      ].join(','));
    });
    return '\uFEFF' + lines.join('\r\n') + '\r\n'; // UTF-8 BOM，Excel 直接開不亂碼
  }

  function buildTXT(items) {
    return items.map(function (it) {
      return it.code + ' ' + it.title;
    }).join('\n') + '\n';
  }

  function buildJSON(items, ratings, extra) {
    ratings = ratings || {};
    return JSON.stringify({
      source: 'jable-favourites-plus',
      exported_at: new Date().toISOString(),
      count: items.length,
      items: items.map(function (it) {
        return {
          slug: it.slug, code: it.code, title: it.title, url: it.url,
          thumb: it.thumb || null,
          duration: it.duration || null,
          durationSec: it.durationSec || durationToSeconds(it.duration),
          views: it.views === undefined ? null : it.views,
          hearts: it.hearts === undefined ? null : it.hearts,
          rating: ratings[it.slug] || null,
          order: it.order
        };
      }),
      ratings: ratings,
      folders: extra && extra.folders ? extra.folders : null,
      meta: extra && extra.meta ? extra.meta : null
    }, null, 2);
  }

  /* ---- XLSX 匯出（無外部函式庫：stored zip + SpreadsheetML）----
   * CSV 在 Excel 裡沒有欄寬/凍結/篩選，排版必然難看；XLSX 版預先設定：
   * 欄寬、標題列深底白字、凍結首列、自動篩選、標題自動換行、連結可點。 */
  function xmlEscape(s) {
    return String(s === null || s === undefined ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&apos;')
      .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, '');
  }

  var CRC_TABLE = null;
  function crc32(bytes) {
    if (!CRC_TABLE) {
      CRC_TABLE = [];
      for (var n = 0; n < 256; n++) {
        var c = n;
        for (var k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
        CRC_TABLE[n] = c >>> 0;
      }
    }
    var crc = 0xFFFFFFFF;
    for (var i = 0; i < bytes.length; i++) {
      crc = CRC_TABLE[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8);
    }
    return (crc ^ 0xFFFFFFFF) >>> 0;
  }

  function zipStore(files) {
    // files: [{name, data:Uint8Array}]，stored（不壓縮）zip
    var encoder = new TextEncoder();
    var chunks = [];
    var central = [];
    var offset = 0;
    function u16(v) { return [v & 0xFF, (v >>> 8) & 0xFF]; }
    function u32(v) { return [v & 0xFF, (v >>> 8) & 0xFF, (v >>> 16) & 0xFF, (v >>> 24) & 0xFF]; }
    files.forEach(function (f) {
      var nameBytes = encoder.encode(f.name);
      var crc = crc32(f.data);
      var local = new Uint8Array([].concat(
        u32(0x04034b50), u16(20), u16(0x0800), u16(0), u16(0), u16(0x21),
        u32(crc), u32(f.data.length), u32(f.data.length),
        u16(nameBytes.length), u16(0)
      ));
      chunks.push(local, nameBytes, f.data);
      var cen = new Uint8Array([].concat(
        u32(0x02014b50), u16(20), u16(20), u16(0x0800), u16(0), u16(0), u16(0x21),
        u32(crc), u32(f.data.length), u32(f.data.length),
        u16(nameBytes.length), u16(0), u16(0), u16(0), u16(0), u32(0), u32(offset)
      ));
      central.push(cen, nameBytes);
      offset += local.length + nameBytes.length + f.data.length;
    });
    var centralSize = central.reduce(function (s, c) { return s + c.length; }, 0);
    var end = new Uint8Array([].concat(
      u32(0x06054b50), u16(0), u16(0), u16(files.length), u16(files.length),
      u32(centralSize), u32(offset), u16(0)
    ));
    var all = chunks.concat(central, [end]);
    var total = all.reduce(function (s, c) { return s + c.length; }, 0);
    var out = new Uint8Array(total);
    var pos = 0;
    all.forEach(function (c) { out.set(c, pos); pos += c.length; });
    return out;
  }

  // XLSX 公式字串參數：內部雙引號加倍跳脫後再做 XML 跳脫，
  // 避免網址含引號時跳出 HYPERLINK/IMAGE 公式。
  function formulaArg(value) {
    return xmlEscape(String(value === null || value === undefined ? '' : value)
      .replace(/"/g, '""'));
  }
  function buildXLSX(items, ratings, images) {
    ratings = ratings || {};
    var encoder = new TextEncoder();
    function colName(i) { return String.fromCharCode(65 + i); }
    function inlineCell(ref, value, style) {
      return '<c r="' + ref + '"' + (style ? ' s="' + style + '"' : '') +
        ' t="inlineStr"><is><t xml:space="preserve">' + xmlEscape(value) + '</t></is></c>';
    }
    function numCell(ref, value, style) {
      if (value === null || value === undefined || value === '') {
        return '<c r="' + ref + '"' + (style ? ' s="' + style + '"' : '') + '/>';
      }
      return '<c r="' + ref + '"' + (style ? ' s="' + style + '"' : '') + '><v>' + Number(value) + '</v></c>';
    }
    var hasImages = !!(images && images.length);
    var headers = [t('番號'), t('縮圖'), t('標題'), t('連結'), t('片長'), t('觀看數'), t('愛心數'), t('喜愛等級'), t('縮圖連結')];
    var rows = [];
    rows.push('<row r="1" ht="24" customHeight="1">' + headers.map(function (h, i) {
      return inlineCell(colName(i) + '1', h, 1);
    }).join('') + '</row>');
    items.forEach(function (it, idx) {
      var r = idx + 2;
      var rating = ratings[it.slug] || null;
      rows.push('<row r="' + r + '" ht="54" customHeight="1">' +
        inlineCell('A' + r, it.code, 3) +
        (it.thumb && !hasImages
          ? '<c r="B' + r + '" s="3"><f>_xlfn.IMAGE(&quot;' + formulaArg(it.thumb) + '&quot;)</f></c>'
          : '<c r="B' + r + '" s="3"/>') +
        inlineCell('C' + r, it.title, 2) +
        '<c r="D' + r + '" s="4" t="str"><f>HYPERLINK(&quot;' + formulaArg(it.url) + '&quot;,&quot;' + formulaArg(t('開啟')) + '&quot;)</f><v>' + xmlEscape(t('開啟')) + '</v></c>' +
        inlineCell('E' + r, it.duration || '', 3) +
        numCell('F' + r, it.views, 5) +
        numCell('G' + r, it.hearts, 5) +
        numCell('H' + r, rating, 3) +
        (it.thumb
          ? '<c r="I' + r + '" s="4" t="str"><f>HYPERLINK(&quot;' + formulaArg(it.thumb) + '&quot;,&quot;' + formulaArg(t('圖片')) + '&quot;)</f><v>' + xmlEscape(t('圖片')) + '</v></c>'
          : '<c r="I' + r + '" s="3"/>') +
        '</row>');
    });
    var lastRow = items.length + 1;
    var sheet = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" ' +
      'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' +
      '<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>' +
      '<sheetFormatPr defaultRowHeight="15"/>' +
      '<cols><col min="1" max="1" width="15"/><col min="2" max="2" width="22"/>' +
      '<col min="3" max="3" width="68"/><col min="4" max="4" width="10"/>' +
      '<col min="5" max="5" width="11"/><col min="6" max="6" width="13"/>' +
      '<col min="7" max="7" width="13"/><col min="8" max="8" width="11"/>' +
      '<col min="9" max="9" width="10"/></cols>' +
      '<sheetData>' + rows.join('') + '</sheetData>' +
      '<autoFilter ref="A1:I' + lastRow + '"/>' +
      (hasImages ? '<drawing r:id="rId1"/>' : '') +
      '</worksheet>';
    var styles = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
      '<fonts count="3">' +
      '<font><sz val="11"/><name val="Calibri"/></font>' +
      '<font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>' +
      '<font><u/><sz val="11"/><color rgb="FF0563C1"/><name val="Calibri"/></font>' +
      '</fonts>' +
      '<fills count="3"><fill><patternFill patternType="none"/></fill>' +
      '<fill><patternFill patternType="gray125"/></fill>' +
      '<fill><patternFill patternType="solid"><fgColor rgb="FF17171D"/></patternFill></fill></fills>' +
      '<borders count="2"><border/>' +
      '<border><left style="thin"><color rgb="FFD9D9E3"/></left><right style="thin"><color rgb="FFD9D9E3"/></right>' +
      '<top style="thin"><color rgb="FFD9D9E3"/></top><bottom style="thin"><color rgb="FFD9D9E3"/></bottom></border></borders>' +
      '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
      '<cellXfs count="6">' +
      '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>' +
      '<xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>' +
      '<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf>' +
      '<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>' +
      '<xf numFmtId="0" fontId="2" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>' +
      '<xf numFmtId="3" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>' +
      '</cellXfs></styleSheet>';
    var workbook = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" ' +
      'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' +
      '<sheets><sheet name="' + t('收藏') + '" sheetId="1" r:id="rId1"/></sheets>' +
      '<calcPr fullCalcOnLoad="1"/></workbook>';
    var contentTypes = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
      '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
      '<Default Extension="xml" ContentType="application/xml"/>' +
      '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' +
      '<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>' +
      '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>' +
      (hasImages
        ? '<Default Extension="jpg" ContentType="image/jpeg"/>' +
          '<Override PartName="/xl/drawings/drawing1.xml" ContentType="application/vnd.openxmlformats-officedocument.drawing+xml"/>'
        : '') +
      '</Types>';
    var rels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>' +
      '</Relationships>';
    var wbRels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>' +
      '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>' +
      '</Relationships>';
    var parts = [
      { name: '[Content_Types].xml', data: encoder.encode(contentTypes) },
      { name: '_rels/.rels', data: encoder.encode(rels) },
      { name: 'xl/workbook.xml', data: encoder.encode(workbook) },
      { name: 'xl/_rels/workbook.xml.rels', data: encoder.encode(wbRels) },
      { name: 'xl/worksheets/sheet1.xml', data: encoder.encode(sheet) },
      { name: 'xl/styles.xml', data: encoder.encode(styles) }
    ];
    if (hasImages) {
      // 圖片實體嵌入：錨定在 B 欄各列，任何 Excel 版本都看得到，
      // 不依賴 Microsoft 365 的 IMAGE 公式。
      var anchors = images.map(function (img, i) {
        var rowIdx = img.index + 1; // 資料列從第 2 列起，0-based
        return '<xdr:oneCellAnchor><xdr:from><xdr:col>1</xdr:col><xdr:colOff>0</xdr:colOff>' +
          '<xdr:row>' + rowIdx + '</xdr:row><xdr:rowOff>0</xdr:rowOff></xdr:from>' +
          '<xdr:ext cx="' + (150 * 9525) + '" cy="' + (68 * 9525) + '"/>' +
          '<xdr:pic><xdr:nvPicPr><xdr:cNvPr id="' + (i + 2) + '" name="thumb' + (i + 1) + '"/>' +
          '<xdr:cNvPicPr><a:picLocks noChangeAspect="1"/></xdr:cNvPicPr></xdr:nvPicPr>' +
          '<xdr:blipFill><a:blip r:embed="rId' + (i + 1) + '"/>' +
          '<a:stretch><a:fillRect/></a:stretch></xdr:blipFill>' +
          '<xdr:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="' + (150 * 9525) +
          '" cy="' + (68 * 9525) + '"/></a:xfrm>' +
          '<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></xdr:spPr></xdr:pic>' +
          '<xdr:clientData/></xdr:oneCellAnchor>';
      }).join('');
      var drawing = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
        '<xdr:wsDr xmlns:xdr="http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing" ' +
        'xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" ' +
        'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' +
        anchors + '</xdr:wsDr>';
      var drawingRels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
        images.map(function (img, i) {
          return '<Relationship Id="rId' + (i + 1) +
            '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" ' +
            'Target="../media/image' + (i + 1) + '.jpg"/>';
        }).join('') + '</Relationships>';
      var sheetRels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
        '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/drawing" ' +
        'Target="../drawings/drawing1.xml"/></Relationships>';
      parts.push({ name: 'xl/worksheets/_rels/sheet1.xml.rels', data: encoder.encode(sheetRels) });
      parts.push({ name: 'xl/drawings/drawing1.xml', data: encoder.encode(drawing) });
      parts.push({ name: 'xl/drawings/_rels/drawing1.xml.rels', data: encoder.encode(drawingRels) });
      images.forEach(function (img, i) {
        parts.push({ name: 'xl/media/image' + (i + 1) + '.jpg', data: img.data });
      });
    }
    return zipStore(parts);
  }

  // Fisher–Yates 洗牌（rng 可注入以便測試）
  function shuffle(arr, rng) {
    rng = rng || Math.random;
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  // 依喜愛等級加權抽一筆：weight = rating^2，未評級 weight = 1
  function weightedPick(items, ratings, rng) {
    if (!items.length) return null;
    rng = rng || Math.random;
    var weights = items.map(function (it) {
      var r = (ratings || {})[it.slug] || 0;
      return r > 0 ? r * r : 1;
    });
    var total = weights.reduce(function (s, w) { return s + w; }, 0);
    var roll = rng() * total;
    for (var i = 0; i < items.length; i++) {
      roll -= weights[i];
      if (roll < 0) return items[i];
    }
    return items[items.length - 1];
  }


  // 女優名稱驗證：站方導覽文字（如「選片」）曾被誤抓為姓名並寫入快取，
  // 這類值一律視為未解析，絕不顯示成姓名、也不再寫入快取。
  function cleanActressName(raw) {
    return String(raw || '').replace(/\s+/g, ' ').trim()
      .replace(/^[#/]+\s*/, '')
      .replace(/^(女優|演員|模特)[:：]\s*/, '')
      .replace(/\s*出演的.*$/, '')
      .replace(/\s*的AV.*$/i, '')
      .replace(/\s*AV(在線|線上).*$/i, '')
      .replace(/\s*(在線看|線上看|在線觀看|線上觀看)\s*$/, '')
      .replace(/\s*(的影片|的作品|的視頻|的動画|の影片|の作品|の動画|のビデオ|影片|視頻|動画)\s*$/, '')
      .replace(/\s*[（(][^）)]*[）)]\s*$/, '')
      .trim();
  }
  function isValidActressName(name) {
    var n = cleanActressName(name);
    if (n.length < 2 || n.length > 24) return false;
    if (/^[\d\s.,:：-]+$/.test(n)) return false;
    if (/選片|首頁|女優|演員|模特|分類|標籤|排行|熱門|最新|最近|更新|上架|受歡迎|人氣|精選|必看|推薦|相關|搜尋|登入|註冊|收藏|影片|視頻|作品|動画|ビデオ|未解析|jable|https?:/i.test(n)) return false;
    return true;
  }
  function hasUsableActressName(entry) {
    if (!entry) return false;
    if (entry.manual && String(entry.name || '').trim()) return true;
    return isValidActressName(entry.name);
  }
  function usableActressName(entry) {
    if (entry && entry.manual && String(entry.name || '').trim()) {
      return String(entry.name).trim();
    }
    return cleanActressName(entry && entry.name);
  }
  function actressDisplayName(entry) {
    if (!entry) return t('未解析女優');
    if (hasUsableActressName(entry)) return usableActressName(entry);
    if (isValidActressName(entry.name)) return cleanActressName(entry.name);
    var raw = String(entry.name || '').trim();
    if (raw.length === 1) return tf('{name}（名稱未解析）', { name: raw });
    return tf('未解析女優（{id}）', { id: String(entry.id || '').slice(0, 4) });
  }
  // 從候選文字（og:title / title / h1-h3）挑出像姓名的一段；
  // 整串與分隔段都驗證，導覽文字（選片等）會被擋下，挑不到回 null。

  // 女優資料稽核（純本機計算，不發請求）：同名多ID、同ID多名、未解析、
  // 疑似截斷ID（舊版只抓 [A-Za-z0-9]+，slug 含 - 或 _ 時會截斷合併不同人）
  function isSuspiciousActressId(id) {
    return !!id && id.indexOf('name:') !== 0 && /^[a-z]{1,8}$/.test(id);
  }
  function computeActressAudit(items, meta, cache) {
    var byId = {};
    var byName = {};
    var filmsNoActress = 0;
    var filmsNoUsable = 0;
    var manualEntries = 0;
    (items || []).forEach(function (it) {
      var entries = actressEntries((meta || {})[it.slug]);
      if (!entries.length) filmsNoActress++;
      if (!entries.some(hasUsableActressName)) filmsNoUsable++;
      var seenId = {};
      var seenName = {};
      entries.forEach(function (a) {
        if (a.manual) manualEntries++;
        if (!byId[a.id]) {
          byId[a.id] = { id: a.id, films: 0, names: {}, unresolved: 0, dead: 0, manual: !!a.manual, verifiedFilms: 0 };
        }
        if (!seenId[a.id]) { byId[a.id].films++; seenId[a.id] = true; if (a.idVerified) byId[a.id].verifiedFilms++; }
        if (a.nameDead) byId[a.id].dead++;
        if (hasUsableActressName(a)) {
          var nm = usableActressName(a);
          byId[a.id].names[nm] = true;
          if (!byName[nm]) byName[nm] = { name: nm, ids: {}, films: 0 };
          byName[nm].ids[a.id] = true;
          if (!seenName[nm]) { byName[nm].films++; seenName[nm] = true; }
        } else if (!a.nameDead) {
          byId[a.id].unresolved++;
        }
      });
    });
    var ids = Object.keys(byId).map(function (id) { return byId[id]; });
    var homonyms = Object.keys(byName).map(function (n) { return byName[n]; })
      .filter(function (x) { return Object.keys(x.ids).length > 1; })
      .sort(function (a, b) { return b.films - a.films; });
    var multiNameIds = ids.filter(function (x) {
      return Object.keys(x.names).length > 1;
    }).sort(function (a, b) { return b.films - a.films; });
    var unresolvedIds = ids.filter(function (x) { return x.unresolved > 0 && !x.manual; })
      .sort(function (a, b) { return b.films - a.films; });
    var suspiciousIds = ids.filter(function (x) {
      return !x.manual && x.verifiedFilms < x.films && (isSuspiciousActressId(x.id) ||
        Object.keys(x.names).some(function (n) {
          return n.toLowerCase() === String(x.id).toLowerCase();
        }) || Object.keys(x.names).length > 1);
    }).sort(function (a, b) { return b.films - a.films; });
    var genericNames = Object.keys(byName).filter(function (n) {
      return /^[A-Za-z]{2,8}$/.test(n);
    }).sort();
    var cacheMismatch = 0;
    if (cache) {
      Object.keys(cache).forEach(function (id) {
        var rec = byId[id];
        if (rec && isValidActressName(cache[id]) &&
            Object.keys(rec.names).length &&
            !rec.names[cleanActressName(cache[id])]) cacheMismatch++;
      });
    }
    return {
      totalFilms: (items || []).length,
      distinctIds: ids.length,
      filmsNoActress: filmsNoActress,
      filmsNoUsable: filmsNoUsable,
      manualEntries: manualEntries,
      homonyms: homonyms,
      multiNameIds: multiNameIds,
      unresolvedIds: unresolvedIds,
      unresolvedFilms: unresolvedIds.reduce(function (sum, x) { return sum + x.films; }, 0),
      deadIds: ids.filter(function (x) { return x.dead > 0; }),
      suspiciousIds: suspiciousIds,
      genericNames: genericNames,
      cacheMismatch: cacheMismatch
    };
  }
  function validateImportData(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      return t('檔案內容不是有效的備份物件');
    }
    if (data.items !== undefined) {
      if (!Array.isArray(data.items)) return t('items 欄位格式錯誤');
      if (data.items.length > 20000) return t('items 筆數異常（超過 20,000）');
      for (var i = 0; i < data.items.length; i++) {
        var it = data.items[i];
        if (!it || typeof it !== 'object' ||
            typeof it.slug !== 'string' || !/^[A-Za-z0-9_-]{1,80}$/.test(it.slug)) {
          return tf('items 第 {n} 筆 slug 格式錯誤', { n: i + 1 });
        }
        if (it.url !== undefined &&
            (typeof it.url !== 'string' ||
             !/^https:\/\/(www\.)?jable\.tv\/videos\//.test(it.url))) {
          return tf('items 第 {n} 筆 url 不是站方影片網址', { n: i + 1 });
        }
        if (it.thumb !== undefined && it.thumb !== null &&
            (typeof it.thumb !== 'string' ||
             !/^https:\/\/(assets-cdn|assets)\.jable\.tv\//.test(it.thumb))) {
          return tf('items 第 {n} 筆縮圖網址不是站方 CDN', { n: i + 1 });
        }
        if (it.title !== undefined &&
            (typeof it.title !== 'string' || it.title.length > 500)) {
          return tf('items 第 {n} 筆標題格式錯誤', { n: i + 1 });
        }
      }
    }
    function isPlainObject(v) {
      return !!v && typeof v === 'object' && !Array.isArray(v);
    }
    function isStringArray(v, max) {
      return Array.isArray(v) && v.length <= max && v.every(function (x) {
        return typeof x === 'string' && x.length <= 200;
      });
    }
    if (data.ratings !== undefined) {
      if (!isPlainObject(data.ratings) ||
          Object.keys(data.ratings).length > 20000) {
        return t('ratings 欄位格式錯誤');
      }
      for (var rSlug in data.ratings) {
        var rv = data.ratings[rSlug];
        if (typeof rv !== 'number' || !isFinite(rv) || rv < 1 || rv > 5) {
          return t('ratings 欄位格式錯誤');
        }
      }
    }
    if (data.folders !== undefined) {
      if (!isPlainObject(data.folders)) return t('folders 欄位格式錯誤');
      if (data.folders.list !== undefined) {
        if (!Array.isArray(data.folders.list) || data.folders.list.length > 500) {
          return t('folders 欄位格式錯誤');
        }
        for (var fi = 0; fi < data.folders.list.length; fi++) {
          var folder = data.folders.list[fi];
          if (!isPlainObject(folder) ||
              typeof folder.id !== 'string' || !folder.id || folder.id.length > 100 ||
              typeof folder.name !== 'string' || !folder.name || folder.name.length > 100) {
            return t('folders 欄位格式錯誤');
          }
        }
      }
      if (data.folders.assign !== undefined) {
        if (!isPlainObject(data.folders.assign) ||
            Object.keys(data.folders.assign).length > 20000) {
          return t('folders 欄位格式錯誤');
        }
        for (var aSlug in data.folders.assign) {
          if (!isStringArray(data.folders.assign[aSlug], 500)) {
            return t('folders 欄位格式錯誤');
          }
        }
      }
    }
    if (data.meta !== undefined) {
      if (!isPlainObject(data.meta) ||
          Object.keys(data.meta).length > 20000) {
        return t('meta 欄位格式錯誤');
      }
      for (var mSlug in data.meta) {
        var entry = data.meta[mSlug];
        if (!isPlainObject(entry)) return t('meta 欄位格式錯誤');
        if (entry.actresses !== undefined) {
          if (!Array.isArray(entry.actresses) || entry.actresses.length > 100) {
            return t('meta 欄位格式錯誤');
          }
          for (var ai = 0; ai < entry.actresses.length; ai++) {
            var actress = entry.actresses[ai];
            if (!isPlainObject(actress) ||
                (actress.id !== undefined && typeof actress.id !== 'string') ||
                (actress.name !== undefined && typeof actress.name !== 'string')) {
              return t('meta 欄位格式錯誤');
            }
          }
        }
        var stringFields = ['tags', 'manualTags', 'removedTags', 'removedActressIds'];
        for (var si = 0; si < stringFields.length; si++) {
          var field = stringFields[si];
          if (entry[field] !== undefined && !isStringArray(entry[field], 1000)) {
            return t('meta 欄位格式錯誤');
          }
        }
        if (entry.v !== undefined && typeof entry.v !== 'number') {
          return t('meta 欄位格式錯誤');
        }
      }
    }
    if (!data.items && !data.ratings && !data.folders && !data.meta) {
      return t('檔案裡沒有可匯入的資料（items/ratings/folders/meta 皆缺）');
    }
    return null;
  }
  function sanitizeImportedItems(items) {
    var seen = {};
    return (items || []).filter(function (it) {
      var slug = String((it && it.slug) || '').toLowerCase();
      if (!slug || seen[slug]) return false;
      seen[slug] = true;
      return true;
    }).map(function (it, i) {
      var slug = String(it.slug || '').toLowerCase();
      return Object.assign({}, it, {
        slug: slug,
        code: it.code || slug.toUpperCase(),
        title: it.title || slug.toUpperCase(),
        url: 'https://jable.tv/videos/' + slug + '/',
        thumb: (typeof it.thumb === 'string' &&
          /^https:\/\/(assets-cdn|assets)\.jable\.tv\//.test(it.thumb))
          ? it.thumb : null,
        durationSec: typeof it.durationSec === 'number'
          ? it.durationSec : durationToSeconds(it.duration),
        order: typeof it.order === 'number' ? it.order : i
      });
    });
  }
  function mergeImportedMeta(cur, incoming) {
    cur = cur || {};
    incoming = incoming || {};
    var curRemovedTags = {};
    (cur.removedTags || []).forEach(function (t) { curRemovedTags[t] = true; });
    var incRemovedTags = {};
    (incoming.removedTags || []).forEach(function (t) { incRemovedTags[t] = true; });
    var curRemovedIds = {};
    (cur.removedActressIds || []).forEach(function (id) { curRemovedIds[id] = true; });
    var incRemovedIds = {};
    (incoming.removedActressIds || []).forEach(function (id) { incRemovedIds[id] = true; });
    var curManualTags = {};
    (cur.manualTags || []).forEach(function (t) { curManualTags[t] = true; });
    var byId = {};
    var order = [];
    function addActress(a, priority, immune) {
      if (!a || !a.id) return;
      if (curRemovedIds[a.id] && priority < 4) return;
      if (incRemovedIds[a.id] && !immune) return;
      if (!byId[a.id]) { byId[a.id] = { entry: a, priority: priority }; order.push(a.id); }
      else if (priority > byId[a.id].priority) byId[a.id] = { entry: a, priority: priority };
    }
    actressEntries(incoming).forEach(function (a) { addActress(a, a && a.manual ? 3 : 1, false); });
    actressEntries(cur).forEach(function (a) { addActress(a, a && a.manual ? 4 : 2, !!(a && a.manual)); });
    var actresses = order.map(function (id) { return byId[id].entry; });
    var tagSet = {}; var tags = [];
    function addTag(t, immune) {
      if (!t || tagSet[t]) return;
      if (curRemovedTags[t] && !curManualTags[t]) return;
      if (incRemovedTags[t] && !immune) return;
      tagSet[t] = true; tags.push(t);
    }
    (incoming.tags || []).forEach(function (t) { addTag(t, false); });
    (incoming.manualTags || []).forEach(function (t) { addTag(t, false); });
    (cur.tags || []).forEach(function (t) { addTag(t, !!curManualTags[t]); });
    (cur.manualTags || []).forEach(function (t) { addTag(t, true); });
    var manualTags = [];
    (incoming.manualTags || []).forEach(function (t) {
      if (t && !incRemovedTags[t] && !curRemovedTags[t] && manualTags.indexOf(t) === -1) manualTags.push(t);
    });
    (cur.manualTags || []).forEach(function (t) {
      if (t && manualTags.indexOf(t) === -1) manualTags.push(t);
    });
    var merged = Object.assign({}, incoming, cur, {
      actresses: actresses, tags: tags, manualTags: manualTags,
      removedTags: Object.keys(Object.assign({}, incRemovedTags, curRemovedTags))
        .filter(function (t) { return !curManualTags[t]; }),
      removedActressIds: Object.keys(Object.assign({}, incRemovedIds, curRemovedIds))
    });
    if (cur.dead || incoming.dead) { merged.dead = true; delete merged.needsFetch; }
    return merged;
  }
  function pickActressNameFromTexts(entries) {
    var list = entries || [];
    for (var i = 0; i < list.length; i++) {
      var raw = String(list[i].text || '').replace(/\s+/g, ' ').trim();
      if (!raw) continue;
      var segments = [raw].concat(raw.split(/[-|–—·•:：\/]/));
      for (var j = 0; j < segments.length; j++) {
        var name = cleanActressName(segments[j]);
        if (isValidActressName(name)) return { name: name, source: list[i].source || '' };
      }
    }
    return null;
  }

  // 標籤複選 AND：影片必須同時擁有全部勾選標籤
  function matchesAllTags(tags, selected) {
    if (!selected || !selected.length) return true;
    if (!tags || !tags.length) return false;
    return selected.every(function (t) { return tags.indexOf(t) !== -1; });
  }

  // 預覽影片網址推導（2026-12-25 實站診斷）：站方真實預覽在 img[data-preview]，
  // 型態 .../videos_screenshots/{目錄}/{影片ID}/{影片ID}_preview.mp4；
  // 封面在同目錄 320x180/1.jpg，故可由封面路徑推導，既有收藏不用重掃。
  // 推導結果 hover 時實測載入，失敗自動停用推導，不會批次打站方。
  function derivePreviewUrl(thumb) {
    if (!thumb) return null;
    var u = String(thumb);
    if (/\.(mp4|webm)(\?|$)/i.test(u)) return fixPreviewUrl(u);
    var m = u.match(/^(https:\/\/[^/]+\/contents\/videos_screenshots\/(\d+)\/(\d+))\//);
    if (m) return m[1] + '/' + m[3] + '_preview.mp4';
    m = u.match(/^(.*\/videos_screenshots\/(\d+)\/(\d+))\//);
    if (m) return m[1] + '/' + m[3] + '_preview.mp4';
    return null;
  }
  // 修正舊版錯誤推導寫入快取的 .../{影片ID}/preview.mp4 → .../{影片ID}_preview.mp4
  function fixPreviewUrl(url) {
    if (!url) return url;
    var u = String(url);
    var m = u.match(/^(.*\/videos_screenshots\/\d+\/(\d+))\/preview\.mp4(\?.*)?$/);
    return m ? m[1] + '/' + m[2] + '_preview.mp4' : u;
  }


  // 儲存遷移（Phase A 雙寫）純函式：鍵清單、位元組數、雜湊、兩邊比對。
  // 讀取仍以 localStorage 為準，GM 儲存只是鏡像；比對不一致一律視為未遷移。
  var STORAGE_STATE_KEY = 'jfp_storage_state_v1';
  var STORAGE_DATA_KEYS = [
    KEYS.dataset, KEYS.ratings, KEYS.queue, KEYS.folders, KEYS.meta,
    KEYS.scanCheckpoint, 'jfp_backup_state_v1', 'jfp_models_v1',
    'jfp_previews_v1', 'jfp_sync_last_at', 'jfp_overlay_state_v1', 'jfp_cols',
    'jfp_auto_repair_1224', 'jfp_auto_repair_161', 'jfp_lang'
  ];
  function utf8ByteLength(str) {
    var bytes = 0;
    var text = String(str || '');
    for (var i = 0; i < text.length; i++) {
      var code = text.charCodeAt(i);
      if (code < 0x80) bytes += 1;
      else if (code < 0x800) bytes += 2;
      else if (code >= 0xd800 && code <= 0xdbff &&
               i + 1 < text.length &&
               text.charCodeAt(i + 1) >= 0xdc00 &&
               text.charCodeAt(i + 1) <= 0xdfff) { bytes += 4; i++; }
      else bytes += 3;
    }
    return bytes;
  }
  function hashRawString(str) {
    var hash = 0x811c9dc5;
    var text = String(str || '');
    for (var i = 0; i < text.length; i++) {
      hash ^= text.charCodeAt(i);
      hash = Math.imul(hash, 0x01000193) >>> 0;
    }
    return ('0000000' + hash.toString(16)).slice(-8);
  }
  // localMap/gmMap: {key: rawString|null}。ok=true 僅當每鍵兩邊完全相同
  // （含兩邊都沒有）；任一不一致都回報，不做部分成功判定。
  function compareStorageMaps(keys, localMap, gmMap) {
    var rows = [];
    var summary = { ok: true, matched: 0, bothAbsent: 0, mismatched: 0,
      totalLocalBytes: 0, totalGmBytes: 0 };
    (keys || []).forEach(function (key) {
      var localRaw = localMap && localMap[key] != null ? String(localMap[key]) : null;
      var gmRaw = gmMap && gmMap[key] != null ? String(gmMap[key]) : null;
      var status;
      if (localRaw === null && gmRaw === null) status = 'both-absent';
      else if (localRaw !== null && gmRaw === null) status = 'local-only';
      else if (localRaw === null && gmRaw !== null) status = 'gm-only';
      else status = localRaw === gmRaw ? 'match' : 'mismatch';
      var row = {
        key: key, status: status,
        localBytes: localRaw === null ? 0 : utf8ByteLength(localRaw),
        gmBytes: gmRaw === null ? 0 : utf8ByteLength(gmRaw),
        localHash: localRaw === null ? null : hashRawString(localRaw),
        gmHash: gmRaw === null ? null : hashRawString(gmRaw)
      };
      rows.push(row);
      summary.totalLocalBytes += row.localBytes;
      summary.totalGmBytes += row.gmBytes;
      if (status === 'match') summary.matched++;
      else if (status === 'both-absent') summary.bothAbsent++;
      else { summary.mismatched++; summary.ok = false; }
    });
    return { rows: rows, summary: summary };
  }

  // 供 Node 合成測試用；瀏覽器環境 module 不存在，不影響運作
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      extractSlug: extractSlug, deriveCode: deriveCode, parseCodeTitle: parseCodeTitle,
      findDuration: findDuration, durationToSeconds: durationToSeconds,
      parseCompactNumber: parseCompactNumber, csvEscape: csvEscape,
      buildCSV: buildCSV, buildTXT: buildTXT, buildJSON: buildJSON, buildXLSX: buildXLSX,
      shuffle: shuffle, weightedPick: weightedPick,
      cleanActressName: cleanActressName, isValidActressName: isValidActressName,
      actressDisplayName: actressDisplayName, pickActressNameFromTexts: pickActressNameFromTexts,
      matchesAllTags: matchesAllTags, derivePreviewUrl: derivePreviewUrl, fixPreviewUrl: fixPreviewUrl,
      computeActressAudit: computeActressAudit, isSuspiciousActressId: isSuspiciousActressId,
      validateImportData: validateImportData, parseMeta: parseMeta, extractModelName: extractModelName,
      scanCoverageProblem: scanCoverageProblem, pickFromRemaining: pickFromRemaining,
      previousTarget: previousTarget, pickStorageState: pickStorageState,
      uniqueZipEntryName: uniqueZipEntryName,
      mergeImportedMeta: mergeImportedMeta, sanitizeImportedItems: sanitizeImportedItems,
      scopeKeyOf: scopeKeyOf,
      STORAGE_DATA_KEYS: STORAGE_DATA_KEYS,
      STORAGE_STATE_KEY: STORAGE_STATE_KEY,
      utf8ByteLength: utf8ByteLength, hashRawString: hashRawString,
      compareStorageMaps: compareStorageMaps,
      // 以下供 Node 以 mock 環境測雙寫邏輯；瀏覽器無 module，不影響運作
      gmStorageAvailable: gmStorageAvailable, dualWriteEnabled: dualWriteEnabled,
      loadJSON: loadJSON, saveJSON: saveJSON, setRaw: setRaw, removeRaw: removeRaw,
      copyLocalToGMAndVerify: copyLocalToGMAndVerify,
      copyGMToLocalAndVerify: copyGMToLocalAndVerify,
      enableDualWrite: enableDualWrite, switchReadToGM: switchReadToGM,
      finishPhaseC: finishPhaseC, restoreLocalMirror: restoreLocalMirror,
      readFromGM: readFromGM, getRaw: getRaw, storageSnapshot: storageSnapshot,
      hideDropdownTips: hideDropdownTips, panelSheetStyles: panelSheetStyles,
      colOptionsForWidth: colOptionsForWidth, effectiveCols: effectiveCols
    };
  }
  if (typeof document === 'undefined') return; // 非瀏覽器環境只匯出純函式

  /* ============================================================
   * 本機儲存（儲存遷移 Phase A 雙寫 v1.25.0 / Phase B 切換讀取 v1.26.0）
   * Phase A：讀 localStorage，每次寫入鏡像一份到 GM 儲存。
   * Phase B：讀 GM 儲存（站方腳本讀不到、容量大得多），寫入先 GM
   * 再鏡像回 localStorage。狀態以 phase='dual' + readSource 區分，
   * 這樣裝回 v1.25.0 仍會雙寫、讀 localStorage 鏡像，回滾不丟資料，
   * 之後再升級兩邊仍一致。GM 缺鍵或損壞時自動退回 localStorage 並修復。
   * 無同步 GM 儲存的環境（例如 Greasemonkey 4，或 Safari Userscripts
   * app 的非同步 Promise 版 GM API）自動退回純 localStorage。
   * ============================================================ */
  var jsonCache = {}; // {key:{raw,value}}：raw 未變就不重複 JSON.parse 大物件
  var gmSyncProbeCache = null; // null=未探測；探測結果快取，避免每次讀寫都呼叫
  function gmStorageAvailable() {
    if (typeof GM_setValue !== 'function' ||
        typeof GM_getValue !== 'function' ||
        typeof GM_deleteValue !== 'function') return false;
    if (gmSyncProbeCache !== null) return gmSyncProbeCache;
    // 同步探測（只讀不寫）：Safari Userscripts 的 GM_getValue 回傳
    // Promise，若誤判可用，讀到的會是 "[object Promise]" 而非資料。
    try {
      var probe = GM_getValue('__jfp_gm_probe__', null);
      gmSyncProbeCache = !(probe && typeof probe.then === 'function');
    } catch (e) {
      gmSyncProbeCache = false;
    }
    return gmSyncProbeCache;
  }
  function getRawLocal(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function getRawGM(key) {
    if (!gmStorageAvailable()) return null;
    try {
      var v = GM_getValue(key, null);
      // 雙保險：非同步 GM 回傳 thenable 時絕不 String() 成假資料
      if (v && typeof v.then === 'function') return null;
      return v === undefined || v === null ? null : String(v);
    } catch (e) { return null; }
  }
  function parseStorageState(raw) {
    if (!raw) return null;
    try {
      var value = JSON.parse(raw);
      return value && typeof value === 'object' && !Array.isArray(value)
        ? value : null;
    } catch (e) { return null; }
  }
  // 兩邊都讀：取 verifiedAt/cleanedAt 較新者；無時間戳或相同時以 GM 為準
  // （GM 是遷移後的真相來源，local 可能是舊鏡像或舊版留下的狀態）。
  function pickStorageState(localState, gmState) {
    if (!localState) return gmState || {};
    if (!gmState) return localState;
    function stampOf(state) {
      var times = [state.verifiedAt, state.cleanedAt]
        .map(function (v) { return Date.parse(v || '') || 0; });
      return Math.max(times[0], times[1]);
    }
    return stampOf(localState) > stampOf(gmState) ? localState : gmState;
  }
  function getStorageState() {
    return pickStorageState(
      parseStorageState(getRawLocal(STORAGE_STATE_KEY)),
      parseStorageState(getRawGM(STORAGE_STATE_KEY)));
  }
  function dualWriteEnabled() {
    return gmStorageAvailable() && getStorageState().phase === 'dual';
  }
  // Phase B：GM 為讀取真相來源。phase 仍是 'dual'，回滾 v1.25.0 仍雙寫。
  function readFromGM() {
    return dualWriteEnabled() && getStorageState().readSource === 'gm';
  }
  // Phase C 完成後 localMirror=false：只寫 GM，localStorage 不再留副本。
  // phase 仍保留 'dual'，裝回 v1.26.0 會讀 GM 並自動重建鏡像，回滾安全；
  // 裝回 v1.25.0 以下讀 localStorage 會看到空資料，需匯入 JSON 備份。
  function localMirrorEnabled() {
    return getStorageState().localMirror !== false;
  }
  // 依目前階段讀真相來源；GM 缺鍵但 localStorage 有時自動修復 GM。
  function getRaw(key) {
    if (!readFromGM()) return getRawLocal(key);
    var raw = getRawGM(key);
    if (raw !== null) return raw;
    var localRaw = getRawLocal(key);
    if (localRaw !== null) {
      try { GM_setValue(key, localRaw); } catch (e) {}
    }
    return localRaw;
  }
  function writeGM(key, raw) {
    try {
      if (raw === null || raw === undefined) GM_deleteValue(key);
      else GM_setValue(key, raw);
      return true;
    } catch (e) { return false; }
  }
  function writeLocal(key, raw) {
    try {
      if (raw === null || raw === undefined) localStorage.removeItem(key);
      else localStorage.setItem(key, raw);
      return true;
    } catch (e) { return false; }
  }
  function warnMirrorOnce(message) {
    if (warnMirrorOnce._warned) return;
    warnMirrorOnce._warned = true;
    setTimeout(function () { toast(message); }, 0);
  }
  // 雙寫寫入：先寫真相來源，再鏡像另一邊。回傳真相來源是否寫入成功；
  // 鏡像失敗只提示一次，不把成功寫入講成失敗。
  function writeBoth(key, raw) {
    delete jsonCache[key];
    if (readFromGM()) {
      var gmOk = writeGM(key, raw);
      if (!gmOk) {
        // GM 是真相來源：寫入失敗時不寫 local 鏡像，避免兩邊分歧後
        // 之後同步把舊 GM 內容蓋回來。回傳 false 讓呼叫端知道沒存入。
        warnMirrorOnce(t('GM 儲存寫入失敗，資料可能未存入。請先匯出 JSON 備份，再到工具→儲存診斷查看。'));
        return false;
      }
      if (localMirrorEnabled() && !writeLocal(key, raw)) {
        warnMirrorOnce(t('localStorage 鏡像寫入失敗（可能配額不足），GM 儲存資料完整。請到工具→儲存診斷查看。'));
      }
      return true;
    }
    var localOk = writeLocal(key, raw);
    if (dualWriteEnabled() && !writeGM(key, raw)) {
      warnMirrorOnce(t('GM 儲存鏡像寫入失敗，localStorage 資料仍完整。請到工具→儲存診斷查看。'));
    }
    return localOk;
  }
  // 小型非 JSON 鍵也走同一層，確保雙寫不漏鍵。
  function setRaw(key, raw) { return writeBoth(key, raw); }
  function removeRaw(key) { writeBoth(key, null); }
  function loadJSON(key, fallback) {
    var raw = getRaw(key);
    if (!raw) return fallback;
    var hit = jsonCache[key];
    if (hit && hit.raw === raw) return hit.value;
    try {
      var value = JSON.parse(raw);
      jsonCache[key] = { raw: raw, value: value };
      return value;
    } catch (e) {
      // 真相來源損壞：退回另一邊的副本，解析成功就修復真相來源
      var otherRaw = readFromGM() ? getRawLocal(key) : getRawGM(key);
      if (otherRaw && otherRaw !== raw) {
        try {
          var otherValue = JSON.parse(otherRaw);
          writeBoth(key, otherRaw);
          jsonCache[key] = { raw: otherRaw, value: otherValue };
          warnMirrorOnce(t('偵測到儲存資料損壞，已用另一份副本修復。建議匯出 JSON 備份確認。'));
          return otherValue;
        } catch (e2) {}
      }
      return fallback;
    }
  }
  function saveJSON(key, value) {
    var raw;
    try { raw = JSON.stringify(value); } catch (e) { return false; }
    var ok = writeBoth(key, raw);
    if (ok) {
      jsonCache[key] = { raw: raw, value: value };
    } else if (typeof document !== 'undefined' && !saveJSON._quotaWarned) {
      saveJSON._quotaWarned = true;
      setTimeout(function () {
        toast(t('本機儲存空間不足，資料可能未存入。請先匯出 JSON 備份，再清除瀏覽器網站資料後匯入。'));
      }, 0);
    }
    return ok;
  }
  function storageSnapshot() {
    var localMap = {};
    var gmMap = {};
    STORAGE_DATA_KEYS.concat([STORAGE_STATE_KEY]).forEach(function (key) {
      localMap[key] = getRawLocal(key);
      if (gmStorageAvailable()) {
        try {
          var v = GM_getValue(key, null);
          gmMap[key] = v === undefined || v === null ? null : String(v);
        } catch (e) { gmMap[key] = null; }
      } else gmMap[key] = null;
    });
    return { localMap: localMap, gmMap: gmMap };
  }
  // 把 localStorage 全部資料鍵複製到 GM 並逐鍵讀回比對（內容完全相同才算過）。
  // 不更動 localStorage；比對失敗不啟用雙寫，GM 裡的半成品不會被讀取。
  function copyLocalToGMAndVerify() {
    if (!gmStorageAvailable()) return { ok: false, reason: 'gm-unavailable' };
    try {
      STORAGE_DATA_KEYS.forEach(function (key) {
        var raw = getRawLocal(key);
        if (raw === null) GM_deleteValue(key);
        else GM_setValue(key, raw);
      });
    } catch (e) {
      return { ok: false, reason: 'gm-write-failed', error: e };
    }
    var snap = storageSnapshot();
    var compared = compareStorageMaps(STORAGE_DATA_KEYS, snap.localMap, snap.gmMap);
    return {
      ok: compared.summary.ok, rows: compared.rows, summary: compared.summary,
      items: getItems().length,
      ratings: Object.keys(getRatings()).length
    };
  }
  // Phase B 以 GM 為準，把鏡像 localStorage 重新同步並驗證。
  function copyGMToLocalAndVerify() {
    if (!gmStorageAvailable()) return { ok: false, reason: 'gm-unavailable' };
    var failed = [];
    STORAGE_DATA_KEYS.forEach(function (key) {
      var raw = getRawGM(key);
      if (!writeLocal(key, raw)) failed.push(key);
      delete jsonCache[key];
    });
    if (failed.length) {
      return { ok: false, reason: 'local-write-failed', failed: failed };
    }
    var snap = storageSnapshot();
    var compared = compareStorageMaps(STORAGE_DATA_KEYS, snap.localMap, snap.gmMap);
    return {
      ok: compared.summary.ok, rows: compared.rows, summary: compared.summary,
      items: getItems().length,
      ratings: Object.keys(getRatings()).length
    };
  }
  function writeStorageState(state) {
    var raw = JSON.stringify(state);
    var localOk = true;
    var gmOk = true;
    try { localStorage.setItem(STORAGE_STATE_KEY, raw); }
    catch (e) { localOk = false; }
    delete jsonCache[STORAGE_STATE_KEY];
    if (gmStorageAvailable()) {
      try { GM_setValue(STORAGE_STATE_KEY, raw); }
      catch (e) { gmOk = false; }
    }
    if (!localOk || !gmOk) {
      if (typeof console !== 'undefined' && console.warn) {
        console.warn('[Jable Favourites Plus] storage state write failed',
          { localOk: localOk, gmOk: gmOk });
      }
    }
    return localOk && gmOk;
  }
  // 啟用雙寫（Phase A）：複製＋驗證全過才寫入 phase=dual，否則維持舊行為。
  function enableDualWrite() {
    if (readFromGM()) return { ok: false, reason: 'already-reading-gm' };
    var result = copyLocalToGMAndVerify();
    if (!result.ok) return result;
    var now = new Date().toISOString();
    var prev = getStorageState();
    writeStorageState(Object.assign({}, prev, {
      phase: 'dual', readSource: 'local',
      migratedAt: prev.migratedAt || now, verifiedAt: now,
      version: SCRIPT_VERSION, items: result.items, ratings: result.ratings
    }));
    result.migratedAt = now;
    return result;
  }
  // 切換讀取到 GM（Phase B）：先以 localStorage（Phase A 真相）重新複製
  // 並逐鍵驗證，全過才切 readSource='gm'；失敗維持讀 localStorage。
  function switchReadToGM() {
    if (!dualWriteEnabled()) return { ok: false, reason: 'dual-not-enabled' };
    if (readFromGM()) {
      if (!localMirrorEnabled()) return { ok: true, alreadyGm: true, phaseC: true };
      var check = copyGMToLocalAndVerify();
      check.alreadyGm = true;
      return check;
    }
    var result = copyLocalToGMAndVerify();
    if (!result.ok) return result;
    var now = new Date().toISOString();
    var prev = getStorageState();
    writeStorageState(Object.assign({}, prev, {
      phase: 'dual', readSource: 'gm', switchedAt: now, verifiedAt: now,
      version: SCRIPT_VERSION, items: result.items, ratings: result.ratings
    }));
    jsonCache = {};
    result.switchedAt = now;
    return result;
  }
  // Phase C：驗證 GM 與鏡像一致後，刪除 localStorage 資料鍵舊副本，
  // 再驗證 GM 內容未變、local 資料鍵已清。狀態鍵保留兩邊（很小，
  // 舊版靠它判斷階段）。任一步失敗都不進入 GM-only。
  function finishPhaseC() {
    if (!readFromGM()) return { ok: false, reason: 'not-reading-gm' };
    if (!localMirrorEnabled()) return { ok: true, alreadyPhaseC: true };
    var sync = copyGMToLocalAndVerify();
    if (!sync.ok) return sync;
    var before = storageSnapshot();
    var gmHashes = {};
    STORAGE_DATA_KEYS.forEach(function (key) {
      gmHashes[key] = before.gmMap[key] === null
        ? null : hashRawString(before.gmMap[key]);
    });
    STORAGE_DATA_KEYS.forEach(function (key) {
      writeLocal(key, null);
      delete jsonCache[key];
    });
    var after = storageSnapshot();
    var intact = STORAGE_DATA_KEYS.every(function (key) {
      var gmHash = after.gmMap[key] === null
        ? null : hashRawString(after.gmMap[key]);
      return gmHash === gmHashes[key] && after.localMap[key] === null;
    });
    if (!intact) {
      // GM 或清除結果不如預期：把鏡像寫回去，維持 Phase B
      copyGMToLocalAndVerify();
      return { ok: false, reason: 'verify-after-clean-failed' };
    }
    var now = new Date().toISOString();
    writeStorageState(Object.assign({}, getStorageState(), {
      phase: 'dual', readSource: 'gm', localMirror: false,
      cleanedAt: now, verifiedAt: now, version: SCRIPT_VERSION,
      items: sync.items, ratings: sync.ratings
    }));
    jsonCache = {};
    return {
      ok: true, summary: sync.summary, items: sync.items,
      ratings: sync.ratings, cleanedAt: now,
      freedBytes: sync.summary.totalLocalBytes
    };
  }
  // 從 Phase C 退回 Phase B：以 GM 為準重建 localStorage 鏡像。
  function restoreLocalMirror() {
    if (!readFromGM()) return { ok: false, reason: 'not-reading-gm' };
    var result = copyGMToLocalAndVerify();
    if (!result.ok) return result;
    writeStorageState(Object.assign({}, getStorageState(), {
      localMirror: true, verifiedAt: new Date().toISOString(),
      version: SCRIPT_VERSION
    }));
    return result;
  }
  function storageDiagnosticText() {
    var state = getStorageState();
    var snap = storageSnapshot();
    var compared = compareStorageMaps(
      STORAGE_DATA_KEYS.concat([STORAGE_STATE_KEY]), snap.localMap, snap.gmMap);
    var statusText = {
      'match': t('一致'), 'both-absent': t('兩邊皆無'), 'local-only': t('僅 localStorage'),
      'gm-only': t('僅 GM'), 'mismatch': t('不一致')
    };
    var lines = [
      tf('儲存階段：{phase}', { phase: state.phase !== 'dual'
        ? t('尚未遷移（僅 localStorage）')
        : state.readSource !== 'gm'
          ? t('雙寫中（讀 localStorage，鏡像 GM）')
          : state.localMirror === false
            ? t('僅 GM 儲存（localStorage 舊副本已清除）')
            : t('雙寫中（讀 GM 儲存，鏡像 localStorage）') }),
      tf('GM 儲存：{state}', { state: gmStorageAvailable() ? t('可用') : t('不可用（退回 localStorage）') }),
      tf('收藏 {a} 部 · 評級 {b} 筆', { a: getItems().length,
        b: Object.keys(getRatings()).length }),
      tf('localStorage 合計 {a} bytes · GM 合計 {b} bytes',
        { a: compared.summary.totalLocalBytes.toLocaleString(),
          b: compared.summary.totalGmBytes.toLocaleString() }),
      ''
    ];
    compared.rows.forEach(function (row) {
      var label = statusText[row.status];
      if (state.localMirror === false && row.status === 'gm-only') {
        label = t('僅 GM（預期）');
      }
      lines.push(tf('{key}：{label}（local {a} / GM {b} bytes{hash}）',
        { key: row.key, label: label, a: row.localBytes.toLocaleString(),
          b: row.gmBytes.toLocaleString(),
          hash: row.localHash ? ', #' + row.localHash : '' }));
    });
    if (gmStorageAvailable() && typeof GM_listValues === 'function') {
      try {
        var known = {};
        STORAGE_DATA_KEYS.concat([STORAGE_STATE_KEY]).forEach(function (k) { known[k] = true; });
        var extra = GM_listValues().filter(function (k) {
          return /^jfp_/.test(k) && !known[k];
        });
        if (extra.length) lines.push(tf('GM 另有未登記鍵 {n} 個：{keys}', { n: extra.length, keys: extra.join('、') }));
      } catch (e) {}
    }
    return lines.join('\n');
  }
  function storageDiagnosticModal() {
    injectStyles();
    var back = el('div', 'jfp-modal-back');
    var modal = el('div', 'jfp-modal');
    modal.innerHTML = '<h2>' + t('儲存診斷') + '</h2>' +
      '<p style="color:#8b8b93">Jable Favourites Plus v' + SCRIPT_VERSION + '</p>' +
      '<div class="jfp-diag" style="display:block;max-height:320px"></div>' +
      '<div class="jfp-row"></div>';
    modal.querySelector('.jfp-diag').textContent = storageDiagnosticText();
    var row = modal.querySelector('.jfp-row');
    var state = getStorageState();
    if (gmStorageAvailable() && state.phase !== 'dual') {
      var startBtn = el('button', 'jfp-btn primary', t('開始雙寫遷移'));
      startBtn.addEventListener('click', function () {
        back.remove();
        storageMigrationModal();
      });
      row.appendChild(startBtn);
    }
    if (gmStorageAvailable() && state.phase === 'dual' && state.readSource !== 'gm') {
      var switchBtn = el('button', 'jfp-btn primary', t('切換讀取到 GM（第二階段）'));
      switchBtn.addEventListener('click', function () {
        back.remove();
        storagePhaseBModal();
      });
      row.appendChild(switchBtn);
      var reBtn = el('button', 'jfp-btn', t('重新複製並驗證'));
      reBtn.addEventListener('click', function () {
        var result = enableDualWrite();
        modal.querySelector('.jfp-diag').textContent = storageDiagnosticText();
        toast(result.ok
          ? tf('驗證通過：{n} 個鍵兩邊一致', { n: result.summary.matched })
          : t('驗證未通過，localStorage 資料未更動'));
      });
      row.appendChild(reBtn);
    }
    if (gmStorageAvailable() && state.phase === 'dual' &&
        state.readSource === 'gm' && state.localMirror !== false) {
      var syncBtn = el('button', 'jfp-btn', t('以 GM 為準重新同步鏡像'));
      syncBtn.addEventListener('click', function () {
        var result = copyGMToLocalAndVerify();
        modal.querySelector('.jfp-diag').textContent = storageDiagnosticText();
        toast(result.ok
          ? tf('驗證通過：{n} 個鍵兩邊一致', { n: result.summary.matched })
          : t('同步未通過，GM 資料未更動'));
      });
      row.appendChild(syncBtn);
      var cleanBtn = el('button', 'jfp-btn primary', t('清除 localStorage 舊副本（第三階段）'));
      cleanBtn.addEventListener('click', function () {
        back.remove();
        storagePhaseCModal();
      });
      row.appendChild(cleanBtn);
    }
    if (gmStorageAvailable() && state.phase === 'dual' &&
        state.readSource === 'gm' && state.localMirror === false) {
      var restoreBtn = el('button', 'jfp-btn', t('恢復 localStorage 鏡像'));
      restoreBtn.addEventListener('click', function () {
        var result = restoreLocalMirror();
        modal.querySelector('.jfp-diag').textContent = storageDiagnosticText();
        toast(result.ok ? t('localStorage 鏡像已恢復並驗證一致') : t('恢復未通過，GM 資料未更動'));
      });
      row.appendChild(restoreBtn);
    }
    var exportBtn = el('button', 'jfp-btn', t('立即匯出 JSON 備份'));
    exportBtn.addEventListener('click', function () { exportAll('json'); });
    row.appendChild(exportBtn);
    var closeBtn = el('button', 'jfp-btn', t('關閉'));
    closeBtn.addEventListener('click', function () { back.remove(); });
    row.appendChild(closeBtn);
    back.appendChild(modal);
    document.body.appendChild(back);
  }
  // 遷移確認：先匯出 JSON 備份，使用者確認備份存好後才複製到 GM。
  // 全程不刪、不改 localStorage；複製驗證失敗就維持舊行為。
  function storageMigrationModal() {
    injectStyles();
    var back = el('div', 'jfp-modal-back');
    var modal = el('div', 'jfp-modal');
    modal.innerHTML = '<h2>' + t('儲存雙寫遷移（第一階段）') + '</h2>' +
      '<p>' + tf('目前 {n} 部收藏與評級、資料夾、分類資料存在 localStorage（約 5MB 上限，站方腳本也讀得到）。這一階段只把資料<b>複製一份</b>到 Tampermonkey 儲存並逐鍵驗證，之後每次寫入兩邊同步；讀取仍用 localStorage，行為不變，裝回舊版即可回滾，不會遺失資料。', { n: getItems().length }) + '</p>' +
      '<p>' + t('開始前請先匯出 JSON 備份並確認檔案已存好。') + '</p>' +
      '<div class="jfp-row">' +
      '<button class="jfp-btn primary jfp-mig-export">' + t('1. 匯出 JSON 備份') + '</button>' +
      '<button class="jfp-btn jfp-mig-start" disabled>' + t('2. 備份已存好，開始複製並驗證') + '</button>' +
      '<button class="jfp-btn jfp-mig-later">' + t('稍後再說') + '</button></div>' +
      '<div class="jfp-diag" style="display:none;margin-top:12px"></div>';
    back.appendChild(modal);
    document.body.appendChild(back);
    var startBtn = modal.querySelector('.jfp-mig-start');
    modal.querySelector('.jfp-mig-export').addEventListener('click', function () {
      exportAll('json');
      startBtn.disabled = false;
      startBtn.classList.add('primary');
    });
    modal.querySelector('.jfp-mig-later').addEventListener('click', function () {
      var state = getStorageState();
      state.phase = 'pending';
      state.snoozeUntil = Date.now() + 24 * 60 * 60 * 1000;
      try {
        localStorage.setItem(STORAGE_STATE_KEY, JSON.stringify(state));
        delete jsonCache[STORAGE_STATE_KEY];
      } catch (e) {}
      back.remove();
      toast(t('已延後儲存遷移，可隨時從工具→儲存診斷開始'));
    });
    startBtn.addEventListener('click', function () {
      startBtn.disabled = true;
      startBtn.textContent = t('複製並驗證中…');
      var result = enableDualWrite();
      var diag = modal.querySelector('.jfp-diag');
      diag.style.display = 'block';
      if (result.ok) {
        diag.textContent = tf('驗證通過：{a} 個鍵兩邊完全一致，{b} 個鍵兩邊皆無；合計 {bytes} bytes 已複製到 GM 儲存。收藏 {items} 部、評級 {ratings} 筆。之後寫入會雙寫，讀取仍以 localStorage 為準。',
          { a: result.summary.matched, b: result.summary.bothAbsent,
            bytes: result.summary.totalGmBytes.toLocaleString(),
            items: result.items, ratings: result.ratings });
        startBtn.textContent = t('雙寫已啟用');
        modal.querySelector('.jfp-mig-later').textContent = t('關閉');
      } else {
        diag.textContent = tf('驗證未通過（{reason}），已維持僅 localStorage，資料未更動。請先確認 JSON 備份，再到工具→儲存診斷查看各鍵狀態。',
          { reason: result.reason || t('兩邊不一致') });
        startBtn.disabled = false;
        startBtn.textContent = t('2. 備份已存好，開始複製並驗證');
      }
    });
  }
  // Phase B 確認：先匯出 JSON 備份，確認後驗證兩邊一致才切換讀取到 GM。
  // localStorage 繼續當鏡像，裝回 v1.25.0 仍雙寫、讀鏡像，回滾安全。
  function storagePhaseBModal() {
    injectStyles();
    var back = el('div', 'jfp-modal-back');
    var modal = el('div', 'jfp-modal');
    modal.innerHTML = '<h2>' + t('儲存遷移（第二階段：切換讀取）') + '</h2>' +
      '<p>' + tf('雙寫已驗證通過。目前 {n} 部收藏讀取自 localStorage。這一階段把讀取來源切到 Tampermonkey 儲存（站方腳本讀不到、容量大得多），localStorage 繼續同步鏡像；切換前會重新複製並逐鍵驗證，不一致就不切換、維持現況。', { n: getItems().length }) + '</p>' +
      '<p>' + t('開始前請先匯出 JSON 備份並確認檔案已存好。') + '</p>' +
      '<div class="jfp-row">' +
      '<button class="jfp-btn primary jfp-mig-export">' + t('1. 匯出 JSON 備份') + '</button>' +
      '<button class="jfp-btn jfp-mig-start" disabled>' + t('2. 備份已存好，驗證並切換讀取') + '</button>' +
      '<button class="jfp-btn jfp-mig-later">' + t('稍後再說') + '</button></div>' +
      '<div class="jfp-diag" style="display:none;margin-top:12px"></div>';
    back.appendChild(modal);
    document.body.appendChild(back);
    var startBtn = modal.querySelector('.jfp-mig-start');
    modal.querySelector('.jfp-mig-export').addEventListener('click', function () {
      exportAll('json');
      startBtn.disabled = false;
      startBtn.classList.add('primary');
    });
    modal.querySelector('.jfp-mig-later').addEventListener('click', function () {
      if (startBtn.textContent !== t('已切換讀取到 GM')) {
        var state = getStorageState();
        state.snoozeUntilB = Date.now() + 24 * 60 * 60 * 1000;
        writeStorageState(state);
        toast(t('已延後切換，可隨時從工具→儲存診斷開始'));
      }
      back.remove();
    });
    startBtn.addEventListener('click', function () {
      startBtn.disabled = true;
      startBtn.textContent = t('驗證並切換中…');
      var result = switchReadToGM();
      var diag = modal.querySelector('.jfp-diag');
      diag.style.display = 'block';
      if (result.ok) {
        diag.textContent = tf('切換完成：{a} 個鍵兩邊完全一致，{b} 個鍵兩邊皆無；收藏 {items} 部、評級 {ratings} 筆。之後讀取以 GM 儲存為準，localStorage 繼續鏡像。',
          { a: result.summary.matched, b: result.summary.bothAbsent,
            items: result.items, ratings: result.ratings });
        startBtn.textContent = t('已切換讀取到 GM');
        modal.querySelector('.jfp-mig-later').textContent = t('關閉');
      } else {
        diag.textContent = tf('驗證未通過（{reason}），已維持讀取 localStorage，資料未更動。請到工具→儲存診斷查看各鍵狀態。',
          { reason: result.reason || t('兩邊不一致') });
        startBtn.disabled = false;
        startBtn.textContent = t('2. 備份已存好，驗證並切換讀取');
      }
    });
  }
  // Phase C 確認：先匯出 JSON 備份，確認後驗證、清除 localStorage 舊副本。
  function storagePhaseCModal() {
    injectStyles();
    var back = el('div', 'jfp-modal-back');
    var modal = el('div', 'jfp-modal');
    modal.innerHTML = '<h2>' + t('儲存遷移（第三階段：清除舊副本）') + '</h2>' +
      '<p>' + tf('目前 {n} 部收藏讀取自 GM 儲存，localStorage 還留著一份鏡像副本。這一階段驗證兩邊一致後刪除 localStorage 舊副本，之後只寫 GM：站方腳本讀不到、也不再受約 5MB 配額限制。', { n: getItems().length }) + '</p>' +
      '<p>' + t('注意：裝回 v1.26.0 仍可讀 GM 並自動重建鏡像；裝回 v1.25.0 以下會看到空資料，需匯入 JSON 備份還原。儲存診斷裡也可隨時「恢復 localStorage 鏡像」。') + '</p>' +
      '<p>' + t('開始前請先匯出 JSON 備份並確認檔案已存好。') + '</p>' +
      '<div class="jfp-row">' +
      '<button class="jfp-btn primary jfp-mig-export">' + t('1. 匯出 JSON 備份') + '</button>' +
      '<button class="jfp-btn jfp-mig-start" disabled>' + t('2. 備份已存好，驗證並清除舊副本') + '</button>' +
      '<button class="jfp-btn jfp-mig-later">' + t('稍後再說') + '</button></div>' +
      '<div class="jfp-diag" style="display:none;margin-top:12px"></div>';
    back.appendChild(modal);
    document.body.appendChild(back);
    var startBtn = modal.querySelector('.jfp-mig-start');
    modal.querySelector('.jfp-mig-export').addEventListener('click', function () {
      exportAll('json');
      startBtn.disabled = false;
      startBtn.classList.add('primary');
    });
    modal.querySelector('.jfp-mig-later').addEventListener('click', function () {
      if (startBtn.textContent !== t('舊副本已清除')) {
        var state = getStorageState();
        state.snoozeUntilC = Date.now() + 24 * 60 * 60 * 1000;
        writeStorageState(state);
        toast(t('已延後清除，可隨時從工具→儲存診斷開始'));
      }
      back.remove();
    });
    startBtn.addEventListener('click', function () {
      startBtn.disabled = true;
      startBtn.textContent = t('驗證並清除中…');
      var result = finishPhaseC();
      var diag = modal.querySelector('.jfp-diag');
      diag.style.display = 'block';
      if (result.ok) {
        diag.textContent = tf('清除完成：localStorage 釋出 {bytes} bytes，GM 儲存內容驗證未變；收藏 {items} 部、評級 {ratings} 筆。之後只寫 GM 儲存。',
          { bytes: (result.freedBytes || 0).toLocaleString(),
            items: result.items, ratings: result.ratings });
        startBtn.textContent = t('舊副本已清除');
        modal.querySelector('.jfp-mig-later').textContent = t('關閉');
      } else {
        diag.textContent = tf('未完成（{reason}），已維持雙寫鏡像，資料未更動。請到工具→儲存診斷查看各鍵狀態。',
          { reason: result.reason || t('驗證不一致') });
        startBtn.disabled = false;
        startBtn.textContent = t('2. 備份已存好，驗證並清除舊副本');
      }
    });
  }
  function maybePromptStorageMigration() {
    if (!gmStorageAvailable()) return;
    var state = getStorageState();
    // 只有語言偏好不算有收藏資料，不因此跳遷移視窗
    var hasData = STORAGE_DATA_KEYS.some(function (key) {
      return key !== 'jfp_lang' &&
        (getRawLocal(key) !== null || getRawGM(key) !== null);
    });
    if (!hasData) {
      // 全新安裝直接完成三階段，無資料風險，不跳視窗
      if (enableDualWrite().ok && switchReadToGM().ok) finishPhaseC();
      return;
    }
    var showModal = null;
    if (state.phase !== 'dual') {
      if (state.snoozeUntil && Date.now() < state.snoozeUntil) return;
      showModal = storageMigrationModal;
    } else if (state.readSource !== 'gm') {
      if (state.snoozeUntilB && Date.now() < state.snoozeUntilB) return;
      showModal = storagePhaseBModal;
    } else if (state.localMirror !== false) {
      if (state.snoozeUntilC && Date.now() < state.snoozeUntilC) return;
      showModal = storagePhaseCModal;
    } else return;
    setTimeout(function prompt() {
      if (document.querySelector('.jfp-modal-back')) {
        setTimeout(prompt, 5000);
        return;
      }
      showModal();
    }, 1800);
  }
  function getDataset() { return loadJSON(KEYS.dataset, null); }
  function getItems() {
    var ds = getDataset();
    var items = ds && Array.isArray(ds.items) ? ds.items : [];
    // 舊備份匯入的資料可能缺 durationSec，由片長文字補回（總片長/片長篩選才正確）
    items.forEach(function (it) {
      if (typeof it.durationSec !== 'number' && it.duration) {
        it.durationSec = durationToSeconds(it.duration);
      }
    });
    return items;
  }
  function getRatings() { return loadJSON(KEYS.ratings, {}); }
  function setRating(slug, rating) {
    var ratings = getRatings();
    if (rating > 0) ratings[slug] = rating; else delete ratings[slug];
    saveJSON(KEYS.ratings, ratings);
    if (typeof scheduleBackupCheck === 'function') scheduleBackupCheck(t('評級有變更'));
    return ratings;
  }
  function getQueue() {
    return loadJSON(KEYS.queue, { mode: 'shuffle', scopeKey: '', remaining: [], history: [], autoNext: false });
  }
  function saveQueue(q) { saveJSON(KEYS.queue, q); }
  function getFolders() {
    var f = loadJSON(KEYS.folders, null);
    if (!f || !Array.isArray(f.list) || !f.assign) return { list: [], assign: {} };
    return f;
  }
  function saveFolders(f) {
    saveJSON(KEYS.folders, f);
    if (typeof scheduleBackupCheck === 'function') scheduleBackupCheck(t('資料夾有變更'));
  }
  function getMeta() { return loadJSON(KEYS.meta, {}); }
  function saveMeta(m) { saveJSON(KEYS.meta, m); }

  /* ============================================================
   * 通用 DOM 工具
   * ============================================================ */
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }
  function escapeHtml(s) {
    return String(s === null || s === undefined ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function throttle() {
    return sleep(PAGE_THROTTLE_MIN + Math.random() * (PAGE_THROTTLE_MAX - PAGE_THROTTLE_MIN));
  }
  function download(filename, content, mime) {
    var blob = new Blob([content], {
      type: (mime.indexOf('spreadsheet') !== -1 || mime === 'application/zip')
        ? mime : mime + ';charset=utf-8'
    });
    var url = URL.createObjectURL(blob);
    var a = el('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 500);
    return true; // 下載已觸發
  }
  function stamp() {
    var d = new Date();
    function p(n) { return String(n).padStart(2, '0'); }
    return d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '-' + p(d.getHours()) + p(d.getMinutes());
  }
  function exportAll(kind) {
    var items = getItems();
    if (!items.length) { alert(t('尚無本機收藏資料，請先「掃描全部收藏並匯出」。')); return; }
    var ratings = getRatings();
    if (kind === 'xlsx') download('jable-favourites-' + stamp() + '.xlsx', buildXLSX(items, ratings),
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    else if (kind === 'csv') download('jable-favourites-' + stamp() + '.csv', buildCSV(items, ratings), 'text/csv');
    else if (kind === 'json') {
      var triggered = download('jable-favourites-' + stamp() + '.json',
        buildJSON(items, ratings, { folders: getFolders(), meta: getMeta() }), 'application/json');
      if (triggered) markBackedUp(); // 下載觸發成功才標記已備份
    }
    else download('jable-favourites-' + stamp() + '.txt', buildTXT(items), 'text/plain');
  }


  /* ============================================================
   * 備份提醒與自動備份
   * 資料存本機（遷移完成後為 GM 儲存）；偵測到新收藏或評級/資料夾/手動歸類變更
   * 且尚未匯出 JSON 備份時提醒。自動備份（Chromium 系）把 JSON
   * 寫入使用者選定的檔案（File System Access，handle 存 IndexedDB）；
   * 不支援的瀏覽器退回自動下載到下載資料夾。
   * ============================================================ */
  function backupFingerprint() {
    // 只收集手動歸類內容（通常很少），不對全部 meta 排序/序列化
    var meta = getMeta();
    var manualParts = [];
    var metaCount = 0;
    for (var slug in meta) {
      metaCount++;
      var m = meta[slug] || {};
      var hasManual = (m.manualTags && m.manualTags.length) ||
        (m.removedTags && m.removedTags.length) ||
        (m.removedActressIds && m.removedActressIds.length);
      var manualNames = null;
      var ac = m.actresses;
      if (ac) {
        for (var i = 0; i < ac.length; i++) {
          if (ac[i] && ac[i].manual) {
            (manualNames = manualNames || []).push(ac[i].name);
          }
        }
      }
      if (hasManual || manualNames) {
        manualParts.push(slug + ':' + (m.manualTags || []).join(',') + ':' +
          (m.removedTags || []).join(',') + ':' +
          (m.removedActressIds || []).join(',') + ':' +
          (manualNames || []).join(','));
      }
    }
    var slugHash = 0;
    var slugRaw = getItems().map(function (it) { return it.slug; }).sort().join(',');
    for (var si2 = 0; si2 < slugRaw.length; si2++) {
      slugHash = ((slugHash << 5) - slugHash + slugRaw.charCodeAt(si2)) | 0;
    }
    var raw = getItems().length + '|' + slugHash + '|' +
      JSON.stringify(getRatings()) + '|' +
      JSON.stringify(getFolders()) + '|' + metaCount + '|' +
      manualParts.join(';');
    var hash = 0;
    for (var j = 0; j < raw.length; j++) {
      hash = ((hash << 5) - hash + raw.charCodeAt(j)) | 0;
    }
    return String(hash);
  }
  function getBackupState() {
    return loadJSON('jfp_backup_state_v1', {
      lastAt: null, fingerprint: null, autoEnabled: false,
      remindEnabled: true, snoozeUntil: 0
    });
  }
  function saveBackupState(state) { saveJSON('jfp_backup_state_v1', state); }
  function markBackedUp() {
    var state = getBackupState();
    state.lastAt = new Date().toISOString();
    state.fingerprint = backupFingerprint();
    state.items = getItems().length;
    saveBackupState(state);
  }
  function isBackupDirty() {
    if (!getItems().length) return false;
    var state = getBackupState();
    return !state.lastAt || state.fingerprint !== backupFingerprint();
  }
  function backupJsonText() {
    return buildJSON(getItems(), getRatings(),
      { folders: getFolders(), meta: getMeta() });
  }
  function pageWindow() {
    return (typeof unsafeWindow !== 'undefined' && unsafeWindow) || window;
  }
  function idbBackupHandle(mode, handle, key) {
    return new Promise(function (resolve, reject) {
      var req = pageWindow().indexedDB.open('jfp-backup', 1);
      req.onupgradeneeded = function () {
        req.result.createObjectStore('handles');
      };
      req.onerror = function () { reject(req.error); };
      req.onsuccess = function () {
        var db = req.result;
        var tx = db.transaction('handles', mode === 'get' ? 'readonly' : 'readwrite');
        var store = tx.objectStore('handles');
        var op = mode === 'get' ? store.get(key || 'file')
          : store.put(handle, key || 'file');
        op.onsuccess = function () { resolve(op.result || null); };
        op.onerror = function () { reject(op.error); };
      };
    });
  }
  async function writeAutoBackup() {
    var text = backupJsonText();
    var state0 = getBackupState();
    var downloadMode = state0.backupMode === 'download' ||
      (!state0.backupMode && !state0.fileName); // 舊版下載模式使用者
    if (state0.backupMode === 'directory' && pageWindow().indexedDB) {
      var dir = await idbBackupHandle('get', null, 'dir');
      if (!dir) return false;
      var dperm = await dir.queryPermission({ mode: 'readwrite' });
      if (dperm !== 'granted') {
        dperm = await dir.requestPermission({ mode: 'readwrite' });
      }
      if (dperm !== 'granted') return false;
      var fname = 'jable-favourites-backup-' + stamp() + '.json';
      var fh = await dir.getFileHandle(fname, { create: true });
      var dw = await fh.createWritable();
      await dw.write(text);
      await dw.close();
      // 保留最近 7 份版本備份
      var names = [];
      for await (var entry of dir.values()) {
        if (entry.kind === 'file' &&
            /^jable-favourites-backup-\d{8}-\d{4}\.json$/.test(entry.name)) {
          names.push(entry.name);
        }
      }
      names.sort().reverse();
      for (var ni = 7; ni < names.length; ni++) {
        try { await dir.removeEntry(names[ni]); } catch (e) {}
      }
    } else if (!downloadMode &&
        pageWindow().showSaveFilePicker && pageWindow().indexedDB) {
      var handle = await idbBackupHandle('get');
      if (!handle) return false;
      var perm = await handle.queryPermission({ mode: 'readwrite' });
      if (perm !== 'granted') {
        perm = await handle.requestPermission({ mode: 'readwrite' });
      }
      if (perm !== 'granted') return false;
      var writable = await handle.createWritable();
      await writable.write(text);
      await writable.close();
    } else {
      download('jable-favourites-backup-' + stamp() + '.json', text, 'application/json');
      var st = getBackupState();
      st.lastAutoDownloadAt = Date.now();
      saveBackupState(st);
    }
    markBackedUp();
    return true;
  }
  async function chooseAutoBackupFile() {
    if (!pageWindow().showSaveFilePicker) {
      alert(t('此瀏覽器不支援指定備份檔案，自動備份會改為下載 JSON 到下載資料夾。'));
      var st = getBackupState();
      st.autoEnabled = true;
      st.backupMode = 'download';
      st.fileName = null;
      saveBackupState(st);
      return true;
    }
    try {
      var handle = await pageWindow().showSaveFilePicker({
        suggestedName: 'jable-favourites-backup.json',
        types: [{ description: t('JSON 備份'), accept: { 'application/json': ['.json'] } }]
      });
      await idbBackupHandle('put', handle);
      var state = getBackupState();
      state.autoEnabled = true;
      state.backupMode = 'file';
      state.fileName = handle.name || 'jable-favourites-backup.json';
      saveBackupState(state);
      await writeAutoBackup();
      return true;
    } catch (e) {
      if (e && e.name === 'AbortError') return false; // 使用者取消選檔
      var reason = (e && (e.name + ': ' + e.message)) || String(e);
      if (confirm(tf('指定備份檔案失敗（{reason}）。\n\n改用自動下載模式嗎？之後有新收藏會自動下載 JSON 到下載資料夾。', { reason: reason }))) {
        var st = getBackupState();
        st.autoEnabled = true;
        st.backupMode = 'download';
        st.fileName = null;
        saveBackupState(st);
        try { await writeAutoBackup(); } catch (e2) { /* 下載模式不應失敗 */ }
        return true;
      }
      return false;
    }
  }
  async function chooseAutoBackupDir() {
    if (!pageWindow().showDirectoryPicker) {
      alert(t('此瀏覽器不支援選資料夾，請改用選檔案或自動下載模式。'));
      return false;
    }
    try {
      var dir = await pageWindow().showDirectoryPicker({ mode: 'readwrite' });
      await idbBackupHandle('put', dir, 'dir');
      var state = getBackupState();
      state.autoEnabled = true;
      state.backupMode = 'directory';
      state.fileName = dir.name;
      saveBackupState(state);
      await writeAutoBackup();
      return true;
    } catch (e) {
      if (e && e.name === 'AbortError') return false;
      alert(tf('設定資料夾備份失敗：{reason}', { reason: (e && e.message) || e }));
      return false;
    }
  }
  var backupReminderShown = false;
  var backupCheckTimer = null;
  function scheduleBackupCheck(reason) {
    if (typeof document === 'undefined') return;
    clearTimeout(backupCheckTimer);
    backupCheckTimer = setTimeout(function () {
      maybeRemindBackup(reason);
    }, 1500);
  }
  async function maybeRemindBackup(reason) {
    if (backupReminderShown || !isBackupDirty()) return;
    var state = getBackupState();
    if (state.autoEnabled) {
      var dlMode = state.backupMode === 'download' ||
        (!state.backupMode && !state.fileName);
      if (dlMode && state.lastAutoDownloadAt &&
          Date.now() - state.lastAutoDownloadAt < 24 * 3600 * 1000) {
        // 下載模式每天最多自動下載一次；其餘時間走提醒
      } else try {
        if (await writeAutoBackup()) {
          toast(tf('已自動備份收藏資料（{n} 部）', { n: getItems().length }));
          return;
        }
      } catch (e) {
        if (!state.remindEnabled) {
          toast(t('自動備份寫入失敗，請到工具→備份設定重新授權或切換路徑'));
          return;
        }
      }
    }
    if (!state.remindEnabled || Date.now() < (state.snoozeUntil || 0)) return;
    if (state.lastRemindAt && Date.now() - state.lastRemindAt < 6 * 3600 * 1000) return;
    backupReminderShown = true;
    state.lastRemindAt = Date.now();
    saveBackupState(state);
    injectStyles();
    var back = el('div', 'jfp-modal-back');
    var modal = el('div', 'jfp-modal');
    modal.innerHTML = '<h2>' + t('記得備份收藏資料') + '</h2><p>' +
      escapeHtml(tf('{reason}，目前本機有 {n} 部收藏{last}。評級、資料夾與手動歸類只存在這台瀏覽器，清除網站資料就會遺失。',
        { reason: reason || t('收藏資料有變更'), n: getItems().length,
          last: state.lastAt
            ? tf('，上次備份是 {time}', { time: new Date(state.lastAt).toLocaleString() })
            : t('，還沒有備份紀錄') })) + '</p>' +
      '<div class="jfp-row">' +
      '<button class="jfp-btn primary jfp-backup-now">' + t('立即匯出 JSON 備份') + '</button>' +
      '<button class="jfp-btn jfp-backup-auto">' + t('設定自動備份') + '</button>' +
      '<button class="jfp-btn jfp-backup-snooze">' + t('一天後再提醒') + '</button></div>';
    back.appendChild(modal);
    document.body.appendChild(back);
    modal.querySelector('.jfp-backup-now').addEventListener('click', function () {
      exportAll('json');
      back.remove();
    });
    modal.querySelector('.jfp-backup-auto').addEventListener('click', async function () {
      if (await chooseAutoBackupFile()) {
        toast(t('自動備份已啟用，之後有新收藏會自動寫入備份檔'));
        back.remove();
      }
    });
    modal.querySelector('.jfp-backup-snooze').addEventListener('click', function () {
      var st = getBackupState();
      st.snoozeUntil = Date.now() + 24 * 60 * 60 * 1000;
      saveBackupState(st);
      back.remove();
    });
  }
  function backupSettingsModal() {
    injectStyles();
    var state = getBackupState();
    var back = el('div', 'jfp-modal-back');
    var modal = el('div', 'jfp-modal');
    modal.innerHTML = '<h2>' + t('備份設定') + '</h2><p style="color:#8b8b93">Jable Favourites Plus v' + SCRIPT_VERSION + '</p><p>' +
      escapeHtml(tf('目前收藏 {n} 部；{last}', { n: getItems().length,
        last: state.lastAt
          ? tf('上次備份 {time}{dirty}', { time: new Date(state.lastAt).toLocaleString(),
              dirty: isBackupDirty() ? t('（之後有變更，尚未備份）') : t('（已是最新）') })
          : t('尚無備份紀錄') })) +
      '<br>' + escapeHtml(tf('自動備份：{state}；變更提醒：{remind}',
        { state: state.autoEnabled
            ? tf('已啟用（{name}）', { name: (state.fileName || t('自動下載到下載資料夾')) +
                (state.backupMode === 'directory' ? t('（保留最近 7 份）') : '') })
            : t('未啟用'),
          remind: state.remindEnabled ? t('提醒開啟') : t('提醒關閉') })) + '</p>' +
      '<div class="jfp-row">' +
      '<button class="jfp-btn primary jfp-bs-now">' + t('立即匯出 JSON') + '</button>' +
      '<button class="jfp-btn jfp-bs-auto">' +
      t(state.autoEnabled ? '切換備份檔案' : '啟用自動備份（選檔案）') + '</button>' +
      '<button class="jfp-btn jfp-bs-dir">' + t('選資料夾（保留 7 份版本）') + '</button>' +
      (state.autoEnabled
        ? '<button class="jfp-btn danger jfp-bs-off">' + t('停用自動備份') + '</button>' : '') +
      '<button class="jfp-btn jfp-bs-remind">' +
      t(state.remindEnabled ? '關閉變更提醒' : '開啟變更提醒') + '</button>' +
      '<button class="jfp-btn jfp-bs-close">' + t('關閉') + '</button></div>';
    back.appendChild(modal);
    document.body.appendChild(back);
    modal.querySelector('.jfp-bs-now').addEventListener('click', function () {
      exportAll('json');
      back.remove();
    });
    modal.querySelector('.jfp-bs-auto').addEventListener('click', async function () {
      if (await chooseAutoBackupFile()) {
        toast(t('自動備份已啟用'));
        back.remove();
      }
    });
    modal.querySelector('.jfp-bs-dir').addEventListener('click', async function () {
      if (await chooseAutoBackupDir()) {
        toast(t('資料夾版本備份已啟用，保留最近 7 份'));
        back.remove();
      }
    });
    var offBtn = modal.querySelector('.jfp-bs-off');
    if (offBtn) offBtn.addEventListener('click', function () {
      var st = getBackupState();
      st.autoEnabled = false;
      saveBackupState(st);
      back.remove();
      toast(t('自動備份已停用'));
    });
    modal.querySelector('.jfp-bs-remind').addEventListener('click', function () {
      var st = getBackupState();
      st.remindEnabled = !st.remindEnabled;
      saveBackupState(st);
      back.remove();
    });
    modal.querySelector('.jfp-bs-close').addEventListener('click', function () {
      back.remove();
    });
  }

  /* 圖片包匯出：逐張下載縮圖（CDN 無 CORS 標頭，需 GM_xmlhttpRequest），
   * 以番號命名打包 ZIP，內含 Excel/CSV 清單與圖片網址對照表。
   * 網站消失時圖片仍在本地，這是與 IMAGE 公式欄的差別。 */
  function gmFetchArrayBuffer(url) {
    return new Promise(function (resolve, reject) {
      if (typeof GM_xmlhttpRequest === 'function') {
        GM_xmlhttpRequest({
          method: 'GET', url: url, responseType: 'arraybuffer', timeout: 20000,
          onload: function (r) {
            if (r.status >= 200 && r.status < 300) resolve(new Uint8Array(r.response));
            else reject(new Error('HTTP ' + r.status));
          },
          onerror: function () { reject(new Error('network error')); },
          ontimeout: function () { reject(new Error('timeout')); }
        });
      } else {
        fetch(url).then(function (r) {
          if (!r.ok) throw new Error('HTTP ' + r.status);
          return r.arrayBuffer();
        }).then(function (b) { resolve(new Uint8Array(b)); }).catch(reject);
      }
    });
  }

  async function exportImagesZip() {
    var all = getItems();
    var items = all.filter(function (it) { return it.thumb; });
    if (!items.length) {
      alert(t('尚無縮圖資料，請先用 1.4.0 重新掃描（會抓縮圖網址）。'));
      return;
    }
    var estMB = Math.round(items.length * 40 / 1024);
    if (!confirm(tf('將下載 {n} 張縮圖打包成 ZIP（估計約 {mb}MB），需要幾分鐘，期間不要關閉這個分頁。繼續？',
      { n: items.length, mb: estMB }))) return;
    injectStyles();
    var back = el('div', 'jfp-modal-back');
    var modal = el('div', 'jfp-modal');
    modal.innerHTML = '<h2>' + t('匯出圖片包') + '</h2>' +
      '<p class="jfp-img-status">' + t('準備下載縮圖…') + '</p>' +
      '<div class="jfp-progress"><div></div></div>' +
      '<div class="jfp-row"></div>';
    back.appendChild(modal);
    document.body.appendChild(back);
    var status = modal.querySelector('.jfp-img-status');
    var bar = modal.querySelector('.jfp-progress>div');
    var row = modal.querySelector('.jfp-row');
    var cancelled = false;
    var cancelBtn = el('button', 'jfp-btn danger', t('取消'));
    cancelBtn.addEventListener('click', function () { cancelled = true; });
    row.appendChild(cancelBtn);

    var files = [];
    var failures = [];
    var usedNames = {};
    var index = 0;
    var done = 0;
    async function worker() {
      while (index < items.length && !cancelled) {
        var it = items[index++];
        var ok = false;
        for (var attempt = 1; attempt <= 2 && !ok; attempt++) {
          try {
            var data = await gmFetchArrayBuffer(it.thumb);
            if (data.length < 1000) throw new Error(t('圖片過小，可能是佔位圖'));
            files.push({ name: uniqueZipEntryName(it.code, usedNames), data: data });
            ok = true;
          } catch (err) {
            if (attempt < 2) await sleep(800);
          }
        }
        if (!ok) failures.push(it.code + ' ' + it.thumb);
        done++;
        if (done % 10 === 0 || done === items.length) {
          status.textContent = tf('下載縮圖中：{a} / {b}（失敗 {f} 張）…',
            { a: done, b: items.length, f: failures.length });
          bar.style.width = (done / items.length * 100) + '%';
        }
      }
    }
    await Promise.all([worker(), worker(), worker(), worker(), worker()]);
    if (cancelled) { back.remove(); return; }
    status.textContent = tf('打包 ZIP 中（{n} 張圖片）…', { n: files.length });
    await sleep(50);
    var encoder = new TextEncoder();
    var ratings = getRatings();
    var manifest = items.map(function (it) { return it.code + '\t' + it.thumb; }).join('\n') +
      (failures.length ? '\n\n' + t('下載失敗（可手動補抓）：') + '\n' + failures.join('\n') : '') + '\n';
    files.push({ name: 'jable-favourites.xlsx', data: buildXLSX(all, ratings) });
    files.push({ name: 'jable-favourites.csv', data: encoder.encode(buildCSV(all, ratings)) });
    files.push({ name: t('圖片清單.txt'), data: encoder.encode(manifest) });
    var zip = zipStore(files);
    download('jable-favourites-images-' + stamp() + '.zip', zip, 'application/zip');
    status.textContent = tf('完成：{n} 張圖片已打包下載{fail}。',
      { n: files.length - 3,
        fail: failures.length
          ? tf('，{f} 張失敗（清單在 ZIP 內的{file}）', { f: failures.length, file: t('圖片清單.txt') })
          : t('，無失敗') });
    bar.style.width = '100%';
    row.innerHTML = '';
    var closeBtn = el('button', 'jfp-btn primary', t('關閉'));
    closeBtn.addEventListener('click', function () { back.remove(); });
    row.appendChild(closeBtn);
  }

  /* ============================================================
   * 卡片解析（通用型，不假設未知 class 名稱）
   * 首次實跑若欄位缺失，優先調整這一段：
   *  - 找所有 href 符合 /videos/{slug}/ 的錨點，以 slug 去重
   *  - 標題：img alt → 錨點 title 屬性 → 卡片容器內最長文字節點
   *  - 片長：卡片文字中 mm:ss / hh:mm:ss 樣式
   *  - 觀看數/愛心數：class/id 含 view/eye/heart/like/fav 的元素內數字（best-effort，找不到為 null）
   * ============================================================ */
  async function shrinkImage(data) {
    try {
      var blob = new Blob([data], { type: 'image/jpeg' });
      var bmp = await createImageBitmap(blob);
      var canvas = document.createElement('canvas');
      canvas.width = 192; canvas.height = 108;
      canvas.getContext('2d').drawImage(bmp, 0, 0, 192, 108);
      if (bmp.close) bmp.close();
      var out = await new Promise(function (resolve) {
        canvas.toBlob(resolve, 'image/jpeg', 0.72);
      });
      if (!out) return data;
      return new Uint8Array(await out.arrayBuffer());
    } catch (e) {
      return data;
    }
  }

  async function exportExcelWithImages() {
    var all = getItems();
    var withThumb = all.map(function (it, i) { return { it: it, index: i }; })
      .filter(function (x) { return x.it.thumb; });
    if (!withThumb.length) {
      alert(t('尚無縮圖資料，請先重新掃描。'));
      return;
    }
    if (!confirm(tf('將下載 {n} 張縮圖、縮小後嵌入 Excel 檔案實體（估計檔案約 {mb}MB），需要幾分鐘，期間不要關閉分頁。繼續？',
      { n: withThumb.length, mb: Math.round(withThumb.length * 14 / 1024) }))) return;
    injectStyles();
    var back = el('div', 'jfp-modal-back');
    var modal = el('div', 'jfp-modal');
    modal.innerHTML = '<h2>' + t('匯出 Excel（含圖片）') + '</h2>' +
      '<p class="jfp-img-status">' + t('準備下載縮圖…') + '</p>' +
      '<div class="jfp-progress"><div></div></div><div class="jfp-row"></div>';
    back.appendChild(modal);
    document.body.appendChild(back);
    var status = modal.querySelector('.jfp-img-status');
    var bar = modal.querySelector('.jfp-progress>div');
    var row = modal.querySelector('.jfp-row');
    var cancelled = false;
    var cancelBtn = el('button', 'jfp-btn danger', t('取消'));
    cancelBtn.addEventListener('click', function () { cancelled = true; });
    row.appendChild(cancelBtn);
    var images = [];
    var failures = 0;
    var index = 0;
    var done = 0;
    async function worker() {
      while (index < withThumb.length && !cancelled) {
        var x = withThumb[index++];
        var ok = false;
        for (var attempt = 1; attempt <= 2 && !ok; attempt++) {
          try {
            var data = await gmFetchArrayBuffer(x.it.thumb);
            if (data.length < 1000) throw new Error(t('圖片過小'));
            images.push({ index: x.index, data: await shrinkImage(data) });
            ok = true;
          } catch (err) {
            if (attempt < 2) await sleep(800);
          }
        }
        if (!ok) failures++;
        done++;
        if (done % 10 === 0 || done === withThumb.length) {
          status.textContent = tf('下載並縮小縮圖中：{a} / {b}（失敗 {f} 張）…',
            { a: done, b: withThumb.length, f: failures });
          bar.style.width = (done / withThumb.length * 100) + '%';
        }
      }
    }
    await Promise.all([worker(), worker(), worker(), worker(), worker()]);
    if (cancelled) { back.remove(); return; }
    images.sort(function (a, b) { return a.index - b.index; });
    status.textContent = tf('打包 Excel 中（嵌入 {n} 張圖片）…', { n: images.length });
    await sleep(50);
    var xlsx = buildXLSX(all, getRatings(), images);
    download('jable-favourites-' + stamp() + '.xlsx', xlsx,
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    status.textContent = tf('完成：Excel 已下載，嵌入 {n} 張封面{fail}。檔案約 {mb}MB，開啟時載入較久屬正常。',
      { n: images.length,
        fail: failures ? tf('，{f} 張下載失敗（該列縮圖欄留空）', { f: failures }) : '',
        mb: Math.round(xlsx.length / 1024 / 1024 * 10) / 10 });
    bar.style.width = '100%';
    row.innerHTML = '';
    var closeBtn = el('button', 'jfp-btn primary', t('關閉'));
    closeBtn.addEventListener('click', function () { back.remove(); });
    row.appendChild(closeBtn);
  }

  function findCardContainer(anchor) {
    // 1.3.0：爬到整張卡（含標題與觀看/愛心列），不再在片長徽章處停下
    // （舊版停太早，只抓到縮圖 alt 的短文字，標題因此遺失）。
    var node = anchor;
    for (var i = 0; i < 8; i++) {
      var parent = node.parentElement;
      if (!parent || parent === document.body) break;
      // 父層若含多個不同 slug 的影片連結，代表已爬到清單層，停在目前節點
      var slugs = {};
      parent.querySelectorAll('a[href*="/videos/"]').forEach(function (a) {
        var s = extractSlug(a.getAttribute('href'));
        if (s) slugs[s] = true;
      });
      if (Object.keys(slugs).length > 1) break;
      if ((parent.textContent || '').length > 1500) break;
      node = parent;
    }
    return node;
  }

  function longestTextNode(root) {
    var best = '';
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    var n;
    while ((n = walker.nextNode())) {
      var t = n.nodeValue.replace(/\s+/g, ' ').trim();
      if (t.length > best.length) best = t;
    }
    return best;
  }

  function bestEffortCount(container, keywords) {
    var nodes = container.querySelectorAll('[class],[id]');
    for (var i = 0; i < nodes.length; i++) {
      var tag = ((nodes[i].className || '') + ' ' + (nodes[i].id || '')).toLowerCase();
      for (var k = 0; k < keywords.length; k++) {
        if (tag.indexOf(keywords[k]) !== -1) {
          var v = parseCompactNumber(nodes[i].textContent);
          if (v !== null) return v;
        }
      }
    }
    return null;
  }

  // 觀看/愛心數備援解析：卡片文字扣掉標題、番號、片長、畫質徽章後，
  // 剩下的前兩個數字依序視為觀看數、愛心數（站方卡片欄位順序）。
  function extractCounts(container, parsed, dur) {
    var ps = container.querySelectorAll('p');
    for (var pi = 0; pi < ps.length; pi++) {
      var spans = [];
      Array.prototype.forEach.call(ps[pi].children, function (child) {
        var t = (child.textContent || '').trim();
        if (/\d/.test(t)) spans.push(t);
      });
      if (spans.length >= 2) {
        var v = parseInt(spans[0].replace(/[\s,]/g, ''), 10);
        var h = parseInt(spans[1].replace(/[\s,]/g, ''), 10);
        if (isFinite(v) && isFinite(h)) return { views: v, hearts: h };
      }
    }
    var allEls = container.querySelectorAll('*');
    for (var ei = 0; ei < allEls.length; ei++) {
      var kids = [];
      Array.prototype.forEach.call(allEls[ei].children, function (child) {
        var t = (child.textContent || '').trim();
        if (/^\d[\d\s,]*$/.test(t)) kids.push(t);
      });
      if (kids.length >= 2 && /\s/.test(kids[0])) {
        var v2 = parseInt(kids[0].replace(/[\s,]/g, ''), 10);
        var h2 = parseInt(kids[1].replace(/[\s,]/g, ''), 10);
        if (isFinite(v2) && isFinite(h2) && v2 >= 1000) return { views: v2, hearts: h2 };
      }
    }
    var flat = (container.textContent || '').replace(/\s+/g, ' ');
    var pair = flat.match(/(\d{1,3}(?: \d{3})+)\s+(\d{2,})(?!\d)/);
    if (pair) {
      return {
        views: parseInt(pair[1].replace(/\s/g, ''), 10),
        hearts: parseInt(pair[2], 10)
      };
    }
    var badgeEls = [];
    container.querySelectorAll('*').forEach(function (n) {
      var t = (n.textContent || '').replace(/\s+/g, ' ').trim();
      if (t.length > 16) return;
      var m = t.match(/^(?:[^\d]{0,3})?(\d{1,3}(?:[ ,]\d{3})+|\d[\d,]*(?:\.\d+)?\s*[kKmM萬万]?)$/);
      if (!m || /^\d{4}$/.test(m[1])) return;
      if (/^(4|8)[kK]$/.test(m[1].replace(/\s/g, ''))) return; // 畫質徽章
      badgeEls.push({ el: n, value: parseCompactNumber(m[1]) });
    });
    var badges = badgeEls.filter(function (b) {
      return b.value !== null && !badgeEls.some(function (o) {
        return o !== b && b.el.contains(o.el);
      });
    }).map(function (b) { return b.value; });
    if (badges.length >= 2) return { views: badges[0], hearts: badges[1] };
    var text = (container.textContent || '').replace(/\s+/g, ' ');
    [parsed.title, parsed.code].forEach(function (s) {
      if (s) text = text.split(s).join(' ');
    });
    if (dur) text = text.split(dur.text).join(' ');
    text = text.replace(/\b\d{1,2}:\d{2}(:\d{2})?\b/g, ' ')
      .replace(/\b(4K|8K|1080P|720P|480P|FHD|HD)\b/gi, ' ');
    var tokens = [];
    var re = /(\d[\d,]*\.?\d*)\s*([kKmM萬万])?/g;
    var m;
    while ((m = re.exec(text)) !== null) {
      var v = parseCompactNumber(m[0]);
      if (v !== null && v >= 0) tokens.push(v);
      if (tokens.length >= 2) break;
    }
    return {
      views: tokens.length > 0 ? tokens[0] : null,
      hearts: tokens.length > 1 ? tokens[1] : null
    };
  }

  // 封面擷取（1.4.1 強化）：掃卡片內所有 img/source/video 與
  // background-image，收集候選網址評分取最佳，排除佔位圖。
  function extractThumb(container, anchor) {
    var candidates = [];
    function add(url) {
      if (!url) return;
      var u = String(url).trim().split(/\s+/)[0];
      if (u.indexOf('//') === 0) u = 'https:' + u;
      if (u.indexOf('http://') === 0) u = 'https://' + u.slice(7);
      if (!/^https:\/\/[^\s"')]+$/.test(u)) return;
      if (/placeholder|no[_-]?image|blank|logo|avatar|loading/i.test(u)) return;
      var score = 0;
      if (/videos_screenshots|screenshot|thumb|cover/i.test(u)) score += 10;
      if (/\.(jpg|jpeg|webp|png)(\?|$)/i.test(u)) score += 3;
      if (/320x180|640x360|1280x720/i.test(u)) score += 2;
      candidates.push({ url: u, score: score });
    }
    [container, anchor].forEach(function (root) {
      if (!root || !root.querySelectorAll) return;
      root.querySelectorAll('img,source,video').forEach(function (n) {
        ['data-src', 'data-original', 'data-lazy-src', 'data-lazy', 'data-thumb',
         'data-image', 'poster', 'src'].forEach(function (attr) {
          add(n.getAttribute(attr));
        });
        var srcset = n.getAttribute('srcset') || n.getAttribute('data-srcset');
        if (srcset) add(srcset.split(',')[0]);
        if (n.currentSrc) add(n.currentSrc);
      });
      root.querySelectorAll('[style*="background"]').forEach(function (n) {
        var m = (n.getAttribute('style') || '').match(/url\(["']?([^"')]+)["']?\)/);
        if (m) add(m[1]);
      });
    });
    if (!candidates.length) return null;
    candidates.sort(function (a, b) { return b.score - a.score; });
    return candidates[0].url;
  }

  // 從卡片 DOM 抓站方實際給的預覽（video/source 或 mp4/webm 屬性），
  // 有真實值就優先用，不靠推導。
  function extractPreview(container, anchor) {
    var found = null;
    [container, anchor].forEach(function (root) {
      if (found || !root || !root.querySelectorAll) return;
      root.querySelectorAll('video,source').forEach(function (n) {
        if (found) return;
        ['src', 'data-src', 'data-preview', 'data-video'].forEach(function (attr) {
          var v = n.getAttribute(attr);
          if (!found && v && /\.(mp4|webm)(\?|$)/i.test(v)) {
            found = v.indexOf('//') === 0 ? 'https:' + v : v;
          }
        });
      });
      if (found) return;
      root.querySelectorAll('[data-preview],[data-video],[data-mp4]').forEach(function (n) {
        if (found) return;
        ['data-preview', 'data-video', 'data-mp4'].forEach(function (attr) {
          var v = n.getAttribute(attr);
          if (!found && v && /\.(mp4|webm)(\?|$)/i.test(v)) {
            found = v.indexOf('//') === 0 ? 'https:' + v : v;
          }
        });
      });
    });
    return found;
  }

  function collectCurrentPage(root) {
    var seen = {};
    var items = [];
    (root || document).querySelectorAll('a[href*="/videos/"]').forEach(function (anchor) {
      var slug = extractSlug(anchor.getAttribute('href'));
      if (!slug || seen[slug]) return;
      seen[slug] = true;
      var container = findCardContainer(anchor);
      var img = container.querySelector('img[alt]') || anchor.querySelector('img[alt]');
      // 1.3.0 標題候選：標題元素、最長文字節點、錨點 title、img alt，
      // 取最長者（img alt 往往只有番號，是舊版標題遺失主因）。
      var candidates = [];
      container.querySelectorAll('h1,h2,h3,h4,h5,h6,[class*="title"],[class*="name"]').forEach(function (n) {
        candidates.push(n.textContent);
      });
      candidates.push(longestTextNode(container));
      candidates.push(anchor.getAttribute('title'));
      candidates.push(img && img.getAttribute('alt'));
      var rawTitle = '';
      candidates.forEach(function (c) {
        var t = String(c || '').replace(/\s+/g, ' ').trim();
        // 排除片長、純數字、純番號等非標題候選（舊版前 120 筆標題變片長的教訓）
        if (/^\d{1,2}:\d{2}(:\d{2})?$/.test(t)) return;
        if (/^[\d\s,.:：-]+$/.test(t)) return;
        if (t.length > rawTitle.length) rawTitle = t;
      });
      var parsed = parseCodeTitle(rawTitle, slug);
      var dur = findDuration(container.textContent);
      var counts = extractCounts(container, parsed, dur);
      var views = counts.views;
      var hearts = counts.hearts;
      if (views === null) views = bestEffortCount(container, ['view', 'eye', 'watch']);
      if (hearts === null) hearts = bestEffortCount(container, ['heart', 'like', 'fav']);
      var thumb = extractThumb(container, anchor);
      items.push({
        preview: extractPreview(container, anchor),
        slug: slug,
        code: parsed.code,
        title: parsed.title,
        url: 'https://jable.tv/videos/' + slug + '/',
        thumb: thumb,
        duration: dur ? dur.text : null,
        durationSec: dur ? dur.seconds : null,
        views: views,
        hearts: hearts
      });
    });
    return items;
  }

  function pageSignature() {
    return collectCurrentPage().map(function (it) { return it.slug; }).join(',');
  }

  // 從分頁籤文字偵測收藏總數（例：「影片收藏 2234」），偵測不到回傳 null
  function detectTotal() {
    var text = document.body ? document.body.innerText : '';
    var m = text.match(/影片收藏\s*([\d,]+)/) || text.match(/收藏\s*([\d,]{3,})/);
    return m ? parseInt(m[1].replace(/,/g, ''), 10) : null;
  }

  /* ============================================================
   * 樣式（沿用原站深色視覺：深底、圓角卡片、單一低調強調色）
   * ============================================================ */
  function injectStyles() {
    if (document.getElementById('jfp-style')) return;
    var css = [
      '.jfp-toolbar{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:99990;display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:center;width:max-content;max-width:min(98vw,1280px);background:rgba(20,20,24,.97);border:1px solid #3d3d4a;border-radius:16px;padding:10px 12px;box-shadow:0 14px 40px rgba(0,0,0,.6);font-family:system-ui,-apple-system,"Segoe UI","Microsoft JhengHei",sans-serif}',
      '.jfp-toolbar .jfp-brand{color:#f2f2f5;font-weight:700;font-size:13px;white-space:nowrap;padding:0 4px 0 6px}',
      '.jfp-toolbar .jfp-btn{padding:8px 13px;font-size:13px;white-space:nowrap}',
      '.jfp-toolbar .jfp-count{color:#9a9aa6;font-size:12px;white-space:nowrap;margin-right:6px;padding-right:12px;border-right:1px solid #3d3d4a}',
      '.jfp-btn[data-tip]{position:relative}',
      '.jfp-btn[data-tip]:hover::after,.jfp-star[data-tip]:hover::after{content:attr(data-tip);position:absolute;bottom:calc(100% + 8px);left:50%;transform:translateX(-50%);background:#101014;color:#f2f2f5;border:1px solid #454554;border-radius:8px;padding:6px 10px;font-size:12px;font-weight:400;line-height:1.5;white-space:nowrap;z-index:100000;pointer-events:none;box-shadow:0 8px 24px rgba(0,0,0,.55)}',
      '.jfp-btn{background:#26262f;color:#f2f2f5;border:1px solid #454554;border-radius:12px;padding:9px 15px;font-size:13.5px;font-weight:600;cursor:pointer;transition:background .15s,border-color .15s}',
      '.jfp-btn:hover{background:#32323f;border-color:#5a5a6e}',
      '.jfp-btn.primary{background:#d92645;border-color:#d92645;color:#fff;box-shadow:0 4px 16px rgba(217,38,69,.35)}',
      '.jfp-btn.primary:hover{background:#b81c39;border-color:#b81c39}',
      '.jfp-btn.accent{background:#f2f2f5;border-color:#f2f2f5;color:#141419;box-shadow:0 4px 16px rgba(255,255,255,.14)}',
      '.jfp-btn.accent:hover{background:#ffffff;border-color:#ffffff}',
      '.jfp-btn.danger{color:#ff8f9d}',
      '.jfp-btn:disabled{opacity:.45;cursor:not-allowed}',
      '.jfp-modal-back{position:fixed;inset:0;z-index:99995;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center;padding:16px;font-family:system-ui,-apple-system,"Segoe UI","Microsoft JhengHei",sans-serif}',
      '.jfp-modal{background:#17171d;color:#ececf1;border:1px solid #33333d;border-radius:16px;max-width:560px;width:100%;max-height:calc(100vh - 32px);overflow:auto;box-sizing:border-box;padding:22px;box-shadow:0 18px 50px rgba(0,0,0,.6)}',
      '.jfp-modal h2{margin:0 0 10px;font-size:18px}',
      '.jfp-modal p{margin:8px 0;color:#c6c6d0;font-size:14px;line-height:1.65}',
      '.jfp-progress{height:10px;background:#26262f;border-radius:99px;overflow:hidden;margin:14px 0 6px}',
      '.jfp-progress>div{height:100%;background:#c81e3a;width:0%;transition:width .3s}',
      '.jfp-diag{background:#101014;border:1px solid #33333d;border-radius:10px;padding:10px 12px;font-size:12.5px;color:#b9b9c6;white-space:pre-wrap;word-break:break-word;max-height:180px;overflow:auto}',
      '.jfp-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:16px}',
      '.jfp-overlay{position:fixed;inset:0;z-index:99992;background:#0f0f13;color:#ececf1;overflow:auto;font-family:system-ui,-apple-system,"Segoe UI","Microsoft JhengHei",sans-serif}',
      '.jfp-ov-head{position:sticky;top:0;background:rgba(15,15,19,.97);border-bottom:1px solid #2a2a34;padding:16px 0 12px;z-index:2}',
      '.jfp-head-inner{max-width:1400px;margin:0 auto;padding:0 24px}',
      '.jfp-title-row{display:flex;align-items:baseline;gap:16px;flex-wrap:wrap;margin-bottom:12px}',
      '.jfp-ov-head h2{margin:0;font-size:20px;letter-spacing:.5px}',
      '.jfp-meta{color:#9a9aa6;font-size:12.5px;line-height:1.6}',
      '.jfp-controls{display:flex;gap:8px;flex-wrap:wrap;align-items:center}',
      '.jfp-controls input[type=search],.jfp-controls select,.jfp-actions select{background:#1d1d24;color:#ececf1;border:1px solid #3a3a46;border-radius:12px;padding:8px 12px;font-size:13.5px;height:37px;box-sizing:border-box}',
      '.jfp-controls select,.jfp-actions select{appearance:none;-webkit-appearance:none;padding-right:32px;cursor:pointer;background-image:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2710%27 height=%276%27%3E%3Cpath d=%27M1 1l4 4 4-4%27 stroke=%27%239a9aa6%27 stroke-width=%271.6%27 fill=%27none%27 stroke-linecap=%27round%27/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 12px center}',
      '.jfp-controls select:hover,.jfp-actions select:hover{background-color:#23232d}',
      '.jfp-btn{border-radius:12px}',
      '.jfp-controls input[type=search]{flex:1 1 260px;min-width:200px}',
      '.jfp-actions{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:10px}',
      '.jfp-actions .jfp-spacer{flex:1}',
      '.jfp-actions .jfp-group-label{color:#77778a;font-size:12px;margin-right:-2px}',
      '.jfp-io-menu{cursor:pointer}',
      '.jfp-tag-wrap{position:relative}',
      '.jfp-tag-btn{height:37px;box-sizing:border-box;white-space:nowrap}',
      '.jfp-tag-panel{position:absolute;top:calc(100% + 6px);left:0;width:min(320px,calc(100vw - 16px));box-sizing:border-box;background:#17171d;border:1px solid #3a3a46;border-radius:14px;box-shadow:0 18px 50px rgba(0,0,0,.6);padding:12px;z-index:5}',
      '.jfp-actress-wrap{position:relative}',
      '.jfp-actress-btn{height:37px;box-sizing:border-box;white-space:nowrap;max-width:260px;overflow:hidden;text-overflow:ellipsis}',
      '.jfp-actress-panel{position:absolute;top:calc(100% + 6px);left:0;width:min(340px,calc(100vw - 16px));box-sizing:border-box;background:#17171d;border:1px solid #3a3a46;border-radius:14px;box-shadow:0 18px 50px rgba(0,0,0,.6);padding:12px;z-index:6}',
      '.jfp-actress-list{max-height:340px;overflow:auto}',
      '.jfp-actress-row{display:flex;align-items:center;gap:8px;width:100%;text-align:left;background:none;border:none;padding:7px 8px;cursor:pointer;font-size:13.5px;color:#ececf1;border-radius:9px;box-sizing:border-box}',
      '.jfp-actress-row:hover{background:#23232d}',
      '.jfp-actress-row.selected{background:#2d2d3a;color:#fff}',
      '.jfp-actress-row .jfp-actress-name{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.jfp-actress-row .jfp-actress-count{margin-left:auto;color:#8f8f9c;font-size:12px;white-space:nowrap}',
      '.jfp-dd-wrap{position:relative;display:inline-block}',
      '.jfp-dd-btn{height:37px;box-sizing:border-box;white-space:nowrap;display:inline-flex;align-items:center;gap:8px}',
      '.jfp-dd-btn .jfp-dd-chevron{color:#9a9aa6;font-size:11px}',
      '.jfp-dd-tip{position:fixed;width:220px;background:#1d1d22;color:#eee;border:1px solid #3a3a42;border-radius:10px;padding:8px 11px;font-size:12px;line-height:1.55;z-index:100002;pointer-events:none;box-shadow:0 8px 24px rgba(0,0,0,.55);font-family:system-ui,-apple-system,"Microsoft JhengHei",sans-serif}' +
      '.jfp-dd-panel{position:absolute;top:calc(100% + 6px);left:0;min-width:200px;max-width:calc(100vw - 16px);box-sizing:border-box;background:#17171d;border:1px solid #3a3a46;border-radius:14px;box-shadow:0 18px 50px rgba(0,0,0,.6);padding:6px;z-index:7;max-height:min(70vh,480px);overflow:auto}',
      '.jfp-dd-panel.up{top:auto;bottom:calc(100% + 8px)}',
      '.jfp-dd-row{display:flex;align-items:center;gap:8px;width:100%;text-align:left;background:none;border:none;padding:6px 10px;cursor:pointer;font-size:13.5px;line-height:1.35;color:#ececf1;border-radius:9px;box-sizing:border-box;white-space:nowrap}' +
      '.jfp-dd-group{color:#77778a;font-size:11px;font-weight:700;letter-spacing:.08em;padding:8px 10px 3px;white-space:nowrap}' +
      '.jfp-dd-group:first-child{padding-top:4px}' +
      '.jfp-dd-panel,.jfp-tag-list,.jfp-actress-list,.jfp-diag,.jfp-overlay,.jfp-img-status,.jfp-modal{scrollbar-width:thin;scrollbar-color:#3d3d4a transparent}' +
      '.jfp-dd-panel::-webkit-scrollbar,.jfp-tag-list::-webkit-scrollbar,.jfp-actress-list::-webkit-scrollbar,.jfp-diag::-webkit-scrollbar,.jfp-overlay::-webkit-scrollbar,.jfp-img-status::-webkit-scrollbar,.jfp-modal::-webkit-scrollbar{width:10px;height:10px}' +
      '.jfp-dd-panel::-webkit-scrollbar-track,.jfp-tag-list::-webkit-scrollbar-track,.jfp-actress-list::-webkit-scrollbar-track,.jfp-diag::-webkit-scrollbar-track,.jfp-overlay::-webkit-scrollbar-track,.jfp-img-status::-webkit-scrollbar-track,.jfp-modal::-webkit-scrollbar-track{background:transparent}' +
      '.jfp-dd-panel::-webkit-scrollbar-thumb,.jfp-tag-list::-webkit-scrollbar-thumb,.jfp-actress-list::-webkit-scrollbar-thumb,.jfp-diag::-webkit-scrollbar-thumb,.jfp-overlay::-webkit-scrollbar-thumb,.jfp-img-status::-webkit-scrollbar-thumb,.jfp-modal::-webkit-scrollbar-thumb{background:#34343f;border-radius:99px;border:2px solid transparent;background-clip:padding-box}' +
      '.jfp-dd-panel::-webkit-scrollbar-thumb:hover,.jfp-tag-list::-webkit-scrollbar-thumb:hover,.jfp-actress-list::-webkit-scrollbar-thumb:hover,.jfp-diag::-webkit-scrollbar-thumb:hover,.jfp-overlay::-webkit-scrollbar-thumb:hover,.jfp-img-status::-webkit-scrollbar-thumb:hover,.jfp-modal::-webkit-scrollbar-thumb:hover{background:#4a4a5a;border:2px solid transparent;background-clip:padding-box}',
      '.jfp-dd-row:hover{background:#23232d}',
      '.jfp-dd-row.selected{background:#2d2d3a;color:#fff;font-weight:600}',
      '.jfp-dd-row.danger{color:#ff8f9d}',
      '.jfp-filter-active{border-color:#d92645 !important;color:#fff !important;background:#3a1620 !important}',
      '.jfp-tag-head{display:flex;justify-content:space-between;align-items:center;gap:8px;color:#9a9aa6;font-size:12.5px;margin-bottom:10px}',
      '.jfp-tag-search{width:100%;background:#1d1d24;color:#ececf1;border:1px solid #3a3a46;border-radius:9px;padding:8px 10px;font-size:13.5px;height:37px;box-sizing:border-box;margin-bottom:8px}',
      '.jfp-tag-list{max-height:320px;overflow:auto}',
      '.jfp-tag-row{display:flex;align-items:center;gap:8px;padding:6px 4px;cursor:pointer;font-size:13.5px;color:#ececf1;border-radius:7px}',
      '.jfp-tag-row:hover{background:#23232d}',
      '.jfp-tag-row .jfp-tag-name{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.jfp-tag-row .jfp-tag-count{margin-left:auto;color:#8f8f9c;font-size:12px;white-space:nowrap}',
      '.jfp-btn.small{padding:6px 10px;font-size:12.5px;border-radius:8px}',
      '.jfp-card-tools{display:flex;gap:4px;margin-left:auto;flex-wrap:wrap;justify-content:flex-end}',
      '.jfp-tool{background:none;border:1px solid #33333f;color:#a9a9b8;border-radius:7px;padding:2px 6px;font-size:11px;cursor:pointer;white-space:nowrap}',
      '.jfp-tool:hover{background:#23232d;color:#ececf1}',
      '.jfp-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:26px 22px;padding:22px 24px;max-width:1400px;margin:0 auto}',
      '@media(max-width:1280px){.jfp-grid{grid-template-columns:repeat(3,1fr)}}',
      '@media(max-width:860px){.jfp-grid{grid-template-columns:repeat(2,1fr);gap:18px 14px;padding:16px}}',
      '.jfp-card{background:transparent;border:none;overflow:hidden;display:flex;flex-direction:column}',
      '.jfp-thumb{position:relative;aspect-ratio:16/9;display:flex;align-items:flex-end;justify-content:space-between;padding:9px;cursor:pointer;background-size:cover;background-position:center;overflow:hidden;border-radius:10px}',
      '.jfp-thumb-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}',
      '.jfp-thumb-video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .25s;pointer-events:none}',
      '.jfp-thumb-video.on{opacity:1}',
      '.jfp-thumb .jfp-code{position:relative;z-index:1;font-weight:800;letter-spacing:.4px;color:rgba(255,255,255,.94);text-shadow:0 1px 6px rgba(0,0,0,.7);font-size:15px}',
      '.jfp-thumb .jfp-dur{position:relative;z-index:1;background:rgba(0,0,0,.72);color:#fff;border-radius:6px;padding:2px 7px;font-size:12px}',
      '.jfp-card-body{padding:8px 2px 4px;display:flex;flex-direction:column;gap:4px;flex:1}',
      '.jfp-title{font-size:14px;line-height:1.45;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer}',
      '.jfp-sub{color:#8f8f9c;font-size:12px;display:flex;gap:10px;flex-wrap:wrap}',
      '.jfp-stars{display:flex;gap:2px;margin-top:auto}',
      '.jfp-star{position:relative;background:none;border:none;cursor:pointer;font-size:19px;line-height:1;color:#4a4a58;padding:2px 1px}',
      '.jfp-star.on{color:#ffb400}',
      '.jfp-loadmore{display:block;margin:4px auto 34px}',
      '.jfp-empty{grid-column:1/-1;text-align:center;color:#9a9aa8;padding:64px 20px;font-size:15px;line-height:1.9;white-space:pre-line}',
      '.jfp-float{position:fixed;right:16px;bottom:16px;z-index:99990;background:rgba(20,20,24,.97);border:1px solid #33333d;border-radius:14px;padding:12px;color:#ececf1;box-shadow:0 10px 34px rgba(0,0,0,.55);font-family:system-ui,-apple-system,"Segoe UI","Microsoft JhengHei",sans-serif;width:212px}',
      '.jfp-float .jfp-float-title{font-size:12.5px;color:#9a9aa6;margin-bottom:8px}',
      '.jfp-float .jfp-row{margin-top:9px}',
      '.jfp-float label{font-size:12.5px;color:#c6c6d0;display:flex;gap:6px;align-items:center;margin-top:9px;cursor:pointer}',
      // 手機版面（≤640px）：工具列/篩選/動作列一律單排橫向捲動，不擋影片；桌面不受影響
      '@media(max-width:640px){' +
      '.jfp-toolbar{left:8px;right:8px;bottom:calc(8px + env(safe-area-inset-bottom));transform:none;width:auto;max-width:none;flex-wrap:nowrap;justify-content:flex-start;overflow-x:auto;overflow-y:hidden;gap:6px;padding:8px;scrollbar-width:none;-webkit-overflow-scrolling:touch}' +
      '.jfp-toolbar::-webkit-scrollbar{display:none}' +
      '.jfp-toolbar .jfp-brand{display:none}' +
      '.jfp-toolbar .jfp-count{font-size:11px;margin-right:0;padding-right:8px;flex:none}' +
      '.jfp-toolbar .jfp-btn{padding:7px 10px;font-size:12.5px;flex:none}' +
      '.jfp-toolbar .jfp-dd-wrap{flex:none}' +
      '.jfp-toolbar .jfp-dd-btn{height:auto;padding:7px 10px;font-size:12.5px}' +
      '.jfp-ov-head{padding:10px 0 8px}' +
      '.jfp-head-inner{padding:0 12px}' +
      '.jfp-title-row{gap:4px 10px;margin-bottom:6px}' +
      '.jfp-ov-head h2{font-size:17px}' +
      '.jfp-title-row>span{display:none}' +
      '.jfp-meta{flex:1 1 100%;font-size:11px;line-height:1.45;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}' +
      '.jfp-controls,.jfp-actions{flex-wrap:nowrap;overflow-x:auto;overflow-y:hidden;gap:6px;padding-bottom:2px;scrollbar-width:none;-webkit-overflow-scrolling:touch}' +
      '.jfp-controls::-webkit-scrollbar,.jfp-actions::-webkit-scrollbar{display:none}' +
      '.jfp-actions{margin-top:6px}' +
      '.jfp-actions .jfp-spacer{display:none}' +
      '.jfp-controls>*,.jfp-actions>*{flex:0 0 auto}' +
      '.jfp-controls input[type=search]{flex:0 0 150px;min-width:150px}' +
      '.jfp-controls input[type=search],.jfp-controls select,.jfp-actions select{height:34px;padding:6px 10px;font-size:12.5px}' +
      '.jfp-controls .jfp-btn,.jfp-actions .jfp-btn{padding:7px 10px;font-size:12.5px;white-space:nowrap}' +
      '.jfp-dd-btn,.jfp-tag-btn,.jfp-actress-btn{height:34px}' +
      '.jfp-grid{grid-template-columns:repeat(2,1fr);gap:16px 10px;padding:12px}' +
      '.jfp-card,.jfp-card-body{min-width:0}' +
      '.jfp-title{font-size:13px}' +
      '.jfp-sub{font-size:11px;gap:6px}' +
      '.jfp-stars{flex:none}' +
      '.jfp-star{font-size:16px;padding:2px 0}' +
      '.jfp-card-tools{flex-wrap:nowrap;overflow-x:auto;overflow-y:hidden;gap:3px;min-width:0;scrollbar-width:none}' +
      '.jfp-card-tools::-webkit-scrollbar{display:none}' +
      '.jfp-tool{padding:2px 5px;font-size:10.5px;flex:none}' +
      '.jfp-float{left:8px;right:8px;width:auto;bottom:calc(8px + env(safe-area-inset-bottom))}' +
      '.jfp-modal{padding:16px}' +
      '.jfp-dd-panel,.jfp-tag-panel,.jfp-actress-panel{max-width:calc(100vw - 16px)}' +
      '}'
    ].join('\n');
    var style = el('style');
    style.id = 'jfp-style';
    style.textContent = css;
    document.head.appendChild(style);
  }

  function thumbGradient(slug) {
    var h = 0;
    for (var i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) % 360;
    return 'linear-gradient(135deg,hsl(' + h + ',32%,26%),hsl(' + ((h + 52) % 360) + ',38%,15%))';
  }

  /* ============================================================
   * 分頁操作（依稽核結構：AJAX 換內容、頁碼零補齊、#fav_videos 錨點）
   * 首次實跑若自動翻頁停住，優先檢查這一段與 modal 診斷訊息。
   * ============================================================ */
  function pageNumberElements() {
    // 找出文字恰為頁碼（1–3 位數字，可零補齊）的元素。
    // 1.1.0：以分數挑選，避免點到頁面其他位置同樣是純數字的元素
    // （href 含 fav_videos 錨點、或位於含「首頁／最後」的分頁容器內者優先）。
    var map = {};
    var candidates = document.querySelectorAll('a,button,[role="button"],li,span');
    candidates.forEach(function (node) {
      var text = (node.textContent || '').trim();
      if (!/^\d{1,3}$/.test(text)) return;
      var num = parseInt(text, 10);
      if (num < 1 || num > 999) return;
      if (node.offsetParent === null && node.getClientRects().length === 0) return; // 不可見
      var clickable = node.tagName === 'A' || node.tagName === 'BUTTON' || node.getAttribute('role') === 'button';
      var score = clickable ? 1 : 0;
      var href = node.getAttribute && node.getAttribute('href');
      if (href && href.indexOf('fav_videos') !== -1) score += 4;
      var anc = node.parentElement;
      for (var depth = 0; anc && depth < 5; depth++, anc = anc.parentElement) {
        var ancText = anc.textContent || '';
        if (ancText.length > 300) break;
        if (ancText.indexOf('首頁') !== -1 || ancText.indexOf('最後') !== -1) { score += 3; break; }
      }
      if (!map[num] || score > map[num].score) {
        map[num] = { node: node, clickable: clickable, text: text, score: score };
      }
    });
    return map;
  }

  function detectCurrentPage(map) {
    var nums = Object.keys(map);
    for (var i = 0; i < nums.length; i++) {
      var node = map[nums[i]].node;
      var cls = ((node.className || '') + ' ' + ((node.parentElement && node.parentElement.className) || '')).toLowerCase();
      if (node.getAttribute('aria-current') || /(^|\s)(active|current|selected|on)(\s|$)/.test(cls)) {
        return parseInt(nums[i], 10);
      }
    }
    return null;
  }

  function findFirstPageElement() {
    var nodes = document.querySelectorAll('a,button,[role="button"]');
    for (var i = 0; i < nodes.length; i++) {
      var text = (nodes[i].textContent || '').trim();
      if (text.indexOf('首頁') !== -1 || text === '«' || text === '<<') return nodes[i];
    }
    return null;
  }

  // 等待收藏清單內容更換（MutationObserver + 輪詢雙保險），逾時回傳 false
  function waitForPageChange(oldSignature, timeoutMs) {
    return new Promise(function (resolve) {
      var done = false;
      var started = Date.now();
      function check() {
        if (done) return;
        var sig = pageSignature();
        if (sig && sig !== oldSignature) { finish(true); return; }
        if (Date.now() - started > timeoutMs) finish(false);
      }
      function finish(ok) {
        if (done) return;
        done = true;
        observer.disconnect();
        clearInterval(timer);
        resolve(ok);
      }
      var observer = new MutationObserver(check);
      observer.observe(document.body, { childList: true, subtree: true });
      var timer = setInterval(check, 250);
      check();
    });
  }

  function clickNode(node) {
    node.scrollIntoView({ block: 'center' });
    node.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
    node.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }));
    node.click();
  }

  function clickNodeAlt(node) {
    // 備用點擊方式：點最近的可點擊祖先，只送 click 事件
    var target = node.closest ? (node.closest('a,button,[role="button"],li') || node) : node;
    target.scrollIntoView({ block: 'center' });
    target.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window }));
  }

  // 前往指定頁碼：最多嘗試 3 次（換點擊方式、拉長等待、退避），
  // 回傳 {ok, attempts, reason, map}。1.1.0 新增，處理 AJAX 偶發逾時。
  async function gotoPageNumber(targetPage) {
    for (var attempt = 1; attempt <= 3; attempt++) {
      var map = pageNumberElements();
      var entry = map[targetPage];
      if (!entry) return { ok: false, attempts: attempt - 1, reason: 'notfound', map: map };
      var before = pageSignature();
      if (attempt === 1) clickNode(entry.node); else clickNodeAlt(entry.node);
      var changed = await waitForPageChange(before, attempt < 3 ? 7000 : PAGE_WAIT_TIMEOUT);
      if (changed) {
        var landed = detectCurrentPage(pageNumberElements());
        if (landed === null || landed === targetPage) return { ok: true, attempts: attempt };
        // 落到別的頁碼：不算成功，下一輪嘗試從該頁再點目標頁
        if (attempt < 3) { await sleep(1200); continue; }
        return { ok: false, attempts: attempt, reason: 'landed-page-' + landed, map: pageNumberElements() };
      }
      // 內容未換但頁碼標記已切到目標頁：再等一下確認清單跟上
      if (detectCurrentPage(pageNumberElements()) === targetPage) {
        await sleep(2500);
        if (pageSignature() !== before) return { ok: true, attempts: attempt };
      }
      if (attempt < 3) await sleep(1500 * attempt);
    }
    return { ok: false, attempts: 3, reason: 'timeout', map: pageNumberElements() };
  }

  /* ============================================================
   * 掃描流程：逐頁收集 → 每頁 checkpoint → 完成核對總數
   * ============================================================ */
  var scanState = { running: false, cancelled: false };

  function openScanModal() {
    injectStyles();
    var back = el('div', 'jfp-modal-back');
    var modal = el('div', 'jfp-modal');
    modal.innerHTML =
      '<h2>' + t('掃描全部收藏') + '</h2>' +
      '<p>' + t('逐頁讀取收藏清單（番號、標題、連結、片長等），每頁自動存 checkpoint 到本機，中斷可續跑。掃描不會新增、刪除或移動你的站方收藏，也不會把資料送出瀏覽器。') + '</p>' +
      '<p>' + t('注意：喜愛等級只存在這台瀏覽器的本機儲存，清除瀏覽器資料會遺失；JSON 匯出檔就是你的備份，請定期匯出保存。') + '</p>' +
      '<div class="jfp-progress"><div></div></div>' +
      '<p class="jfp-scan-status">' + t('準備中…') + '</p>' +
      '<div class="jfp-diag" style="display:none"></div>' +
      '<div class="jfp-row jfp-scan-actions"></div>';
    back.appendChild(modal);
    document.body.appendChild(back);
    return {
      back: back,
      bar: modal.querySelector('.jfp-progress>div'),
      status: modal.querySelector('.jfp-scan-status'),
      diag: modal.querySelector('.jfp-diag'),
      actions: modal.querySelector('.jfp-scan-actions'),
      close: function () { back.remove(); }
    };
  }


  // 說明浮層掛在 body 上，列被重建/選單被關閉時 mouseleave 不會觸發，
  // 必須在每個關閉路徑主動清掉，否則浮層會永久殘留在畫面上。
  function hideDropdownTips() {
    document.querySelectorAll('.jfp-dd-tip').forEach(function (tip) {
      tip.remove();
    });
  }
  // 手機下拉面板 bottom sheet 樣式（純函式供測試）：貼底全寬、不跟隨按鈕，
  // 捲動/鍵盤彈出都不影響位置，也不會被橫向捲動列裁切。
  // 欄數選項依寬度：手機（≤640px）只給 2/3 欄（暫不支援橫向），
  // 桌面與 iPad（>640px）維持 2–5 欄。純函式供測試。
  function colOptionsForWidth(width) {
    return width <= 640 ? ['2', '3'] : ['2', '3', '4', '5'];
  }
  function effectiveCols(value, width) {
    var n = +value || (width <= 640 ? 2 : 4);
    return width <= 640
      ? Math.min(Math.max(n, 2), 3)
      : Math.min(Math.max(n, 2), 5);
  }
  function panelSheetStyles() {
    return {
      position: 'fixed', left: '8px', right: '8px',
      bottom: 'calc(8px + env(safe-area-inset-bottom))', top: 'auto',
      width: 'auto', maxWidth: 'none', maxHeight: '60vh',
      overflow: 'auto', zIndex: '100001', boxSizing: 'border-box'
    };
  }
  // 面板搬到 body 後，容器（overlay/工具列）移除時一併清掉，避免孤兒面板。
  function cleanupMovedPanels(container) {
    if (!container) return;
    document.querySelectorAll('.jfp-dd-panel,.jfp-tag-panel,.jfp-actress-panel')
      .forEach(function (panel) {
        if (panel._jfpHome && container.contains(panel._jfpHome)) panel.remove();
      });
  }
  // 面板靠右緣/頁面縮放時往左收，保證完整落在視窗內不被裁切。
  function adjustPanelInViewport(panel) {
    if (!panel || panel.style.display === 'none') return;
    if (window.innerWidth <= 640) {
      // 手機：bottom sheet。面板必須搬到 body——留在橫向捲動列
      // （overflow + -webkit-overflow-scrolling）或 overlay 內，
      // iOS Safari 的 fixed 會被祖先裁切/以捲動容器為基準跑到畫面外，
      // 表現為所有下拉都打不開。原位置記在 _jfpHome，桌面寬度時搬回。
      if (panel.parentElement !== document.body) {
        panel._jfpHome = panel.parentElement;
        document.body.appendChild(panel);
      }
      var sheet = panelSheetStyles();
      Object.keys(sheet).forEach(function (k) { panel.style[k] = sheet[k]; });
      return;
    }
    if (panel._jfpHome && panel.parentElement === document.body) {
      panel._jfpHome.appendChild(panel);
    }
    panel.style.position = '';
    panel.style.width = '';
    panel.style.maxWidth = '';
    panel.style.maxHeight = '';
    panel.style.overflow = '';
    panel.style.zIndex = '';
    panel.style.top = '';
    panel.style.bottom = '';
    panel.style.left = '0';
    panel.style.right = 'auto';
    var rect = panel.getBoundingClientRect();
    var overflowRight = rect.right - (window.innerWidth - 8);
    if (overflowRight > 0) {
      panel.style.left = (-overflowRight) + 'px';
      rect = panel.getBoundingClientRect();
    }
    if (rect.left < 8) {
      var current = parseFloat(panel.style.left) || 0;
      panel.style.left = (current + (8 - rect.left)) + 'px';
    }
  }
  // 下拉列懸停說明欄：固定定位浮層，靠右緣改放左邊，移開/選取即消失。
  function attachRowTip(row, text) {
    if (!text) return;
    row.addEventListener('mouseenter', function () {
      hideDropdownTips();
      var tip = el('div', 'jfp-dd-tip', text);
      document.body.appendChild(tip);
      var r = row.getBoundingClientRect();
      tip.style.left = (r.right + 240 <= window.innerWidth
        ? r.right + 10
        : Math.max(8, r.left - 230)) + 'px';
      tip.style.top = Math.min(
        Math.max(8, r.top + r.height / 2 - 30),
        Math.max(8, window.innerHeight - 90)) + 'px';
      row._jfpTip = tip;
    });
    row.addEventListener('mouseleave', function () {
      if (row._jfpTip) { row._jfpTip.remove(); row._jfpTip = null; }
    });
  }
  function closeAllDropdowns(except) {
    hideDropdownTips();
    document.querySelectorAll('.jfp-dd-panel').forEach(function (panel) {
      if (panel !== except) panel.style.display = 'none';
    });
    document.querySelectorAll('.jfp-dd-btn').forEach(function (btn) {
      // 手機面板搬到 body 後 wrap 內找不到，優先用按鈕上記的面板引用
      var wrap = btn.closest ? btn.closest('.jfp-dd-wrap') : null;
      var panel = btn._jfpPanel ||
        (wrap ? wrap.querySelector('.jfp-dd-panel') : null);
      if (panel !== except) btn.setAttribute('aria-expanded', 'false');
    });
  }
  function enhanceSelect(select) {
    if (!select || select.dataset.jfpEnhanced) return null;
    select.dataset.jfpEnhanced = '1';
    var wrap = el('div', 'jfp-dd-wrap');
    select.parentNode.insertBefore(wrap, select);
    wrap.appendChild(select);
    select.style.display = 'none';
    var btn = el('button', 'jfp-btn jfp-dd-btn');
    btn.type = 'button';
    var panel = el('div', 'jfp-dd-panel');
    panel.style.display = 'none';
    wrap.appendChild(btn);
    wrap.appendChild(panel);
    btn._jfpPanel = panel;
    function labelOf(opt) {
      return String(opt.textContent || '').replace(/\s*▾\s*$/, '').trim();
    }
    function addRow(opt) {
      if (opt.value === '') return; // placeholder（工具 ▾ 等）不進選單列
      var row = el('button', 'jfp-dd-row' +
        (opt.value === select.value ? ' selected' : ''),
        labelOf(opt));
      row.type = 'button';
      attachRowTip(row, opt.title);
      row.addEventListener('click', function () {
        hideDropdownTips();
        panel.style.display = 'none';
        btn.setAttribute('aria-expanded', 'false');
        select.value = opt.value;
        select.dispatchEvent(new Event('change', { bubbles: true }));
        rebuild();
      });
      panel.appendChild(row);
    }
    function rebuild() {
      hideDropdownTips();
      panel.innerHTML = '';
      Array.prototype.forEach.call(select.children, function (child) {
        if (child.tagName === 'OPTGROUP') {
          panel.appendChild(el('div', 'jfp-dd-group', child.label));
          Array.prototype.forEach.call(child.children, addRow);
        } else addRow(child);
      });
      var current = select.options[select.selectedIndex] || select.options[0];
      btn.innerHTML = '';
      btn.appendChild(document.createTextNode(current ? labelOf(current) : ''));
      var chev = el('span', 'jfp-dd-chevron', '▾');
      btn.appendChild(chev);
    }
    if (select.title && select.title.length > 4) {
      btn.setAttribute('data-tip', select.title);
    }
    btn.setAttribute('aria-haspopup', 'listbox');
    btn.setAttribute('aria-expanded', 'false');
    panel.setAttribute('role', 'listbox');
    btn.addEventListener('click', function (ev) {
      ev.stopPropagation();
      var opening = panel.style.display === 'none';
      closeAllDropdowns();
      btn.setAttribute('aria-expanded', opening ? 'true' : 'false');
      document.querySelectorAll('.jfp-tag-panel,.jfp-actress-panel')
        .forEach(function (pn) { pn.style.display = 'none'; });
      if (opening) { rebuild(); panel.style.display = 'block'; adjustPanelInViewport(panel); }
    });
    select.addEventListener('change', rebuild);
    rebuild();
    return { rebuild: rebuild, wrap: wrap };
  }
  document.addEventListener('click', function (ev) {
    if (!ev.target.closest ||
        !ev.target.closest('.jfp-dd-wrap,.jfp-dd-panel')) {
      closeAllDropdowns();
    }
  });
  // 捲動只清說明浮層，不關面板：手機 bottom sheet 不跟隨按鈕，
  // 點按/聚焦觸發的捲動事件若關面板，下拉會開了馬上消失。
  document.addEventListener('scroll', function () {
    hideDropdownTips();
  }, true);
  window.addEventListener('resize', function () {
    hideDropdownTips();
    document.querySelectorAll('.jfp-dd-panel,.jfp-tag-panel,.jfp-actress-panel')
      .forEach(adjustPanelInViewport);
  });


  /* ============================================================
   * i18n（第一階段：介面主體；視窗與提示全文第二階段）
   * 以繁中原文為 key，缺譯退回繁中。語言存 jfp_lang，
   * 未設定時依瀏覽器語言判斷。
   * ============================================================ */
  var I18N = { en: {
  "掃描未寫入正式清單：收集 {a} 部，頁面總數 {b} 部，筆數不一致。已保留 checkpoint，既有清單未更動；請確認後重新掃描或續跑。": "Scan not saved as the main list: collected {a}, page total {b}, counts differ. Checkpoint kept and the existing list is unchanged; check and rescan or resume.",
  "掃描未寫入正式清單：收集 {a} 部，少於既有清單 {b} 部的 80%。已保留 checkpoint，既有清單未更動；請確認後重新掃描或續跑。": "Scan not saved as the main list: collected {a}, under 80% of the existing {b}. Checkpoint kept and the existing list is unchanged; check and rescan or resume.",
  "站方收藏超過檢查上限（500 頁），檢查未完成，未做任何刪除。": "Site favourites exceed the check limit (500 pages); the check did not finish and nothing was deleted.",
  "，{f} 張下載失敗（該列縮圖欄留空）": ", {f} failed to download (cover cell left blank)",
  "1 小時內": "Under 1 hour",
  "1 星": "1 star",
  "1–2 小時": "1–2 hours",
  "2 星": "2 stars",
  "2–3 小時": "2–3 hours",
  "3 小時以上": "Over 3 hours",
  "3 星": "3 stars",
  "2 欄": "2 cols",
  "3 欄": "3 cols",
  "4 星": "4 stars",
  "4 欄": "4 cols",
  "5 星": "5 stars",
  "5 欄": "5 cols",
  "Excel（含圖片）": "Excel (with covers)",
  "JSON 備份": "JSON backup",
  "依喜愛等級（低→高）": "By rating (low→high)",
  "依喜愛等級（高→低）": "By rating (high→low)",
  "依女優篩選收藏": "Filter by actress",
  "依愛心數（低→高）": "By hearts (low→high)",
  "依愛心數（高→低）": "By hearts (high→low)",
  "依星級加權抽選：星級越高越容易被抽到，未評級權重最低": "Weighted by stars: higher-rated are picked more often, unrated least",
  "依標題": "By title",
  "依片長（短→長）": "By duration (short→long)",
  "依片長（長→短）": "By duration (long→short)",
  "依番號": "By code",
  "依目前篩選範圍與隨機模式抽一部（快捷鍵 R）": "Pick one from the current filter scope and random mode (R)",
  "依站方標籤篩選，可多選（AND）": "Filter by site tags, multi-select (AND)",
  "依觀看數（低→高）": "By views (low→high)",
  "依觀看數（高→低）": "By views (high→low)",
  "修復女優名": "Repair actress names",
  "備份設定": "Backup settings",
  "儲存診斷": "Storage diagnostics",
  "全部女優 ▾": "All actresses ▾",
  "全部片長": "All durations",
  "全部等級": "All ratings",
  "全部資料夾": "All folders",
  "分類維護": "Classification",
  "到女優頁重新抓取正確全名，修掉截斷或誤抓的名字": "Refetch correct full names from actress pages, fixing truncated or wrong names",
  "匯入": "Import",
  "匯入 JSON": "Import JSON",
  "匯入／匯出 ▾": "Import/Export ▾",
  "匯出": "Export",
  "匯出 Excel/CSV/JSON/TXT/圖片包，或匯入 JSON 備份": "Export Excel/CSV/JSON/TXT/cover ZIP, or import a JSON backup",
  "原始收藏順序": "Original order",
  "只看多人共演（2 位以上）": "Multi-actress only (2+)",
  "只補抓還沒有女優／標籤資料的收藏，不重抓已有的": "Only fetch items missing actress/tag data, skip existing",
  "合併 JSON 備份的評級、資料夾與分類資料": "Merge ratings, folders and classification from a JSON backup",
  "同時擁有全部勾選標籤（AND）": "Must have all checked tags (AND)",
  "圖片包 ZIP": "Cover ZIP",
  "在收藏內搜尋番號或標題…": "Search code or title in favourites…",
  "女優稽核": "Actress audit",
  "完整備份：收藏、評級、資料夾與分類，可匯入還原": "Full backup: favourites, ratings, folders, classification; importable",
  "完整掃描站方收藏，列出已取消收藏但本機還留著的，確認後才移除": "Full site scan; lists locally kept items you unfavourited, removed only after confirmation",
  "工具 ▾": "Tools ▾",
  "已評級": "Rated",
  "建立、改名、刪除資料夾，把收藏分類歸檔": "Create, rename, delete folders and file favourites into them",
  "我的收藏": "My favourites",
  "把全部封面縮圖打包下載": "Download all cover thumbnails as a ZIP",
  "把目前範圍洗牌排隊，依序播完一輪才重洗，不會短期重複": "Shuffle the current scope into a queue; reshuffle only after a full round, no short-term repeats",
  "抽 3 部重新解析女優／標籤，跟本機存檔比對是否一致": "Re-parse 3 videos and compare actress/tags with local data",
  "搜尋女優…": "Search actresses…",
  "搜尋標籤…": "Search tags…",
  "收藏管理": "Collection",
  "未分類／未抓取": "Unclassified / not fetched",
  "未評級": "Unrated",
  "查看 localStorage 與 GM 儲存各鍵大小、一致狀態與遷移階段": "Per-key sizes, consistency and migration phase for localStorage vs GM storage",
  "標籤（全部）▾": "Tags (all) ▾",
  "檢查取消收藏": "Check unfavourites",
  "檢查同名不同人、缺名、疑似錯誤 ID 等分類問題": "Check same-name different people, missing names, suspected wrong IDs",
  "每列卡片數（2／3／4／5 欄）": "Cards per row (2/3/4/5 columns)",
  "每列卡片數（2／3 欄）": "Cards per row (2/3 columns)",
  "每次從目前範圍完全隨機抽一部，可能連續抽到同一部": "Fully random pick from the current scope each time; repeats possible",
  "每部嵌封面縮圖的 Excel，檔案較大": "Excel with an embedded cover per video; larger file",
  "清空洗牌佇列，下次隨機重新洗牌": "Clear the shuffle queue; next random reshuffles",
  "清除": "Clear",
  "番號與標題的純文字清單": "Plain-text list of codes and titles",
  "管理資料夾": "Manage folders",
  "系統": "System",
  "純資料 Excel，不含圖片": "Data-only Excel, no images",
  "自動備份檔案／資料夾、提醒開關與上次備份時間": "Auto-backup file/folder, reminder toggle and last backup time",
  "表格格式，適合自己再加工分析": "Tabular format for your own analysis",
  "補抓未分類": "Fetch unclassified",
  "補抓標籤": "Fetch tags",
  "資料夾、分類維護、備份與儲存診斷": "Folders, classification, backup and storage diagnostics",
  "載入更多": "Load more",
  "逐部抓站方女優與標籤補齊分類資料（單線慢速，約 2 秒一部）": "Fetch actress/tags per video to complete classification (single-threaded, ~2s each)",
  "重洗佇列": "Reshuffle queue",
  "關閉": "Close",
  "關閉新介面，篩選狀態會保存（Esc）": "Close; filter state is kept (Esc)",
  "隨機播放模式，選項各有說明": "Random mode; each option has a description",
  "隨機播放（目前範圍）": "Random (current scope)",
  "隨機：洗牌佇列": "Random: shuffle queue",
  "隨機：等級加權": "Random: rating-weighted",
  "隨機：純隨機": "Random: pure",
  "驗證解析（3部）": "Verify parser (3)",
  "介面語言": "Interface language",
  "跟隨系統": "Follow system",
  "掃描全部收藏並匯出": "Scan all favourites & export",
  "開啟新介面": "Open interface",
  "同步收藏": "Sync favourites",
  "隨機播放": "Random",
  "更多工具": "More tools",
  "更多工具 ▾": "More tools ▾",
  "收藏增強": "Favourites Plus",
  "尚未掃描": "Not scanned yet",
  "回到收藏介面": "Back to favourites",
  "下一部隨機": "Next random",
  "上一部": "Previous",
  "收藏隨機播放": "Favourites random",
  "播完自動下一部隨機（best-effort）": "Auto-next random when finished (best-effort)",
  "複製番號": "Copy code",
  "已複製": "Copied",
  "新分頁": "New tab",
  "編輯歸類": "Edit tags",
  "資料夾": "Folder",
  "觀看": "Views",
  "愛心": "Hearts",
  "全部女優": "All actresses",
  "女優：未分類 ▾": "Actress: unclassified ▾",
  "標籤：未抓取 ▾": "Tags: not fetched ▾",
  "工具": "Tools",
  "匯入／匯出": "Import/Export",
  "目前篩選範圍沒有收藏，請放寬搜尋或篩選條件。": "No favourites in the current filter scope; widen the search or filters.",
  "尚無本機收藏資料。\n請用右上「匯入／匯出 → 匯入 JSON」還原備份，或關閉新介面後按「掃描全部收藏並匯出」。": "No local favourites data yet.\nRestore a backup via Import/Export → Import JSON (top right), or close this interface and run Scan all favourites & export."
}, 'zh-CN': {
  "掃描未寫入正式清單：收集 {a} 部，頁面總數 {b} 部，筆數不一致。已保留 checkpoint，既有清單未更動；請確認後重新掃描或續跑。": "扫描未写入正式清单：收集 {a} 部，页面总数 {b} 部，笔数不一致。已保留 checkpoint，既有清单未更动；请确认后重新扫描或续跑。",
  "掃描未寫入正式清單：收集 {a} 部，少於既有清單 {b} 部的 80%。已保留 checkpoint，既有清單未更動；請確認後重新掃描或續跑。": "扫描未写入正式清单：收集 {a} 部，少于既有清单 {b} 部的 80%。已保留 checkpoint，既有清单未更动；请确认后重新扫描或续跑。",
  "站方收藏超過檢查上限（500 頁），檢查未完成，未做任何刪除。": "站方收藏超过检查上限（500 页），检查未完成，未做任何删除。",
  "，{f} 張下載失敗（該列縮圖欄留空）": "，{f} 张下载失败（该列缩图栏留空）",
  "1 小時內": "1 小时内",
  "1–2 小時": "1–2 小时",
  "2–3 小時": "2–3 小时",
  "3 小時以上": "3 小时以上",
  "2 欄": "2 栏",
  "3 欄": "3 栏",
  "4 欄": "4 栏",
  "5 欄": "5 栏",
  "Excel（含圖片）": "Excel（含图片）",
  "JSON 備份": "JSON 备份",
  "依喜愛等級（低→高）": "依喜爱等级（低→高）",
  "依喜愛等級（高→低）": "依喜爱等级（高→低）",
  "依女優篩選收藏": "依女优筛选收藏",
  "依愛心數（低→高）": "依爱心数（低→高）",
  "依愛心數（高→低）": "依爱心数（高→低）",
  "依星級加權抽選：星級越高越容易被抽到，未評級權重最低": "依星级加权抽选：星级越高越容易被抽到，未评级权重最低",
  "依標題": "依标题",
  "依片長（短→長）": "依片长（短→长）",
  "依片長（長→短）": "依片长（长→短）",
  "依番號": "依番号",
  "依目前篩選範圍與隨機模式抽一部（快捷鍵 R）": "依目前筛选范围与随机模式抽一部（快捷键 R）",
  "依站方標籤篩選，可多選（AND）": "依站方标签筛选，可多选（AND）",
  "依觀看數（低→高）": "依观看数（低→高）",
  "依觀看數（高→低）": "依观看数（高→低）",
  "修復女優名": "修复女优名",
  "備份設定": "备份设定",
  "儲存診斷": "储存诊断",
  "全部女優 ▾": "全部女优 ▾",
  "全部片長": "全部片长",
  "全部等級": "全部等级",
  "全部資料夾": "全部资料夹",
  "分類維護": "分类维护",
  "到女優頁重新抓取正確全名，修掉截斷或誤抓的名字": "到女优页重新抓取正确全名，修掉截断或误抓的名字",
  "匯入": "导入",
  "匯入 JSON": "导入 JSON",
  "匯入／匯出 ▾": "导入／导出 ▾",
  "匯出": "导出",
  "匯出 Excel/CSV/JSON/TXT/圖片包，或匯入 JSON 備份": "导出 Excel/CSV/JSON/TXT/图片包，或导入 JSON 备份",
  "原始收藏順序": "原始收藏顺序",
  "只看多人共演（2 位以上）": "只看多人共演（2 位以上）",
  "只補抓還沒有女優／標籤資料的收藏，不重抓已有的": "只补抓还没有女优／标签数据的收藏，不重抓已有的",
  "合併 JSON 備份的評級、資料夾與分類資料": "合并 JSON 备份的评级、资料夹与分类数据",
  "同時擁有全部勾選標籤（AND）": "同时拥有全部勾选标签（AND）",
  "圖片包 ZIP": "图片包 ZIP",
  "在收藏內搜尋番號或標題…": "在收藏内搜索番号或标题…",
  "女優稽核": "女优稽核",
  "完整備份：收藏、評級、資料夾與分類，可匯入還原": "完整备份：收藏、评级、资料夹与分类，可导入还原",
  "完整掃描站方收藏，列出已取消收藏但本機還留著的，確認後才移除": "完整扫描站方收藏，列出已取消收藏但本机还留着的，确认后才移除",
  "工具 ▾": "工具 ▾",
  "已評級": "已评级",
  "建立、改名、刪除資料夾，把收藏分類歸檔": "建立、改名、删除资料夹，把收藏分类归档",
  "我的收藏": "我的收藏",
  "把全部封面縮圖打包下載": "把全部封面缩图打包下载",
  "把目前範圍洗牌排隊，依序播完一輪才重洗，不會短期重複": "把目前范围洗牌排队，依序播完一轮才重洗，不会短期重复",
  "抽 3 部重新解析女優／標籤，跟本機存檔比對是否一致": "抽 3 部重新解析女优／标签，跟本机存档比对是否一致",
  "搜尋女優…": "搜索女优…",
  "搜尋標籤…": "搜索标签…",
  "收藏管理": "收藏管理",
  "未分類／未抓取": "未分类／未抓取",
  "未評級": "未评级",
  "查看 localStorage 與 GM 儲存各鍵大小、一致狀態與遷移階段": "查看 localStorage 与 GM 储存各键大小、一致状态与迁移阶段",
  "標籤（全部）▾": "标签（全部）▾",
  "檢查取消收藏": "检查取消收藏",
  "檢查同名不同人、缺名、疑似錯誤 ID 等分類問題": "检查同名不同人、缺名、疑似错误 ID 等分类问题",
  "每列卡片數（2／3／4／5 欄）": "每列卡片数（2／3／4／5 栏）",
  "每列卡片數（2／3 欄）": "每列卡片数（2／3 栏）",
  "每次從目前範圍完全隨機抽一部，可能連續抽到同一部": "每次从目前范围完全随机抽一部，可能连续抽到同一部",
  "每部嵌封面縮圖的 Excel，檔案較大": "每部嵌封面缩图的 Excel，档案较大",
  "清空洗牌佇列，下次隨機重新洗牌": "清空洗牌队列，下次随机重新洗牌",
  "清除": "清除",
  "番號與標題的純文字清單": "番号与标题的纯文字清单",
  "管理資料夾": "管理资料夹",
  "系統": "系统",
  "純資料 Excel，不含圖片": "纯数据 Excel，不含图片",
  "自動備份檔案／資料夾、提醒開關與上次備份時間": "自动备份档案／资料夹、提醒开关与上次备份时间",
  "表格格式，適合自己再加工分析": "表格格式，适合自己再加工分析",
  "補抓未分類": "补抓未分类",
  "補抓標籤": "补抓标签",
  "資料夾、分類維護、備份與儲存診斷": "资料夹、分类维护、备份与储存诊断",
  "載入更多": "载入更多",
  "逐部抓站方女優與標籤補齊分類資料（單線慢速，約 2 秒一部）": "逐部抓站方女优与标签补齐分类数据（单线慢速，约 2 秒一部）",
  "重洗佇列": "重洗队列",
  "關閉": "关闭",
  "關閉新介面，篩選狀態會保存（Esc）": "关闭新介面，筛选状态会保存（Esc）",
  "隨機播放模式，選項各有說明": "随机播放模式，选项各有说明",
  "隨機播放（目前範圍）": "随机播放（目前范围）",
  "隨機：洗牌佇列": "随机：洗牌队列",
  "隨機：等級加權": "随机：等级加权",
  "隨機：純隨機": "随机：纯随机",
  "驗證解析（3部）": "验证解析（3部）",
  "介面語言": "介面语言",
  "跟隨系統": "跟随系统",
  "掃描全部收藏並匯出": "扫描全部收藏并导出",
  "開啟新介面": "开启新介面",
  "同步收藏": "同步收藏",
  "隨機播放": "随机播放",
  "更多工具": "更多工具",
  "更多工具 ▾": "更多工具 ▾",
  "收藏增強": "收藏增强",
  "尚未掃描": "尚未扫描",
  "回到收藏介面": "回到收藏介面",
  "下一部隨機": "下一部随机",
  "上一部": "上一部",
  "收藏隨機播放": "收藏随机播放",
  "播完自動下一部隨機（best-effort）": "播完自动下一部随机（best-effort）",
  "複製番號": "复制番号",
  "已複製": "已复制",
  "新分頁": "新分页",
  "編輯歸類": "编辑归类",
  "資料夾": "资料夹",
  "觀看": "观看",
  "愛心": "爱心",
  "全部女優": "全部女优",
  "女優：未分類 ▾": "女优：未分类 ▾",
  "標籤：未抓取 ▾": "标签：未抓取 ▾",
  "工具": "工具",
  "匯入／匯出": "导入／导出",
  "目前篩選範圍沒有收藏，請放寬搜尋或篩選條件。": "目前筛选范围没有收藏，请放宽搜索或筛选条件。",
  "尚無本機收藏資料。\n請用右上「匯入／匯出 → 匯入 JSON」還原備份，或關閉新介面後按「掃描全部收藏並匯出」。": "尚无本机收藏数据。\n请用右上「导入／导出 → 导入 JSON」还原备份，或关闭新介面后按「扫描全部收藏并导出」。"
} };
  Object.assign(I18N.en, {"目前範圍 {a} / 全部 {b} 部": "Showing {a} / {b} total", "已評級 {n} 部": "{n} rated", "（平均 {n} 星）": " (avg {n} stars)", "總片長約 {n} 小時": "~{n} hours total", "標籤已抓 {a} / {b} 部": "tags fetched {a} / {b}", "；洗牌佇列剩餘 {a} / {b}": "; shuffle queue {a} / {b} left", "；有 {n} 部缺封面": "; {n} missing covers", "；觀看/愛心數為舊解析值，請重新整理收藏頁觸發自動修復掃描": "; views/hearts are stale parses — refresh the favourites page to trigger the repair scan", "。喜愛等級只存在本機瀏覽器，請定期匯出 JSON 備份；點卡片前往站方播放頁。": ". Ratings live only in this browser; export a JSON backup regularly. Click a card to open its page.", "載入更多（已顯示 {a} / {b}）": "Load more (showing {a} / {b})", "本機已存 {n} 部": "{n} stored locally", "（未掃完）": " (scan incomplete)", "診斷計數": "Count diagnostics", "偵測預覽格式": "Detect preview format", "清除本機資料": "Clear local data", "檢查本頁卡片觀看／愛心數解析是否正確（回報問題用）": "Check views/hearts parsing on this page (for bug reports)", "檢查本頁封面 hover 預覽網址格式（回報問題用）": "Check hover preview URL format on this page (for bug reports)", "刪除本機收藏快取、評級與分類（雙重確認，站方收藏不受影響）": "Delete local cache, ratings and classification (double confirmation; site favourites unaffected)", "逐頁掃描全部收藏存到本機，完成後可匯出": "Scan all favourites page by page into local storage, then export", "開啟收藏整理介面：搜尋、篩選、評級、分類": "Open the collection interface: search, filter, rate, classify", "同步站方新收藏；若本機比站方多，會提示檢查取消收藏": "Sync new site favourites; warns if local count exceeds the site's", "從本機收藏隨機抽一部播放": "Play a random local favourite", "站方頁面診斷與清除本機資料": "Site-page diagnostics and clear local data", "開啟收藏整理介面": "Open the collection interface", "依隨機模式與目前範圍抽下一部（快捷鍵 N）": "Next random by mode and scope (N)", "回到隨機播放歷史的上一部（快捷鍵 P）": "Back to the previous random pick (P)", "手動補／刪這部的女優名與標籤": "Manually add/remove this video's actress names and tags", "關閉新介面，篩選狀態會保存": "Close; filter state is kept", "女優：{name} ▾": "Actress: {name} ▾", "・多人共演": " · multi-actress", "（依女優篩選）": " (actress filter)", "標籤：{name} ▾": "Tags: {name} ▾", "已選標籤：{name}": "Selected tags: {name}", "{name} 等 {n} 個": "{name} +{n} more", "{n} 星（再點一次取消評級）": "{n} stars (click again to clear)"});
  Object.assign(I18N['zh-CN'], {"目前範圍 {a} / 全部 {b} 部": "目前范围 {a} / 全部 {b} 部", "已評級 {n} 部": "已评级 {n} 部", "（平均 {n} 星）": "（平均 {n} 星）", "總片長約 {n} 小時": "总片长约 {n} 小时", "標籤已抓 {a} / {b} 部": "标签已抓 {a} / {b} 部", "；洗牌佇列剩餘 {a} / {b}": "；洗牌队列剩余 {a} / {b}", "；有 {n} 部缺封面": "；有 {n} 部缺封面", "；觀看/愛心數為舊解析值，請重新整理收藏頁觸發自動修復掃描": "；观看/爱心数为旧解析值，请重新整理收藏页触发自动修复扫描", "。喜愛等級只存在本機瀏覽器，請定期匯出 JSON 備份；點卡片前往站方播放頁。": "。喜爱等级只存在本机浏览器，请定期导出 JSON 备份；点卡片前往站方播放页。", "載入更多（已顯示 {a} / {b}）": "载入更多（已显示 {a} / {b}）", "本機已存 {n} 部": "本机已存 {n} 部", "（未掃完）": "（未扫完）", "診斷計數": "诊断计数", "偵測預覽格式": "侦测预览格式", "清除本機資料": "清除本机数据", "檢查本頁卡片觀看／愛心數解析是否正確（回報問題用）": "检查本页卡片观看／爱心数解析是否正确（回报问题用）", "檢查本頁封面 hover 預覽網址格式（回報問題用）": "检查本页封面 hover 预览网址格式（回报问题用）", "刪除本機收藏快取、評級與分類（雙重確認，站方收藏不受影響）": "删除本机收藏快取、评级与分类（双重确认，站方收藏不受影响）", "逐頁掃描全部收藏存到本機，完成後可匯出": "逐页扫描全部收藏存到本机，完成后可导出", "開啟收藏整理介面：搜尋、篩選、評級、分類": "开启收藏整理介面：搜索、筛选、评级、分类", "同步站方新收藏；若本機比站方多，會提示檢查取消收藏": "同步站方新收藏；若本机比站方多，会提示检查取消收藏", "從本機收藏隨機抽一部播放": "从本机收藏随机抽一部播放", "站方頁面診斷與清除本機資料": "站方页面诊断与清除本机数据", "開啟收藏整理介面": "开启收藏整理介面", "依隨機模式與目前範圍抽下一部（快捷鍵 N）": "依随机模式与目前范围抽下一部（快捷键 N）", "回到隨機播放歷史的上一部（快捷鍵 P）": "回到随机播放历史的上一部（快捷键 P）", "手動補／刪這部的女優名與標籤": "手动补／删这部的女优名与标签", "關閉新介面，篩選狀態會保存": "关闭新介面，筛选状态会保存", "女優：{name} ▾": "女优：{name} ▾", "・多人共演": "・多人共演", "（依女優篩選）": "（依女优筛选）", "標籤：{name} ▾": "标签：{name} ▾", "已選標籤：{name}": "已选标签：{name}", "{name} 等 {n} 個": "{name} 等 {n} 个", "{n} 星（再點一次取消評級）": "{n} 星（再点一次取消评级）"});
  // i18n 第二階段：視窗／提示／狀態全文
  Object.assign(I18N.en, {
    "📁 {name}（{n}）": "📁 {name} ({n})",
    "番號": "Code",
    "標題": "Title",
    "連結": "Link",
    "片長": "Duration",
    "觀看數": "Views",
    "愛心數": "Hearts",
    "喜愛等級": "Rating",
    "縮圖": "Cover",
    "縮圖連結": "Cover link",
    "開啟": "Open",
    "圖片": "Image",
    "收藏": "Favourites",
    "未解析女優": "Unresolved actress",
    "{name}（名稱未解析）": "{name} (name unresolved)",
    "未解析女優（{id}）": "Unresolved actress ({id})",
    "檔案內容不是有效的備份物件": "File is not a valid backup object",
    "items 欄位格式錯誤": "items field has an invalid format",
    "items 筆數異常（超過 20,000）": "items count is abnormal (over 20,000)",
    "items 第 {n} 筆 slug 格式錯誤": "items entry {n}: invalid slug format",
    "items 第 {n} 筆 url 不是站方影片網址": "items entry {n}: url is not a site video URL",
    "items 第 {n} 筆縮圖網址不是站方 CDN": "items entry {n}: cover URL is not on the site CDN",
    "items 第 {n} 筆標題格式錯誤": "items entry {n}: invalid title format",
    "ratings 欄位格式錯誤": "ratings field has an invalid format",
    "folders 欄位格式錯誤": "folders field has an invalid format",
    "meta 欄位格式錯誤": "meta field has an invalid format",
    "檔案裡沒有可匯入的資料（items/ratings/folders/meta 皆缺）": "No importable data in file (items/ratings/folders/meta all missing)",
    "一致": "match",
    "兩邊皆無": "absent on both",
    "僅 localStorage": "localStorage only",
    "僅 GM": "GM only",
    "不一致": "mismatch",
    "儲存階段：{phase}": "Storage phase: {phase}",
    "尚未遷移（僅 localStorage）": "not migrated (localStorage only)",
    "雙寫中（讀 localStorage，鏡像 GM）": "dual-write (reading localStorage, mirroring to GM)",
    "僅 GM 儲存（localStorage 舊副本已清除）": "GM storage only (old localStorage copy cleared)",
    "雙寫中（讀 GM 儲存，鏡像 localStorage）": "dual-write (reading GM storage, mirroring to localStorage)",
    "GM 儲存：{state}": "GM storage: {state}",
    "可用": "available",
    "不可用（退回 localStorage）": "unavailable (falling back to localStorage)",
    "收藏 {a} 部 · 評級 {b} 筆": "{a} favourites · {b} ratings",
    "localStorage 合計 {a} bytes · GM 合計 {b} bytes": "localStorage total {a} bytes · GM total {b} bytes",
    "僅 GM（預期）": "GM only (expected)",
    "{key}：{label}（local {a} / GM {b} bytes{hash}）": "{key}: {label} (local {a} / GM {b} bytes{hash})",
    "GM 另有未登記鍵 {n} 個：{keys}": "GM has {n} unregistered keys: {keys}",
    "驗證通過：{n} 個鍵兩邊一致": "Verified: {n} keys match on both sides",
    "驗證未通過，localStorage 資料未更動": "Verification failed; localStorage data unchanged",
    "同步未通過，GM 資料未更動": "Sync failed; GM data unchanged",
    "localStorage 鏡像已恢復並驗證一致": "localStorage mirror restored and verified",
    "恢復未通過，GM 資料未更動": "Restore failed; GM data unchanged",
    "儲存雙寫遷移（第一階段）": "Storage dual-write migration (phase 1)",
    "目前 {n} 部收藏與評級、資料夾、分類資料存在 localStorage（約 5MB 上限，站方腳本也讀得到）。這一階段只把資料<b>複製一份</b>到 Tampermonkey 儲存並逐鍵驗證，之後每次寫入兩邊同步；讀取仍用 localStorage，行為不變，裝回舊版即可回滾，不會遺失資料。": "Your {n} favourites plus ratings, folders and classification currently live in localStorage (~5MB limit, also readable by site scripts). This phase only <b>copies</b> the data to Tampermonkey storage and verifies it key by key; afterwards every write goes to both sides. Reads still use localStorage, behaviour is unchanged, and reinstalling the old version rolls back with no data loss.",
    "開始前請先匯出 JSON 備份並確認檔案已存好。": "Export a JSON backup first and make sure the file is saved.",
    "1. 匯出 JSON 備份": "1. Export JSON backup",
    "2. 備份已存好，開始複製並驗證": "2. Backup saved — start copy & verify",
    "稍後再說": "Later",
    "驗證通過：{a} 個鍵兩邊完全一致，{b} 個鍵兩邊皆無；合計 {bytes} bytes 已複製到 GM 儲存。收藏 {items} 部、評級 {ratings} 筆。之後寫入會雙寫，讀取仍以 localStorage 為準。": "Verified: {a} keys identical on both sides, {b} keys absent on both; {bytes} bytes copied to GM storage. {items} favourites, {ratings} ratings. Writes now go to both sides; reads still use localStorage.",
    "驗證未通過（{reason}），已維持僅 localStorage，資料未更動。請先確認 JSON 備份，再到工具→儲存診斷查看各鍵狀態。": "Verification failed ({reason}); staying on localStorage only, data unchanged. Check your JSON backup, then view per-key status in Tools → Storage diagnostics.",
    "兩邊不一致": "sides differ",
    "儲存遷移（第二階段：切換讀取）": "Storage migration (phase 2: switch reads)",
    "雙寫已驗證通過。目前 {n} 部收藏讀取自 localStorage。這一階段把讀取來源切到 Tampermonkey 儲存（站方腳本讀不到、容量大得多），localStorage 繼續同步鏡像；切換前會重新複製並逐鍵驗證，不一致就不切換、維持現況。": "Dual-write verified. Your {n} favourites are currently read from localStorage. This phase switches reads to Tampermonkey storage (site scripts cannot read it, much larger capacity) while localStorage keeps mirroring; before switching it re-copies and verifies key by key, and stays put if anything differs.",
    "2. 備份已存好，驗證並切換讀取": "2. Backup saved — verify & switch reads",
    "切換完成：{a} 個鍵兩邊完全一致，{b} 個鍵兩邊皆無；收藏 {items} 部、評級 {ratings} 筆。之後讀取以 GM 儲存為準，localStorage 繼續鏡像。": "Switch complete: {a} keys identical on both sides, {b} keys absent on both; {items} favourites, {ratings} ratings. Reads now use GM storage; localStorage keeps mirroring.",
    "驗證未通過（{reason}），已維持讀取 localStorage，資料未更動。請到工具→儲存診斷查看各鍵狀態。": "Verification failed ({reason}); still reading localStorage, data unchanged. View per-key status in Tools → Storage diagnostics.",
    "儲存遷移（第三階段：清除舊副本）": "Storage migration (phase 3: clear old copy)",
    "目前 {n} 部收藏讀取自 GM 儲存，localStorage 還留著一份鏡像副本。這一階段驗證兩邊一致後刪除 localStorage 舊副本，之後只寫 GM：站方腳本讀不到、也不再受約 5MB 配額限制。": "Your {n} favourites are read from GM storage, with a mirror copy still in localStorage. This phase verifies both sides match, then deletes the localStorage copy; afterwards only GM is written — site scripts cannot read it and the ~5MB quota no longer applies.",
    "注意：裝回 v1.26.0 仍可讀 GM 並自動重建鏡像；裝回 v1.25.0 以下會看到空資料，需匯入 JSON 備份還原。儲存診斷裡也可隨時「恢復 localStorage 鏡像」。": "Note: reinstalling v1.26.0 still reads GM and rebuilds the mirror automatically; v1.25.0 or earlier will see empty data and needs a JSON backup import. You can also restore the localStorage mirror anytime from Storage diagnostics.",
    "2. 備份已存好，驗證並清除舊副本": "2. Backup saved — verify & clear old copy",
    "清除完成：localStorage 釋出 {bytes} bytes，GM 儲存內容驗證未變；收藏 {items} 部、評級 {ratings} 筆。之後只寫 GM 儲存。": "Cleanup complete: freed {bytes} bytes in localStorage, GM storage verified unchanged; {items} favourites, {ratings} ratings. Only GM storage is written from now on.",
    "未完成（{reason}），已維持雙寫鏡像，資料未更動。請到工具→儲存診斷查看各鍵狀態。": "Not completed ({reason}); dual-write mirror kept, data unchanged. View per-key status in Tools → Storage diagnostics.",
    "驗證不一致": "verification mismatch",
    "評級有變更": "Ratings changed",
    "資料夾有變更": "Folders changed",
    "手動歸類有變更": "Manual classification changed",
    "已移除取消收藏，資料有變更尚未備份": "Unfavourites removed; changes not yet backed up",
    "資料有變更尚未備份": "Changes not yet backed up",
    "指定備份檔案失敗（{reason}）。\n\n改用自動下載模式嗎？之後有新收藏會自動下載 JSON 到下載資料夾。": "Choosing the backup file failed ({reason}).\n\nUse auto-download mode instead? New favourites will auto-download JSON to your downloads folder.",
    "設定資料夾備份失敗：{reason}": "Folder backup setup failed: {reason}",
    "已自動備份收藏資料（{n} 部）": "Favourites auto-backed up ({n})",
    "收藏資料有變更": "Favourites data changed",
    "{reason}，目前本機有 {n} 部收藏{last}。評級、資料夾與手動歸類只存在這台瀏覽器，清除網站資料就會遺失。": "{reason}. {n} favourites stored locally{last}. Ratings, folders and manual classification live only in this browser and are lost if site data is cleared.",
    "，上次備份是 {time}": ", last backup {time}",
    "，還沒有備份紀錄": ", no backup yet",
    "目前收藏 {n} 部；{last}": "{n} favourites; {last}",
    "上次備份 {time}{dirty}": "last backup {time}{dirty}",
    "（之後有變更，尚未備份）": " (changed since, not backed up)",
    "（已是最新）": " (up to date)",
    "尚無備份紀錄": "no backup yet",
    "自動備份：{state}；變更提醒：{remind}": "Auto-backup: {state}; change reminders: {remind}",
    "已啟用（{name}）": "enabled ({name})",
    "自動下載到下載資料夾": "auto-download to downloads folder",
    "（保留最近 7 份）": " (keeping latest 7)",
    "未啟用": "not enabled",
    "提醒開啟": "on",
    "提醒關閉": "off",
    "切換備份檔案": "Change backup file",
    "啟用自動備份（選檔案）": "Enable auto-backup (choose file)",
    "關閉變更提醒": "Turn off change reminders",
    "開啟變更提醒": "Turn on change reminders",
    "將下載 {n} 張縮圖打包成 ZIP（估計約 {mb}MB），需要幾分鐘，期間不要關閉這個分頁。繼續？": "Download {n} covers and pack them into a ZIP (~{mb}MB)? This takes a few minutes; do not close this tab. Continue?",
    "圖片過小，可能是佔位圖": "Image too small, possibly a placeholder",
    "下載縮圖中：{a} / {b}（失敗 {f} 張）…": "Downloading covers: {a} / {b} ({f} failed)…",
    "打包 ZIP 中（{n} 張圖片）…": "Packing ZIP ({n} images)…",
    "下載失敗（可手動補抓）：": "Download failures (fetch manually if needed):",
    "圖片清單.txt": "image-list.txt",
    "完成：{n} 張圖片已打包下載{fail}。": "Done: {n} images packed and downloaded{fail}.",
    "，{f} 張失敗（清單在 ZIP 內的{file}）": ", {f} failed (list in {file} inside the ZIP)",
    "，無失敗": ", no failures",
    "將下載 {n} 張縮圖、縮小後嵌入 Excel 檔案實體（估計檔案約 {mb}MB），需要幾分鐘，期間不要關閉分頁。繼續？": "Download {n} covers, shrink and embed them into the Excel file (~{mb}MB)? This takes a few minutes; do not close the tab. Continue?",
    "圖片過小": "Image too small",
    "下載並縮小縮圖中：{a} / {b}（失敗 {f} 張）…": "Downloading and shrinking covers: {a} / {b} ({f} failed)…",
    "打包 Excel 中（嵌入 {n} 張圖片）…": "Packing Excel (embedding {n} images)…",
    "完成：Excel 已下載，嵌入 {n} 張封面{fail}。檔案約 {mb}MB，開啟時載入較久屬正常。": "Done: Excel downloaded with {n} embedded covers{fail}. File is ~{mb}MB; slow loading on open is normal.",
    "，{f} 張下載失敗（該列縮圖欄保留公式）": ", {f} downloads failed (formula kept in those rows)",
    "匯出 ▾": "Export ▾",
    "Excel（XLSX）": "Excel (XLSX)",
    "JSON（完整備份）": "JSON (full backup)",
    "觀看/愛心數未抓到。": "Views/hearts not captured.",
    "觀看數範圍 {a}–{b}，愛心數範圍 {c}。": "Views range {a}–{b}, hearts range {c}.",
    "未抓到": "not captured",
    "警告：觀看數仍幾乎全小於 1,000，解析未生效，請截圖此訊息回報。": "Warning: views are still almost all under 1,000 — parsing is not working; screenshot this message to report it.",
    "HTTP {status}（站方限流，已停止抓取，請等恢復後再試）": "HTTP {status} (site rate limit; fetching stopped, retry after it recovers)",
    "HTTP 401（可能登入逾時，請重新整理確認仍登入）": "HTTP 401 (login may have expired; refresh to confirm you are still signed in)",
    "站方限流（Error 1015），已停止抓取，請等恢復後再試": "Site rate limit (Error 1015); fetching stopped, retry after it recovers",
    "回應中解析不到收藏卡片": "No favourite cards parsed from the response",
    "抓取失敗": "Fetch failed",
    "警告：本機儲存寫入失敗（可能是 localStorage 配額不足）。已收集 {n} 筆仍在記憶體中，請先匯出 JSON 保存。": "Warning: local storage write failed (possibly localStorage quota). {n} collected items are still in memory; export JSON to save them.",
    "警告：本機儲存寫入失敗（可能是 localStorage 配額不足）。已收集 {n} 筆仍在記憶體中，請先匯出 JSON 保存，再考慮清除其他站台資料。": "Warning: local storage write failed (possibly localStorage quota). {n} collected items are still in memory; export JSON to save them, then consider clearing other sites' data.",
    "直抓掃描中：第 {page} / {pages} 頁，已收集 {a} / {b} 部…": "Direct scan: page {page} / {pages}, collected {a} / {b}…",
    "直抓掃描中：第 {page} 頁，已收集 {a} 部（頁面未顯示總數）…": "Direct scan: page {page}, collected {a} (page shows no total)…",
    "第 {page} 頁回應與上一頁相同，站方可能忽略頁碼參數或節流中": "Page {page} response is identical to the previous page; the site may be ignoring the page parameter or throttling",
    "掃描完成：收集 {a} 部，與頁面顯示總數 {b} 相符。": "Scan complete: collected {a}, matching the page total {b}.",
    "掃描完成但筆數不一致：收集 {a} 部，頁面顯示總數 {b}（差 {diff} 部）。可能原因：掃描期間收藏有增減、重複 slug 去重。建議先匯出 JSON，再重新掃描一次對照。": "Scan complete but counts differ: collected {a}, page total {b} (difference {diff}). Possible causes: favourites changed during the scan, duplicate slug de-duplication. Export JSON first, then scan again to compare.",
    "掃描完成：收集 {a} 部（頁面未偵測到總數，無法核對完整性）。": "Scan complete: collected {a} (no total detected on page, completeness unverified).",
    "封面已抓到 {a} / {b} 張。": "Covers captured {a} / {b}.",
    "已取消掃描，checkpoint 保留 {a} 部（下次可從第 {page} 頁續跑）。": "Scan cancelled; checkpoint keeps {a} items (resume from page {page} next time).",
    "掃描已停止：{reason}": "Scan stopped: {reason}",
    "站方拒絕請求": "site rejected the request",
    "請等站方恢復或重新整理確認登入後再掃描。既有清單未更動。": "Wait for the site to recover or refresh to confirm sign-in, then scan again. Existing list unchanged.",
    "直抓掃描停在第 {page} 頁，checkpoint 已保留 {a} 部。": "Direct scan stopped at page {page}; checkpoint keeps {a} items.",
    "錯誤：{reason}。重新整理收藏頁確認仍登入後，可按「繼續掃描」從 checkpoint 續跑。": "Error: {reason}. Refresh the favourites page to confirm sign-in, then resume from the checkpoint with Continue scan.",
    "掃描中：第 {page} / {pages} 頁，已收集 {a} / {b} 部…": "Scanning: page {page} / {pages}, collected {a} / {b}…",
    "掃描中：第 {page} 頁，已收集 {a} 部（頁面未顯示總數）…": "Scanning: page {page}, collected {a} (page shows no total)…",
    "續跑停在前往第 {target} 頁途中（目前第 {page} 頁），checkpoint 已保留 {a} 部。": "Resume stopped on the way to page {target} (currently page {page}); checkpoint keeps {a} items.",
    "前往第 {page} 頁失敗（原因：{reason}，嘗試 {n} 次）。重新整理收藏頁確認仍登入後，可再按「繼續掃描」。": "Failed to reach page {page} (reason: {reason}, {n} attempts). Refresh the favourites page to confirm sign-in, then press Continue scan again.",
    "第 {page} 頁未解析到任何收藏卡片，已停止並保留 checkpoint。": "No favourite cards parsed on page {page}; stopped with checkpoint kept.",
    "頁面中找不到 href 符合 /videos/{slug}/ 的連結。可能是尚未登入、版面改版，或卡片連結型態改變。": "No links matching /videos/{slug}/ found on the page. You may not be signed in, the layout may have changed, or card link format changed.",
    "掃描停在第 {page} 頁：找不到第 {next} 頁的頁碼元素，checkpoint 已保留，可稍後續跑。": "Scan stopped at page {page}: no page-number element for page {next}; checkpoint kept, resume later.",
    "預期總頁數 {pages}，但頁面上找不到下一頁頁碼。": "Expected {pages} pages total, but no next-page number found on the page.",
    "掃描停在第 {page} → {next} 頁：點擊頁碼後逾時未偵測到清單更換，checkpoint 已保留 {a} 部。": "Scan stopped going page {page} → {next}: timed out waiting for the list to change after clicking; checkpoint keeps {a} items.",
    "已嘗試 {n} 次（原因：{reason}）。可能原因：站方 AJAX 載入較慢或節流、登入逾時。重新整理收藏頁確認仍登入後，可按「繼續掃描」從 checkpoint 續跑，不會重抓已收集的頁。": "Tried {n} times (reason: {reason}). Possible causes: slow site AJAX or throttling, expired login. Refresh the favourites page to confirm sign-in, then resume from the checkpoint with Continue scan; collected pages are not refetched.",
    "掃描完成但筆數不一致：收集 {a} 部，頁面顯示總數 {b}（差 {diff} 部）。可能原因：掃描期間收藏有增減、重複 slug 去重、或個別卡片連結型態不同。建議先匯出 JSON，再重新掃描一次對照。": "Scan complete but counts differ: collected {a}, page total {b} (difference {diff}). Possible causes: favourites changed during the scan, duplicate slug de-duplication, or some card links differ. Export JSON first, then scan again to compare.",
    "掃描完成：收集 {a} 部（頁面未偵測到總數，無法核對完整性；以「無下一頁」作為結束依據）。": "Scan complete: collected {a} (no total detected on page, completeness unverified; ended because there was no next page).",
    "掃描發生未預期錯誤，已保留 checkpoint。": "Unexpected scan error; checkpoint kept.",
    "錯誤訊息：{reason}": "Error: {reason}",
    "(不可點擊?)": "(not clickable?)",
    "診斷資訊（回報問題時請截圖這一段）\n停留頁碼：第 {page} 頁\n頁面上找到的頁碼元素：{found}\n說明：{note}": "Diagnostics (screenshot this section when reporting)\nStopped at page: {page}\nPage-number elements found: {found}\nNote: {note}",
    "（無）": "(none)",
    "尚無本機清單，請先「掃描全部收藏並匯出」": "No local list yet; run Scan all favourites & export first",
    "新收藏超過同步上限（500 頁），請改用重新掃描全部": "New favourites exceed the sync limit (500 pages); rescan everything instead",
    "將完整掃描站方收藏（約 {pages} 頁、單線保守抓取約 {min} 分鐘），比對出已取消收藏但本機還留著的影片。\n掃描完成後會先列清單讓你確認，不會自動刪除。開始？": "This fully scans your site favourites (~{pages} pages, single-threaded, about {min} minutes) to find videos you unfavourited that are still kept locally.\nAfter scanning it lists them for your confirmation; nothing is deleted automatically. Start?",
    "已取消，未做任何刪除。": "Cancelled; nothing deleted.",
    "掃描中：第 {page} 頁，已確認站方 {n} 部…": "Scanning: page {page}, confirmed {n} on site…",
    "檢查未完成：{reason}": "Check incomplete: {reason}",
    "檢查完成：站方 {a} 部，本機 {b} 部，沒有已取消收藏的殘留。": "Check complete: {a} on site, {b} local, no unfavourited leftovers.",
    "站方 {a} 部，本機 {b} 部。\n以下 {n} 部已不在站方收藏中：\n{list}{more}\n\n從本機清單移除這 {n} 部？（評級與女優/標籤資料保留，之後重新收藏會自動接回）": "{a} on site, {b} local.\nThese {n} are no longer in your site favourites:\n{list}{more}\n\nRemove these {n} from the local list? (Ratings and actress/tag data are kept and reconnect if you favourite them again)",
    "…等共 {n} 部": "… {n} in total",
    "已移除 {a} 部，本機清單剩 {b} 部。": "Removed {a}; {b} remain in the local list.",
    "找到未完成的掃描：已收集 {a} 部，下次從第 {page} 頁續跑。要續跑還是重新掃描？": "Found an unfinished scan: {a} collected, resuming from page {page}. Resume or restart?",
    "已有完整清單 {a} 部。重新掃描期間不會覆蓋它，掃完才換新清單；中途取消清單保持原樣。": "A complete list of {a} already exists. Rescanning does not overwrite it until finished; cancelling midway keeps it as-is.",
    "輸入女優名後按新增（或 Enter）": "Type an actress name, then Add (or Enter)",
    "輸入標籤後按新增（或 Enter），可自創": "Type a tag, then Add (or Enter); custom tags allowed",
    "（手動）": " (manual)",
    "{name}（{n} 部）": "{name} ({n})",
    "資料夾新名稱": "New folder name",
    "刪除資料夾「{name}」？影片本身與站方收藏不受影響。": "Delete folder “{name}”? The videos and your site favourites are unaffected.",
    "站方限流": "Site rate limit",
    "女優名稱都已解析，沒有需要修復的。{extra}": "All actress names are resolved; nothing to repair.{extra}",
    "（另有 {n} 筆舊資料沒有站方 ID，無法修復，需重抓該片標籤。）": " ({n} old entries have no site ID and cannot be repaired; refetch those videos' tags.)",
    "發現 {a} 位女優名稱未解析（被誤抓成「選片」等導覽文字），影響 {films} 部。\n修復只需抓這 {a} 個女優頁（約 {min} 分鐘），不用重抓影片。\n會先只抓 1 位給你驗證，正確才繼續；限流會立即停，已修好的保留。繼續？": "Found {a} unresolved actress names (misparsed as navigation text like “選片”), affecting {films} videos.\nRepair only fetches these {a} actress pages (~{min} minutes), not the videos.\nIt fetches 1 first for your verification and continues only if correct; rate limiting stops it immediately and repaired names are kept. Continue?",
    "站方限流中，已停止。等網站恢復正常瀏覽後再按修復續跑，已標記的保留。": "Site rate limit; stopped. Run repair again after the site browses normally; markings are kept.",
    "第 {n} 位女優頁不存在（404），已標記跳過，試下一位…": "Actress page #{n} does not exist (404); marked and skipped, trying the next…",
    "女優頁解析不到姓名，已停止、沒有繼續抓。請截圖下面這段給我（遮住不想露出的標題）：": "No name parsed from the actress page; stopped without fetching more. Screenshot the following for me (cover any titles you do not want shown):",
    "完成。{dead}{fail}{remain}": "Done. {dead}{fail}{remain}",
    "{n} 位女優頁站方已不存在（404），已標記不再重試，名稱維持未解析但不擋修復。": "{n} actress pages no longer exist on the site (404); marked to not retry, names stay unresolved but do not block repair.",
    "另有 {n} 位抓取失敗，稍後再按修復重試。": "{n} more fetches failed; run repair again later to retry. ",
    "尚有 {n} 位未解析。": "{n} still unresolved.",
    "沒有其他未解析女優了。": "No other unresolved actresses.",
    "驗證第 1 位（收藏中 {count} 部）：解析出「{name}」（來源 {source}；你的收藏標題中有 {inTitles} 部含此名）。\n正確按「確定」繼續修復其餘 {rest} 位；不對按「取消」，我不會繼續抓。": "Verify the first one ({count} videos in your favourites): parsed as “{name}” (source {source}; {inTitles} of your favourite titles contain this name).\nIf correct, press OK to repair the remaining {rest}; if wrong, press Cancel and nothing more is fetched.",
    "你取消了驗證，未套用、未繼續抓。請截圖下面這段給我（遮住不想露出的標題）：": "You cancelled verification; nothing applied or fetched. Screenshot the following for me (cover any titles you do not want shown):",
    "ID {id}…（{count} 部）解析不到姓名，候選：{cands}": "ID {id}… ({count} videos) no name parsed, candidates: {cands}",
    "ID {id}…（{count} 部）抓取失敗：{reason}": "ID {id}… ({count} videos) fetch failed: {reason}",
    "修復中：{a} / {b} 位（成功 {ok}、失敗 {fail}）…": "Repairing: {a} / {b} (ok {ok}, failed {fail})…",
    "{head}本次修復 {a} / {b} 位女優，更新 {films} 部片的名稱{dead}{fail}{remain}{diag}": "{head}Repaired {a} / {b} actresses this run, updated names on {films} videos{dead}{fail}{remain}{diag}",
    "站方限流，已立即停止。等恢復後再按修復，只會續抓未修好的。": "Site rate limit; stopped immediately. Run repair after recovery; only unrepaired ones are fetched. ",
    "已取消。": "Cancelled. ",
    "完成。": "Done. ",
    "；{n} 位女優頁不存在（404）已標記不再重試": "; {n} actress pages missing (404), marked to not retry",
    "；{n} 位解析不到姓名（維持未解析）": "; {n} names could not be parsed (stay unresolved)",
    "；尚有 {n} 位未解析。": "; {n} still unresolved.",
    "；全部女優名稱已解析。": "; all actress names resolved.",
    "失敗明細（可貼到 GitHub Issues）：": "Failure details (paste into GitHub Issues):",
    "收藏 {a} 部、女優ID {b} 個": "{a} favourites, {b} actress IDs",
    "無女優資料影片：{a} 部；無有效女優名影片：{b} 部": "Videos with no actress data: {a}; videos with no usable actress name: {b}",
    "未解析女優ID：{a} 個（影響 {films} 部）；女優頁已不存在：{dead} 個": "Unresolved actress IDs: {a} (affecting {films} videos); actress pages gone: {dead}",
    "同名多ID（可能是不同人同名、或同一人多頁）：{n} 組": "Same name, multiple IDs (different people or multiple pages): {n} groups",
    "  {name}：{ids} 個ID、{films} 部": "  {name}: {ids} IDs, {films} videos",
    "同ID多名（同一ID被解析成不同名字）：{n} 個": "Same ID, multiple names (one ID parsed as different names): {n}",
    "  ID {id}…：{names}（{films} 部）": "  ID {id}…: {names} ({films} videos)",
    "疑似截斷ID（舊版解析截斷 slug，可能合併不同人）：{n} 個": "Suspected truncated IDs (old parser truncated slugs, may merge different people): {n}",
    "  {id}：{films} 部，名稱 {names}": "  {id}: {films} videos, names {names}",
    "未解析": "unresolved",
    "純英文短名（需確認是否完整姓名）：{names}": "Short English-only names (check if full names): {names}",
    "無": "none",
    "手動歸類筆數：{a}；女優名快取與收藏不一致：{b} 個": "Manual classification entries: {a}; actress-name cache mismatches: {b}",
    "將重抓 {n} 部影片頁，修正疑似截斷的女優ID與未解析女優（約 {min} 分鐘，單線限速、可取消，手動歸類保留）。繼續？": "Refetch {n} video pages to fix suspected truncated actress IDs and unresolved actresses (~{min} minutes, single-threaded, cancellable, manual classification kept). Continue?",
    "重抓中：{a} / {b}（ID已修正 {fixed} 部、有女優名 {named} 部）…": "Refetching: {a} / {b} (IDs fixed on {fixed}, actress names on {named})…",
    "{head}重抓 {n} 部：女優ID已修正 {fixed} 部、有有效女優名 {named} 部、仍無 {still}{fail}。\n重抓後稽核：未解析ID {unresolved} 個、同名多ID {homonyms} 組、同ID多名 {multi} 個、疑似截斷ID {suspicious} 個。{next}": "{head}Refetched {n}: actress IDs fixed on {fixed}, usable actress names on {named}, still none on {still}{fail}.\nPost-refetch audit: {unresolved} unresolved IDs, {homonyms} same-name groups, {multi} same-ID-multiple-names, {suspicious} suspected truncated IDs.{next}",
    "站方限流，已立即停止，已抓的保留。": "Site rate limit; stopped immediately, fetched data kept. ",
    "，失敗 {n} 部": ", {n} failed",
    "再按「修復女優名」處理剩下的未解析ID；失敗明細會列出原因。": "Run Repair actress names for the remaining unresolved IDs; failure details list the reasons.",
    "重抓可疑影片（{n} 部）": "Refetch suspicious videos ({n})",
    "沒有未分類女優的影片，每部都有至少一位有效女優名。": "No videos without a classified actress; every video has at least one usable actress name.",
    "有 {n} 部影片沒有有效女優名，將逐部重抓這些影片頁（約 {min} 分鐘，單線限速、可取消）。繼續？": "{n} videos have no usable actress name; their pages will be refetched one by one (~{min} minutes, single-threaded, cancellable). Continue?",
    "仍抓不到的樣本結構：/models/ 連結共 {a} 條（h6 內 {b} 條、導覽區 {c} 條），h6 元素 {d} 個，本次解析女優 {e} 位。": "Sample structure still not captured: {a} /models/ links ({b} inside h6, {c} in navigation), {d} h6 elements, {e} actresses parsed this time.",
    "補抓中：{a} / {b}（找回女優名 {ok} 部、仍無 {none} 部）…": "Fetching: {a} / {b} (actress names recovered on {ok}, still none on {none})…",
    "{head}共 {n} 部：找回有效女優名 {ok} 部、仍無 {none} 部{dead}{fail}。{diag}{more}": "{head}{n} total: usable actress names recovered on {ok}, still none on {none}{dead}{fail}.{diag}{more}",
    "，頁面不存在 {n} 部已標記": ", {n} missing pages marked",
    "請把這段貼到 GitHub Issues，我照結構修解析。": "Paste this into GitHub Issues and I will fix the parser to match the structure.",
    "另有 {n} 位女優名未解析，按「修復女優名」處理。": "{n} more actress names unresolved; run Repair actress names.",
    "全部 {a} 部標籤都已抓過，其中 {b} 部有標籤。{more}": "Tags already fetched for all {a}; {b} have tags. {more}",
    "另有 {n} 位女優名稱未解析，請按「修復女優名」按鈕（只抓女優頁）。": "{n} more actress names unresolved; use the Repair actress names button (actress pages only).",
    "女優名稱也都已解析。": "Actress names are all resolved too.",
    "將逐部抓取 {n} 部的女優與站方標籤（約 {min} 分鐘，可取消，已抓的會保留）。繼續？": "Fetch actresses and site tags for {n} videos one by one (~{min} minutes, cancellable, fetched data kept). Continue?",
    "抓取中：{a} / {b}（失敗 {fail} 部、頁面不存在 {dead} 部）…": "Fetching: {a} / {b} ({fail} failed, {dead} pages missing)…",
    "未知錯誤": "Unknown error",
    "抓取中：{a} / {b}（失敗 {fail} 部）…": "Fetching: {a} / {b} ({fail} failed)…",
    "{head}目前 {got} / {all} 部有資料，其中 {withTags} 部抓到標籤、{withActresses} 部抓到女優{dead}{fail}{more}。": "{head}{got} / {all} now have data; {withTags} have tags, {withActresses} have actresses{dead}{fail}{more}.",
    "站方限流（Error 1015），已立即停止。請等網站恢復正常瀏覽後再按補抓續跑，已抓資料保留。": "Site rate limit (Error 1015); stopped immediately. Run fetch again after the site browses normally; fetched data is kept. ",
    "，{n} 部站方頁面不存在（404）已標記、不再重試": ", {n} site pages missing (404), marked to not retry",
    "，本次失敗 {n} 部（{reasons}；下次補抓會重試）": ", {n} failed this run ({reasons}; retried next fetch)",
    "。另有 {n} 位女優名稱未解析，請按「修復女優名」按鈕只修女優頁，不用等標籤補抓完成、不用重抓影片。": ". {n} more actress names unresolved; use Repair actress names to fix actress pages only — no need to wait for tag fetching or refetch videos",
    "樣本驗證（新解析 vs 舊存檔）：": "Sample verification (new parse vs old data):",
    "站方限流，已停止驗證。": "Site rate limit; verification stopped.",
    "第 {n} 部：新標籤 {tags} 個、女優 {actresses} 位（頁面直接給完整姓名 {named} 位，其餘補抓時解析）；舊存檔標籤 {oldTags} 個": "#{n}: {tags} new tags, {actresses} actresses ({named} full names given directly on page, rest resolved during fetch); {oldTags} tags in old data",
    "第 {n} 部：抓取失敗 {reason}": "#{n}: fetch failed {reason}",
    "判讀：新標籤每部約 5–25 個＝正確；若仍破百＝解析還沒修好，先別全量重抓，把這段貼到 GitHub Issues。": "Reading: ~5–25 new tags per video = correct; still over a hundred = parser not fixed yet — do not refetch everything, paste this into GitHub Issues.",
    "匯入失敗：{reason}。未更動任何本機資料。": "Import failed: {reason}. No local data changed.",
    "匯入完成：合併 {n} 筆喜愛等級（以番號 slug 對應），資料夾與女優／標籤一併合併。": "Import complete: merged {n} ratings (matched by slug); folders and actress/tags merged too.",
    "已同步 {n} 部新收藏": "Synced {n} new favourites",
    "同步了 {n} 部新收藏": "Synced {n} new favourites",
    "同步失敗：{reason}": "Sync failed: {reason}",
    "本機 {local} 部，站方 {site} 部，本機多了 {diff} 部，可能是已取消收藏。\n要完整掃描比對、確認後移除嗎？": "{local} local, {site} on site — {diff} extra locally, possibly unfavourited.\nFully scan to compare and remove after confirmation?",
    "沒有新收藏，已是最新": "No new favourites; already up to date",
    "已同步 {n} 部新收藏到本機清單": "Synced {n} new favourites into the local list",
    "卡片{n} 解析結果：觀看={views} 愛心={hearts}": "Card {n} parse: views={views} hearts={hearts}",
    "卡片{n} p 元素數={count}": "Card {n} p elements={count}",
    "  p{n} 子元素：[{kids}]": "  p{n} children: [{kids}]",
    "  卡片文字（遮罩）：{text}": "  Card text (masked): {text}",
    "（無法推導）": "(cannot derive)",
    "本頁卡片：{cards} 張，DOM 直接帶預覽網址：{withPreview} 張": "Cards on this page: {cards}, with preview URL in DOM: {withPreview}",
    "封面網址型態（遮罩）：{pattern}": "Cover URL pattern (masked): {pattern}",
    "（未抓到）": "(not captured)",
    "推導預覽型態（遮罩）：{pattern}": "Derived preview pattern (masked): {pattern}",
    "DOM 預覽候選型態：": "DOM preview candidate patterns:",
    "（無，預覽可能是 hover 時才由站方 JS 注入；先在原站卡片上停留滑鼠播一次預覽，再按本按鈕）": "(none — previews may be injected by site JS on hover; hover a site card to play a preview first, then press this button)",
    "已快取預覽：{n} 部": "Cached previews: {n}",
    "第一次確認：將清除本機資料（收藏快取 {items} 部、喜愛等級 {ratings} 筆、資料夾、女優/標籤資料、隨機佇列）。\nGM 儲存與 localStorage 副本都會清除，自動備份檔案連結一併移除。站方收藏不受影響；未匯出的喜愛等級與手動歸類將無法復原。": "First confirmation: clear local data ({items} cached favourites, {ratings} ratings, folders, actress/tag data, random queue).\nBoth GM storage and the localStorage copy are cleared and the auto-backup file link is removed. Site favourites are unaffected; unexported ratings and manual classification cannot be recovered.",
    "清除確認字": "CLEAR",
    "第二次確認：這是不可復原的操作。\n請輸入「{word}」後按確定，才會真的刪除。": "Second confirmation: this cannot be undone.\nType “{word}” and press OK to actually delete.",
    "localStorage 鏡像寫入失敗（可能配額不足），GM 儲存資料完整。請到工具→儲存診斷查看。": "localStorage mirror write failed (possibly quota); GM storage data is complete. See Tools → Storage diagnostics.",
    "GM 儲存寫入失敗，資料可能未存入。請先匯出 JSON 備份，再到工具→儲存診斷查看。": "GM storage write failed; data may not be saved. Export a JSON backup first, then see Tools → Storage diagnostics.",
    "GM 儲存鏡像寫入失敗，localStorage 資料仍完整。請到工具→儲存診斷查看。": "GM storage mirror write failed; localStorage data is complete. See Tools → Storage diagnostics.",
    "一天後再提醒": "Remind me tomorrow",
    "以 GM 為準重新同步鏡像": "Resync mirror from GM",
    "修復女優名稱": "Repair actress names",
    "停用自動備份": "Disable auto-backup",
    "偵測到儲存資料損壞，已用另一份副本修復。建議匯出 JSON 備份確認。": "Corrupted storage data detected and repaired from the other copy. Export a JSON backup to confirm.",
    "偵測到舊版錯誤計數（觀看數幾乎全小於 1,000），自動重新掃描修復中…": "Old incorrect counts detected (views almost all under 1,000); auto-rescanning to repair…",
    "儲存歸類": "Save classification",
    "先抓 1 位驗證解析…": "Fetching 1 first to verify parsing…",
    "切換讀取到 GM（第二階段）": "Switch reads to GM (phase 2)",
    "刪除": "Delete",
    "加入資料夾": "Add to folder",
    "匯入失敗：檔案不是有效的 JSON 備份。": "Import failed: file is not a valid JSON backup.",
    "匯入失敗：檔案超過 20MB，不像本工具的備份檔。": "Import failed: file over 20MB, not a backup from this tool.",
    "匯出 Excel（含圖片）": "Export Excel (with covers)",
    "匯出圖片包": "Export cover ZIP",
    "取消": "Cancel",
    "取消（不刪除任何資料）": "Cancel (delete nothing)",
    "取消（保留已修復）": "Cancel (keep repairs)",
    "取消（保留已抓）": "Cancel (keep fetched)",
    "同步收藏中…": "Syncing favourites…",
    "女優": "Actresses",
    "女優名稽核": "Actress name audit",
    "完成": "Done",
    "尚無上一部紀錄。": "No previous video recorded.",
    "尚無女優資料": "No actress data yet",
    "尚無本機收藏資料，請先「掃描全部收藏並匯出」。": "No local favourites data yet; run Scan all favourites & export first.",
    "尚無本機清單。": "No local list yet.",
    "尚無標籤": "No tags yet",
    "尚無縮圖資料，請先用 1.4.0 重新掃描（會抓縮圖網址）。": "No cover data yet; rescan with 1.4.0 first (captures cover URLs).",
    "尚無縮圖資料，請先重新掃描。": "No cover data yet; rescan first.",
    "尚無資料夾。": "No folders yet.",
    "尚無資料夾，先在下方建立。": "No folders yet; create one below.",
    "已切換讀取到 GM": "Reads switched to GM",
    "已取消清除，本機資料未更動。": "Clear cancelled; local data unchanged.",
    "已延後儲存遷移，可隨時從工具→儲存診斷開始": "Storage migration postponed; start anytime from Tools → Storage diagnostics",
    "已延後切換，可隨時從工具→儲存診斷開始": "Switch postponed; start anytime from Tools → Storage diagnostics",
    "已延後清除，可隨時從工具→儲存診斷開始": "Cleanup postponed; start anytime from Tools → Storage diagnostics",
    "建立": "Create",
    "建立並加入": "Create & add",
    "恢復 localStorage 鏡像": "Restore localStorage mirror",
    "手動歸類": "Manual classification",
    "掃描全部收藏": "Scan all favourites",
    "改名": "Rename",
    "新增女優": "Add actress",
    "新增標籤": "Add tag",
    "新資料夾名稱": "New folder name",
    "本機儲存空間不足，資料可能未存入。請先匯出 JSON 備份，再清除瀏覽器網站資料後匯入。": "Local storage is full; data may not be saved. Export a JSON backup first, then clear site data and import it back.",
    "本機資料已清除。": "Local data cleared.",
    "標籤": "Tags",
    "此瀏覽器不支援指定備份檔案，自動備份會改為下載 JSON 到下載資料夾。": "This browser cannot pick a backup file; auto-backup will download JSON to your downloads folder instead.",
    "此瀏覽器不支援選資料夾，請改用選檔案或自動下載模式。": "This browser cannot pick a folder; use file picking or auto-download mode.",
    "沒有可疑或未解析女優的影片需要重抓。": "No videos with suspicious or unresolved actresses need refetching.",
    "沒有可隨機播放的收藏。請先掃描全部收藏，或放寬目前篩選範圍。": "No favourites available for random play. Scan all favourites first, or widen the current filter.",
    "注意：喜愛等級只存在這台瀏覽器的本機儲存，清除瀏覽器資料會遺失；JSON 匯出檔就是你的備份，請定期匯出保存。": "Note: ratings live only in this browser's local storage and are lost if browser data is cleared; the JSON export is your backup — export it regularly.",
    "洗牌佇列已重置，下次隨機播放會重新洗牌。": "Shuffle queue reset; next random play reshuffles.",
    "清除 localStorage 舊副本（第三階段）": "Clear old localStorage copy (phase 3)",
    "準備下載縮圖…": "Preparing cover download…",
    "準備中…": "Preparing…",
    "準備掃描…": "Preparing scan…",
    "直抓模式第一頁失敗，改用點頁碼模式續跑…": "Direct mode failed on page 1; continuing with page-click mode…",
    "立即匯出 JSON": "Export JSON now",
    "立即匯出 JSON 備份": "Export JSON backup now",
    "站方限流中，同步已停止，等恢復後再試": "Site rate limit; sync stopped, retry after recovery",
    "第二次確認：這是不可復原的操作。\\n請輸入「清除」兩個字後按確定，才會真的刪除。": "Second confirmation: this cannot be undone.\nType “CLEAR” and press OK to actually delete.",
    "管理資料夾": "Manage folders",
    "自動備份寫入失敗，請到工具→備份設定重新授權或切換路徑": "Auto-backup write failed; re-authorize or change the path in Tools → Backup settings",
    "自動備份已停用": "Auto-backup disabled",
    "自動備份已啟用": "Auto-backup enabled",
    "自動備份已啟用，之後有新收藏會自動寫入備份檔": "Auto-backup enabled; new favourites will be written to the backup file automatically",
    "舊副本已清除": "Old copy cleared",
    "補抓女優／標籤": "Fetch actresses/tags",
    "補抓未分類女優": "Fetch unclassified actresses",
    "複製並驗證中…": "Copying and verifying…",
    "複製報告": "Copy report",
    "計數解析診斷": "Count parsing diagnostics",
    "記得備份收藏資料": "Remember to back up your favourites",
    "設定自動備份": "Set up auto-backup",
    "資料夾版本備份已啟用，保留最近 7 份": "Folder version backup enabled, keeping the latest 7",
    "逐頁讀取收藏清單（番號、標題、連結、片長等），每頁自動存 checkpoint 到本機，中斷可續跑。掃描不會新增、刪除或移動你的站方收藏，也不會把資料送出瀏覽器。": "Reads the favourites list page by page (code, title, link, duration, etc.), saving a local checkpoint each page so it can resume after interruption. Scanning never adds, deletes or moves your site favourites, and sends no data out of the browser.",
    "選資料夾（保留 7 份版本）": "Choose folder (keep 7 versions)",
    "重抓可疑女優影片": "Refetch suspicious actress videos",
    "重新複製並驗證": "Re-copy and verify",
    "開始雙寫遷移": "Start dual-write migration",
    "雙寫已啟用": "Dual-write enabled",
    "預覽格式偵測": "Preview format detection",
    "預覽網址推導連續失敗，已停用。請回收藏頁按工具列「偵測預覽格式」，把結果貼到 GitHub Issues，我照真實結構修。": "Preview URL derivation kept failing and is disabled. Press Detect preview format in the favourites toolbar and paste the result into GitHub Issues; I will fix it to match the real structure.",
    "驗證並切換中…": "Verifying and switching…",
    "驗證並清除中…": "Verifying and clearing…",
    "點名稱旁的 × 可移除。手動補的女優與標籤，之後補抓/修復不會覆蓋或加回已移除的。": "Click × next to a name to remove it. Manually added actresses/tags are not overwritten by later fetching/repair, and removed ones are not added back.",
    "隨機抽一部": "Random pick",
    "換一批": "Reshuffle",
    "切換備份路徑": "Change backup path",
    "取消掃描（保留 checkpoint）": "Cancel scan (keep checkpoint)",
    "繼續掃描（補完清單）": "Continue scan (finish list)",
    "重新掃描": "Rescan",
    "重新掃描全部": "Rescan all",
    "依目前篩選範圍與隨機模式抽一部": "Pick one from the current filter scope and random mode",
    "重新洗牌隨機佇列": "Reshuffle the random queue",
    "下載完整 JSON 備份（評級、資料夾、分類）": "Download the full JSON backup (ratings, folders, classification)",
    "改選自動備份要寫入的檔案位置": "Choose a different file for auto-backup",
    "停止自動寫入備份檔，提醒仍可保留": "Stop writing the backup file automatically; reminders can stay",
    "停止掃描，已抓進度保留可續跑": "Stop scanning; fetched progress is kept for resuming",
    "從上次進度繼續掃描收藏": "Resume scanning favourites from last progress",
    "從第一頁重新掃描全部收藏": "Rescan all favourites from page 1",
    "關閉視窗，不更動資料": "Close the dialog without changing data",
    "選一個檔案，之後有新收藏自動寫入 JSON 備份": "Choose a file; new favourites are written to the JSON backup automatically",
    "啟用自動備份": "Enable auto-backup"
  });
  Object.assign(I18N['zh-CN'], {
    "📁 {name}（{n}）": "📁 {name}（{n}）",
    "番號": "番号",
    "標題": "标题",
    "連結": "连结",
    "片長": "片长",
    "觀看數": "观看数",
    "愛心數": "爱心数",
    "喜愛等級": "喜爱等级",
    "縮圖": "缩图",
    "縮圖連結": "缩图连结",
    "開啟": "开启",
    "圖片": "图片",
    "收藏": "收藏",
    "未解析女優": "未解析女优",
    "{name}（名稱未解析）": "{name}（名称未解析）",
    "未解析女優（{id}）": "未解析女优（{id}）",
    "檔案內容不是有效的備份物件": "档案内容不是有效的备份物件",
    "items 欄位格式錯誤": "items 栏位格式错误",
    "items 筆數異常（超過 20,000）": "items 笔数异常（超过 20,000）",
    "items 第 {n} 筆 slug 格式錯誤": "items 第 {n} 笔 slug 格式错误",
    "items 第 {n} 筆 url 不是站方影片網址": "items 第 {n} 笔 url 不是站方影片网址",
    "items 第 {n} 筆縮圖網址不是站方 CDN": "items 第 {n} 笔缩图网址不是站方 CDN",
    "items 第 {n} 筆標題格式錯誤": "items 第 {n} 笔标题格式错误",
    "ratings 欄位格式錯誤": "ratings 栏位格式错误",
    "folders 欄位格式錯誤": "folders 栏位格式错误",
    "meta 欄位格式錯誤": "meta 栏位格式错误",
    "檔案裡沒有可匯入的資料（items/ratings/folders/meta 皆缺）": "档案里没有可导入的数据（items/ratings/folders/meta 皆缺）",
    "一致": "一致",
    "兩邊皆無": "两边皆无",
    "僅 localStorage": "仅 localStorage",
    "僅 GM": "仅 GM",
    "不一致": "不一致",
    "儲存階段：{phase}": "储存阶段：{phase}",
    "尚未遷移（僅 localStorage）": "尚未迁移（仅 localStorage）",
    "雙寫中（讀 localStorage，鏡像 GM）": "双写中（读 localStorage，镜像 GM）",
    "僅 GM 儲存（localStorage 舊副本已清除）": "仅 GM 储存（localStorage 旧副本已清除）",
    "雙寫中（讀 GM 儲存，鏡像 localStorage）": "双写中（读 GM 储存，镜像 localStorage）",
    "GM 儲存：{state}": "GM 储存：{state}",
    "可用": "可用",
    "不可用（退回 localStorage）": "不可用（退回 localStorage）",
    "收藏 {a} 部 · 評級 {b} 筆": "收藏 {a} 部 · 评级 {b} 笔",
    "localStorage 合計 {a} bytes · GM 合計 {b} bytes": "localStorage 合计 {a} bytes · GM 合计 {b} bytes",
    "僅 GM（預期）": "仅 GM（预期）",
    "{key}：{label}（local {a} / GM {b} bytes{hash}）": "{key}：{label}（local {a} / GM {b} bytes{hash}）",
    "GM 另有未登記鍵 {n} 個：{keys}": "GM 另有未登记键 {n} 个：{keys}",
    "驗證通過：{n} 個鍵兩邊一致": "验证通过：{n} 个键两边一致",
    "驗證未通過，localStorage 資料未更動": "验证未通过，localStorage 数据未更动",
    "同步未通過，GM 資料未更動": "同步未通过，GM 数据未更动",
    "localStorage 鏡像已恢復並驗證一致": "localStorage 镜像已恢复并验证一致",
    "恢復未通過，GM 資料未更動": "恢复未通过，GM 数据未更动",
    "儲存雙寫遷移（第一階段）": "储存双写迁移（第一阶段）",
    "目前 {n} 部收藏與評級、資料夾、分類資料存在 localStorage（約 5MB 上限，站方腳本也讀得到）。這一階段只把資料<b>複製一份</b>到 Tampermonkey 儲存並逐鍵驗證，之後每次寫入兩邊同步；讀取仍用 localStorage，行為不變，裝回舊版即可回滾，不會遺失資料。": "目前 {n} 部收藏与评级、资料夹、分类数据存在 localStorage（约 5MB 上限，站方脚本也读得到）。这一阶段只把数据<b>复制一份</b>到 Tampermonkey 储存并逐键验证，之后每次写入两边同步；读取仍用 localStorage，行为不变，装回旧版即可回滚，不会遗失数据。",
    "開始前請先匯出 JSON 備份並確認檔案已存好。": "开始前请先导出 JSON 备份并确认档案已存好。",
    "1. 匯出 JSON 備份": "1. 导出 JSON 备份",
    "2. 備份已存好，開始複製並驗證": "2. 备份已存好，开始复制并验证",
    "稍後再說": "稍后再说",
    "驗證通過：{a} 個鍵兩邊完全一致，{b} 個鍵兩邊皆無；合計 {bytes} bytes 已複製到 GM 儲存。收藏 {items} 部、評級 {ratings} 筆。之後寫入會雙寫，讀取仍以 localStorage 為準。": "验证通过：{a} 个键两边完全一致，{b} 个键两边皆无；合计 {bytes} bytes 已复制到 GM 储存。收藏 {items} 部、评级 {ratings} 笔。之后写入会双写，读取仍以 localStorage 为准。",
    "驗證未通過（{reason}），已維持僅 localStorage，資料未更動。請先確認 JSON 備份，再到工具→儲存診斷查看各鍵狀態。": "验证未通过（{reason}），已维持仅 localStorage，数据未更动。请先确认 JSON 备份，再到工具→储存诊断查看各键状态。",
    "兩邊不一致": "两边不一致",
    "儲存遷移（第二階段：切換讀取）": "储存迁移（第二阶段：切换读取）",
    "雙寫已驗證通過。目前 {n} 部收藏讀取自 localStorage。這一階段把讀取來源切到 Tampermonkey 儲存（站方腳本讀不到、容量大得多），localStorage 繼續同步鏡像；切換前會重新複製並逐鍵驗證，不一致就不切換、維持現況。": "双写已验证通过。目前 {n} 部收藏读取自 localStorage。这一阶段把读取来源切到 Tampermonkey 储存（站方脚本读不到、容量大得多），localStorage 继续同步镜像；切换前会重新复制并逐键验证，不一致就不切换、维持现况。",
    "2. 備份已存好，驗證並切換讀取": "2. 备份已存好，验证并切换读取",
    "切換完成：{a} 個鍵兩邊完全一致，{b} 個鍵兩邊皆無；收藏 {items} 部、評級 {ratings} 筆。之後讀取以 GM 儲存為準，localStorage 繼續鏡像。": "切换完成：{a} 个键两边完全一致，{b} 个键两边皆无；收藏 {items} 部、评级 {ratings} 笔。之后读取以 GM 储存为准，localStorage 继续镜像。",
    "驗證未通過（{reason}），已維持讀取 localStorage，資料未更動。請到工具→儲存診斷查看各鍵狀態。": "验证未通过（{reason}），已维持读取 localStorage，数据未更动。请到工具→储存诊断查看各键状态。",
    "儲存遷移（第三階段：清除舊副本）": "储存迁移（第三阶段：清除旧副本）",
    "目前 {n} 部收藏讀取自 GM 儲存，localStorage 還留著一份鏡像副本。這一階段驗證兩邊一致後刪除 localStorage 舊副本，之後只寫 GM：站方腳本讀不到、也不再受約 5MB 配額限制。": "目前 {n} 部收藏读取自 GM 储存，localStorage 还留着一份镜像副本。这一阶段验证两边一致后删除 localStorage 旧副本，之后只写 GM：站方脚本读不到、也不再受约 5MB 配额限制。",
    "注意：裝回 v1.26.0 仍可讀 GM 並自動重建鏡像；裝回 v1.25.0 以下會看到空資料，需匯入 JSON 備份還原。儲存診斷裡也可隨時「恢復 localStorage 鏡像」。": "注意：装回 v1.26.0 仍可读 GM 并自动重建镜像；装回 v1.25.0 以下会看到空数据，需导入 JSON 备份还原。储存诊断里也可随时「恢复 localStorage 镜像」。",
    "2. 備份已存好，驗證並清除舊副本": "2. 备份已存好，验证并清除旧副本",
    "清除完成：localStorage 釋出 {bytes} bytes，GM 儲存內容驗證未變；收藏 {items} 部、評級 {ratings} 筆。之後只寫 GM 儲存。": "清除完成：localStorage 释出 {bytes} bytes，GM 储存内容验证未变；收藏 {items} 部、评级 {ratings} 笔。之后只写 GM 储存。",
    "未完成（{reason}），已維持雙寫鏡像，資料未更動。請到工具→儲存診斷查看各鍵狀態。": "未完成（{reason}），已维持双写镜像，数据未更动。请到工具→储存诊断查看各键状态。",
    "驗證不一致": "验证不一致",
    "評級有變更": "评级有变更",
    "資料夾有變更": "资料夹有变更",
    "手動歸類有變更": "手动归类有变更",
    "已移除取消收藏，資料有變更尚未備份": "已移除取消收藏，数据有变更尚未备份",
    "資料有變更尚未備份": "数据有变更尚未备份",
    "指定備份檔案失敗（{reason}）。\n\n改用自動下載模式嗎？之後有新收藏會自動下載 JSON 到下載資料夾。": "指定备份档案失败（{reason}）。\n\n改用自动下载模式吗？之后有新收藏会自动下载 JSON 到下载资料夹。",
    "設定資料夾備份失敗：{reason}": "设定资料夹备份失败：{reason}",
    "已自動備份收藏資料（{n} 部）": "已自动备份收藏数据（{n} 部）",
    "收藏資料有變更": "收藏数据有变更",
    "{reason}，目前本機有 {n} 部收藏{last}。評級、資料夾與手動歸類只存在這台瀏覽器，清除網站資料就會遺失。": "{reason}，目前本机有 {n} 部收藏{last}。评级、资料夹与手动归类只存在这台浏览器，清除网站数据就会遗失。",
    "，上次備份是 {time}": "，上次备份是 {time}",
    "，還沒有備份紀錄": "，还没有备份纪录",
    "目前收藏 {n} 部；{last}": "目前收藏 {n} 部；{last}",
    "上次備份 {time}{dirty}": "上次备份 {time}{dirty}",
    "（之後有變更，尚未備份）": "（之后有变更，尚未备份）",
    "（已是最新）": "（已是最新）",
    "尚無備份紀錄": "尚无备份纪录",
    "自動備份：{state}；變更提醒：{remind}": "自动备份：{state}；变更提醒：{remind}",
    "已啟用（{name}）": "已启用（{name}）",
    "自動下載到下載資料夾": "自动下载到下载资料夹",
    "（保留最近 7 份）": "（保留最近 7 份）",
    "未啟用": "未启用",
    "提醒開啟": "开启",
    "提醒關閉": "关闭",
    "切換備份檔案": "切换备份档案",
    "啟用自動備份（選檔案）": "启用自动备份（选档案）",
    "關閉變更提醒": "关闭变更提醒",
    "開啟變更提醒": "开启变更提醒",
    "將下載 {n} 張縮圖打包成 ZIP（估計約 {mb}MB），需要幾分鐘，期間不要關閉這個分頁。繼續？": "将下载 {n} 张缩图打包成 ZIP（估计约 {mb}MB），需要几分钟，期间不要关闭这个分页。继续？",
    "圖片過小，可能是佔位圖": "图片过小，可能是占位图",
    "下載縮圖中：{a} / {b}（失敗 {f} 張）…": "下载缩图中：{a} / {b}（失败 {f} 张）…",
    "打包 ZIP 中（{n} 張圖片）…": "打包 ZIP 中（{n} 张图片）…",
    "下載失敗（可手動補抓）：": "下载失败（可手动补抓）：",
    "圖片清單.txt": "图片清单.txt",
    "完成：{n} 張圖片已打包下載{fail}。": "完成：{n} 张图片已打包下载{fail}。",
    "，{f} 張失敗（清單在 ZIP 內的{file}）": "，{f} 张失败（清单在 ZIP 内的{file}）",
    "，無失敗": "，无失败",
    "將下載 {n} 張縮圖、縮小後嵌入 Excel 檔案實體（估計檔案約 {mb}MB），需要幾分鐘，期間不要關閉分頁。繼續？": "将下载 {n} 张缩图、缩小后嵌入 Excel 档案实体（估计档案约 {mb}MB），需要几分钟，期间不要关闭分页。继续？",
    "圖片過小": "图片过小",
    "下載並縮小縮圖中：{a} / {b}（失敗 {f} 張）…": "下载并缩小缩图中：{a} / {b}（失败 {f} 张）…",
    "打包 Excel 中（嵌入 {n} 張圖片）…": "打包 Excel 中（嵌入 {n} 张图片）…",
    "完成：Excel 已下載，嵌入 {n} 張封面{fail}。檔案約 {mb}MB，開啟時載入較久屬正常。": "完成：Excel 已下载，嵌入 {n} 张封面{fail}。档案约 {mb}MB，开启时载入较久属正常。",
    "，{f} 張下載失敗（該列縮圖欄保留公式）": "，{f} 张下载失败（该列缩图栏保留公式）",
    "匯出 ▾": "导出 ▾",
    "Excel（XLSX）": "Excel（XLSX）",
    "JSON（完整備份）": "JSON（完整备份）",
    "觀看/愛心數未抓到。": "观看/爱心数未抓到。",
    "觀看數範圍 {a}–{b}，愛心數範圍 {c}。": "观看数范围 {a}–{b}，爱心数范围 {c}。",
    "未抓到": "未抓到",
    "警告：觀看數仍幾乎全小於 1,000，解析未生效，請截圖此訊息回報。": "警告：观看数仍几乎全小于 1,000，解析未生效，请截图此讯息回报。",
    "HTTP {status}（站方限流，已停止抓取，請等恢復後再試）": "HTTP {status}（站方限流，已停止抓取，请等恢复后再试）",
    "HTTP 401（可能登入逾時，請重新整理確認仍登入）": "HTTP 401（可能登入逾时，请重新整理确认仍登入）",
    "站方限流（Error 1015），已停止抓取，請等恢復後再試": "站方限流（Error 1015），已停止抓取，请等恢复后再试",
    "回應中解析不到收藏卡片": "回应中解析不到收藏卡片",
    "抓取失敗": "抓取失败",
    "警告：本機儲存寫入失敗（可能是 localStorage 配額不足）。已收集 {n} 筆仍在記憶體中，請先匯出 JSON 保存。": "警告：本机储存写入失败（可能是 localStorage 配额不足）。已收集 {n} 笔仍在记忆体中，请先导出 JSON 保存。",
    "警告：本機儲存寫入失敗（可能是 localStorage 配額不足）。已收集 {n} 筆仍在記憶體中，請先匯出 JSON 保存，再考慮清除其他站台資料。": "警告：本机储存写入失败（可能是 localStorage 配额不足）。已收集 {n} 笔仍在记忆体中，请先导出 JSON 保存，再考虑清除其他站台数据。",
    "直抓掃描中：第 {page} / {pages} 頁，已收集 {a} / {b} 部…": "直抓扫描中：第 {page} / {pages} 页，已收集 {a} / {b} 部…",
    "直抓掃描中：第 {page} 頁，已收集 {a} 部（頁面未顯示總數）…": "直抓扫描中：第 {page} 页，已收集 {a} 部（页面未显示总数）…",
    "第 {page} 頁回應與上一頁相同，站方可能忽略頁碼參數或節流中": "第 {page} 页回应与上一页相同，站方可能忽略页码参数或节流中",
    "掃描完成：收集 {a} 部，與頁面顯示總數 {b} 相符。": "扫描完成：收集 {a} 部，与页面显示总数 {b} 相符。",
    "掃描完成但筆數不一致：收集 {a} 部，頁面顯示總數 {b}（差 {diff} 部）。可能原因：掃描期間收藏有增減、重複 slug 去重。建議先匯出 JSON，再重新掃描一次對照。": "扫描完成但笔数不一致：收集 {a} 部，页面显示总数 {b}（差 {diff} 部）。可能原因：扫描期间收藏有增减、重复 slug 去重。建议先导出 JSON，再重新扫描一次对照。",
    "掃描完成：收集 {a} 部（頁面未偵測到總數，無法核對完整性）。": "扫描完成：收集 {a} 部（页面未侦测到总数，无法核对完整性）。",
    "封面已抓到 {a} / {b} 張。": "封面已抓到 {a} / {b} 张。",
    "已取消掃描，checkpoint 保留 {a} 部（下次可從第 {page} 頁續跑）。": "已取消扫描，checkpoint 保留 {a} 部（下次可从第 {page} 页续跑）。",
    "掃描已停止：{reason}": "扫描已停止：{reason}",
    "站方拒絕請求": "站方拒绝请求",
    "請等站方恢復或重新整理確認登入後再掃描。既有清單未更動。": "请等站方恢复或重新整理确认登入后再扫描。既有清单未更动。",
    "直抓掃描停在第 {page} 頁，checkpoint 已保留 {a} 部。": "直抓扫描停在第 {page} 页，checkpoint 已保留 {a} 部。",
    "錯誤：{reason}。重新整理收藏頁確認仍登入後，可按「繼續掃描」從 checkpoint 續跑。": "错误：{reason}。重新整理收藏页确认仍登入后，可按「继续扫描」从 checkpoint 续跑。",
    "掃描中：第 {page} / {pages} 頁，已收集 {a} / {b} 部…": "扫描中：第 {page} / {pages} 页，已收集 {a} / {b} 部…",
    "掃描中：第 {page} 頁，已收集 {a} 部（頁面未顯示總數）…": "扫描中：第 {page} 页，已收集 {a} 部（页面未显示总数）…",
    "續跑停在前往第 {target} 頁途中（目前第 {page} 頁），checkpoint 已保留 {a} 部。": "续跑停在前往第 {target} 页途中（目前第 {page} 页），checkpoint 已保留 {a} 部。",
    "前往第 {page} 頁失敗（原因：{reason}，嘗試 {n} 次）。重新整理收藏頁確認仍登入後，可再按「繼續掃描」。": "前往第 {page} 页失败（原因：{reason}，尝试 {n} 次）。重新整理收藏页确认仍登入后，可再按「继续扫描」。",
    "第 {page} 頁未解析到任何收藏卡片，已停止並保留 checkpoint。": "第 {page} 页未解析到任何收藏卡片，已停止并保留 checkpoint。",
    "頁面中找不到 href 符合 /videos/{slug}/ 的連結。可能是尚未登入、版面改版，或卡片連結型態改變。": "页面中找不到 href 符合 /videos/{slug}/ 的连结。可能是尚未登入、版面改版，或卡片连结型态改变。",
    "掃描停在第 {page} 頁：找不到第 {next} 頁的頁碼元素，checkpoint 已保留，可稍後續跑。": "扫描停在第 {page} 页：找不到第 {next} 页的页码元素，checkpoint 已保留，可稍后续跑。",
    "預期總頁數 {pages}，但頁面上找不到下一頁頁碼。": "预期总页数 {pages}，但页面上找不到下一页页码。",
    "掃描停在第 {page} → {next} 頁：點擊頁碼後逾時未偵測到清單更換，checkpoint 已保留 {a} 部。": "扫描停在第 {page} → {next} 页：点击页码后逾时未侦测到清单更换，checkpoint 已保留 {a} 部。",
    "已嘗試 {n} 次（原因：{reason}）。可能原因：站方 AJAX 載入較慢或節流、登入逾時。重新整理收藏頁確認仍登入後，可按「繼續掃描」從 checkpoint 續跑，不會重抓已收集的頁。": "已尝试 {n} 次（原因：{reason}）。可能原因：站方 AJAX 载入较慢或节流、登入逾时。重新整理收藏页确认仍登入后，可按「继续扫描」从 checkpoint 续跑，不会重抓已收集的页。",
    "掃描完成但筆數不一致：收集 {a} 部，頁面顯示總數 {b}（差 {diff} 部）。可能原因：掃描期間收藏有增減、重複 slug 去重、或個別卡片連結型態不同。建議先匯出 JSON，再重新掃描一次對照。": "扫描完成但笔数不一致：收集 {a} 部，页面显示总数 {b}（差 {diff} 部）。可能原因：扫描期间收藏有增减、重复 slug 去重、或个别卡片连结型态不同。建议先导出 JSON，再重新扫描一次对照。",
    "掃描完成：收集 {a} 部（頁面未偵測到總數，無法核對完整性；以「無下一頁」作為結束依據）。": "扫描完成：收集 {a} 部（页面未侦测到总数，无法核对完整性；以「无下一页」作为结束依据）。",
    "掃描發生未預期錯誤，已保留 checkpoint。": "扫描发生未预期错误，已保留 checkpoint。",
    "錯誤訊息：{reason}": "错误讯息：{reason}",
    "(不可點擊?)": "(不可点击?)",
    "診斷資訊（回報問題時請截圖這一段）\n停留頁碼：第 {page} 頁\n頁面上找到的頁碼元素：{found}\n說明：{note}": "诊断资讯（回报问题时请截图这一段）\n停留页码：第 {page} 页\n页面上找到的页码元素：{found}\n说明：{note}",
    "（無）": "（无）",
    "尚無本機清單，請先「掃描全部收藏並匯出」": "尚无本机清单，请先「扫描全部收藏并导出」",
    "新收藏超過同步上限（500 頁），請改用重新掃描全部": "新收藏超过同步上限（500 页），请改用重新扫描全部",
    "將完整掃描站方收藏（約 {pages} 頁、單線保守抓取約 {min} 分鐘），比對出已取消收藏但本機還留著的影片。\n掃描完成後會先列清單讓你確認，不會自動刪除。開始？": "将完整扫描站方收藏（约 {pages} 页、单线保守抓取约 {min} 分钟），比对出已取消收藏但本机还留着的影片。\n扫描完成后会先列清单让你确认，不会自动删除。开始？",
    "已取消，未做任何刪除。": "已取消，未做任何删除。",
    "掃描中：第 {page} 頁，已確認站方 {n} 部…": "扫描中：第 {page} 页，已确认站方 {n} 部…",
    "檢查未完成：{reason}": "检查未完成：{reason}",
    "檢查完成：站方 {a} 部，本機 {b} 部，沒有已取消收藏的殘留。": "检查完成：站方 {a} 部，本机 {b} 部，没有已取消收藏的残留。",
    "站方 {a} 部，本機 {b} 部。\n以下 {n} 部已不在站方收藏中：\n{list}{more}\n\n從本機清單移除這 {n} 部？（評級與女優/標籤資料保留，之後重新收藏會自動接回）": "站方 {a} 部，本机 {b} 部。\n以下 {n} 部已不在站方收藏中：\n{list}{more}\n\n从本机清单移除这 {n} 部？（评级与女优/标签数据保留，之后重新收藏会自动接回）",
    "…等共 {n} 部": "…等共 {n} 部",
    "已移除 {a} 部，本機清單剩 {b} 部。": "已移除 {a} 部，本机清单剩 {b} 部。",
    "找到未完成的掃描：已收集 {a} 部，下次從第 {page} 頁續跑。要續跑還是重新掃描？": "找到未完成的扫描：已收集 {a} 部，下次从第 {page} 页续跑。要续跑还是重新扫描？",
    "已有完整清單 {a} 部。重新掃描期間不會覆蓋它，掃完才換新清單；中途取消清單保持原樣。": "已有完整清单 {a} 部。重新扫描期间不会覆盖它，扫完才换新清单；中途取消清单保持原样。",
    "輸入女優名後按新增（或 Enter）": "输入女优名后按新增（或 Enter）",
    "輸入標籤後按新增（或 Enter），可自創": "输入标签后按新增（或 Enter），可自创",
    "（手動）": "（手动）",
    "{name}（{n} 部）": "{name}（{n} 部）",
    "資料夾新名稱": "资料夹新名称",
    "刪除資料夾「{name}」？影片本身與站方收藏不受影響。": "删除资料夹「{name}」？影片本身与站方收藏不受影响。",
    "站方限流": "站方限流",
    "女優名稱都已解析，沒有需要修復的。{extra}": "女优名称都已解析，没有需要修复的。{extra}",
    "（另有 {n} 筆舊資料沒有站方 ID，無法修復，需重抓該片標籤。）": "（另有 {n} 笔旧数据没有站方 ID，无法修复，需重抓该片标签。）",
    "發現 {a} 位女優名稱未解析（被誤抓成「選片」等導覽文字），影響 {films} 部。\n修復只需抓這 {a} 個女優頁（約 {min} 分鐘），不用重抓影片。\n會先只抓 1 位給你驗證，正確才繼續；限流會立即停，已修好的保留。繼續？": "发现 {a} 位女优名称未解析（被误抓成「选片」等导览文字），影响 {films} 部。\n修复只需抓这 {a} 个女优页（约 {min} 分钟），不用重抓影片。\n会先只抓 1 位给你验证，正确才继续；限流会立即停，已修好的保留。继续？",
    "站方限流中，已停止。等網站恢復正常瀏覽後再按修復續跑，已標記的保留。": "站方限流中，已停止。等网站恢复正常浏览后再按修复续跑，已标记的保留。",
    "第 {n} 位女優頁不存在（404），已標記跳過，試下一位…": "第 {n} 位女优页不存在（404），已标记跳过，试下一位…",
    "女優頁解析不到姓名，已停止、沒有繼續抓。請截圖下面這段給我（遮住不想露出的標題）：": "女优页解析不到姓名，已停止、没有继续抓。请截图下面这段给我（遮住不想露出的标题）：",
    "完成。{dead}{fail}{remain}": "完成。{dead}{fail}{remain}",
    "{n} 位女優頁站方已不存在（404），已標記不再重試，名稱維持未解析但不擋修復。": "{n} 位女优页站方已不存在（404），已标记不再重试，名称维持未解析但不挡修复。",
    "另有 {n} 位抓取失敗，稍後再按修復重試。": "另有 {n} 位抓取失败，稍后再按修复重试。",
    "尚有 {n} 位未解析。": "尚有 {n} 位未解析。",
    "沒有其他未解析女優了。": "没有其他未解析女优了。",
    "驗證第 1 位（收藏中 {count} 部）：解析出「{name}」（來源 {source}；你的收藏標題中有 {inTitles} 部含此名）。\n正確按「確定」繼續修復其餘 {rest} 位；不對按「取消」，我不會繼續抓。": "验证第 1 位（收藏中 {count} 部）：解析出「{name}」（来源 {source}；你的收藏标题中有 {inTitles} 部含此名）。\n正确按「确定」继续修复其余 {rest} 位；不对按「取消」，我不会继续抓。",
    "你取消了驗證，未套用、未繼續抓。請截圖下面這段給我（遮住不想露出的標題）：": "你取消了验证，未套用、未继续抓。请截图下面这段给我（遮住不想露出的标题）：",
    "ID {id}…（{count} 部）解析不到姓名，候選：{cands}": "ID {id}…（{count} 部）解析不到姓名，候选：{cands}",
    "ID {id}…（{count} 部）抓取失敗：{reason}": "ID {id}…（{count} 部）抓取失败：{reason}",
    "修復中：{a} / {b} 位（成功 {ok}、失敗 {fail}）…": "修复中：{a} / {b} 位（成功 {ok}、失败 {fail}）…",
    "{head}本次修復 {a} / {b} 位女優，更新 {films} 部片的名稱{dead}{fail}{remain}{diag}": "{head}本次修复 {a} / {b} 位女优，更新 {films} 部片的名称{dead}{fail}{remain}{diag}",
    "站方限流，已立即停止。等恢復後再按修復，只會續抓未修好的。": "站方限流，已立即停止。等恢复后再按修复，只会续抓未修好的。",
    "已取消。": "已取消。",
    "完成。": "完成。",
    "；{n} 位女優頁不存在（404）已標記不再重試": "；{n} 位女优页不存在（404）已标记不再重试",
    "；{n} 位解析不到姓名（維持未解析）": "；{n} 位解析不到姓名（维持未解析）",
    "；尚有 {n} 位未解析。": "；尚有 {n} 位未解析。",
    "；全部女優名稱已解析。": "；全部女优名称已解析。",
    "失敗明細（可貼到 GitHub Issues）：": "失败明细（可贴到 GitHub Issues）：",
    "收藏 {a} 部、女優ID {b} 個": "收藏 {a} 部、女优ID {b} 个",
    "無女優資料影片：{a} 部；無有效女優名影片：{b} 部": "无女优数据影片：{a} 部；无有效女优名影片：{b} 部",
    "未解析女優ID：{a} 個（影響 {films} 部）；女優頁已不存在：{dead} 個": "未解析女优ID：{a} 个（影响 {films} 部）；女优页已不存在：{dead} 个",
    "同名多ID（可能是不同人同名、或同一人多頁）：{n} 組": "同名多ID（可能是不同人同名、或同一人多页）：{n} 组",
    "  {name}：{ids} 個ID、{films} 部": "  {name}：{ids} 个ID、{films} 部",
    "同ID多名（同一ID被解析成不同名字）：{n} 個": "同ID多名（同一ID被解析成不同名字）：{n} 个",
    "  ID {id}…：{names}（{films} 部）": "  ID {id}…：{names}（{films} 部）",
    "疑似截斷ID（舊版解析截斷 slug，可能合併不同人）：{n} 個": "疑似截断ID（旧版解析截断 slug，可能合并不同人）：{n} 个",
    "  {id}：{films} 部，名稱 {names}": "  {id}：{films} 部，名称 {names}",
    "未解析": "未解析",
    "純英文短名（需確認是否完整姓名）：{names}": "纯英文短名（需确认是否完整姓名）：{names}",
    "無": "无",
    "手動歸類筆數：{a}；女優名快取與收藏不一致：{b} 個": "手动归类笔数：{a}；女优名快取与收藏不一致：{b} 个",
    "將重抓 {n} 部影片頁，修正疑似截斷的女優ID與未解析女優（約 {min} 分鐘，單線限速、可取消，手動歸類保留）。繼續？": "将重抓 {n} 部影片页，修正疑似截断的女优ID与未解析女优（约 {min} 分钟，单线限速、可取消，手动归类保留）。继续？",
    "重抓中：{a} / {b}（ID已修正 {fixed} 部、有女優名 {named} 部）…": "重抓中：{a} / {b}（ID已修正 {fixed} 部、有女优名 {named} 部）…",
    "{head}重抓 {n} 部：女優ID已修正 {fixed} 部、有有效女優名 {named} 部、仍無 {still}{fail}。\n重抓後稽核：未解析ID {unresolved} 個、同名多ID {homonyms} 組、同ID多名 {multi} 個、疑似截斷ID {suspicious} 個。{next}": "{head}重抓 {n} 部：女优ID已修正 {fixed} 部、有有效女优名 {named} 部、仍无 {still}{fail}。\n重抓后稽核：未解析ID {unresolved} 个、同名多ID {homonyms} 组、同ID多名 {multi} 个、疑似截断ID {suspicious} 个。{next}",
    "站方限流，已立即停止，已抓的保留。": "站方限流，已立即停止，已抓的保留。",
    "，失敗 {n} 部": "，失败 {n} 部",
    "再按「修復女優名」處理剩下的未解析ID；失敗明細會列出原因。": "再按「修复女优名」处理剩下的未解析ID；失败明细会列出原因。",
    "重抓可疑影片（{n} 部）": "重抓可疑影片（{n} 部）",
    "沒有未分類女優的影片，每部都有至少一位有效女優名。": "没有未分类女优的影片，每部都有至少一位有效女优名。",
    "有 {n} 部影片沒有有效女優名，將逐部重抓這些影片頁（約 {min} 分鐘，單線限速、可取消）。繼續？": "有 {n} 部影片没有有效女优名，将逐部重抓这些影片页（约 {min} 分钟，单线限速、可取消）。继续？",
    "仍抓不到的樣本結構：/models/ 連結共 {a} 條（h6 內 {b} 條、導覽區 {c} 條），h6 元素 {d} 個，本次解析女優 {e} 位。": "仍抓不到的样本结构：/models/ 连结共 {a} 条（h6 内 {b} 条、导览区 {c} 条），h6 元素 {d} 个，本次解析女优 {e} 位。",
    "補抓中：{a} / {b}（找回女優名 {ok} 部、仍無 {none} 部）…": "补抓中：{a} / {b}（找回女优名 {ok} 部、仍无 {none} 部）…",
    "{head}共 {n} 部：找回有效女優名 {ok} 部、仍無 {none} 部{dead}{fail}。{diag}{more}": "{head}共 {n} 部：找回有效女优名 {ok} 部、仍无 {none} 部{dead}{fail}。{diag}{more}",
    "，頁面不存在 {n} 部已標記": "，页面不存在 {n} 部已标记",
    "請把這段貼到 GitHub Issues，我照結構修解析。": "请把这段贴到 GitHub Issues，我照结构修解析。",
    "另有 {n} 位女優名未解析，按「修復女優名」處理。": "另有 {n} 位女优名未解析，按「修复女优名」处理。",
    "全部 {a} 部標籤都已抓過，其中 {b} 部有標籤。{more}": "全部 {a} 部标签都已抓过，其中 {b} 部有标签。{more}",
    "另有 {n} 位女優名稱未解析，請按「修復女優名」按鈕（只抓女優頁）。": "另有 {n} 位女优名称未解析，请按「修复女优名」按钮（只抓女优页）。",
    "女優名稱也都已解析。": "女优名称也都已解析。",
    "將逐部抓取 {n} 部的女優與站方標籤（約 {min} 分鐘，可取消，已抓的會保留）。繼續？": "将逐部抓取 {n} 部的女优与站方标签（约 {min} 分钟，可取消，已抓的会保留）。继续？",
    "抓取中：{a} / {b}（失敗 {fail} 部、頁面不存在 {dead} 部）…": "抓取中：{a} / {b}（失败 {fail} 部、页面不存在 {dead} 部）…",
    "未知錯誤": "未知错误",
    "抓取中：{a} / {b}（失敗 {fail} 部）…": "抓取中：{a} / {b}（失败 {fail} 部）…",
    "{head}目前 {got} / {all} 部有資料，其中 {withTags} 部抓到標籤、{withActresses} 部抓到女優{dead}{fail}{more}。": "{head}目前 {got} / {all} 部有数据，其中 {withTags} 部抓到标签、{withActresses} 部抓到女优{dead}{fail}{more}。",
    "站方限流（Error 1015），已立即停止。請等網站恢復正常瀏覽後再按補抓續跑，已抓資料保留。": "站方限流（Error 1015），已立即停止。请等网站恢复正常浏览后再按补抓续跑，已抓数据保留。",
    "，{n} 部站方頁面不存在（404）已標記、不再重試": "，{n} 部站方页面不存在（404）已标记、不再重试",
    "，本次失敗 {n} 部（{reasons}；下次補抓會重試）": "，本次失败 {n} 部（{reasons}；下次补抓会重试）",
    "。另有 {n} 位女優名稱未解析，請按「修復女優名」按鈕只修女優頁，不用等標籤補抓完成、不用重抓影片。": "。另有 {n} 位女优名称未解析，请按「修复女优名」按钮只修女优页，不用等标签补抓完成、不用重抓影片。",
    "樣本驗證（新解析 vs 舊存檔）：": "样本验证（新解析 vs 旧存档）：",
    "站方限流，已停止驗證。": "站方限流，已停止验证。",
    "第 {n} 部：新標籤 {tags} 個、女優 {actresses} 位（頁面直接給完整姓名 {named} 位，其餘補抓時解析）；舊存檔標籤 {oldTags} 個": "第 {n} 部：新标签 {tags} 个、女优 {actresses} 位（页面直接给完整姓名 {named} 位，其余补抓时解析）；旧存档标签 {oldTags} 个",
    "第 {n} 部：抓取失敗 {reason}": "第 {n} 部：抓取失败 {reason}",
    "判讀：新標籤每部約 5–25 個＝正確；若仍破百＝解析還沒修好，先別全量重抓，把這段貼到 GitHub Issues。": "判读：新标签每部约 5–25 个＝正确；若仍破百＝解析还没修好，先别全量重抓，把这段贴到 GitHub Issues。",
    "匯入失敗：{reason}。未更動任何本機資料。": "导入失败：{reason}。未更动任何本机数据。",
    "匯入完成：合併 {n} 筆喜愛等級（以番號 slug 對應），資料夾與女優／標籤一併合併。": "导入完成：合并 {n} 笔喜爱等级（以番号 slug 对应），资料夹与女优／标签一并合并。",
    "已同步 {n} 部新收藏": "已同步 {n} 部新收藏",
    "同步了 {n} 部新收藏": "同步了 {n} 部新收藏",
    "同步失敗：{reason}": "同步失败：{reason}",
    "本機 {local} 部，站方 {site} 部，本機多了 {diff} 部，可能是已取消收藏。\n要完整掃描比對、確認後移除嗎？": "本机 {local} 部，站方 {site} 部，本机多了 {diff} 部，可能是已取消收藏。\n要完整扫描比对、确认后移除吗？",
    "沒有新收藏，已是最新": "没有新收藏，已是最新",
    "已同步 {n} 部新收藏到本機清單": "已同步 {n} 部新收藏到本机清单",
    "卡片{n} 解析結果：觀看={views} 愛心={hearts}": "卡片{n} 解析结果：观看={views} 爱心={hearts}",
    "卡片{n} p 元素數={count}": "卡片{n} p 元素数={count}",
    "  p{n} 子元素：[{kids}]": "  p{n} 子元素：[{kids}]",
    "  卡片文字（遮罩）：{text}": "  卡片文字（遮罩）：{text}",
    "（無法推導）": "（无法推导）",
    "本頁卡片：{cards} 張，DOM 直接帶預覽網址：{withPreview} 張": "本页卡片：{cards} 张，DOM 直接带预览网址：{withPreview} 张",
    "封面網址型態（遮罩）：{pattern}": "封面网址型态（遮罩）：{pattern}",
    "（未抓到）": "（未抓到）",
    "推導預覽型態（遮罩）：{pattern}": "推导预览型态（遮罩）：{pattern}",
    "DOM 預覽候選型態：": "DOM 预览候选型态：",
    "（無，預覽可能是 hover 時才由站方 JS 注入；先在原站卡片上停留滑鼠播一次預覽，再按本按鈕）": "（无，预览可能是 hover 时才由站方 JS 注入；先在原站卡片上停留滑鼠播一次预览，再按本按钮）",
    "已快取預覽：{n} 部": "已快取预览：{n} 部",
    "第一次確認：將清除本機資料（收藏快取 {items} 部、喜愛等級 {ratings} 筆、資料夾、女優/標籤資料、隨機佇列）。\nGM 儲存與 localStorage 副本都會清除，自動備份檔案連結一併移除。站方收藏不受影響；未匯出的喜愛等級與手動歸類將無法復原。": "第一次确认：将清除本机数据（收藏快取 {items} 部、喜爱等级 {ratings} 笔、资料夹、女优/标签数据、随机队列）。\nGM 储存与 localStorage 副本都会清除，自动备份档案连结一并移除。站方收藏不受影响；未导出的喜爱等级与手动归类将无法复原。",
    "清除確認字": "清除",
    "第二次確認：這是不可復原的操作。\n請輸入「{word}」後按確定，才會真的刪除。": "第二次确认：这是不可复原的操作。\n请输入「{word}」后按确定，才会真的删除。",
    "localStorage 鏡像寫入失敗（可能配額不足），GM 儲存資料完整。請到工具→儲存診斷查看。": "localStorage 镜像写入失败（可能配额不足），GM 储存数据完整。请到工具→储存诊断查看。",
    "GM 儲存寫入失敗，資料可能未存入。請先匯出 JSON 備份，再到工具→儲存診斷查看。": "GM 储存写入失败，数据可能未存入。请先导出 JSON 备份，再到工具→储存诊断查看。",
    "GM 儲存鏡像寫入失敗，localStorage 資料仍完整。請到工具→儲存診斷查看。": "GM 储存镜像写入失败，localStorage 数据仍完整。请到工具→储存诊断查看。",
    "一天後再提醒": "一天后再提醒",
    "以 GM 為準重新同步鏡像": "以 GM 为准重新同步镜像",
    "修復女優名稱": "修复女优名称",
    "停用自動備份": "停用自动备份",
    "偵測到儲存資料損壞，已用另一份副本修復。建議匯出 JSON 備份確認。": "侦测到储存数据损坏，已用另一份副本修复。建议导出 JSON 备份确认。",
    "偵測到舊版錯誤計數（觀看數幾乎全小於 1,000），自動重新掃描修復中…": "侦测到旧版错误计数（观看数几乎全小于 1,000），自动重新扫描修复中…",
    "儲存歸類": "储存归类",
    "先抓 1 位驗證解析…": "先抓 1 位验证解析…",
    "切換讀取到 GM（第二階段）": "切换读取到 GM（第二阶段）",
    "刪除": "删除",
    "加入資料夾": "加入资料夹",
    "匯入失敗：檔案不是有效的 JSON 備份。": "导入失败：档案不是有效的 JSON 备份。",
    "匯入失敗：檔案超過 20MB，不像本工具的備份檔。": "导入失败：档案超过 20MB，不像本工具的备份档。",
    "匯出 Excel（含圖片）": "导出 Excel（含图片）",
    "匯出圖片包": "导出图片包",
    "取消": "取消",
    "取消（不刪除任何資料）": "取消（不删除任何数据）",
    "取消（保留已修復）": "取消（保留已修复）",
    "取消（保留已抓）": "取消（保留已抓）",
    "同步收藏中…": "同步收藏中…",
    "女優": "女优",
    "女優名稽核": "女优名稽核",
    "完成": "完成",
    "尚無上一部紀錄。": "尚无上一部纪录。",
    "尚無女優資料": "尚无女优数据",
    "尚無本機收藏資料，請先「掃描全部收藏並匯出」。": "尚无本机收藏数据，请先「扫描全部收藏并导出」。",
    "尚無本機清單。": "尚无本机清单。",
    "尚無標籤": "尚无标签",
    "尚無縮圖資料，請先用 1.4.0 重新掃描（會抓縮圖網址）。": "尚无缩图数据，请先用 1.4.0 重新扫描（会抓缩图网址）。",
    "尚無縮圖資料，請先重新掃描。": "尚无缩图数据，请先重新扫描。",
    "尚無資料夾。": "尚无资料夹。",
    "尚無資料夾，先在下方建立。": "尚无资料夹，先在下方建立。",
    "已切換讀取到 GM": "已切换读取到 GM",
    "已取消清除，本機資料未更動。": "已取消清除，本机数据未更动。",
    "已延後儲存遷移，可隨時從工具→儲存診斷開始": "已延后储存迁移，可随时从工具→储存诊断开始",
    "已延後切換，可隨時從工具→儲存診斷開始": "已延后切换，可随时从工具→储存诊断开始",
    "已延後清除，可隨時從工具→儲存診斷開始": "已延后清除，可随时从工具→储存诊断开始",
    "建立": "建立",
    "建立並加入": "建立并加入",
    "恢復 localStorage 鏡像": "恢复 localStorage 镜像",
    "手動歸類": "手动归类",
    "掃描全部收藏": "扫描全部收藏",
    "改名": "改名",
    "新增女優": "新增女优",
    "新增標籤": "新增标签",
    "新資料夾名稱": "新资料夹名称",
    "本機儲存空間不足，資料可能未存入。請先匯出 JSON 備份，再清除瀏覽器網站資料後匯入。": "本机储存空间不足，数据可能未存入。请先导出 JSON 备份，再清除浏览器网站数据后导入。",
    "本機資料已清除。": "本机数据已清除。",
    "標籤": "标签",
    "此瀏覽器不支援指定備份檔案，自動備份會改為下載 JSON 到下載資料夾。": "此浏览器不支援指定备份档案，自动备份会改为下载 JSON 到下载资料夹。",
    "此瀏覽器不支援選資料夾，請改用選檔案或自動下載模式。": "此浏览器不支援选资料夹，请改用选档案或自动下载模式。",
    "沒有可疑或未解析女優的影片需要重抓。": "没有可疑或未解析女优的影片需要重抓。",
    "沒有可隨機播放的收藏。請先掃描全部收藏，或放寬目前篩選範圍。": "没有可随机播放的收藏。请先扫描全部收藏，或放宽目前筛选范围。",
    "注意：喜愛等級只存在這台瀏覽器的本機儲存，清除瀏覽器資料會遺失；JSON 匯出檔就是你的備份，請定期匯出保存。": "注意：喜爱等级只存在这台浏览器的本机储存，清除浏览器数据会遗失；JSON 导出档就是你的备份，请定期导出保存。",
    "洗牌佇列已重置，下次隨機播放會重新洗牌。": "洗牌队列已重置，下次随机播放会重新洗牌。",
    "清除 localStorage 舊副本（第三階段）": "清除 localStorage 旧副本（第三阶段）",
    "準備下載縮圖…": "准备下载缩图…",
    "準備中…": "准备中…",
    "準備掃描…": "准备扫描…",
    "直抓模式第一頁失敗，改用點頁碼模式續跑…": "直抓模式第一页失败，改用点页码模式续跑…",
    "立即匯出 JSON": "立即导出 JSON",
    "立即匯出 JSON 備份": "立即导出 JSON 备份",
    "站方限流中，同步已停止，等恢復後再試": "站方限流中，同步已停止，等恢复后再试",
    "第二次確認：這是不可復原的操作。\\n請輸入「清除」兩個字後按確定，才會真的刪除。": "第二次确认：这是不可复原的操作。\\n请输入「清除」两个字后按确定，才会真的删除。",
    "管理資料夾": "管理资料夹",
    "自動備份寫入失敗，請到工具→備份設定重新授權或切換路徑": "自动备份写入失败，请到工具→备份设定重新授权或切换路径",
    "自動備份已停用": "自动备份已停用",
    "自動備份已啟用": "自动备份已启用",
    "自動備份已啟用，之後有新收藏會自動寫入備份檔": "自动备份已启用，之后有新收藏会自动写入备份档",
    "舊副本已清除": "旧副本已清除",
    "補抓女優／標籤": "补抓女优／标签",
    "補抓未分類女優": "补抓未分类女优",
    "複製並驗證中…": "复制并验证中…",
    "複製報告": "复制报告",
    "計數解析診斷": "计数解析诊断",
    "記得備份收藏資料": "记得备份收藏数据",
    "設定自動備份": "设定自动备份",
    "資料夾版本備份已啟用，保留最近 7 份": "资料夹版本备份已启用，保留最近 7 份",
    "逐頁讀取收藏清單（番號、標題、連結、片長等），每頁自動存 checkpoint 到本機，中斷可續跑。掃描不會新增、刪除或移動你的站方收藏，也不會把資料送出瀏覽器。": "逐页读取收藏清单（番号、标题、连结、片长等），每页自动存 checkpoint 到本机，中断可续跑。扫描不会新增、删除或移动你的站方收藏，也不会把数据送出浏览器。",
    "選資料夾（保留 7 份版本）": "选资料夹（保留 7 份版本）",
    "重抓可疑女優影片": "重抓可疑女优影片",
    "重新複製並驗證": "重新复制并验证",
    "開始雙寫遷移": "开始双写迁移",
    "雙寫已啟用": "双写已启用",
    "預覽格式偵測": "预览格式侦测",
    "預覽網址推導連續失敗，已停用。請回收藏頁按工具列「偵測預覽格式」，把結果貼到 GitHub Issues，我照真實結構修。": "预览网址推导连续失败，已停用。请回收藏页按工具列「侦测预览格式」，把结果贴到 GitHub Issues，我照真实结构修。",
    "驗證並切換中…": "验证并切换中…",
    "驗證並清除中…": "验证并清除中…",
    "點名稱旁的 × 可移除。手動補的女優與標籤，之後補抓/修復不會覆蓋或加回已移除的。": "点名称旁的 × 可移除。手动补的女优与标签，之后补抓/修复不会覆盖或加回已移除的。",
    "隨機抽一部": "随机抽一部",
    "換一批": "换一批",
    "切換備份路徑": "切换备份路径",
    "取消掃描（保留 checkpoint）": "取消扫描（保留 checkpoint）",
    "繼續掃描（補完清單）": "继续扫描（补完清单）",
    "重新掃描": "重新扫描",
    "重新掃描全部": "重新扫描全部",
    "依目前篩選範圍與隨機模式抽一部": "依目前筛选范围与随机模式抽一部",
    "重新洗牌隨機佇列": "重新洗牌随机队列",
    "下載完整 JSON 備份（評級、資料夾、分類）": "下载完整 JSON 备份（评级、资料夹、分类）",
    "改選自動備份要寫入的檔案位置": "改选自动备份要写入的档案位置",
    "停止自動寫入備份檔，提醒仍可保留": "停止自动写入备份档，提醒仍可保留",
    "停止掃描，已抓進度保留可續跑": "停止扫描，已抓进度保留可续跑",
    "從上次進度繼續掃描收藏": "从上次进度继续扫描收藏",
    "從第一頁重新掃描全部收藏": "从第一页重新扫描全部收藏",
    "關閉視窗，不更動資料": "关闭视窗，不更动数据",
    "選一個檔案，之後有新收藏自動寫入 JSON 備份": "选一个档案，之后有新收藏自动写入 JSON 备份",
    "啟用自動備份": "启用自动备份"
  });
  // i18n：日文（ja）
  I18N.ja = {
    "掃描未寫入正式清單：收集 {a} 部，頁面總數 {b} 部，筆數不一致。已保留 checkpoint，既有清單未更動；請確認後重新掃描或續跑。": "スキャンを正式リストに保存しませんでした：収集 {a} 本、ページ総数 {b} 本で件数が一致しません。チェックポイントを保持し、既存リストは変更していません。確認して再スキャンまたは再開してください。",
    "掃描未寫入正式清單：收集 {a} 部，少於既有清單 {b} 部的 80%。已保留 checkpoint，既有清單未更動；請確認後重新掃描或續跑。": "スキャンを正式リストに保存しませんでした：収集 {a} 本で、既存リスト {b} 本の80%未満です。チェックポイントを保持し、既存リストは変更していません。確認して再スキャンまたは再開してください。",
    "站方收藏超過檢查上限（500 頁），檢查未完成，未做任何刪除。": "サイトのお気に入りがチェック上限（500ページ）を超えたため、チェックは完了せず、何も削除していません。",
    "，{f} 張下載失敗（該列縮圖欄留空）": "、{f} 枚ダウンロード失敗（その行のカバー欄は空欄）",
    "1 小時內": "1時間以内",
    "1 星": "★1",
    "1–2 小時": "1〜2時間",
    "2 星": "★2",
    "2–3 小時": "2〜3時間",
    "3 小時以上": "3時間以上",
    "3 星": "★3",
    "2 欄": "2列",
    "3 欄": "3列",
    "4 星": "★4",
    "4 欄": "4列",
    "5 星": "★5",
    "5 欄": "5列",
    "Excel（含圖片）": "Excel（画像付き）",
    "JSON 備份": "JSONバックアップ",
    "依喜愛等級（低→高）": "評価順（低い→高い）",
    "依喜愛等級（高→低）": "評価順（高い→低い）",
    "依女優篩選收藏": "女優でお気に入りを絞り込む",
    "依愛心數（低→高）": "いいね数順（少ない→多い）",
    "依愛心數（高→低）": "いいね数順（多い→少ない）",
    "依星級加權抽選：星級越高越容易被抽到，未評級權重最低": "星評価で重み付け抽選：評価が高いほど選ばれやすく、未評価は最も選ばれにくい",
    "依標題": "タイトル順",
    "依片長（短→長）": "再生時間順（短い→長い）",
    "依片長（長→短）": "再生時間順（長い→短い）",
    "依番號": "品番順",
    "依目前篩選範圍與隨機模式抽一部（快捷鍵 R）": "現在の絞り込み範囲とランダムモードで1本抽選（ショートカット R）",
    "依站方標籤篩選，可多選（AND）": "サイトのタグで絞り込み、複数選択可（AND）",
    "依觀看數（低→高）": "再生回数順（少ない→多い）",
    "依觀看數（高→低）": "再生回数順（多い→少ない）",
    "修復女優名": "女優名を修復",
    "備份設定": "バックアップ設定",
    "儲存診斷": "ストレージ診断",
    "全部女優 ▾": "すべての女優 ▾",
    "全部片長": "すべての再生時間",
    "全部等級": "すべての評価",
    "全部資料夾": "すべてのフォルダ",
    "分類維護": "分類のメンテナンス",
    "到女優頁重新抓取正確全名，修掉截斷或誤抓的名字": "女優ページから正しいフルネームを再取得し、途切れた名前や誤取得した名前を修正",
    "匯入": "インポート",
    "匯入 JSON": "JSONをインポート",
    "匯入／匯出 ▾": "インポート／エクスポート ▾",
    "匯出": "エクスポート",
    "匯出 Excel/CSV/JSON/TXT/圖片包，或匯入 JSON 備份": "Excel/CSV/JSON/TXT/カバー画像ZIPをエクスポート、またはJSONバックアップをインポート",
    "原始收藏順序": "元のお気に入り順",
    "只看多人共演（2 位以上）": "複数出演のみ（2人以上）",
    "只補抓還沒有女優／標籤資料的收藏，不重抓已有的": "女優／タグ情報がないお気に入りだけを追加取得し、既存分は再取得しない",
    "合併 JSON 備份的評級、資料夾與分類資料": "JSONバックアップの評価・フォルダ・分類情報を統合",
    "同時擁有全部勾選標籤（AND）": "チェックしたタグをすべて持つ（AND）",
    "圖片包 ZIP": "カバー画像ZIP",
    "在收藏內搜尋番號或標題…": "お気に入り内で品番・タイトルを検索…",
    "女優稽核": "女優監査",
    "完整備份：收藏、評級、資料夾與分類，可匯入還原": "完全バックアップ：お気に入り・評価・フォルダ・分類、インポートで復元可",
    "完整掃描站方收藏，列出已取消收藏但本機還留著的，確認後才移除": "サイトのお気に入りをすべてスキャンし、お気に入り解除済みでローカルに残っているものを一覧表示。確認後にのみ削除",
    "工具 ▾": "ツール ▾",
    "已評級": "評価済み",
    "建立、改名、刪除資料夾，把收藏分類歸檔": "フォルダを作成・名前変更・削除し、お気に入りを分類して整理",
    "我的收藏": "マイお気に入り",
    "把全部封面縮圖打包下載": "すべてのカバー画像サムネイルをまとめてダウンロード",
    "把目前範圍洗牌排隊，依序播完一輪才重洗，不會短期重複": "現在の範囲をシャッフルしてキューに入れ、一巡再生してから再シャッフル。短期間の重複なし",
    "抽 3 部重新解析女優／標籤，跟本機存檔比對是否一致": "3本を抽出して女優／タグを再解析し、ローカルの保存データと一致するか照合",
    "搜尋女優…": "女優を検索…",
    "搜尋標籤…": "タグを検索…",
    "收藏管理": "お気に入り管理",
    "未分類／未抓取": "未分類／未取得",
    "未評級": "未評価",
    "查看 localStorage 與 GM 儲存各鍵大小、一致狀態與遷移階段": "localStorageとGMストレージの各キーのサイズ・一致状態・移行段階を確認",
    "標籤（全部）▾": "タグ（すべて）▾",
    "檢查取消收藏": "お気に入り解除をチェック",
    "檢查同名不同人、缺名、疑似錯誤 ID 等分類問題": "同名の別人・名前欠落・誤りの疑いがあるIDなどの分類問題をチェック",
    "每列卡片數（2／3／4／5 欄）": "1行あたりのカード数（2／3／4／5列）",
    "每列卡片數（2／3 欄）": "1行あたりのカード数（2／3列）",
    "每次從目前範圍完全隨機抽一部，可能連續抽到同一部": "毎回現在の範囲から完全ランダムに1本抽選。同じものが連続する場合あり",
    "每部嵌封面縮圖的 Excel，檔案較大": "各作品にカバー画像サムネイルを埋め込んだExcel。ファイルサイズ大きめ",
    "清空洗牌佇列，下次隨機重新洗牌": "シャッフルキューを空にし、次回ランダム時に再シャッフル",
    "清除": "クリア",
    "番號與標題的純文字清單": "品番とタイトルのプレーンテキスト一覧",
    "管理資料夾": "フォルダを管理",
    "系統": "システム",
    "純資料 Excel，不含圖片": "データのみのExcel、画像なし",
    "自動備份檔案／資料夾、提醒開關與上次備份時間": "自動バックアップのファイル／フォルダ、リマインダーのオン・オフ、前回のバックアップ時刻",
    "表格格式，適合自己再加工分析": "表形式。自分で加工・分析するのに最適",
    "補抓未分類": "未分類を追加取得",
    "補抓標籤": "タグを追加取得",
    "資料夾、分類維護、備份與儲存診斷": "フォルダ・分類のメンテナンス・バックアップ・ストレージ診断",
    "載入更多": "もっと読み込む",
    "逐部抓站方女優與標籤補齊分類資料（單線慢速，約 2 秒一部）": "サイトから女優とタグを1本ずつ取得して分類情報を補完（シングルスレッドで低速、約2秒／本）",
    "重洗佇列": "キューを再シャッフル",
    "關閉": "閉じる",
    "關閉新介面，篩選狀態會保存（Esc）": "新しい画面を閉じる。絞り込み状態は保存される（Esc）",
    "隨機播放模式，選項各有說明": "ランダム再生モード。各選択肢に説明あり",
    "隨機播放（目前範圍）": "ランダム再生（現在の範囲）",
    "隨機：洗牌佇列": "ランダム：シャッフルキュー",
    "隨機：等級加權": "ランダム：評価で重み付け",
    "隨機：純隨機": "ランダム：完全ランダム",
    "驗證解析（3部）": "解析を検証（3本）",
    "介面語言": "表示言語",
    "跟隨系統": "システムに従う",
    "掃描全部收藏並匯出": "お気に入りをすべてスキャンしてエクスポート",
    "開啟新介面": "新しい画面を開く",
    "同步收藏": "お気に入りを同期",
    "隨機播放": "ランダム再生",
    "更多工具": "その他のツール",
    "更多工具 ▾": "その他のツール ▾",
    "收藏增強": "お気に入り拡張",
    "尚未掃描": "まだスキャンしていない",
    "回到收藏介面": "お気に入り画面に戻る",
    "下一部隨機": "次のランダム再生",
    "上一部": "前の作品",
    "收藏隨機播放": "お気に入りランダム再生",
    "播完自動下一部隨機（best-effort）": "再生終了後に自動で次のランダム作品へ（best-effort）",
    "複製番號": "品番をコピー",
    "已複製": "コピー済み",
    "新分頁": "新しいタブ",
    "編輯歸類": "分類を編集",
    "資料夾": "フォルダ",
    "觀看": "再生回数",
    "愛心": "いいね",
    "全部女優": "すべての女優",
    "女優：未分類 ▾": "女優：未分類 ▾",
    "標籤：未抓取 ▾": "タグ：未取得 ▾",
    "工具": "ツール",
    "匯入／匯出": "インポート／エクスポート",
    "目前篩選範圍沒有收藏，請放寬搜尋或篩選條件。": "現在の絞り込み範囲にお気に入りがない。検索や絞り込み条件を緩める。",
    "尚無本機收藏資料。\n請用右上「匯入／匯出 → 匯入 JSON」還原備份，或關閉新介面後按「掃描全部收藏並匯出」。": "ローカルにお気に入りデータがまだない。\n右上の「インポート／エクスポート → JSONをインポート」からバックアップを復元するか、新しい画面を閉じて「お気に入りをすべてスキャンしてエクスポート」を押す。",
    "目前範圍 {a} / 全部 {b} 部": "現在の範囲 {a} / 全体 {b} 本",
    "已評級 {n} 部": "評価済み {n} 本",
    "（平均 {n} 星）": "（平均 ★{n}）",
    "總片長約 {n} 小時": "総再生時間 約{n}時間",
    "標籤已抓 {a} / {b} 部": "タグ取得済み {a} / {b} 本",
    "；洗牌佇列剩餘 {a} / {b}": "；シャッフルキュー残り {a} / {b}",
    "；有 {n} 部缺封面": "；カバー画像なし {n} 本",
    "；觀看/愛心數為舊解析值，請重新整理收藏頁觸發自動修復掃描": "；再生回数/いいね数は古い解析値。お気に入りページを再読み込みして自動修復スキャンを実行",
    "。喜愛等級只存在本機瀏覽器，請定期匯出 JSON 備份；點卡片前往站方播放頁。": "。評価はこのブラウザ内にのみ保存されるため、定期的にJSONバックアップをエクスポートすること；カードをクリックするとサイトの再生ページへ移動。",
    "載入更多（已顯示 {a} / {b}）": "もっと読み込む（表示中 {a} / {b}）",
    "本機已存 {n} 部": "ローカル保存済み {n} 本",
    "（未掃完）": "（スキャン未完了）",
    "診斷計數": "カウント診断",
    "偵測預覽格式": "プレビュー形式を検出",
    "清除本機資料": "ローカルデータを削除",
    "檢查本頁卡片觀看／愛心數解析是否正確（回報問題用）": "このページのカードの再生回数／いいね数の解析が正しいか確認（問題報告用）",
    "檢查本頁封面 hover 預覽網址格式（回報問題用）": "このページのカバー画像hoverプレビューURL形式を確認（問題報告用）",
    "刪除本機收藏快取、評級與分類（雙重確認，站方收藏不受影響）": "ローカルのお気に入りキャッシュ・評価・分類を削除（二重確認あり、サイトのお気に入りには影響なし）",
    "逐頁掃描全部收藏存到本機，完成後可匯出": "お気に入りをページごとにすべてスキャンしてローカルに保存。完了後にエクスポート可",
    "開啟收藏整理介面：搜尋、篩選、評級、分類": "お気に入り整理画面を開く：検索・絞り込み・評価・分類",
    "同步站方新收藏；若本機比站方多，會提示檢查取消收藏": "サイトの新しいお気に入りを同期；ローカルの方が多い場合はお気に入り解除のチェックを促す",
    "從本機收藏隨機抽一部播放": "ローカルのお気に入りからランダムに1本選んで再生",
    "站方頁面診斷與清除本機資料": "サイトページの診断とローカルデータの削除",
    "開啟收藏整理介面": "お気に入り整理画面を開く",
    "依隨機模式與目前範圍抽下一部（快捷鍵 N）": "ランダムモードと現在の範囲で次の1本を抽選（ショートカット N）",
    "回到隨機播放歷史的上一部（快捷鍵 P）": "ランダム再生履歴の前の作品に戻る（ショートカット P）",
    "手動補／刪這部的女優名與標籤": "この作品の女優名とタグを手動で追加／削除",
    "關閉新介面，篩選狀態會保存": "新しい画面を閉じる。絞り込み状態は保存される",
    "女優：{name} ▾": "女優：{name} ▾",
    "・多人共演": "・複数出演",
    "（依女優篩選）": "（女優で絞り込み）",
    "標籤：{name} ▾": "タグ：{name} ▾",
    "已選標籤：{name}": "選択中のタグ：{name}",
    "{name} 等 {n} 個": "{name} ほか{n}件",
    "{n} 星（再點一次取消評級）": "★{n}（もう一度クリックで評価を解除）",
    "📁 {name}（{n}）": "📁 {name}（{n}）",
    "番號": "品番",
    "標題": "タイトル",
    "連結": "リンク",
    "片長": "再生時間",
    "觀看數": "再生回数",
    "愛心數": "いいね数",
    "喜愛等級": "評価",
    "縮圖": "サムネイル",
    "縮圖連結": "サムネイルリンク",
    "開啟": "開く",
    "圖片": "画像",
    "收藏": "お気に入り",
    "未解析女優": "未解析の女優",
    "{name}（名稱未解析）": "{name}（名前未解析）",
    "未解析女優（{id}）": "未解析の女優（{id}）",
    "檔案內容不是有效的備份物件": "ファイル内容が有効なバックアップオブジェクトではない",
    "items 欄位格式錯誤": "itemsフィールドの形式が不正",
    "items 筆數異常（超過 20,000）": "items件数が異常（20,000件超）",
    "items 第 {n} 筆 slug 格式錯誤": "items {n}件目のslug形式が不正",
    "items 第 {n} 筆 url 不是站方影片網址": "items {n}件目のurlがサイトの動画URLではない",
    "items 第 {n} 筆縮圖網址不是站方 CDN": "items {n}件目のサムネイルURLがサイトのCDNではない",
    "items 第 {n} 筆標題格式錯誤": "items {n}件目のタイトル形式が不正",
    "ratings 欄位格式錯誤": "ratings フィールドの形式エラー",
    "folders 欄位格式錯誤": "folders フィールドの形式エラー",
    "meta 欄位格式錯誤": "meta フィールドの形式エラー",
    "檔案裡沒有可匯入的資料（items/ratings/folders/meta 皆缺）": "ファイルにインポート可能なデータがありません（items/ratings/folders/meta がすべて欠落）",
    "一致": "一致",
    "兩邊皆無": "両方に無し",
    "僅 localStorage": "localStorage のみ",
    "僅 GM": "GM のみ",
    "不一致": "不一致",
    "儲存階段：{phase}": "ストレージ段階：{phase}",
    "尚未遷移（僅 localStorage）": "未移行（localStorage のみ）",
    "雙寫中（讀 localStorage，鏡像 GM）": "二重書き込み中（localStorage を読み取り、GM へミラーリング）",
    "僅 GM 儲存（localStorage 舊副本已清除）": "GM ストレージのみ（localStorage の旧コピーは削除済み）",
    "雙寫中（讀 GM 儲存，鏡像 localStorage）": "二重書き込み中（GM ストレージを読み取り、localStorage へミラーリング）",
    "GM 儲存：{state}": "GM ストレージ：{state}",
    "可用": "利用可能",
    "不可用（退回 localStorage）": "利用不可（localStorage にフォールバック）",
    "收藏 {a} 部 · 評級 {b} 筆": "お気に入り {a} 件 · 評価 {b} 件",
    "localStorage 合計 {a} bytes · GM 合計 {b} bytes": "localStorage 合計 {a} bytes · GM 合計 {b} bytes",
    "僅 GM（預期）": "GM のみ（想定どおり）",
    "{key}：{label}（local {a} / GM {b} bytes{hash}）": "{key}：{label}（local {a} / GM {b} bytes{hash}）",
    "GM 另有未登記鍵 {n} 個：{keys}": "GM に未登録キー {n} 件：{keys}",
    "驗證通過：{n} 個鍵兩邊一致": "検証成功：{n} 件のキーが両方で一致",
    "驗證未通過，localStorage 資料未更動": "検証失敗、localStorage のデータは変更されていません",
    "同步未通過，GM 資料未更動": "同期失敗、GM のデータは変更されていません",
    "localStorage 鏡像已恢復並驗證一致": "localStorage ミラーを復元し、一致を検証済み",
    "恢復未通過，GM 資料未更動": "復元失敗、GM のデータは変更されていません",
    "儲存雙寫遷移（第一階段）": "ストレージ二重書き込み移行（第1段階）",
    "目前 {n} 部收藏與評級、資料夾、分類資料存在 localStorage（約 5MB 上限，站方腳本也讀得到）。這一階段只把資料<b>複製一份</b>到 Tampermonkey 儲存並逐鍵驗證，之後每次寫入兩邊同步；讀取仍用 localStorage，行為不變，裝回舊版即可回滾，不會遺失資料。": "現在、お気に入り {n} 件と評価・フォルダ・分類データは localStorage（上限約5MB、サイトのスクリプトからも読み取り可能）に保存されています。この段階ではデータを Tampermonkey ストレージへ<b>コピー</b>し、キーごとに検証するだけです。その後は書き込みのたびに両方へ同期し、読み取りは引き続き localStorage を使用します。動作は変わらず、旧バージョンに戻せばロールバックでき、データは失われません。",
    "開始前請先匯出 JSON 備份並確認檔案已存好。": "開始前に JSON バックアップをエクスポートし、ファイルが保存されていることを確認してください。",
    "1. 匯出 JSON 備份": "1. JSON バックアップをエクスポート",
    "2. 備份已存好，開始複製並驗證": "2. バックアップ保存済み、コピーと検証を開始",
    "稍後再說": "後で",
    "驗證通過：{a} 個鍵兩邊完全一致，{b} 個鍵兩邊皆無；合計 {bytes} bytes 已複製到 GM 儲存。收藏 {items} 部、評級 {ratings} 筆。之後寫入會雙寫，讀取仍以 localStorage 為準。": "検証成功：{a} 件のキーが両方で完全に一致、{b} 件のキーは両方に無し。合計 {bytes} bytes を GM ストレージへコピー済み。お気に入り {items} 件、評価 {ratings} 件。今後の書き込みは両方へ行い、読み取りは引き続き localStorage を基準とします。",
    "驗證未通過（{reason}），已維持僅 localStorage，資料未更動。請先確認 JSON 備份，再到工具→儲存診斷查看各鍵狀態。": "検証失敗（{reason}）。localStorage のみの状態を維持し、データは変更されていません。JSON バックアップを確認し、ツール→ストレージ診断で各キーの状態を確認してください。",
    "兩邊不一致": "両方が不一致",
    "儲存遷移（第二階段：切換讀取）": "ストレージ移行（第2段階：読み取り切り替え）",
    "雙寫已驗證通過。目前 {n} 部收藏讀取自 localStorage。這一階段把讀取來源切到 Tampermonkey 儲存（站方腳本讀不到、容量大得多），localStorage 繼續同步鏡像；切換前會重新複製並逐鍵驗證，不一致就不切換、維持現況。": "二重書き込みの検証に成功しました。現在、お気に入り {n} 件は localStorage から読み取っています。この段階では読み取り元を Tampermonkey ストレージ（サイトのスクリプトからは読み取れず、容量もはるかに大きい）に切り替え、localStorage へのミラーリングは継続します。切り替え前に再コピーしてキーごとに検証し、不一致があれば切り替えず現状を維持します。",
    "2. 備份已存好，驗證並切換讀取": "2. バックアップ保存済み、検証して読み取りを切り替え",
    "切換完成：{a} 個鍵兩邊完全一致，{b} 個鍵兩邊皆無；收藏 {items} 部、評級 {ratings} 筆。之後讀取以 GM 儲存為準，localStorage 繼續鏡像。": "切り替え完了：{a} 件のキーが両方で完全に一致、{b} 件のキーは両方に無し。お気に入り {items} 件、評価 {ratings} 件。今後の読み取りは GM ストレージを基準とし、localStorage へのミラーリングは継続します。",
    "驗證未通過（{reason}），已維持讀取 localStorage，資料未更動。請到工具→儲存診斷查看各鍵狀態。": "検証失敗（{reason}）。localStorage の読み取りを維持し、データは変更されていません。ツール→ストレージ診断で各キーの状態を確認してください。",
    "儲存遷移（第三階段：清除舊副本）": "ストレージ移行（第3段階：旧コピー削除）",
    "目前 {n} 部收藏讀取自 GM 儲存，localStorage 還留著一份鏡像副本。這一階段驗證兩邊一致後刪除 localStorage 舊副本，之後只寫 GM：站方腳本讀不到、也不再受約 5MB 配額限制。": "現在、お気に入り {n} 件は GM ストレージから読み取っており、localStorage にはミラーコピーが残っています。この段階では両方の一致を検証した後、localStorage の旧コピーを削除します。今後は GM のみに書き込みます。サイトのスクリプトからは読み取れず、約5MBの容量制限も受けなくなります。",
    "注意：裝回 v1.26.0 仍可讀 GM 並自動重建鏡像；裝回 v1.25.0 以下會看到空資料，需匯入 JSON 備份還原。儲存診斷裡也可隨時「恢復 localStorage 鏡像」。": "注意：v1.26.0 に戻しても GM を読み取り、ミラーを自動で再構築できます。v1.25.0 以前に戻すと空のデータが表示され、JSON バックアップのインポートによる復元が必要です。ストレージ診断からいつでも「localStorage ミラーを復元」できます。",
    "2. 備份已存好，驗證並清除舊副本": "2. バックアップ保存済み、検証して旧コピーを削除",
    "清除完成：localStorage 釋出 {bytes} bytes，GM 儲存內容驗證未變；收藏 {items} 部、評級 {ratings} 筆。之後只寫 GM 儲存。": "削除完了：localStorage の {bytes} bytes を解放し、GM ストレージの内容が変わっていないことを検証済み。お気に入り {items} 件、評価 {ratings} 件。今後は GM ストレージのみに書き込みます。",
    "未完成（{reason}），已維持雙寫鏡像，資料未更動。請到工具→儲存診斷查看各鍵狀態。": "未完了（{reason}）。二重書き込みミラーを維持し、データは変更されていません。ツール→ストレージ診断で各キーの状態を確認してください。",
    "驗證不一致": "検証不一致",
    "評級有變更": "評価に変更あり",
    "資料夾有變更": "フォルダに変更あり",
    "手動歸類有變更": "手動分類に変更あり",
    "已移除取消收藏，資料有變更尚未備份": "お気に入り解除分を削除済み。変更はまだバックアップされていません",
    "資料有變更尚未備份": "変更はまだバックアップされていません",
    "指定備份檔案失敗（{reason}）。\n\n改用自動下載模式嗎？之後有新收藏會自動下載 JSON 到下載資料夾。": "バックアップファイルの指定に失敗しました（{reason}）。\n\n自動ダウンロードモードに切り替えますか？今後、新しいお気に入りが追加されると JSON がダウンロードフォルダへ自動ダウンロードされます。",
    "設定資料夾備份失敗：{reason}": "フォルダバックアップの設定に失敗：{reason}",
    "已自動備份收藏資料（{n} 部）": "お気に入りデータを自動バックアップしました（{n} 件）",
    "收藏資料有變更": "お気に入りデータに変更あり",
    "{reason}，目前本機有 {n} 部收藏{last}。評級、資料夾與手動歸類只存在這台瀏覽器，清除網站資料就會遺失。": "{reason}。現在ローカルにお気に入り {n} 件{last}。評価・フォルダ・手動分類はこのブラウザ内にのみ保存され、サイトデータを削除すると失われます。",
    "，上次備份是 {time}": "、前回のバックアップは {time}",
    "，還沒有備份紀錄": "、まだバックアップ記録なし",
    "目前收藏 {n} 部；{last}": "現在のお気に入り {n} 件；{last}",
    "上次備份 {time}{dirty}": "前回のバックアップ {time}{dirty}",
    "（之後有變更，尚未備份）": "（その後変更あり、未バックアップ）",
    "（已是最新）": "（最新）",
    "尚無備份紀錄": "バックアップ記録なし",
    "自動備份：{state}；變更提醒：{remind}": "自動バックアップ：{state}；変更リマインダー：{remind}",
    "已啟用（{name}）": "有効（{name}）",
    "自動下載到下載資料夾": "ダウンロードフォルダへ自動ダウンロード",
    "（保留最近 7 份）": "（直近7件を保持）",
    "未啟用": "無効",
    "提醒開啟": "オン",
    "提醒關閉": "オフ",
    "切換備份檔案": "バックアップファイルを変更",
    "啟用自動備份（選檔案）": "自動バックアップを有効化（ファイルを選択）",
    "關閉變更提醒": "変更リマインダーをオフ",
    "開啟變更提醒": "変更リマインダーをオン",
    "將下載 {n} 張縮圖打包成 ZIP（估計約 {mb}MB），需要幾分鐘，期間不要關閉這個分頁。繼續？": "サムネイル {n} 枚をダウンロードして ZIP にまとめます（推定約 {mb}MB）。数分かかるため、その間このタブを閉じないでください。続けますか？",
    "圖片過小，可能是佔位圖": "画像が小さすぎます。プレースホルダー画像の可能性があります",
    "下載縮圖中：{a} / {b}（失敗 {f} 張）…": "サムネイルをダウンロード中：{a} / {b}（失敗 {f} 枚）…",
    "打包 ZIP 中（{n} 張圖片）…": "ZIP にまとめています（画像 {n} 枚）…",
    "下載失敗（可手動補抓）：": "ダウンロード失敗（手動で再取得可能）：",
    "圖片清單.txt": "画像リスト.txt",
    "完成：{n} 張圖片已打包下載{fail}。": "完了：画像 {n} 枚をまとめてダウンロードしました{fail}。",
    "，{f} 張失敗（清單在 ZIP 內的{file}）": "、{f} 枚失敗（リストは ZIP 内の {file}）",
    "，無失敗": "、失敗なし",
    "將下載 {n} 張縮圖、縮小後嵌入 Excel 檔案實體（估計檔案約 {mb}MB），需要幾分鐘，期間不要關閉分頁。繼續？": "サムネイル {n} 枚をダウンロードし、縮小して Excel ファイル本体に埋め込みます（推定ファイルサイズ約 {mb}MB）。数分かかるため、その間タブを閉じないでください。続けますか？",
    "圖片過小": "画像が小さすぎます",
    "下載並縮小縮圖中：{a} / {b}（失敗 {f} 張）…": "サムネイルをダウンロード・縮小中：{a} / {b}（失敗 {f} 枚）…",
    "打包 Excel 中（嵌入 {n} 張圖片）…": "Excel にまとめています（画像 {n} 枚を埋め込み）…",
    "完成：Excel 已下載，嵌入 {n} 張封面{fail}。檔案約 {mb}MB，開啟時載入較久屬正常。": "完了：Excel をダウンロードし、カバー画像 {n} 枚を埋め込みました{fail}。ファイルサイズは約 {mb}MB で、開く際の読み込みに時間がかかるのは正常です。",
    "，{f} 張下載失敗（該列縮圖欄保留公式）": "、{f} 枚のダウンロード失敗（該当行のサムネイル欄には数式を保持）",
    "匯出 ▾": "エクスポート ▾",
    "Excel（XLSX）": "Excel（XLSX）",
    "JSON（完整備份）": "JSON（完全バックアップ）",
    "觀看/愛心數未抓到。": "再生回数/いいね数を取得できませんでした。",
    "觀看數範圍 {a}–{b}，愛心數範圍 {c}。": "再生回数の範囲 {a}–{b}、いいね数の範囲 {c}。",
    "未抓到": "取得できず",
    "警告：觀看數仍幾乎全小於 1,000，解析未生效，請截圖此訊息回報。": "警告：再生回数が依然ほぼすべて1,000未満です。解析が機能していないため、このメッセージをスクリーンショットして報告してください。",
    "HTTP {status}（站方限流，已停止抓取，請等恢復後再試）": "HTTP {status}（サイトのレート制限のため取得を停止しました。回復後に再試行してください）",
    "HTTP 401（可能登入逾時，請重新整理確認仍登入）": "HTTP 401（ログイン期限切れの可能性があります。再読み込みしてログイン状態を確認してください）",
    "站方限流（Error 1015），已停止抓取，請等恢復後再試": "サイトのレート制限（Error 1015）のため取得を停止しました。回復後に再試行してください",
    "回應中解析不到收藏卡片": "レスポンスからお気に入りカードを解析できません",
    "抓取失敗": "取得失敗",
    "警告：本機儲存寫入失敗（可能是 localStorage 配額不足）。已收集 {n} 筆仍在記憶體中，請先匯出 JSON 保存。": "警告：ローカルストレージへの書き込みに失敗しました（localStorage の容量不足の可能性）。収集済み {n} 件はメモリ内に残っているため、先に JSON をエクスポートして保存してください。",
    "警告：本機儲存寫入失敗（可能是 localStorage 配額不足）。已收集 {n} 筆仍在記憶體中，請先匯出 JSON 保存，再考慮清除其他站台資料。": "警告：ローカルストレージへの書き込みに失敗しました（localStorage の容量不足の可能性）。収集済み {n} 件はメモリ内に残っているため、先に JSON をエクスポートして保存し、他のサイトのデータ削除も検討してください。",
    "直抓掃描中：第 {page} / {pages} 頁，已收集 {a} / {b} 部…": "直接スキャン中：{page} / {pages} ページ目、{a} / {b} 件を収集済み…",
    "直抓掃描中：第 {page} 頁，已收集 {a} 部（頁面未顯示總數）…": "直接スキャン中：{page} ページ目、{a} 件を収集済み（ページに総数が表示されていません）…",
    "第 {page} 頁回應與上一頁相同，站方可能忽略頁碼參數或節流中": "{page} ページ目のレスポンスが前ページと同じです。サイトがページ番号パラメータを無視しているか、制限中の可能性があります",
    "掃描完成：收集 {a} 部，與頁面顯示總數 {b} 相符。": "スキャン完了：{a} 件を収集し、ページ表示の総数 {b} 件と一致しました。",
    "掃描完成但筆數不一致：收集 {a} 部，頁面顯示總數 {b}（差 {diff} 部）。可能原因：掃描期間收藏有增減、重複 slug 去重。建議先匯出 JSON，再重新掃描一次對照。": "スキャン完了、ただし件数が不一致：収集 {a} 件、ページ表示の総数 {b} 件（差 {diff} 件）。考えられる原因：スキャン中のお気に入りの増減、重複 slug の除外。先に JSON をエクスポートし、もう一度スキャンして比較することをおすすめします。",
    "掃描完成：收集 {a} 部（頁面未偵測到總數，無法核對完整性）。": "スキャン完了：{a} 件を収集（ページで総数を検出できず、完全性を確認できません）。",
    "封面已抓到 {a} / {b} 張。": "カバー画像を {a} / {b} 枚取得済み。",
    "已取消掃描，checkpoint 保留 {a} 部（下次可從第 {page} 頁續跑）。": "スキャンをキャンセルしました。チェックポイント に {a} 件を保持（次回は {page} ページ目から再開可能）。",
    "掃描已停止：{reason}": "スキャン停止：{reason}",
    "站方拒絕請求": "サイトがリクエストを拒否",
    "請等站方恢復或重新整理確認登入後再掃描。既有清單未更動。": "サイトの回復を待つか、再読み込みしてログインを確認してから再度スキャンしてください。既存リストは変更されていません。",
    "直抓掃描停在第 {page} 頁，checkpoint 已保留 {a} 部。": "直接スキャンは {page} ページ目で停止し、チェックポイント に {a} 件を保持しました。",
    "錯誤：{reason}。重新整理收藏頁確認仍登入後，可按「繼續掃描」從 checkpoint 續跑。": "エラー：{reason}。お気に入りページを再読み込みしてログインを確認した後、「スキャンを続ける」で チェックポイント から再開できます。",
    "掃描中：第 {page} / {pages} 頁，已收集 {a} / {b} 部…": "スキャン中：{page} / {pages} ページ目、{a} / {b} 件を収集済み…",
    "掃描中：第 {page} 頁，已收集 {a} 部（頁面未顯示總數）…": "スキャン中：{page} ページ目、{a} 件を収集済み（ページに総数が表示されていません）…",
    "續跑停在前往第 {target} 頁途中（目前第 {page} 頁），checkpoint 已保留 {a} 部。": "再開は {target} ページ目への移動途中で停止しました（現在 {page} ページ目）。チェックポイント に {a} 件を保持しました。",
    "前往第 {page} 頁失敗（原因：{reason}，嘗試 {n} 次）。重新整理收藏頁確認仍登入後，可再按「繼續掃描」。": "{page} ページ目への移動に失敗（理由：{reason}、{n} 回試行）。お気に入りページを再読み込みしてログインを確認した後、再度「スキャンを続ける」を押してください。",
    "第 {page} 頁未解析到任何收藏卡片，已停止並保留 checkpoint。": "{page} ページ目でお気に入りカードを1件も解析できなかったため、停止して チェックポイント を保持しました。",
    "頁面中找不到 href 符合 /videos/{slug}/ 的連結。可能是尚未登入、版面改版，或卡片連結型態改變。": "ページ内に href が /videos/{slug}/ に一致するリンクが見つかりません。未ログイン、レイアウト変更、またはカードリンク形式の変更が考えられます。",
    "掃描停在第 {page} 頁：找不到第 {next} 頁的頁碼元素，checkpoint 已保留，可稍後續跑。": "スキャンは {page} ページ目で停止：{next} ページ目のページ番号要素が見つかりません。チェックポイント を保持したため、後で再開できます。",
    "預期總頁數 {pages}，但頁面上找不到下一頁頁碼。": "総ページ数は {pages} のはずですが、ページ内に次ページのページ番号が見つかりません。",
    "掃描停在第 {page} → {next} 頁：點擊頁碼後逾時未偵測到清單更換，checkpoint 已保留 {a} 部。": "スキャンは {page} → {next} ページ目で停止：ページ番号クリック後、リストの切り替わりを検出できずタイムアウトしました。チェックポイント に {a} 件を保持しました。",
    "已嘗試 {n} 次（原因：{reason}）。可能原因：站方 AJAX 載入較慢或節流、登入逾時。重新整理收藏頁確認仍登入後，可按「繼續掃描」從 checkpoint 續跑，不會重抓已收集的頁。": "{n} 回試行しました（理由：{reason}）。考えられる原因：サイトの AJAX 読み込みの遅延または制限、ログイン期限切れ。お気に入りページを再読み込みしてログインを確認した後、「スキャンを続ける」で チェックポイント から再開できます。収集済みページは再取得しません。",
    "掃描完成但筆數不一致：收集 {a} 部，頁面顯示總數 {b}（差 {diff} 部）。可能原因：掃描期間收藏有增減、重複 slug 去重、或個別卡片連結型態不同。建議先匯出 JSON，再重新掃描一次對照。": "スキャン完了、ただし件数が不一致：収集 {a} 件、ページ表示の総数 {b} 件（差 {diff} 件）。考えられる原因：スキャン中のお気に入りの増減、重複 slug の除外、または一部のカードリンク形式の違い。先に JSON をエクスポートし、もう一度スキャンして比較することをおすすめします。",
    "掃描完成：收集 {a} 部（頁面未偵測到總數，無法核對完整性；以「無下一頁」作為結束依據）。": "スキャン完了：{a} 件を収集（ページで総数を検出できず完全性を確認できません。「次ページなし」を終了条件としました）。",
    "掃描發生未預期錯誤，已保留 checkpoint。": "スキャンで予期しないエラーが発生しました。チェックポイント を保持しました。",
    "錯誤訊息：{reason}": "エラーメッセージ：{reason}",
    "(不可點擊?)": "(クリック不可?)",
    "診斷資訊（回報問題時請截圖這一段）\n停留頁碼：第 {page} 頁\n頁面上找到的頁碼元素：{found}\n說明：{note}": "診断情報（問題報告時はこの部分をスクリーンショットしてください）\n停止ページ：{page} ページ目\nページ内で見つかったページ番号要素：{found}\n説明：{note}",
    "（無）": "（なし）",
    "尚無本機清單，請先「掃描全部收藏並匯出」": "ローカルリストがまだありません。先に「すべてのお気に入りをスキャンしてエクスポート」を実行してください",
    "新收藏超過同步上限（500 頁），請改用重新掃描全部": "新しいお気に入りが同期上限（500ページ）を超えています。すべて再スキャンしてください",
    "將完整掃描站方收藏（約 {pages} 頁、單線保守抓取約 {min} 分鐘），比對出已取消收藏但本機還留著的影片。\n掃描完成後會先列清單讓你確認，不會自動刪除。開始？": "サイトのお気に入りを完全にスキャンし（約 {pages} ページ、単一スレッドで慎重に取得して約 {min} 分）、お気に入り解除済みだがローカルに残っている動画を照合します。\nスキャン完了後、まずリストを表示して確認を求めます。自動削除はしません。開始しますか？",
    "已取消，未做任何刪除。": "キャンセルしました。何も削除していません。",
    "掃描中：第 {page} 頁，已確認站方 {n} 部…": "スキャン中：{page} ページ目、サイトで {n} 件を確認済み…",
    "檢查未完成：{reason}": "チェック未完了：{reason}",
    "檢查完成：站方 {a} 部，本機 {b} 部，沒有已取消收藏的殘留。": "チェック完了：サイト {a} 件、ローカル {b} 件。お気に入り解除済みの残りはありません。",
    "站方 {a} 部，本機 {b} 部。\n以下 {n} 部已不在站方收藏中：\n{list}{more}\n\n從本機清單移除這 {n} 部？（評級與女優/標籤資料保留，之後重新收藏會自動接回）": "サイト {a} 件、ローカル {b} 件。\n以下の {n} 件はサイトのお気に入りに含まれていません：\n{list}{more}\n\nこの {n} 件をローカルリストから削除しますか？（評価と女優/タグデータは保持され、再度お気に入りに追加すると自動で再接続されます）",
    "…等共 {n} 部": "…など計 {n} 件",
    "已移除 {a} 部，本機清單剩 {b} 部。": "{a} 件を削除しました。ローカルリストには {b} 件残っています。",
    "找到未完成的掃描：已收集 {a} 部，下次從第 {page} 頁續跑。要續跑還是重新掃描？": "未完了のスキャンが見つかりました：{a} 件収集済み、次回は {page} ページ目から再開します。再開しますか、それとも最初からスキャンしますか？",
    "已有完整清單 {a} 部。重新掃描期間不會覆蓋它，掃完才換新清單；中途取消清單保持原樣。": "完全なリストがすでに {a} 件あります。再スキャン中は上書きせず、完了後に新しいリストへ切り替えます。途中でキャンセルしてもリストはそのままです。",
    "輸入女優名後按新增（或 Enter）": "女優名を入力して「追加」（または Enter）を押してください",
    "輸入標籤後按新增（或 Enter），可自創": "タグを入力して「追加」（または Enter）を押してください。独自タグも作成できます",
    "（手動）": "（手動）",
    "{name}（{n} 部）": "{name}（{n} 件）",
    "資料夾新名稱": "フォルダの新しい名前",
    "刪除資料夾「{name}」？影片本身與站方收藏不受影響。": "フォルダ「{name}」を削除しますか？動画自体とサイトのお気に入りには影響しません。",
    "站方限流": "サイトのレート制限",
    "女優名稱都已解析，沒有需要修復的。{extra}": "女優名はすべて解析済みで、修復が必要なものはありません。{extra}",
    "（另有 {n} 筆舊資料沒有站方 ID，無法修復，需重抓該片標籤。）": "（ほかに、サイト ID がない旧データ {n} 件は修復できません。その動画のタグを再取得してください。）",
    "發現 {a} 位女優名稱未解析（被誤抓成「選片」等導覽文字），影響 {films} 部。\n修復只需抓這 {a} 個女優頁（約 {min} 分鐘），不用重抓影片。\n會先只抓 1 位給你驗證，正確才繼續；限流會立即停，已修好的保留。繼續？": "未解析の女優名が {a} 人見つかりました（「選片」などのナビゲーション文言を誤って取得）。影響する動画は {films} 件です。\n修復ではこの {a} 人の女優ページのみを取得します（約 {min} 分）。動画の再取得は不要です。\nまず1人だけ取得して確認を求め、正しい場合のみ続行します。レート制限時は即時停止し、修復済み分は保持されます。続けますか？",
    "站方限流中，已停止。等網站恢復正常瀏覽後再按修復續跑，已標記的保留。": "サイトのレート制限中のため停止しました。サイトを通常どおり閲覧できるようになってから修復を再実行してください。マーク済み分は保持されます。",
    "第 {n} 位女優頁不存在（404），已標記跳過，試下一位…": "{n} 人目の女優ページが存在しません（404）。マークしてスキップし、次を試します…",
    "女優頁解析不到姓名，已停止、沒有繼續抓。請截圖下面這段給我（遮住不想露出的標題）：": "女優ページから名前を解析できませんでした。停止し、それ以上取得していません。以下の部分をスクリーンショットして送ってください（表示したくないタイトルは隠してください）：",
    "完成。{dead}{fail}{remain}": "完了。{dead}{fail}{remain}",
    "{n} 位女優頁站方已不存在（404），已標記不再重試，名稱維持未解析但不擋修復。": "{n} 人の女優ページはサイトに存在しません（404）。再試行しないようマーク済みで、名前は未解析のままですが修復は妨げません。",
    "另有 {n} 位抓取失敗，稍後再按修復重試。": "ほかに {n} 人の取得に失敗しました。後で修復を再実行して再試行してください。",
    "尚有 {n} 位未解析。": "まだ {n} 人が未解析です。",
    "沒有其他未解析女優了。": "未解析の女優はほかにいません。",
    "驗證第 1 位（收藏中 {count} 部）：解析出「{name}」（來源 {source}；你的收藏標題中有 {inTitles} 部含此名）。\n正確按「確定」繼續修復其餘 {rest} 位；不對按「取消」，我不會繼續抓。": "1人目を確認（お気に入り中 {count} 件）：「{name}」と解析しました（出典 {source}；お気に入りタイトル中 {inTitles} 件にこの名前が含まれます）。\n正しければ「OK」を押して残り {rest} 人の修復を続行してください。違う場合は「キャンセル」を押してください。それ以上取得しません。",
    "你取消了驗證，未套用、未繼續抓。請截圖下面這段給我（遮住不想露出的標題）：": "確認をキャンセルしました。適用も追加取得もしていません。以下の部分をスクリーンショットして送ってください（表示したくないタイトルは隠してください）：",
    "ID {id}…（{count} 部）解析不到姓名，候選：{cands}": "ID {id}…（{count} 件）名前を解析できません。候補：{cands}",
    "ID {id}…（{count} 部）抓取失敗：{reason}": "ID {id}…（{count} 件）取得失敗：{reason}",
    "修復中：{a} / {b} 位（成功 {ok}、失敗 {fail}）…": "修復中：{a} / {b} 人（成功 {ok}、失敗 {fail}）…",
    "{head}本次修復 {a} / {b} 位女優，更新 {films} 部片的名稱{dead}{fail}{remain}{diag}": "{head}今回 {a} / {b} 人の女優を修復し、{films} 件の動画の名前を更新しました{dead}{fail}{remain}{diag}",
    "站方限流，已立即停止。等恢復後再按修復，只會續抓未修好的。": "サイトのレート制限のため即時停止しました。回復後に修復を再実行してください。未修復分のみ取得します。",
    "已取消。": "キャンセルしました。",
    "完成。": "完了。",
    "；{n} 位女優頁不存在（404）已標記不再重試": "；{n} 人の女優ページが存在せず（404）、再試行しないようマーク済み",
    "；{n} 位解析不到姓名（維持未解析）": "；{n} 人の名前を解析できず（未解析のまま）",
    "；尚有 {n} 位未解析。": "；まだ {n} 人が未解析です。",
    "；全部女優名稱已解析。": "；すべての女優名を解析済みです。",
    "失敗明細（可貼到 GitHub Issues）：": "失敗詳細（GitHub Issues に貼り付け可能）：",
    "收藏 {a} 部、女優ID {b} 個": "お気に入り {a} 本、女優ID {b} 件",
    "無女優資料影片：{a} 部；無有效女優名影片：{b} 部": "女優データのない動画：{a} 本；有効な女優名のない動画：{b} 本",
    "未解析女優ID：{a} 個（影響 {films} 部）；女優頁已不存在：{dead} 個": "未解決の女優ID：{a} 件（影響 {films} 本）；存在しない女優ページ：{dead} 件",
    "同名多ID（可能是不同人同名、或同一人多頁）：{n} 組": "同名で複数ID（同名の別人の可能性、または同一人物の複数ページ）：{n} 組",
    "  {name}：{ids} 個ID、{films} 部": "  {name}：{ids} 件のID、{films} 本",
    "同ID多名（同一ID被解析成不同名字）：{n} 個": "同一IDで複数名（同一IDが異なる名前として解析）：{n} 件",
    "  ID {id}…：{names}（{films} 部）": "  ID {id}…：{names}（{films} 本）",
    "疑似截斷ID（舊版解析截斷 slug，可能合併不同人）：{n} 個": "切り捨て疑いのID（旧版解析で slug が切り捨てられ、別人が統合されている可能性）：{n} 件",
    "  {id}：{films} 部，名稱 {names}": "  {id}：{films} 本、名前 {names}",
    "未解析": "未解決",
    "純英文短名（需確認是否完整姓名）：{names}": "英語のみの短い名前（フルネームか確認が必要）：{names}",
    "無": "なし",
    "手動歸類筆數：{a}；女優名快取與收藏不一致：{b} 個": "手動分類の件数：{a}；女優名キャッシュとお気に入りの不一致：{b} 件",
    "將重抓 {n} 部影片頁，修正疑似截斷的女優ID與未解析女優（約 {min} 分鐘，單線限速、可取消，手動歸類保留）。繼續？": "動画ページ {n} 本を再取得し、切り捨て疑いの女優IDと未解決の女優を修正します（約 {min} 分、シングルスレッドで速度制限あり、キャンセル可、手動分類は保持）。続行しますか？",
    "重抓中：{a} / {b}（ID已修正 {fixed} 部、有女優名 {named} 部）…": "再取得中：{a} / {b}（ID修正済み {fixed} 本、女優名あり {named} 本）…",
    "{head}重抓 {n} 部：女優ID已修正 {fixed} 部、有有效女優名 {named} 部、仍無 {still}{fail}。\n重抓後稽核：未解析ID {unresolved} 個、同名多ID {homonyms} 組、同ID多名 {multi} 個、疑似截斷ID {suspicious} 個。{next}": "{head}{n} 本を再取得：女優ID修正済み {fixed} 本、有効な女優名あり {named} 本、依然なし {still}{fail}。\n再取得後の監査：未解決ID {unresolved} 件、同名複数ID {homonyms} 組、同一ID複数名 {multi} 件、切り捨て疑いID {suspicious} 件。{next}",
    "站方限流，已立即停止，已抓的保留。": "サイトのレート制限のため即時停止しました。取得済みデータは保持されています。",
    "，失敗 {n} 部": "、失敗 {n} 本",
    "再按「修復女優名」處理剩下的未解析ID；失敗明細會列出原因。": "「女優名を修復」で残りの未解決IDを処理してください。失敗の詳細には理由が表示されます。",
    "重抓可疑影片（{n} 部）": "疑わしい動画を再取得（{n} 本）",
    "沒有未分類女優的影片，每部都有至少一位有效女優名。": "女優が未分類の動画はありません。すべての動画に少なくとも1人の有効な女優名があります。",
    "有 {n} 部影片沒有有效女優名，將逐部重抓這些影片頁（約 {min} 分鐘，單線限速、可取消）。繼續？": "有効な女優名のない動画が {n} 本あります。これらの動画ページを1本ずつ再取得します（約 {min} 分、シングルスレッドで速度制限あり、キャンセル可）。続行しますか？",
    "仍抓不到的樣本結構：/models/ 連結共 {a} 條（h6 內 {b} 條、導覽區 {c} 條），h6 元素 {d} 個，本次解析女優 {e} 位。": "依然取得できないサンプルの構造：/models/ リンク計 {a} 件（h6 内 {b} 件、ナビゲーション内 {c} 件）、h6 要素 {d} 個、今回解析した女優 {e} 人。",
    "補抓中：{a} / {b}（找回女優名 {ok} 部、仍無 {none} 部）…": "追加取得中：{a} / {b}（女優名を復旧 {ok} 本、依然なし {none} 本）…",
    "{head}共 {n} 部：找回有效女優名 {ok} 部、仍無 {none} 部{dead}{fail}。{diag}{more}": "{head}計 {n} 本：有効な女優名を復旧 {ok} 本、依然なし {none} 本{dead}{fail}。{diag}{more}",
    "，頁面不存在 {n} 部已標記": "、ページが存在しない {n} 本にマーク済み",
    "請把這段貼到 GitHub Issues，我照結構修解析。": "これを GitHub Issues に貼ってください。構造に合わせて解析を修正します。",
    "另有 {n} 位女優名未解析，按「修復女優名」處理。": "女優名が未解決のものが他に {n} 人います。「女優名を修復」で処理してください。",
    "全部 {a} 部標籤都已抓過，其中 {b} 部有標籤。{more}": "全 {a} 本のタグは取得済みで、そのうち {b} 本にタグがあります。{more}",
    "另有 {n} 位女優名稱未解析，請按「修復女優名」按鈕（只抓女優頁）。": "女優名が未解決のものが他に {n} 人います。「女優名を修復」ボタンを押してください（女優ページのみ取得）。",
    "女優名稱也都已解析。": "女優名もすべて解決済みです。",
    "將逐部抓取 {n} 部的女優與站方標籤（約 {min} 分鐘，可取消，已抓的會保留）。繼續？": "{n} 本の女優とサイトのタグを1本ずつ取得します（約 {min} 分、キャンセル可、取得済みデータは保持）。続行しますか？",
    "抓取中：{a} / {b}（失敗 {fail} 部、頁面不存在 {dead} 部）…": "取得中：{a} / {b}（失敗 {fail} 本、ページ不存在 {dead} 本）…",
    "未知錯誤": "不明なエラー",
    "抓取中：{a} / {b}（失敗 {fail} 部）…": "取得中：{a} / {b}（失敗 {fail} 本）…",
    "{head}目前 {got} / {all} 部有資料，其中 {withTags} 部抓到標籤、{withActresses} 部抓到女優{dead}{fail}{more}。": "{head}現在 {got} / {all} 本にデータがあり、そのうち {withTags} 本でタグ、{withActresses} 本で女優を取得{dead}{fail}{more}。",
    "站方限流（Error 1015），已立即停止。請等網站恢復正常瀏覽後再按補抓續跑，已抓資料保留。": "サイトのレート制限（Error 1015）のため即時停止しました。サイトを通常どおり閲覧できるようになってから追加取得を再実行してください。取得済みデータは保持されています。",
    "，{n} 部站方頁面不存在（404）已標記、不再重試": "、{n} 本のサイトページが存在しません（404）。マーク済みで再試行しません",
    "，本次失敗 {n} 部（{reasons}；下次補抓會重試）": "、今回失敗 {n} 本（{reasons}；次回の追加取得で再試行）",
    "。另有 {n} 位女優名稱未解析，請按「修復女優名」按鈕只修女優頁，不用等標籤補抓完成、不用重抓影片。": "。女優名が未解決のものが他に {n} 人います。「女優名を修復」ボタンで女優ページのみ修復してください。タグの追加取得完了を待つ必要も、動画を再取得する必要もありません。",
    "樣本驗證（新解析 vs 舊存檔）：": "サンプル検証（新解析 vs 旧データ）：",
    "站方限流，已停止驗證。": "サイトのレート制限のため検証を停止しました。",
    "第 {n} 部：新標籤 {tags} 個、女優 {actresses} 位（頁面直接給完整姓名 {named} 位，其餘補抓時解析）；舊存檔標籤 {oldTags} 個": "{n} 本目：新しいタグ {tags} 個、女優 {actresses} 人（ページにフルネームが直接表示 {named} 人、その他は追加取得時に解析）；旧データのタグ {oldTags} 個",
    "第 {n} 部：抓取失敗 {reason}": "{n} 本目：取得失敗 {reason}",
    "判讀：新標籤每部約 5–25 個＝正確；若仍破百＝解析還沒修好，先別全量重抓，把這段貼到 GitHub Issues。": "見方：新しいタグが1本あたり約5–25個＝正常。依然100個超＝解析が未修正のため、全体を再取得せず、これを GitHub Issues に貼ってください。",
    "匯入失敗：{reason}。未更動任何本機資料。": "インポート失敗：{reason}。ローカルデータは変更されていません。",
    "匯入完成：合併 {n} 筆喜愛等級（以番號 slug 對應），資料夾與女優／標籤一併合併。": "インポート完了：評価 {n} 件を統合しました（品番 slug で対応付け）。フォルダと女優／タグも統合済みです。",
    "已同步 {n} 部新收藏": "新しいお気に入り {n} 本を同期しました",
    "同步了 {n} 部新收藏": "新しいお気に入り {n} 本を同期しました",
    "同步失敗：{reason}": "同期失敗：{reason}",
    "本機 {local} 部，站方 {site} 部，本機多了 {diff} 部，可能是已取消收藏。\n要完整掃描比對、確認後移除嗎？": "ローカル {local} 本、サイト {site} 本で、ローカルが {diff} 本多く、お気に入り解除済みの可能性があります。\n完全にスキャンして比較し、確認後に削除しますか？",
    "沒有新收藏，已是最新": "新しいお気に入りはありません。最新です",
    "已同步 {n} 部新收藏到本機清單": "新しいお気に入り {n} 本をローカルリストに同期しました",
    "卡片{n} 解析結果：觀看={views} 愛心={hearts}": "カード{n} 解析結果：再生回数={views} いいね数={hearts}",
    "卡片{n} p 元素數={count}": "カード{n} p 要素数={count}",
    "  p{n} 子元素：[{kids}]": "  p{n} 子要素：[{kids}]",
    "  卡片文字（遮罩）：{text}": "  カードテキスト（マスク済み）：{text}",
    "（無法推導）": "（推測不可）",
    "本頁卡片：{cards} 張，DOM 直接帶預覽網址：{withPreview} 張": "このページのカード：{cards} 枚、DOM にプレビューURLあり：{withPreview} 枚",
    "封面網址型態（遮罩）：{pattern}": "カバー画像URLの形式（マスク済み）：{pattern}",
    "（未抓到）": "（取得できず）",
    "推導預覽型態（遮罩）：{pattern}": "推測したプレビュー形式（マスク済み）：{pattern}",
    "DOM 預覽候選型態：": "DOM プレビュー候補の形式：",
    "（無，預覽可能是 hover 時才由站方 JS 注入；先在原站卡片上停留滑鼠播一次預覽，再按本按鈕）": "（なし。プレビューはホバー時にサイトの JS で挿入される可能性があります。まず元のサイトのカードにマウスを置いてプレビューを1回再生してから、このボタンを押してください）",
    "已快取預覽：{n} 部": "キャッシュ済みプレビュー：{n} 本",
    "第一次確認：將清除本機資料（收藏快取 {items} 部、喜愛等級 {ratings} 筆、資料夾、女優/標籤資料、隨機佇列）。\nGM 儲存與 localStorage 副本都會清除，自動備份檔案連結一併移除。站方收藏不受影響；未匯出的喜愛等級與手動歸類將無法復原。": "1回目の確認：ローカルデータを削除します（お気に入りキャッシュ {items} 本、評価 {ratings} 件、フォルダ、女優/タグデータ、ランダムキュー）。\nGM ストレージと localStorage のコピーの両方を削除し、自動バックアップファイルへのリンクも解除します。サイトのお気に入りには影響しません。エクスポートしていない評価と手動分類は復元できません。",
    "清除確認字": "削除",
    "第二次確認：這是不可復原的操作。\n請輸入「{word}」後按確定，才會真的刪除。": "2回目の確認：これは取り消せない操作です。\n「{word}」と入力して OK を押すと、実際に削除されます。",
    "localStorage 鏡像寫入失敗（可能配額不足），GM 儲存資料完整。請到工具→儲存診斷查看。": "localStorage ミラーへの書き込みに失敗しました（容量不足の可能性）。GM ストレージのデータは完全です。ツール→ストレージ診断で確認してください。",
    "GM 儲存寫入失敗，資料可能未存入。請先匯出 JSON 備份，再到工具→儲存診斷查看。": "GM ストレージへの書き込みに失敗しました。データが保存されていない可能性があります。まず JSON バックアップをエクスポートしてから、ツール→ストレージ診断で確認してください。",
    "GM 儲存鏡像寫入失敗，localStorage 資料仍完整。請到工具→儲存診斷查看。": "GM ストレージミラーへの書き込みに失敗しました。localStorage のデータは完全です。ツール→ストレージ診断で確認してください。",
    "一天後再提醒": "明日また通知",
    "以 GM 為準重新同步鏡像": "GM を正としてミラーを再同期",
    "修復女優名稱": "女優名を修復",
    "停用自動備份": "自動バックアップを無効化",
    "偵測到儲存資料損壞，已用另一份副本修復。建議匯出 JSON 備份確認。": "ストレージデータの破損を検出し、もう一方のコピーで修復しました。JSON バックアップをエクスポートして確認することをおすすめします。",
    "偵測到舊版錯誤計數（觀看數幾乎全小於 1,000），自動重新掃描修復中…": "旧版の誤ったカウントを検出しました（再生回数がほぼすべて 1,000 未満）。自動で再スキャンして修復中…",
    "儲存歸類": "分類を保存",
    "先抓 1 位驗證解析…": "まず1人分を取得して解析を検証中…",
    "切換讀取到 GM（第二階段）": "読み取りを GM に切り替え（第2段階）",
    "刪除": "削除",
    "加入資料夾": "フォルダに追加",
    "匯入失敗：檔案不是有效的 JSON 備份。": "インポート失敗：ファイルが有効な JSON バックアップではありません。",
    "匯入失敗：檔案超過 20MB，不像本工具的備份檔。": "インポート失敗：ファイルが 20MB を超えており、このツールのバックアップファイルとは思えません。",
    "匯出 Excel（含圖片）": "Excel をエクスポート（画像付き）",
    "匯出圖片包": "カバー画像ZIPをエクスポート",
    "取消": "キャンセル",
    "取消（不刪除任何資料）": "キャンセル（データを削除しない）",
    "取消（保留已修復）": "キャンセル（修復済みを保持）",
    "取消（保留已抓）": "キャンセル（取得済みを保持）",
    "同步收藏中…": "お気に入りを同期中…",
    "女優": "女優",
    "女優名稽核": "女優名監査",
    "完成": "完了",
    "尚無上一部紀錄。": "前の動画の記録はまだありません。",
    "尚無女優資料": "女優データはまだありません",
    "尚無本機收藏資料，請先「掃描全部收藏並匯出」。": "ローカルのお気に入りデータはまだありません。まず「すべてのお気に入りをスキャンしてエクスポート」を実行してください。",
    "尚無本機清單。": "ローカルリストはまだありません。",
    "尚無標籤": "タグはまだありません",
    "尚無縮圖資料，請先用 1.4.0 重新掃描（會抓縮圖網址）。": "サムネイルデータはまだありません。まず 1.4.0 で再スキャンしてください（サムネイルURLを取得します）。",
    "尚無縮圖資料，請先重新掃描。": "サムネイルデータはまだありません。まず再スキャンしてください。",
    "尚無資料夾。": "フォルダはまだありません。",
    "尚無資料夾，先在下方建立。": "フォルダはまだありません。下で作成してください。",
    "已切換讀取到 GM": "読み取りを GM に切り替えました",
    "已取消清除，本機資料未更動。": "削除をキャンセルしました。ローカルデータは変更されていません。",
    "已延後儲存遷移，可隨時從工具→儲存診斷開始": "ストレージ移行を延期しました。ツール→ストレージ診断からいつでも開始できます",
    "已延後切換，可隨時從工具→儲存診斷開始": "切り替えを延期しました。ツール→ストレージ診断からいつでも開始できます",
    "已延後清除，可隨時從工具→儲存診斷開始": "クリーンアップを延期しました。ツール→ストレージ診断からいつでも開始できます",
    "建立": "作成",
    "建立並加入": "作成して追加",
    "恢復 localStorage 鏡像": "localStorage ミラーを復元",
    "手動歸類": "手動分類",
    "掃描全部收藏": "すべてのお気に入りをスキャン",
    "改名": "名前を変更",
    "新增女優": "女優を追加",
    "新增標籤": "タグを追加",
    "新資料夾名稱": "新しいフォルダ名",
    "本機儲存空間不足，資料可能未存入。請先匯出 JSON 備份，再清除瀏覽器網站資料後匯入。": "ローカルストレージの空き容量が不足しており、データが保存されていない可能性があります。まず JSON バックアップをエクスポートし、ブラウザのサイトデータを削除してからインポートしてください。",
    "本機資料已清除。": "ローカルデータを削除しました。",
    "標籤": "タグ",
    "此瀏覽器不支援指定備份檔案，自動備份會改為下載 JSON 到下載資料夾。": "このブラウザはバックアップファイルの指定に対応していないため、自動バックアップは JSON をダウンロードフォルダにダウンロードします。",
    "此瀏覽器不支援選資料夾，請改用選檔案或自動下載模式。": "このブラウザはフォルダ選択に対応していません。ファイル選択または自動ダウンロードモードを使ってください。",
    "沒有可疑或未解析女優的影片需要重抓。": "再取得が必要な、疑わしい女優や未解決の女優の動画はありません。",
    "沒有可隨機播放的收藏。請先掃描全部收藏，或放寬目前篩選範圍。": "ランダム再生できるお気に入りがありません。まずすべてのお気に入りをスキャンするか、現在の絞り込み範囲を広げてください。",
    "注意：喜愛等級只存在這台瀏覽器的本機儲存，清除瀏覽器資料會遺失；JSON 匯出檔就是你的備份，請定期匯出保存。": "注意：評価はこのブラウザのローカルストレージにのみ保存され、ブラウザデータを削除すると失われます。JSON エクスポートファイルがバックアップです。定期的にエクスポートして保存してください。",
    "洗牌佇列已重置，下次隨機播放會重新洗牌。": "シャッフルキューをリセットしました。次回のランダム再生で再度シャッフルします。",
    "清除 localStorage 舊副本（第三階段）": "localStorage の旧コピーを削除（第3段階）",
    "準備下載縮圖…": "サムネイルのダウンロードを準備中…",
    "準備中…": "準備中…",
    "準備掃描…": "スキャンを準備中…",
    "直抓模式第一頁失敗，改用點頁碼模式續跑…": "直接取得モードの1ページ目に失敗しました。ページ番号クリックモードで続行します…",
    "立即匯出 JSON": "今すぐ JSON をエクスポート",
    "立即匯出 JSON 備份": "今すぐ JSON バックアップをエクスポート",
    "站方限流中，同步已停止，等恢復後再試": "サイトのレート制限中のため同期を停止しました。復旧後に再試行してください",
    "第二次確認：這是不可復原的操作。\\n請輸入「清除」兩個字後按確定，才會真的刪除。": "2回目の確認：これは取り消せない操作です。\\n「削除」と入力して OK を押すと、実際に削除されます。",
    "自動備份寫入失敗，請到工具→備份設定重新授權或切換路徑": "自動バックアップの書き込みに失敗しました。ツール→バックアップ設定で再認可するか、パスを変更してください",
    "自動備份已停用": "自動バックアップを無効化しました",
    "自動備份已啟用": "自動バックアップを有効化しました",
    "自動備份已啟用，之後有新收藏會自動寫入備份檔": "自動バックアップを有効化しました。今後、新しいお気に入りは自動でバックアップファイルに書き込まれます",
    "舊副本已清除": "旧コピーを削除しました",
    "補抓女優／標籤": "女優／タグを追加取得",
    "補抓未分類女優": "未分類の女優を追加取得",
    "複製並驗證中…": "コピーして検証中…",
    "複製報告": "レポートをコピー",
    "計數解析診斷": "カウント解析診断",
    "記得備份收藏資料": "お気に入りデータのバックアップを忘れずに",
    "設定自動備份": "自動バックアップを設定",
    "資料夾版本備份已啟用，保留最近 7 份": "フォルダ版バックアップを有効化しました。最新7件を保持します",
    "逐頁讀取收藏清單（番號、標題、連結、片長等），每頁自動存 checkpoint 到本機，中斷可續跑。掃描不會新增、刪除或移動你的站方收藏，也不會把資料送出瀏覽器。": "お気に入りリストをページごとに読み取ります（品番、タイトル、リンク、再生時間など）。各ページでチェックポイントをローカルに自動保存するため、中断しても再開できます。スキャンでサイトのお気に入りを追加・削除・移動することはなく、データをブラウザ外へ送信することもありません。",
    "選資料夾（保留 7 份版本）": "フォルダを選択（7バージョン保持）",
    "重抓可疑女優影片": "疑わしい女優の動画を再取得",
    "重新複製並驗證": "再度コピーして検証",
    "開始雙寫遷移": "二重書き込み移行を開始",
    "雙寫已啟用": "二重書き込みを有効化しました",
    "預覽格式偵測": "プレビュー形式を検出",
    "預覽網址推導連續失敗，已停用。請回收藏頁按工具列「偵測預覽格式」，把結果貼到 GitHub Issues，我照真實結構修。": "プレビューURLの推測が連続して失敗したため、無効化しました。お気に入りページに戻り、ツールバーの「プレビュー形式を検出」を押して、結果を GitHub Issues に貼ってください。実際の構造に合わせて修正します。",
    "驗證並切換中…": "検証して切り替え中…",
    "驗證並清除中…": "検証して削除中…",
    "點名稱旁的 × 可移除。手動補的女優與標籤，之後補抓/修復不會覆蓋或加回已移除的。": "名前の横の × をクリックすると削除できます。手動で追加した女優とタグは、その後の追加取得/修復で上書きされず、削除したものが戻ることもありません。",
    "隨機抽一部": "ランダムに1本選ぶ",
    "換一批": "シャッフルし直す",
    "切換備份路徑": "バックアップパスを変更",
    "取消掃描（保留 checkpoint）": "スキャンをキャンセル（チェックポイント を保持）",
    "繼續掃描（補完清單）": "スキャンを続行（リストを完成）",
    "重新掃描": "再スキャン",
    "重新掃描全部": "すべて再スキャン",
    "依目前篩選範圍與隨機模式抽一部": "現在の絞り込み範囲とランダムモードで1本選ぶ",
    "重新洗牌隨機佇列": "ランダムキューをシャッフルし直す",
    "下載完整 JSON 備份（評級、資料夾、分類）": "完全な JSON バックアップをダウンロード（評価、フォルダ、分類）",
    "改選自動備份要寫入的檔案位置": "自動バックアップの書き込み先ファイルを変更",
    "停止自動寫入備份檔，提醒仍可保留": "バックアップファイルへの自動書き込みを停止。通知は保持できます",
    "停止掃描，已抓進度保留可續跑": "スキャンを停止。取得済みの進捗は保持され、再開できます",
    "從上次進度繼續掃描收藏": "前回の進捗からお気に入りのスキャンを再開",
    "從第一頁重新掃描全部收藏": "1ページ目からすべてのお気に入りを再スキャン",
    "關閉視窗，不更動資料": "ダイアログを閉じる。データは変更しません",
    "選一個檔案，之後有新收藏自動寫入 JSON 備份": "ファイルを1つ選択。今後、新しいお気に入りは自動で JSON バックアップに書き込まれます",
    "啟用自動備份": "自動バックアップを有効化"
  };
  var currentLang = null;
  function detectLang() {
    var nav = (typeof navigator !== 'undefined' && navigator.language || '').toLowerCase();
    return nav.indexOf('ja') === 0 ? 'ja'
      : nav.indexOf('zh-cn') === 0 || nav.indexOf('zh-sg') === 0
      ? 'zh-CN'
      : nav.indexOf('zh') === 0 ? 'zh-TW' : 'en';
  }
  function getLangPref() {
    var saved = null;
    try { saved = getRaw('jfp_lang'); } catch (e) {}
    return (saved === 'zh-TW' || saved === 'zh-CN' || saved === 'en' || saved === 'ja')
      ? saved : 'auto';
  }
  function getLang() {
    if (currentLang) return currentLang;
    var pref = getLangPref();
    currentLang = pref === 'auto' ? detectLang() : pref;
    return currentLang;
  }
  function setLang(lang) {
    currentLang = lang === 'auto' ? null : lang;
    try { setRaw('jfp_lang', lang); } catch (e) {}
  }
  function t(zh) {
    if (typeof I18N === 'undefined') return zh; // Node 測試環境字典尚未建立
    var lang = getLang();
    if (lang === 'zh-TW') return zh;
    var dict = I18N[lang] || {};
    return dict[zh] || zh;
  }
  // 帶參數模板：t('目前範圍 {a} / 全部 {b} 部', {a:1,b:2})，字典以繁中模板為 key
  var learnPreviewsBound = false;
  function onFavouritesPage() {
    return /^\/my\/favourites\//.test(location.pathname);
  }
  function rebuildFloatPanel() {
    var fl = document.querySelector('.jfp-float');
    if (fl) { fl.remove(); initVideoPage(); }
  }
  function makeLangSelect(cls) {
    var sel = el('select', cls || 'jfp-lang');
    sel.title = t('介面語言');
    sel.innerHTML = '<option value="auto">' + t('跟隨系統') + '</option>' +
      '<option value="zh-TW">繁體中文</option>' +
      '<option value="zh-CN">简体中文</option><option value="en">English</option>' +
      '<option value="ja">日本語</option>';
    sel.value = getLangPref();
    sel.addEventListener('change', function () {
      hideDropdownTips();
      setLang(sel.value);
      var ov = document.querySelector('.jfp-overlay');
      var tb = document.querySelector('.jfp-toolbar');
      var wasOpen = !!ov;
      if (ov) { if (ov._jfpCleanup) ov._jfpCleanup(); ov.remove(); }
      if (tb) { cleanupMovedPanels(tb); tb.remove(); }
      document.body.style.overflow = '';
      rebuildFloatPanel();
      if (onFavouritesPage()) initFavouritesPage();
      if (wasOpen && !document.querySelector('.jfp-overlay')) openOverlay();
    });
    return sel;
  }
  function tf(zh, vars) {
    var out = t(zh);
    Object.keys(vars || {}).forEach(function (k) {
      out = out.split('{' + k + '}').join(String(vars[k]));
    });
    return out;
  }

  var BUTTON_TIPS = {
    '掃描全部收藏並匯出': '逐頁掃描全部收藏存到本機，完成後可匯出',
    '開啟新介面': '開啟收藏整理介面：搜尋、篩選、評級、分類',
    '同步收藏': '同步站方新收藏；若本機比站方多，會提示檢查取消收藏',
    '隨機播放': '從本機收藏隨機抽一部播放',
    '更多工具': '站方頁面診斷與清除本機資料',
    '工具': '資料夾、分類維護、備份與儲存診斷',
    '匯入／匯出': '匯出 Excel/CSV/JSON/TXT/圖片包，或匯入 JSON 備份',
    '隨機抽一部': '依目前篩選範圍與隨機模式抽一部',
    '換一批': '重新洗牌隨機佇列',
    '關閉': '關閉新介面，篩選狀態會保存',
    '編輯歸類': '手動補／刪這部的女優名與標籤',
    '立即匯出 JSON': '下載完整 JSON 備份（評級、資料夾、分類）',
    '立即匯出 JSON 備份': '下載完整 JSON 備份（評級、資料夾、分類）',
    '切換備份路徑': '改選自動備份要寫入的檔案位置',
    '停用自動備份': '停止自動寫入備份檔，提醒仍可保留',
    '回到收藏介面': '開啟收藏整理介面',
    '下一部隨機': '依隨機模式與目前範圍抽下一部（快捷鍵 N）',
    '上一部': '回到隨機播放歷史的上一部（快捷鍵 P）',
    '取消掃描（保留 checkpoint）': '停止掃描，已抓進度保留可續跑',
    '繼續掃描（補完清單）': '從上次進度繼續掃描收藏',
    '重新掃描': '從第一頁重新掃描全部收藏',
    '重新掃描全部': '從第一頁重新掃描全部收藏',
    '取消': '關閉視窗，不更動資料'
  };
  function applyButtonTip(btn, zhLabel) {
    var label = ((typeof zhLabel === 'string' && zhLabel) || btn.textContent || '').replace(/\s*▾\s*$/, '').trim();
    var tip = BUTTON_TIPS[label] ||
      (label.indexOf('啟用自動備份') === 0
        ? '選一個檔案，之後有新收藏自動寫入 JSON 備份' : null);
    if (tip) btn.setAttribute('data-tip', t(tip));
    return btn;
  }
  function scanButton(label, cls, onClick) {
    var b = el('button', 'jfp-btn' + (cls ? ' ' + cls : ''), t(label));
    applyButtonTip(b, label);
    b.addEventListener('click', onClick);
    return b;
  }

  function finishScanUI(ui, message, diagnostic) {
    ui.status.textContent = message;
    if (diagnostic) { ui.diag.style.display = 'block'; ui.diag.textContent = diagnostic; }
    ui.actions.innerHTML = '';
    var ioMenu = el('select', 'jfp-io-menu');
    ioMenu.innerHTML = '<option value="">' + t('匯出 ▾') + '</option>' +
      '<option value="xlsx-img" title="' + t('每部嵌封面縮圖的 Excel，檔案較大') + '">' + t('Excel（含圖片）') + '</option>' +
      '<option value="xlsx" title="' + t('純資料 Excel，不含圖片') + '">' + t('Excel（XLSX）') + '</option>' +
      '<option value="json" title="' + t('完整備份：收藏、評級、資料夾與分類，可匯入還原') + '">' + t('JSON（完整備份）') + '</option>' +
      '<option value="csv" title="' + t('表格格式，適合自己再加工分析') + '">CSV</option><option value="txt" title="' + t('番號與標題的純文字清單') + '">TXT</option>' +
      '<option value="zip" title="' + t('把全部封面縮圖打包下載') + '">' + t('圖片包 ZIP') + '</option>';
    ioMenu.addEventListener('change', function () {
      var v = ioMenu.value;
      if (!v) return;
      ioMenu.value = '';
      ioMenu.dispatchEvent(new Event('change', { bubbles: true }));
      if (v === 'xlsx-img') { ui.close(); exportExcelWithImages(); }
      else if (v === 'zip') { ui.close(); exportImagesZip(); }
      else if (v) exportAll(v);
    });
    ui.actions.appendChild(ioMenu);
    enhanceSelect(ioMenu);
    ui.actions.appendChild(scanButton('開啟新介面', '', function () { ui.close(); openOverlay(); }));
    ui.actions.appendChild(scanButton('關閉', '', function () { ui.close(); refreshToolbar(); }));
  }

  // 合併一筆收集結果：新筆加入；既有筆以較完整的欄位補齊
  // （例如舊版沒抓到標題，重新掃描時以新標題覆蓋短標題）。
  function countsStale(items) {
    if (!items || items.length <= 100) return false;
    var small = items.filter(function (it) {
      return it.views !== null && it.views !== undefined && it.views < 1000;
    }).length;
    return small > items.length * 0.9;
  }

  function countStatText(items) {
    var vs = items.map(function (it) { return it.views; })
      .filter(function (v) { return v !== null && v !== undefined; });
    var hs = items.map(function (it) { return it.hearts; })
      .filter(function (v) { return v !== null && v !== undefined; });
    if (!vs.length) return t('觀看/愛心數未抓到。');
    var text = tf('觀看數範圍 {a}–{b}，愛心數範圍 {c}。',
      { a: Math.min.apply(null, vs).toLocaleString(),
        b: Math.max.apply(null, vs).toLocaleString(),
        c: hs.length ? Math.min.apply(null, hs).toLocaleString() + '–' +
          Math.max.apply(null, hs).toLocaleString() : t('未抓到') });
    if (countsStale(items)) {
      text += t('警告：觀看數仍幾乎全小於 1,000，解析未生效，請截圖此訊息回報。');
    }
    return text;
  }

  function mergeCollected(bySlug, items, it) {
    var ex = bySlug[it.slug];
    if (!ex) { bySlug[it.slug] = it; items.push(it); return 1; }
    if (it.title && (!ex.title || it.title.length > ex.title.length)) ex.title = it.title;
    ['thumb', 'preview', 'duration', 'durationSec', 'views', 'hearts'].forEach(function (k) {
      if (it[k] !== null && it[k] !== undefined) ex[k] = it[k];
    });
    return 0;
  }

  /* 1.2.0 直抓模式：站方分頁 AJAX 為
   * GET /my/favourites/videos/?mode=async&function=get_block
   *   &block_id=list_videos_my_favourite_videos&fav_type=0&playlist_id=0
   *   &from_my_fav_videos={頁碼零補齊}&_={timestamp}
   * 回應為 HTML 片段（24 張卡）。同源 fetch 帶登入 cookie，不點介面、
   * 續跑直接從 checkpoint 頁抓起。直抓第一頁就失敗時退回點頁碼模式。 */
  async function fetchFavouritesPage(page) {
    var params = new URLSearchParams({
      mode: 'async',
      function: 'get_block',
      block_id: 'list_videos_my_favourite_videos',
      fav_type: '0',
      playlist_id: '0',
      from_my_fav_videos: String(page).padStart(2, '0'),
      _: String(Date.now())
    });
    var url = '/my/favourites/videos/?' + params.toString();
    var lastErr = null;
    for (var attempt = 1; attempt <= 3; attempt++) {
      try {
        var resp = await fetch(url, {
          credentials: 'same-origin',
          headers: { 'X-Requested-With': 'XMLHttpRequest' }
        });
        if (resp.status === 429 || resp.status === 403) {
          throw { fatal: true, rateLimited: true,
            message: tf('HTTP {status}（站方限流，已停止抓取，請等恢復後再試）', { status: resp.status }) };
        }
        if (resp.status === 401) {
          throw { fatal: true, message: t('HTTP 401（可能登入逾時，請重新整理確認仍登入）') };
        }
        if (!resp.ok) throw new Error('HTTP ' + resp.status);
        var text = await resp.text();
        if (/Error 1015|rate limited|banned you temporarily/i.test(text)) {
          throw { fatal: true, rateLimited: true,
            message: t('站方限流（Error 1015），已停止抓取，請等恢復後再試') };
        }
        var doc = new DOMParser().parseFromString(text, 'text/html');
        var items = collectCurrentPage(doc);
        if (!items.length) throw new Error(t('回應中解析不到收藏卡片'));
        return items;
      } catch (err) {
        if (err && err.fatal) throw err;
        lastErr = err;
        if (attempt < 3) await sleep(1200 * attempt);
      }
    }
    throw lastErr || new Error(t('抓取失敗'));
  }

  // 回傳 true 表示已處理完（完成／取消／中途失敗並顯示診斷）；
  // 回傳 false 表示第一頁直抓就失敗，交給點頁碼模式接手。
  async function runScanDirect(ui, resume) {
    scanState.running = true;
    scanState.cancelled = false;
    ui.diag.style.display = 'none';
    ui.actions.innerHTML = '';
    ui.actions.appendChild(scanButton('取消掃描（保留 checkpoint）', 'danger', function () {
      scanState.cancelled = true;
    }));

    var total = detectTotal();
    var existingCount = getItems().length;
    var bySlug = {};
    var items = [];
    var startPage = 1;
    if (resume) {
      var prev = loadJSON(KEYS.scanCheckpoint, null) || getDataset();
      if (prev && Array.isArray(prev.items)) {
        prev.items.forEach(function (it) { bySlug[it.slug] = it; items.push(it); });
        startPage = prev.nextPage || 1;
        if (!total) total = prev.total || null;
        // 1.4.0：既有資料若有標題壞掉的筆數（標題是片長或過短，
        // 多半是舊版解析留下），從第 1 頁重抓補齊，merge 會更新標題。
        var stale = items.some(function (it) {
          return !it.title || it.title.length < 12 ||
            /^\d{1,2}:\d{2}(:\d{2})?$/.test(String(it.title).trim());
        });
        var missingThumb = items.filter(function (it) { return !it.thumb; }).length;
        var smallViews = items.filter(function (it) {
          return it.views !== null && it.views !== undefined && it.views < 1000;
        }).length;
        if (stale || missingThumb > 24 ||
            (items.length > 100 && smallViews > items.length * 0.9)) startPage = 1;
      }
    }

    function checkpoint(nextPage, complete) {
      items.forEach(function (it, i) { it.order = i; });
      var payload = {
        items: items, total: total, complete: !!complete,
        nextPage: nextPage, updated_at: new Date().toISOString()
      };
      var ok;
      if (complete) {
        ok = saveJSON(KEYS.dataset, payload);
        if (ok) removeRaw(KEYS.scanCheckpoint);
      } else {
        // 掃描中只寫暫存，取消/失敗不覆蓋既有完整清單
        ok = saveJSON(KEYS.scanCheckpoint, payload);
      }
      if (!ok) {
        ui.diag.style.display = 'block';
        ui.diag.textContent = tf('警告：本機儲存寫入失敗（可能是 localStorage 配額不足）。已收集 {n} 筆仍在記憶體中，請先匯出 JSON 保存。', { n: items.length });
      }
      return ok;
    }

    function progress(page) {
      var totalPages = total ? Math.ceil(total / 24) : null;
      ui.status.textContent = totalPages
        ? tf('直抓掃描中：第 {page} / {pages} 頁，已收集 {a} / {b} 部…', { page: page, pages: totalPages, a: items.length, b: total })
        : tf('直抓掃描中：第 {page} 頁，已收集 {a} 部（頁面未顯示總數）…', { page: page, a: items.length });
      ui.bar.style.width = total ? Math.min(100, items.length / total * 100) + '%' : '12%';
    }

    var page = startPage;
    var fetched = 0;
    try {
      var totalPages = total ? Math.ceil(total / 24) : null;
      var prevFirst = null;
      var zeroStreak = 0;
      while (true) {
        if (scanState.cancelled) throw { cancelled: true, page: page };
        if (totalPages && page > totalPages) break;
        if (page > 500) break;
        var pageItems = await fetchFavouritesPage(page);
        var first = pageItems[0].slug;
        if (first === prevFirst) {
          throw { stalled: true, page: page, message: tf('第 {page} 頁回應與上一頁相同，站方可能忽略頁碼參數或節流中', { page: page }) };
        }
        prevFirst = first;
        var added = 0;
        pageItems.forEach(function (it) { added += mergeCollected(bySlug, items, it); });
        fetched++;
        checkpoint(page + 1, false);
        progress(page);
        // 1.2.1：零新增不中止。checkpoint 的 nextPage 可能落後於實際已收集
        // 範圍（取消／續跑交界），重抓已收集頁時 added=0 是正常現象；
        // 頁碼參數未生效的情況由 prevFirst 相同偵測與總頁數上限兜底，
        // 最終以筆數核對 verdict 為準。
        zeroStreak = added === 0 ? zeroStreak + 1 : 0;
        if (total && items.length >= total && totalPages && page >= totalPages) break;
        if (!total && pageItems.length < 24) break;
        page++;
        await sleep(added === 0 ? 400 : 800 + Math.random() * 400);
      }
      var coverage = scanCoverageProblem(items.length, total, existingCount);
      if (coverage) {
        checkpoint(1, false); // 續跑從第 1 頁重抓補齊缺漏
        finishScanUI(ui, coverage === 'total-mismatch'
          ? tf('掃描未寫入正式清單：收集 {a} 部，頁面總數 {b} 部，筆數不一致。已保留 checkpoint，既有清單未更動；請確認後重新掃描或續跑。',
              { a: items.length, b: total })
          : tf('掃描未寫入正式清單：收集 {a} 部，少於既有清單 {b} 部的 80%。已保留 checkpoint，既有清單未更動；請確認後重新掃描或續跑。',
              { a: items.length, b: existingCount }), null);
        return true;
      }
      checkpoint(page + 1, true);
      ui.bar.style.width = '100%';
      var verdict;
      if (total) {
        verdict = tf('掃描完成：收集 {a} 部，與頁面顯示總數 {b} 相符。', { a: items.length, b: total });
      } else {
        verdict = tf('掃描完成：收集 {a} 部（頁面未偵測到總數，無法核對完整性）。', { a: items.length });
      }
      verdict += tf('封面已抓到 {a} / {b} 張。',
        { a: items.filter(function (it) { return it.thumb; }).length, b: items.length });
      verdict += countStatText(items);
      finishScanUI(ui, verdict, null);
      return true;
    } catch (err) {
      if (err && err.cancelled) {
        checkpoint(err.page || page, false);
        finishScanUI(ui, tf('已取消掃描，checkpoint 保留 {a} 部（下次可從第 {page} 頁續跑）。', { a: items.length, page: err.page || page }), null);
        return true;
      }
      if (fetched === 0 && err && err.fatal) {
        // 限流/登入問題：全停，不退回點頁碼模式繼續打站方
        finishScanUI(ui, tf('掃描已停止：{reason}', { reason: err.message || t('站方拒絕請求') }),
          t('請等站方恢復或重新整理確認登入後再掃描。既有清單未更動。'));
        return true;
      }
      if (fetched === 0 && !(err && err.stalled)) {
        // 第一頁直抓就失敗：不動 checkpoint，退回點頁碼模式
        return false;
      }
      checkpoint(page, false);
      finishScanUI(ui, tf('直抓掃描停在第 {page} 頁，checkpoint 已保留 {a} 部。', { page: page, a: items.length }),
        diagnosticText(page, pageNumberElements(),
          tf('錯誤：{reason}。重新整理收藏頁確認仍登入後，可按「繼續掃描」從 checkpoint 續跑。',
            { reason: err && err.message ? err.message : String(err) })));
      return true;
    } finally {
      scanState.running = false;
      refreshToolbar();
    }
  }

  async function runScan(ui, resume) {
    var handled = false;
    try {
      handled = await runScanDirect(ui, resume);
    } catch (err) {
      handled = false;
    }
    if (!handled) {
      ui.status.textContent = t('直抓模式第一頁失敗，改用點頁碼模式續跑…');
      await runScanByClicking(ui, resume);
    }
  }

  async function runScanByClicking(ui, resume) {
    scanState.running = true;
    scanState.cancelled = false;
    ui.diag.style.display = 'none';
    ui.actions.innerHTML = '';
    ui.actions.appendChild(scanButton('取消掃描（保留 checkpoint）', 'danger', function () {
      scanState.cancelled = true;
    }));

    var total = detectTotal();
    var existingCount = getItems().length;
    var bySlug = {};
    var items = [];
    var startPage = 1;

    if (resume) {
      var prev = loadJSON(KEYS.scanCheckpoint, null) || getDataset();
      if (prev && Array.isArray(prev.items)) {
        prev.items.forEach(function (it) { bySlug[it.slug] = it; items.push(it); });
        startPage = prev.nextPage || 1;
        if (!total) total = prev.total || null;
      }
    }

    function checkpoint(nextPage, complete) {
      items.forEach(function (it, i) { it.order = i; });
      var payload = {
        items: items, total: total, complete: !!complete,
        nextPage: nextPage, updated_at: new Date().toISOString()
      };
      var ok;
      if (complete) {
        ok = saveJSON(KEYS.dataset, payload);
        if (ok) removeRaw(KEYS.scanCheckpoint);
      } else {
        // 掃描中只寫暫存，取消/失敗不覆蓋既有完整清單
        ok = saveJSON(KEYS.scanCheckpoint, payload);
      }
      if (!ok) {
        ui.diag.style.display = 'block';
        ui.diag.textContent = tf('警告：本機儲存寫入失敗（可能是 localStorage 配額不足）。已收集 {n} 筆仍在記憶體中，請先匯出 JSON 保存，再考慮清除其他站台資料。', { n: items.length });
      }
      return ok;
    }

    function progress(page) {
      var totalPages = total ? Math.ceil(total / 24) : null;
      ui.status.textContent = totalPages
        ? tf('掃描中：第 {page} / {pages} 頁，已收集 {a} / {b} 部…', { page: page, pages: totalPages, a: items.length, b: total })
        : tf('掃描中：第 {page} 頁，已收集 {a} 部（頁面未顯示總數）…', { page: page, a: items.length });
      ui.bar.style.width = total ? Math.min(100, items.length / total * 100) + '%' : '12%';
    }

    try {
      var map = pageNumberElements();
      var current = detectCurrentPage(map);
      var page;
      if (resume && current !== null && current <= startPage) {
        // 續跑且目前頁碼在 checkpoint 之前（含剛停住的那一頁）：
        // 直接從目前頁往後跳，不必回第 1 頁重走（1.1.0）
        page = current;
      } else {
        // 先回到第 1 頁（站方會記住上次頁碼，狀態對使用者不透明）
        if (current !== 1) {
          var first = findFirstPageElement();
          if (first) {
            var beforeFirst = pageSignature();
            clickNode(first);
            var backOk = await waitForPageChange(beforeFirst, PAGE_WAIT_TIMEOUT);
            if (!backOk && pageNumberElements()[1]) {
              await gotoPageNumber(1);
            }
            await throttle();
          } else if (map[1]) {
            await gotoPageNumber(1);
            await throttle();
          }
        }
        page = 1;
      }
      // 續跑跳頁：逐頁點到 checkpoint 的下一頁（不重複收集）
      while (page < startPage) {
        if (scanState.cancelled) throw { cancelled: true, page: page };
        var hopResult = await gotoPageNumber(page + 1);
        if (!hopResult.ok) {
          checkpoint(startPage, false);
          finishScanUI(ui, tf('續跑停在前往第 {target} 頁途中（目前第 {page} 頁），checkpoint 已保留 {a} 部。', { target: startPage, page: page, a: items.length }),
            diagnosticText(page, hopResult.map || pageNumberElements(),
              tf('前往第 {page} 頁失敗（原因：{reason}，嘗試 {n} 次）。重新整理收藏頁確認仍登入後，可再按「繼續掃描」。',
                { page: page + 1, reason: hopResult.reason, n: hopResult.attempts })));
          return;
        }
        page++;
        progress(page);
        await throttle();
      }

      // 主掃描迴圈
      while (true) {
        if (scanState.cancelled) throw { cancelled: true, page: page };
        var pageItems = collectCurrentPage();
        if (!pageItems.length) {
          checkpoint(page, false);
          finishScanUI(ui, tf('第 {page} 頁未解析到任何收藏卡片，已停止並保留 checkpoint。', { page: page }),
            diagnosticText(page, pageNumberElements(),
              t('頁面中找不到 href 符合 /videos/{slug}/ 的連結。可能是尚未登入、版面改版，或卡片連結型態改變。')));
          return;
        }
        var added = 0;
        pageItems.forEach(function (it) { added += mergeCollected(bySlug, items, it); });
        checkpoint(page + 1, false);
        progress(page);

        var totalPages2 = total ? Math.ceil(total / 24) : null;
        if (totalPages2 && page >= totalPages2) break;

        map = pageNumberElements();
        var next = map[page + 1];
        if (!next) {
          // 找不到下一頁：可能是最後一頁（無總數可對照時），或分頁結構不同
          if (!total) break; // 無總數且無下一頁，視為掃完，於完成訊息誠實說明
          checkpoint(page + 1, false);
          finishScanUI(ui, tf('掃描停在第 {page} 頁：找不到第 {next} 頁的頁碼元素，checkpoint 已保留，可稍後續跑。', { page: page, next: page + 1 }),
            diagnosticText(page, map, tf('預期總頁數 {pages}，但頁面上找不到下一頁頁碼。', { pages: totalPages2 })));
          return;
        }
        var gotoResult = await gotoPageNumber(page + 1);
        if (!gotoResult.ok) {
          checkpoint(page + 1, false);
          finishScanUI(ui, tf('掃描停在第 {page} → {next} 頁：點擊頁碼後逾時未偵測到清單更換，checkpoint 已保留 {a} 部。', { page: page, next: page + 1, a: items.length }),
            diagnosticText(page, gotoResult.map || pageNumberElements(),
              tf('已嘗試 {n} 次（原因：{reason}）。可能原因：站方 AJAX 載入較慢或節流、登入逾時。重新整理收藏頁確認仍登入後，可按「繼續掃描」從 checkpoint 續跑，不會重抓已收集的頁。',
                { n: gotoResult.attempts, reason: gotoResult.reason })));
          return;
        }
        page++;
        await throttle();
      }

      var coverage = scanCoverageProblem(items.length, total, existingCount);
      if (coverage) {
        checkpoint(1, false); // 續跑從第 1 頁重抓補齊缺漏
        finishScanUI(ui, coverage === 'total-mismatch'
          ? tf('掃描未寫入正式清單：收集 {a} 部，頁面總數 {b} 部，筆數不一致。已保留 checkpoint，既有清單未更動；請確認後重新掃描或續跑。',
              { a: items.length, b: total })
          : tf('掃描未寫入正式清單：收集 {a} 部，少於既有清單 {b} 部的 80%。已保留 checkpoint，既有清單未更動；請確認後重新掃描或續跑。',
              { a: items.length, b: existingCount }), null);
        return;
      }
      checkpoint(page + 1, true);
      ui.bar.style.width = '100%';
      var verdict;
      if (total) {
        verdict = tf('掃描完成：收集 {a} 部，與頁面顯示總數 {b} 相符。', { a: items.length, b: total });
      } else {
        verdict = tf('掃描完成：收集 {a} 部（頁面未偵測到總數，無法核對完整性；以「無下一頁」作為結束依據）。', { a: items.length });
      }
      verdict += tf('封面已抓到 {a} / {b} 張。',
        { a: items.filter(function (it) { return it.thumb; }).length, b: items.length });
      verdict += countStatText(items);
      finishScanUI(ui, verdict, null);
    } catch (err) {
      if (err && err.cancelled) {
        checkpoint(err.page, false);
        finishScanUI(ui, tf('已取消掃描，checkpoint 保留 {a} 部（下次可從第 {page} 頁續跑）。', { a: items.length, page: err.page }), null);
      } else {
        checkpoint(startPage, false);
        finishScanUI(ui, t('掃描發生未預期錯誤，已保留 checkpoint。'),
          tf('錯誤訊息：{reason}', { reason: err && err.message ? err.message : String(err) }));
      }
    } finally {
      scanState.running = false;
      refreshToolbar();
    }
  }

  function diagnosticText(page, map, note) {
    var found = Object.keys(map).map(function (n) {
      return map[n].text + (map[n].clickable ? '' : t('(不可點擊?)'));
    }).join('、');
    return tf('診斷資訊（回報問題時請截圖這一段）\n停留頁碼：第 {page} 頁\n頁面上找到的頁碼元素：{found}\n說明：{note}',
      { page: page, found: found || t('（無）'), note: note });
  }

  var syncRunning = false;
  async function syncNewFavourites(onDone, force) {
    var ds = getDataset();
    var lastSyncAt = parseInt(getRaw('jfp_sync_last_at') || '0', 10) || 0;
    if (!ds || !Array.isArray(ds.items) || !ds.items.length) {
      if (onDone) {
        onDone(0, force ? { message: t('尚無本機清單，請先「掃描全部收藏並匯出」') } : null);
      }
      return;
    }
    if (syncRunning || (!force && Date.now() - lastSyncAt < 6 * 3600 * 1000)) {
      if (onDone) onDone(0, null);
      return;
    }
    syncRunning = true;
    setRaw('jfp_sync_last_at', String(Date.now()));
    var known = {};
    ds.items.forEach(function (it) { known[it.slug] = true; });
    var fresh = [];
    var error = null;
    try {
      for (var page = 1; page <= 500; page++) {
        var pageItems = await fetchFavouritesPage(page);
        var overlap = false;
        pageItems.forEach(function (it) {
          if (known[it.slug]) overlap = true;
          else if (!fresh.some(function (f) { return f.slug === it.slug; })) fresh.push(it);
        });
        if (overlap || pageItems.length < 24) break;
        if (page === 500) {
          error = { message: t('新收藏超過同步上限（500 頁），請改用重新掃描全部') };
          break;
        }
        await sleep(900 + Math.random() * 400);
      }
    } catch (err) {
      error = err;
    }
    syncRunning = false;
    if (fresh.length && !error) {
      var merged = fresh.concat(ds.items);
      merged.forEach(function (it, i) { it.order = i; });
      var total = /^\/my\/favourites\//.test(location.pathname) ? detectTotal() : null;
      saveJSON(KEYS.dataset, {
        items: merged,
        total: total || merged.length,
        complete: true,
        nextPage: null,
        updated_at: new Date().toISOString()
      });
      refreshToolbar();
    }
    if (onDone) onDone(error ? 0 : fresh.length, error);
  }

  async function checkUnfavourited(onDone) {
    var items = getItems();
    if (!items.length) { alert(t('尚無本機清單。')); return; }
    var pages = Math.ceil(items.length / 24);
    if (!confirm(tf('將完整掃描站方收藏（約 {pages} 頁、單線保守抓取約 {min} 分鐘），比對出已取消收藏但本機還留著的影片。\n掃描完成後會先列清單讓你確認，不會自動刪除。開始？',
      { pages: pages, min: Math.ceil(pages * 1.1 / 60) }))) return;
    injectStyles();
    var back = el('div', 'jfp-modal-back');
    var modal = el('div', 'jfp-modal');
    modal.innerHTML = '<h2>' + t('檢查取消收藏') + '</h2>' +
      '<p class="jfp-unfav-status">' + t('準備掃描…') + '</p>' +
      '<div class="jfp-row"></div>';
    back.appendChild(modal);
    document.body.appendChild(back);
    var ui = { back: back, status: modal.querySelector('.jfp-unfav-status') };
    var cancelled = false;
    var cancelBtn = el('button', 'jfp-btn danger', t('取消（不刪除任何資料）'));
    cancelBtn.addEventListener('click', function () { cancelled = true; });
    modal.querySelector('.jfp-row').appendChild(cancelBtn);
    var onSite = {};
    var scanned = 0;
    try {
      for (var page = 1; page <= 500; page++) {
        if (cancelled) throw { message: t('已取消，未做任何刪除。') };
        var pageItems = await fetchFavouritesPage(page);
        pageItems.forEach(function (it) { onSite[it.slug] = true; });
        scanned += pageItems.length;
        ui.status.textContent = tf('掃描中：第 {page} 頁，已確認站方 {n} 部…', { page: page, n: scanned });
        if (pageItems.length < 24) break;
        if (page === 500) {
          throw { message: t('站方收藏超過檢查上限（500 頁），檢查未完成，未做任何刪除。') };
        }
        await sleep(900 + Math.random() * 400);
      }
    } catch (err) {
      ui.back.remove();
      alert(tf('檢查未完成：{reason}', { reason: (err && err.message) || err }));
      return;
    }
    ui.back.remove();
    var missing = items.filter(function (it) { return !onSite[it.slug]; });
    if (!missing.length) {
      alert(tf('檢查完成：站方 {a} 部，本機 {b} 部，沒有已取消收藏的殘留。', { a: scanned, b: items.length }));
      return;
    }
    var list = missing.slice(0, 30).map(function (it) { return it.code; }).join('、');
    if (!confirm(tf('站方 {a} 部，本機 {b} 部。\n以下 {n} 部已不在站方收藏中：\n{list}{more}\n\n從本機清單移除這 {n} 部？（評級與女優/標籤資料保留，之後重新收藏會自動接回）',
      { a: scanned, b: items.length, n: missing.length, list: list,
        more: missing.length > 30 ? tf('…等共 {n} 部', { n: missing.length }) : '' }))) {
      return;
    }
    var missingSet = {};
    missing.forEach(function (it) { missingSet[it.slug] = true; });
    var kept = items.filter(function (it) { return !missingSet[it.slug]; });
    kept.forEach(function (it, i) { it.order = i; });
    saveJSON(KEYS.dataset, {
      items: kept, total: kept.length, complete: true, nextPage: null,
      updated_at: new Date().toISOString()
    });
    refreshToolbar();
    if (typeof scheduleBackupCheck === 'function') {
      scheduleBackupCheck(t('已移除取消收藏，資料有變更尚未備份'));
    }
    alert(tf('已移除 {a} 部，本機清單剩 {b} 部。', { a: missing.length, b: kept.length }));
    if (onDone) onDone();
  }
  function toast(message) {
    injectStyles();
    var t = el('div', '', message);
    t.style.cssText = 'position:fixed;left:50%;bottom:76px;transform:translateX(-50%);' +
      'z-index:99996;background:rgba(20,20,24,.97);color:#ececf1;border:1px solid #3a3a46;' +
      'border-radius:11px;padding:10px 16px;font-size:13.5px;box-shadow:0 10px 34px rgba(0,0,0,.55);' +
      'font-family:system-ui,-apple-system,"Segoe UI","Microsoft JhengHei",sans-serif';
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 4200);
  }

  function startScanFlow() {
    var ui = openScanModal();
    var cp = loadJSON(KEYS.scanCheckpoint, null);
    var ds = getDataset();
    var partial = (cp && Array.isArray(cp.items) && cp.items.length) ? cp
      : (ds && !ds.complete && Array.isArray(ds.items) && ds.items.length ? ds : null);
    if (partial) {
      ui.status.textContent = tf('找到未完成的掃描：已收集 {a} 部，下次從第 {page} 頁續跑。要續跑還是重新掃描？',
        { a: partial.items.length, page: partial.nextPage || 1 });
      ui.actions.appendChild(scanButton('繼續掃描（補完清單）', 'primary', function () { runScan(ui, true); }));
      ui.actions.appendChild(scanButton('重新掃描', '', function () { runScan(ui, false); }));
      ui.actions.appendChild(scanButton('取消', '', function () { ui.close(); }));
    } else if (ds && ds.complete && Array.isArray(ds.items) && ds.items.length) {
      ui.status.textContent = tf('已有完整清單 {a} 部。重新掃描期間不會覆蓋它，掃完才換新清單；中途取消清單保持原樣。',
        { a: ds.items.length });
      ui.actions.appendChild(scanButton('重新掃描全部', 'primary', function () { runScan(ui, false); }));
      ui.actions.appendChild(scanButton('取消', '', function () { ui.close(); }));
    } else {
      runScan(ui, false);
    }
  }

  /* ============================================================
   * 隨機播放（洗牌佇列預設／純隨機／喜愛等級加權）
   * ============================================================ */
  // 掃描覆蓋保護：收集筆數與站方總數不符、或少於既有清單 80% 時，
  // 視為掃描不完整，不覆蓋正式清單（只留 checkpoint）。
  function scanCoverageProblem(collected, total, existingCount) {
    if (total && collected !== total) return 'total-mismatch';
    if (existingCount > 0 && collected < existingCount * 0.8) return 'shrunk';
    return null;
  }
  // 洗牌佇列抽選：recent 只暫時跳過、不從 remaining 永久剔除；
  // remaining 全是 recent 時允許抽第一個，避免佇列卡死。
  function pickFromRemaining(remaining, recent) {
    var list = (remaining || []).slice();
    if (!list.length) return null;
    var idx = list.findIndex(function (slug) { return !recent[slug]; });
    if (idx === -1) idx = 0;
    var slug = list.splice(idx, 1)[0];
    return { slug: slug, remaining: list };
  }
  // 上一部：以目前 slug 在 history 的位置往前找，並截斷 history，
  // 連按 P 依序往回走，不會在兩部之間往返。
  function previousTarget(history, currentSlug) {
    var list = (history || []).slice();
    var cur = list.lastIndexOf(currentSlug);
    var start = cur === -1 ? list.length - 1 : cur - 1;
    for (var i = start; i >= 0; i--) {
      if (list[i] !== currentSlug) {
        return { slug: list[i], history: list.slice(0, i) };
      }
    }
    return null;
  }
  // 圖片 ZIP entry 去重：同番號第二張起加序號（CODE-2.jpg、CODE-3.jpg…）
  function uniqueZipEntryName(code, used) {
    var base = 'images/' + code;
    var name = base + '.jpg';
    var n = 2;
    while (used[name]) {
      name = base + '-' + n + '.jpg';
      n++;
    }
    used[name] = true;
    return name;
  }
  function scopeKeyOf(items) {
    if (!items.length) return 'empty';
    var raw = items.map(function (it) { return it.slug; }).sort().join(',');
    var hash = 0;
    for (var i = 0; i < raw.length; i++) {
      hash = ((hash << 5) - hash + raw.charCodeAt(i)) | 0;
    }
    return items.length + ':' + hash;
  }

  function pickRandom(pool, mode) {
    if (!pool.length) return null;
    var queue = getQueue();
    var ratings = getRatings();
    var recent = {};
    (queue.history || []).slice(-EXCLUDE_RECENT).forEach(function (s) { recent[s] = true; });
    var candidates = pool.filter(function (it) { return !recent[it.slug]; });
    if (!candidates.length) candidates = pool; // 範圍太小時不強制排除

    var chosen = null;
    if (mode === 'weighted') {
      chosen = weightedPick(candidates, ratings);
    } else if (mode === 'pure') {
      chosen = candidates[Math.floor(Math.random() * candidates.length)];
    } else { // shuffle queue：不重複抽完一輪
      var key = scopeKeyOf(pool);
      var poolSlugs = {};
      pool.forEach(function (it) { poolSlugs[it.slug] = it; });
      var remaining = (queue.scopeKey === key && Array.isArray(queue.remaining))
        ? queue.remaining.filter(function (s) { return poolSlugs[s]; })
        : [];
      if (!remaining.length) {
        remaining = shuffle(pool.map(function (it) { return it.slug; }));
      }
      var picked = pickFromRemaining(remaining, recent);
      chosen = poolSlugs[picked.slug];
      queue.remaining = picked.remaining;
      queue.scopeKey = key;
    }

    queue.mode = mode;
    if (pool.length && pool.length < getItems().length) {
      queue.poolSlugs = pool.map(function (it) { return it.slug; });
    } else {
      delete queue.poolSlugs;
    }
    queue.history = (queue.history || []).concat([chosen.slug]).slice(-500);
    saveQueue(queue);
    return { item: chosen, remaining: queue.remaining ? queue.remaining.length : null };
  }

  function scopedPool() {
    var q = getQueue();
    var items = getItems();
    if (q.poolSlugs && q.poolSlugs.length &&
        q.poolSlugs.length < items.length) {
      var bySlug = {};
      items.forEach(function (it) { bySlug[it.slug] = it; });
      var pool = q.poolSlugs.map(function (slug) { return bySlug[slug]; })
        .filter(Boolean);
      if (pool.length) return pool;
    }
    return items;
  }
  function randomNavigate(pool, mode) {
    if (!pool.length) {
      alert(t('沒有可隨機播放的收藏。請先掃描全部收藏，或放寬目前篩選範圍。'));
      return;
    }
    var result = pickRandom(pool, mode || getQueue().mode || 'shuffle');
    if (result) location.href = result.item.url;
  }

  function previousFromHistory() {
    var queue = getQueue();
    var target = previousTarget(queue.history || [],
      extractSlug(location.pathname));
    if (!target) {
      alert(t('尚無上一部紀錄。'));
      return;
    }
    queue.history = target.history;
    saveQueue(queue);
    location.href = 'https://jable.tv/videos/' + target.slug + '/';
  }

  /* ============================================================
   * 新介面 overlay
   * ============================================================ */
  var overlayState = { query: '', ratingFilter: 'all', durFilter: 'all', folderFilter: 'all', actressFilter: 'all', multiOnly: false, tagFilters: [], tagNone: false, sort: 'rating', mode: 'shuffle', shown: RENDER_BATCH };

  // 介面狀態存本機：點進影片頁再回來，篩選與捲動位置都還在
  function saveOverlayState(scrollTop) {
    try {
      var ov = document.querySelector('.jfp-overlay');
      setRaw('jfp_overlay_state_v1', JSON.stringify({
        query: overlayState.query, ratingFilter: overlayState.ratingFilter,
        durFilter: overlayState.durFilter, folderFilter: overlayState.folderFilter,
        actressFilter: overlayState.actressFilter, tagFilters: overlayState.tagFilters,
        tagNone: overlayState.tagNone, multiOnly: overlayState.multiOnly,
        sort: overlayState.sort, shown: overlayState.shown,
        scrollTop: scrollTop !== undefined ? scrollTop : (ov ? ov.scrollTop : 0)
      }));
    } catch (e) {}
  }
  function restoreOverlayState() {
    try {
      var saved = JSON.parse(getRaw('jfp_overlay_state_v1') || 'null');
      if (!saved || typeof saved !== 'object') return null;
      ['query', 'folderFilter', 'actressFilter']
        .forEach(function (k) { if (typeof saved[k] === 'string') overlayState[k] = saved[k]; });
      var enums = {
        ratingFilter: ['all', 'rated', 'unrated', 'exact5', 'exact4', 'exact3', 'exact2', 'exact1'],
        durFilter: ['all', 'lt60', '60to120', '120to180', 'gt180'],
        sort: ['rating', 'ratingAsc', 'original', 'title', 'code', 'views', 'viewsAsc',
          'hearts', 'heartsAsc', 'duration', 'durationAsc']
      };
      Object.keys(enums).forEach(function (k) {
        if (enums[k].indexOf(saved[k]) !== -1) overlayState[k] = saved[k];
      });
      if (Array.isArray(saved.tagFilters)) {
        overlayState.tagFilters = saved.tagFilters
          .filter(function (t) { return typeof t === 'string' && t; }).slice(0, 20);
      }
      overlayState.tagNone = !!saved.tagNone && !overlayState.tagFilters.length;
      overlayState.multiOnly = !!saved.multiOnly;
      if (saved.shown > 0) {
        overlayState.shown = Math.min(Math.max(RENDER_BATCH, saved.shown), 480);
      }
      return saved;
    } catch (e) { return null; }
  }

  function filteredItems() {
    var items = getItems();
    var ratings = getRatings();
    var folders = getFolders();
    var meta = getMeta();
    var q = overlayState.query.trim().toLowerCase();
    var out = items.filter(function (it) {
      if (q && it.title.toLowerCase().indexOf(q) === -1 && it.code.toLowerCase().indexOf(q) === -1) {
        var mm = meta[it.slug];
        var hay = mm ? actressNames(mm).concat(mm.tags || []).join(' ').toLowerCase() : '';
        if (hay.indexOf(q) === -1) return false;
      }
      var r = ratings[it.slug] || 0;
      var f = overlayState.ratingFilter;
      if (f === 'rated' && r === 0) return false;
      if (f === 'unrated' && r > 0) return false;
      if (f.indexOf('exact') === 0 && r !== parseInt(f.slice(5), 10)) return false;
      var d = overlayState.durFilter;
      var sec = it.durationSec || 0;
      if (d === 'lt60' && sec >= 3600) return false;
      if (d === '60to120' && (sec < 3600 || sec >= 7200)) return false;
      if (d === '120to180' && (sec < 7200 || sec >= 10800)) return false;
      if (d === 'gt180' && sec < 10800) return false;
      var ff = overlayState.folderFilter;
      if (ff === '__none' && (folders.assign[it.slug] || []).length) return false;
      if (ff !== 'all' && ff !== '__none' &&
          (folders.assign[it.slug] || []).indexOf(ff) === -1) return false;
      var m = meta[it.slug];
      var af = overlayState.actressFilter;
      if (af === '__none' &&
          actressEntries(m).some(hasUsableActressName)) return false;
      if (af !== 'all' && af !== '__none' &&
          !actressEntries(m).some(function (a) {
            return a.id === af ||
              (af.indexOf('name:') === 0 && hasUsableActressName(a) &&
               usableActressName(a) === af.slice(5));
          })) return false;
      if (overlayState.multiOnly) {
        var usableIds = {};
        actressEntries(m).forEach(function (a) {
          if (hasUsableActressName(a)) usableIds[a.id] = true;
        });
        if (Object.keys(usableIds).length < 2) return false;
      }
      if (overlayState.tagNone && m && m.tags && m.tags.length) return false;
      if (overlayState.tagFilters.length &&
          !(m && m.v === 2 && matchesAllTags(m.tags, overlayState.tagFilters))) return false;
      return true;
    });
    var sort = overlayState.sort;
    out.sort(function (a, b) {
      if (sort === 'rating') {
        var d = (ratings[b.slug] || 0) - (ratings[a.slug] || 0);
        return d !== 0 ? d : (a.order || 0) - (b.order || 0);
      }
      if (sort === 'title') return a.title.localeCompare(b.title, 'zh-Hant');
      if (sort === 'code') return a.code.localeCompare(b.code, 'en');
      if (sort === 'duration') return (b.durationSec || 0) - (a.durationSec || 0);
      if (sort === 'durationAsc') return (a.durationSec || 0) - (b.durationSec || 0);
      if (sort === 'ratingAsc') {
        var d2 = (ratings[a.slug] || 0) - (ratings[b.slug] || 0);
        return d2 !== 0 ? d2 : (a.order || 0) - (b.order || 0);
      }
      if (sort === 'views') return (b.views || 0) - (a.views || 0);
      if (sort === 'viewsAsc') return (a.views || 0) - (b.views || 0);
      if (sort === 'hearts') return (b.hearts || 0) - (a.hearts || 0);
      if (sort === 'heartsAsc') return (a.hearts || 0) - (b.hearts || 0);
      return (a.order || 0) - (b.order || 0); // original
    });
    return out;
  }

  function starRow(slug, onChange, ratingsIn) {
    var wrap = el('div', 'jfp-stars');
    var ratings = ratingsIn || getRatings();
    var current = ratings[slug] || 0;
    for (var i = 1; i <= 5; i++) {
      (function (value) {
        var star = el('button', 'jfp-star' + (value <= current ? ' on' : ''), '★');
        star.setAttribute('data-tip', tf('{n} 星（再點一次取消評級）', { n: value }));
        star.addEventListener('click', function (ev) {
          ev.stopPropagation();
          var now = getRatings()[slug] || 0;
          setRating(slug, now === value ? 0 : value);
          if (onChange) onChange();
        });
        wrap.appendChild(star);
      })(i);
    }
    return wrap;
  }

  function chipsHtml(it, foldersIn, metaIn) {
    var folders = foldersIn || getFolders();
    var names = (folders.assign[it.slug] || []).map(function (id) {
      var f = folders.list.filter(function (x) { return x.id === id; })[0];
      return f ? f.name : null;
    }).filter(Boolean);
    var m = (metaIn || getMeta())[it.slug];
    var parts = [];
    if (names.length) parts.push('📁 ' + names.join('、'));
    if (m && m.actresses && m.actresses.length) parts.push(actressNames(m).join('、'));
    if (m && m.tags && m.tags.length) parts.push(m.tags.slice(0, 4).join(' · '));
    if (!parts.length) return '';
    return '<div class="jfp-sub" style="color:#6f6f80"><span>' +
      escapeHtml(parts.join('　')) + '</span></div>';
  }

  function folderAssignModal(it, onDone) {
    injectStyles();
    var back = el('div', 'jfp-modal-back');
    var modal = el('div', 'jfp-modal');
    modal.innerHTML = '<h2>' + t('加入資料夾') + '</h2><p>' + escapeHtml(it.code) + '</p>' +
      '<div class="jfp-folder-list"></div>' +
      '<div class="jfp-row"><input type="text" class="jfp-new-folder" placeholder="' + t('新資料夾名稱') + '" ' +
      'style="flex:1;background:#1d1d24;color:#ececf1;border:1px solid #3a3a46;border-radius:9px;padding:8px 10px">' +
      '<button class="jfp-btn jfp-add-folder">' + t('建立並加入') + '</button>' +
      '<button class="jfp-btn primary jfp-folder-close">' + t('完成') + '</button></div>';
    back.appendChild(modal);
    document.body.appendChild(back);
    function renderList() {
      var folders = getFolders();
      var assigned = folders.assign[it.slug] || [];
      var list = modal.querySelector('.jfp-folder-list');
      list.innerHTML = folders.list.length ? '' : '<p>' + t('尚無資料夾，先在下方建立。') + '</p>';
      folders.list.forEach(function (f) {
        var label = el('label');
        label.style.cssText = 'display:flex;gap:8px;align-items:center;padding:6px 0;cursor:pointer';
        var cb = el('input');
        cb.type = 'checkbox';
        cb.checked = assigned.indexOf(f.id) !== -1;
        cb.addEventListener('change', function () {
          var cur = getFolders();
          var arr = cur.assign[it.slug] || [];
          if (cb.checked && arr.indexOf(f.id) === -1) arr.push(f.id);
          if (!cb.checked) arr = arr.filter(function (x) { return x !== f.id; });
          if (arr.length) cur.assign[it.slug] = arr; else delete cur.assign[it.slug];
          saveFolders(cur);
        });
        label.appendChild(cb);
        label.appendChild(document.createTextNode(f.name));
        list.appendChild(label);
      });
    }
    renderList();
    modal.querySelector('.jfp-add-folder').addEventListener('click', function () {
      var input = modal.querySelector('.jfp-new-folder');
      var name = input.value.trim();
      if (!name) return;
      var folders = getFolders();
      var id = 'f' + Date.now().toString(36);
      folders.list.push({ id: id, name: name });
      var arr = folders.assign[it.slug] || [];
      arr.push(id);
      folders.assign[it.slug] = arr;
      saveFolders(folders);
      input.value = '';
      renderList();
    });
    modal.querySelector('.jfp-folder-close').addEventListener('click', function () {
      back.remove();
      if (onDone) onDone();
    });
  }


  // 手動歸類：補女優名與標籤，標記 manual 後自動抓取不會覆蓋；
  // 移除站方女優/標籤會記入 removed 清單，補抓時不會加回來。
  function manualClassifyModal(it, onDone) {
    injectStyles();
    var meta = getMeta();
    var old = meta[it.slug] || {};
    var actresses = actressEntries(old).map(function (a) {
      return Object.assign({}, a);
    });
    var tags = (old.tags || []).slice();
    var addedTags = {};
    var removedTags = {};
    var removedActressIds = {};
    var back = el('div', 'jfp-modal-back');
    var modal = el('div', 'jfp-modal');
    modal.style.maxWidth = '640px';
    modal.innerHTML = '<h2>' + t('手動歸類') + '</h2><p>' + escapeHtml(it.code) + '</p>' +
      '<p style="margin-top:14px"><b>' + t('女優') + '</b></p>' +
      '<div class="jfp-mc-actresses" style="display:flex;flex-wrap:wrap;gap:6px"></div>' +
      '<div class="jfp-row">' +
      '<input type="text" class="jfp-mc-actress-input" list="jfp-mc-actress-list" ' +
      'placeholder="' + t('輸入女優名後按新增（或 Enter）') + '" ' +
      'style="flex:1;background:#1d1d24;color:#ececf1;border:1px solid #3a3a46;border-radius:9px;padding:8px 10px">' +
      '<datalist id="jfp-mc-actress-list"></datalist>' +
      '<button class="jfp-btn jfp-mc-add-actress">' + t('新增女優') + '</button></div>' +
      '<p style="margin-top:14px"><b>' + t('標籤') + '</b></p>' +
      '<div class="jfp-mc-tags" style="display:flex;flex-wrap:wrap;gap:6px"></div>' +
      '<div class="jfp-row">' +
      '<input type="text" class="jfp-mc-tag-input" list="jfp-mc-tag-list" ' +
      'placeholder="' + t('輸入標籤後按新增（或 Enter），可自創') + '" ' +
      'style="flex:1;background:#1d1d24;color:#ececf1;border:1px solid #3a3a46;border-radius:9px;padding:8px 10px">' +
      '<datalist id="jfp-mc-tag-list"></datalist>' +
      '<button class="jfp-btn jfp-mc-add-tag">' + t('新增標籤') + '</button></div>' +
      '<p style="color:#8b8b9c;font-size:12.5px">' + t('點名稱旁的 × 可移除。手動補的女優與標籤，之後補抓/修復不會覆蓋或加回已移除的。') + '</p>' +
      '<div class="jfp-row"><button class="jfp-btn jfp-mc-cancel">' + t('取消') + '</button>' +
      '<button class="jfp-btn primary jfp-mc-save">' + t('儲存歸類') + '</button></div>';
    back.appendChild(modal);
    document.body.appendChild(back);
    // suggestions from existing library data
    var nameSet = {};
    var tagSet = {};
    Object.keys(meta).forEach(function (slug) {
      actressEntries(meta[slug]).forEach(function (a) {
        if (hasUsableActressName(a)) nameSet[usableActressName(a)] = true;
      });
      (meta[slug].tags || []).forEach(function (t) { tagSet[t] = true; });
    });
    var nameList = modal.querySelector('#jfp-mc-actress-list');
    Object.keys(nameSet).sort().forEach(function (n) {
      var o = el('option'); o.value = n; nameList.appendChild(o);
    });
    var tagList = modal.querySelector('#jfp-mc-tag-list');
    Object.keys(tagSet).sort().forEach(function (t) {
      var o = el('option'); o.value = t; tagList.appendChild(o);
    });
    function chip(label, onRemove) {
      var c = el('span', '', label + ' ');
      c.style.cssText = 'background:#23232e;border:1px solid #3a3a46;border-radius:999px;' +
        'padding:4px 6px 4px 12px;font-size:13px;display:inline-flex;gap:4px;align-items:center';
      var x = el('button', '', '×');
      x.style.cssText = 'background:none;border:none;color:#e0657a;cursor:pointer;font-size:15px;padding:0 4px';
      x.addEventListener('click', onRemove);
      c.appendChild(x);
      return c;
    }
    function renderChips() {
      var aWrap = modal.querySelector('.jfp-mc-actresses');
      aWrap.innerHTML = actresses.length ? '' : '<span style="color:#8b8b9c">' + t('尚無女優資料') + '</span>';
      actresses.forEach(function (a, idx) {
        aWrap.appendChild(chip(actressDisplayName(a) + (a.manual ? t('（手動）') : ''), function () {
          if (!a.manual && a.id && a.id.indexOf('name:') !== 0) removedActressIds[a.id] = true;
          actresses.splice(idx, 1);
          renderChips();
        }));
      });
      var tWrap = modal.querySelector('.jfp-mc-tags');
      tWrap.innerHTML = tags.length ? '' : '<span style="color:#8b8b9c">' + t('尚無標籤') + '</span>';
      tags.forEach(function (tag, idx) {
        tWrap.appendChild(chip(tag + (addedTags[tag] ? t('（手動）') : ''), function () {
          if (addedTags[tag]) delete addedTags[tag];
          else removedTags[tag] = true;
          tags.splice(idx, 1);
          renderChips();
        }));
      });
    }
    renderChips();
    function addActress() {
      var input = modal.querySelector('.jfp-mc-actress-input');
      var name = input.value.trim();
      if (!name) return;
      var exists = actresses.some(function (a) {
        return hasUsableActressName(a) && usableActressName(a) === name;
      });
      if (!exists) {
        var unresolved = actresses.filter(function (a) {
          return !hasUsableActressName(a);
        })[0];
        if (unresolved) {
          unresolved.name = name;
          unresolved.manual = true;
          delete unresolved.nameDead;
          delete removedActressIds[unresolved.id];
        } else {
          actresses.push({ id: 'name:' + name, name: name, manual: true });
        }
      }
      input.value = '';
      renderChips();
      input.focus();
    }
    function addTag() {
      var input = modal.querySelector('.jfp-mc-tag-input');
      var tag = input.value.trim();
      if (!tag) return;
      if (tags.indexOf(tag) === -1) {
        tags.push(tag);
        addedTags[tag] = true;
        delete removedTags[tag];
      }
      input.value = '';
      renderChips();
      input.focus();
    }
    modal.querySelector('.jfp-mc-add-actress').addEventListener('click', addActress);
    modal.querySelector('.jfp-mc-add-tag').addEventListener('click', addTag);
    modal.querySelector('.jfp-mc-actress-input').addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter') { ev.preventDefault(); addActress(); }
    });
    modal.querySelector('.jfp-mc-tag-input').addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter') { ev.preventDefault(); addTag(); }
    });
    modal.querySelector('.jfp-mc-cancel').addEventListener('click', function () {
      back.remove();
    });
    modal.querySelector('.jfp-mc-save').addEventListener('click', function () {
      var manualTags = (old.manualTags || []).filter(function (t) {
        return !removedTags[t] && tags.indexOf(t) !== -1;
      });
      Object.keys(addedTags).forEach(function (t) {
        if (manualTags.indexOf(t) === -1) manualTags.push(t);
      });
      var finalRemovedTags = (old.removedTags || []).filter(function (t) {
        return tags.indexOf(t) === -1;
      });
      Object.keys(removedTags).forEach(function (t) {
        if (finalRemovedTags.indexOf(t) === -1) finalRemovedTags.push(t);
      });
      var presentIds = {};
      actresses.forEach(function (a) { presentIds[a.id] = true; });
      var finalRemovedIds = (old.removedActressIds || []).filter(function (id) {
        return !presentIds[id];
      });
      Object.keys(removedActressIds).forEach(function (id) {
        if (!presentIds[id] && finalRemovedIds.indexOf(id) === -1) finalRemovedIds.push(id);
      });
      var entry = Object.assign({}, old, {
        actresses: actresses,
        tags: tags,
        manualTags: manualTags,
        removedTags: finalRemovedTags,
        removedActressIds: finalRemovedIds,
        v: 2,
        at: new Date().toISOString()
      });
      if (!(old.v === 2 && !old.needsFetch)) entry.needsFetch = true;
      else delete entry.needsFetch;
      var fresh = getMeta();
      fresh[it.slug] = entry;
      saveMeta(fresh);
      scheduleBackupCheck(t('手動歸類有變更'));
      back.remove();
      if (onDone) onDone();
    });
  }

  function manageFoldersModal(onDone) {
    injectStyles();
    var back = el('div', 'jfp-modal-back');
    var modal = el('div', 'jfp-modal');
    modal.innerHTML = '<h2>' + t('管理資料夾') + '</h2><div class="jfp-folder-list"></div>' +
      '<div class="jfp-row"><input type="text" class="jfp-new-folder" placeholder="' + t('新資料夾名稱') + '" ' +
      'style="flex:1;background:#1d1d24;color:#ececf1;border:1px solid #3a3a46;border-radius:9px;padding:8px 10px">' +
      '<button class="jfp-btn jfp-add-folder">' + t('建立') + '</button>' +
      '<button class="jfp-btn primary jfp-folder-close">' + t('完成') + '</button></div>';
    back.appendChild(modal);
    document.body.appendChild(back);
    function renderList() {
      var folders = getFolders();
      var counts = {};
      Object.keys(folders.assign).forEach(function (slug) {
        folders.assign[slug].forEach(function (id) { counts[id] = (counts[id] || 0) + 1; });
      });
      var list = modal.querySelector('.jfp-folder-list');
      list.innerHTML = folders.list.length ? '' : '<p>' + t('尚無資料夾。') + '</p>';
      folders.list.forEach(function (f) {
        var row = el('div');
        row.style.cssText = 'display:flex;gap:8px;align-items:center;padding:6px 0';
        var name = el('span', '', tf('{name}（{n} 部）', { name: f.name, n: counts[f.id] || 0 }));
        name.style.flex = '1';
        var rename = el('button', 'jfp-tool', t('改名'));
        rename.addEventListener('click', function () {
          var next = prompt(t('資料夾新名稱'), f.name);
          if (!next || !next.trim()) return;
          var cur = getFolders();
          cur.list.forEach(function (x) { if (x.id === f.id) x.name = next.trim(); });
          saveFolders(cur);
          renderList();
        });
        var del = el('button', 'jfp-tool', t('刪除'));
        del.addEventListener('click', function () {
          if (!confirm(tf('刪除資料夾「{name}」？影片本身與站方收藏不受影響。', { name: f.name }))) return;
          var cur = getFolders();
          cur.list = cur.list.filter(function (x) { return x.id !== f.id; });
          Object.keys(cur.assign).forEach(function (slug) {
            cur.assign[slug] = cur.assign[slug].filter(function (x) { return x !== f.id; });
            if (!cur.assign[slug].length) delete cur.assign[slug];
          });
          saveFolders(cur);
          renderList();
        });
        row.appendChild(name);
        row.appendChild(rename);
        row.appendChild(del);
        list.appendChild(row);
      });
    }
    renderList();
    modal.querySelector('.jfp-add-folder').addEventListener('click', function () {
      var input = modal.querySelector('.jfp-new-folder');
      var name = input.value.trim();
      if (!name) return;
      var folders = getFolders();
      folders.list.push({ id: 'f' + Date.now().toString(36), name: name });
      saveFolders(folders);
      input.value = '';
      renderList();
    });
    modal.querySelector('.jfp-folder-close').addEventListener('click', function () {
      back.remove();
      if (onDone) onDone();
    });
  }

  // 從影片頁解析站方女優與標籤（2026-12-25 實測結構）：
  // 女優 /models/{32字元hash}/，連結文字僅姓名首字，完整姓名可能在 title/aria-label/img alt；
  // 分類 /categories/{slug}/（文字 // 前綴）、標籤 /tags/{slug}/（文字 # 前綴），兩組合併為標籤。
  function inChrome(a) {
    var n = a;
    while (n && n !== a.ownerDocument) {
      var tag = (n.tagName || '').toLowerCase();
      if (tag === 'nav' || tag === 'header' || tag === 'footer' || tag === 'aside') return true;
      n = n.parentNode;
    }
    return false;
  }

  // 實測結構（2026-12-25）：左側隱藏抽屜有 111 條全站 /tags/ 連結；
  // 該片分類/標籤在資訊區 h5 容器（// 分類 + # 標籤，約 13 條）；
  // 女優連結在 h4 下方 h6 列，文字僅首字。整頁掃描會把全站標籤掛到每部片。
  function parseMeta(doc) {
    var actresses = [];
    var seenModel = {};
    var modelLinks = Array.prototype.slice.call(
      doc.querySelectorAll('a[href*="/models/"]')).filter(function (a) {
        return /\/models\/[^/?#]+/.test(a.getAttribute('href') || '') && !inChrome(a);
      });
    var inH6 = modelLinks.filter(function (a) {
      var n = a.parentNode;
      while (n) {
        if ((n.tagName || '').toLowerCase() === 'h6') return true;
        n = n.parentNode;
      }
      return false;
    });
    (inH6.length ? inH6 : modelLinks).forEach(function (a) {
      var m = (a.getAttribute('href') || '').match(/\/models\/([^/?#]+)/);
      if (m) { try { m[1] = decodeURIComponent(m[1]); } catch (e) { /* keep raw */ } }
      if (!m || seenModel[m[1]]) return;
      seenModel[m[1]] = true;
      var img = a.querySelector ? a.querySelector('img') : null;
      var candidates = [
        a.getAttribute('title'), a.getAttribute('aria-label'),
        img && img.getAttribute('alt'), img && img.getAttribute('title'),
        a.getAttribute('data-name'), a.getAttribute('data-original-title')
      ].map(cleanActressName).filter(isValidActressName);
      var text = (a.textContent || '').replace(/\s+/g, ' ').trim();
      actresses.push({
        id: m[1],
        // 只有驗證通過的完整姓名才存；否則只留首字（或空），等女優頁解析
        name: candidates.length ? candidates[0]
          : (text.length === 1 ? text : (isValidActressName(text) ? cleanActressName(text) : ''))
      });
    });

    var tags = [];
    var seenTag = {};
    function addTagLinks(links) {
      links.forEach(function (a) {
        var text = (a.textContent || '').replace(/\s+/g, ' ').trim()
          .replace(/^#+\s*/, '').replace(/^\/\/\s*/, '').trim();
        if (!text || text.length > 40 || seenTag[text]) return;
        seenTag[text] = true;
        tags.push(text);
      });
    }
    // 優先：含分類/標籤連結的 h5 容器（條數合理者），排除導覽區
    var h5s = Array.prototype.slice.call(doc.querySelectorAll('h5')).filter(function (h) {
      if (inChrome(h)) return false;
      var links = h.querySelectorAll('a[href*="/tags/"], a[href*="/categories/"]');
      return links.length >= 1 && links.length <= 40;
    });
    if (h5s.length) {
      addTagLinks(Array.prototype.slice.call(
        h5s[0].querySelectorAll('a[href*="/tags/"], a[href*="/categories/"]')));
    } else {
      // 備援：非導覽區的分類/標籤連結，但總量異常（>40）視為全站列表，不採用
      var rest = Array.prototype.slice.call(
        doc.querySelectorAll('a[href*="/tags/"], a[href*="/categories/"]'))
        .filter(function (a) { return !inChrome(a); });
      if (rest.length <= 40) addTagLinks(rest);
    }
    return { actresses: actresses, tags: tags };
  }

  // 女優以站方 ID 認定同一人；舊資料只有名稱字串，轉成 name: 鍵相容
  function actressEntries(m) {
    if (!m || !m.actresses) return [];
    return m.actresses.map(function (a) {
      return typeof a === 'string' ? { id: 'name:' + a, name: a } : a;
    });
  }
  function actressNames(m) {
    return actressEntries(m)
      .filter(hasUsableActressName)
      .map(usableActressName);
  }

  // 女優完整姓名解析：屬性沒有時抓 /models/{hash}/ 頁面，
  // 只接受通過驗證的候選（og:title → title → h1-h3，排除導覽文字）；
  // 解析失敗不寫快取，保留首字待修復流程重試。
  var modelNameCache = null;
  function loadModelCache() {
    if (!modelNameCache) modelNameCache = loadJSON('jfp_models_v1', {});
    var dirty = false;
    Object.keys(modelNameCache).forEach(function (id) {
      var cleaned = cleanActressName(modelNameCache[id]);
      if (!isValidActressName(cleaned)) { delete modelNameCache[id]; dirty = true; }
      else if (cleaned !== modelNameCache[id]) { modelNameCache[id] = cleaned; dirty = true; }
    });
    if (dirty) saveJSON('jfp_models_v1', modelNameCache);
    return modelNameCache;
  }
  function extractModelName(doc) {
    var entries = [];
    function pushMeta(sel, source) {
      var n = doc.querySelector(sel);
      if (n) entries.push({ text: n.getAttribute('content') || '', source: source });
    }
    pushMeta('meta[property="og:title"]', 'og:title');
    pushMeta('meta[name="twitter:title"]', 'twitter:title');
    if (doc.title) entries.push({ text: doc.title, source: 'title' });
    Array.prototype.slice.call(doc.querySelectorAll('script[type="application/ld+json"]'))
      .forEach(function (sc) {
        try {
          var data = JSON.parse(sc.textContent || 'null');
          var nodes = Array.isArray(data) ? data : [data];
          nodes.forEach(function (node) {
            if (node && node.name) entries.push({ text: String(node.name), source: 'json-ld' });
            if (node && Array.isArray(node['@graph'])) {
              node['@graph'].forEach(function (g) {
                if (g && g.name) entries.push({ text: String(g.name), source: 'json-ld' });
              });
            }
          });
        } catch (e) { /* ignore malformed JSON-LD */ }
      });
    var crumbs = doc.querySelectorAll(
      '.breadcrumb li, nav[aria-label="breadcrumb"] li, [class*="breadcrumb"] a');
    if (crumbs.length) {
      entries.push({
        text: (crumbs[crumbs.length - 1].textContent || '').replace(/\s+/g, ' ').trim(),
        source: 'breadcrumb'
      });
    }
    Array.prototype.slice.call(doc.querySelectorAll('h1, h2, h3'))
      .filter(function (h) { return !inChrome(h); })
      .forEach(function (h) {
        entries.push({
          text: (h.textContent || '').replace(/\s+/g, ' ').trim(),
          source: (h.tagName || '').toLowerCase()
        });
      });
    return { picked: pickActressNameFromTexts(entries), entries: entries };
  }
  async function fetchModelName(id) {
    var resp = await fetch('/models/' + id + '/', { credentials: 'same-origin' });
    var html = await resp.text();
    if (resp.status === 429 || resp.status === 403 ||
        /Error 1015|rate limited|banned you temporarily/i.test(html)) {
      var err = new Error(t('站方限流'));
      err.rateLimited = true;
      throw err;
    }
    if (!resp.ok) throw new Error('HTTP ' + resp.status);
    return extractModelName(new DOMParser().parseFromString(html, 'text/html'));
  }
  async function resolveActressName(entry) {
    if (isValidActressName(entry.name)) return cleanActressName(entry.name);
    var cache = loadModelCache();
    if (cache[entry.id]) return cache[entry.id];
    var result;
    try {
      result = await fetchModelName(entry.id);
    } catch (err) {
      if (err && err.rateLimited) throw err; // 限流全停
      return entry.name && entry.name.length === 1 ? entry.name : '';
    }
    await sleep(900 + Math.random() * 500); // 女優頁之間也要間隔
    if (result.picked) {
      cache[entry.id] = result.picked.name;
      saveJSON('jfp_models_v1', cache);
      return result.picked.name;
    }
    return entry.name && entry.name.length === 1 ? entry.name : '';
  }

  // 找出名稱未解析（被誤抓成「選片」等）的女優：以站方 ID 去重，
  // 修復只需抓這些女優頁，不必重抓影片頁。
  function cleanStoredActressNames(meta) {
    var changed = 0;
    Object.keys(meta || {}).forEach(function (slug) {
      var m = meta[slug];
      if (!m || !Array.isArray(m.actresses)) return;
      m.actresses.forEach(function (a) {
        if (!a || typeof a !== 'object' || !a.name || a.manual) return;
        var cleaned = cleanActressName(a.name);
        if (isValidActressName(cleaned) && cleaned !== a.name) {
          a.name = cleaned;
          changed++;
        } else if (!isValidActressName(cleaned) && cleaned.length >= 2 && !a.nameDead) {
          var hint = cleaned.match(/^(.{1})（[0-9a-f]{6}）$/);
          a.name = hint ? hint[1] : '';
          changed++;
        }
      });
    });
    return changed;
  }
  function collectInvalidActresses(meta) {
    var byId = {};
    var affected = {};
    var unrepairable = 0;
    Object.keys(meta || {}).forEach(function (slug) {
      actressEntries(meta[slug]).forEach(function (a) {
        if (a.nameDead || a.manual) return;
        if (isValidActressName(a.name)) return;
        if (!a.id || String(a.id).indexOf('name:') === 0) { unrepairable++; return; }
        if (!byId[a.id]) byId[a.id] = { id: a.id, count: 0 };
        byId[a.id].count++;
        affected[slug] = true;
      });
    });
    return {
      list: Object.keys(byId).map(function (id) { return byId[id]; })
        .sort(function (a, b) { return b.count - a.count; }),
      affectedFilms: Object.keys(affected).length,
      unrepairable: unrepairable
    };
  }
  function markActressNameDead(meta, id) {
    var films = 0;
    Object.keys(meta).forEach(function (slug) {
      var m = meta[slug];
      if (!m || !Array.isArray(m.actresses)) return;
      var hit = false;
      m.actresses.forEach(function (a) {
        if (a && typeof a === 'object' && a.id === id) { a.nameDead = true; hit = true; }
      });
      if (hit) films++;
    });
    return films;
  }
  function applyActressName(meta, id, name) {
    var films = 0;
    Object.keys(meta).forEach(function (slug) {
      var m = meta[slug];
      if (!m || !Array.isArray(m.actresses)) return;
      var hit = false;
      m.actresses.forEach(function (a) {
        if (a && typeof a === 'object' && a.id === id) { a.name = name; hit = true; }
      });
      if (hit) films++;
    });
    return films;
  }

  // 修復女優名稱：先只抓 1 位驗證解析結果，使用者確認正確才繼續其餘；
  // 單線、間隔 2–2.8 秒、限流即停、已修好的跳過（可續跑）。
  async function repairActressNames(onDone) {
    var items = getItems();
    var meta = getMeta();
    if (cleanStoredActressNames(meta)) saveMeta(meta);
    var invalid = collectInvalidActresses(meta);
    if (!invalid.list.length) {
      alert(tf('女優名稱都已解析，沒有需要修復的。{extra}',
        { extra: invalid.unrepairable
            ? tf('（另有 {n} 筆舊資料沒有站方 ID，無法修復，需重抓該片標籤。）', { n: invalid.unrepairable })
            : '' }));
      return;
    }
    var estMin = Math.max(1, Math.round(invalid.list.length * 2.4 / 60));
    if (!confirm(tf('發現 {a} 位女優名稱未解析（被誤抓成「選片」等導覽文字），影響 {films} 部。\n修復只需抓這 {a} 個女優頁（約 {min} 分鐘），不用重抓影片。\n會先只抓 1 位給你驗證，正確才繼續；限流會立即停，已修好的保留。繼續？',
      { a: invalid.list.length, films: invalid.affectedFilms, min: estMin }))) return;
    injectStyles();
    var back = el('div', 'jfp-modal-back');
    var modal = el('div', 'jfp-modal');
    modal.innerHTML = '<h2>' + t('修復女優名稱') + '</h2><p class="jfp-img-status">' + t('先抓 1 位驗證解析…') + '</p>' +
      '<div class="jfp-progress"><div></div></div><div class="jfp-row"></div>';
    back.appendChild(modal);
    document.body.appendChild(back);
    var status = modal.querySelector('.jfp-img-status');
    var bar = modal.querySelector('.jfp-progress>div');
    var row = modal.querySelector('.jfp-row');
    var cancelled = false;
    var cancelBtn = el('button', 'jfp-btn danger', t('取消（保留已修復）'));
    cancelBtn.addEventListener('click', function () { cancelled = true; });
    row.appendChild(cancelBtn);
    function finish(text) {
      saveMeta(meta);
      status.textContent = text;
      bar.style.width = '100%';
      row.innerHTML = '';
      var closeBtn = el('button', 'jfp-btn primary', t('關閉'));
      closeBtn.addEventListener('click', function () {
        back.remove();
        if (onDone) onDone();
      });
      row.appendChild(closeBtn);
    }
    function diagText(entries) {
      return entries.slice(0, 12).map(function (e) {
        return e.source + '：' + String(e.text || '').slice(0, 60);
      }).join('\n');
    }
    var titleBySlug = {};
    items.forEach(function (it) { titleBySlug[it.slug] = it.title || ''; });
    var cache = loadModelCache();
    var repaired = 0;
    var failures = 0;
    var failureDiag = [];
    var deadSkipped = 0;
    var filmsUpdated = 0;
    // 驗證關卡：逐位試到第一位抓得到姓名的為止；404 女優頁標記後跳過，不擋整批
    var probeIndex = -1;
    var first = null;
    var probe = null;
    for (var pi = 0; pi < invalid.list.length; pi++) {
      if (cancelled) break;
      if (pi > 0) await sleep(2000 + Math.random() * 800);
      var candidate = invalid.list[pi];
      try {
        probe = await fetchModelName(candidate.id);
      } catch (err) {
        if (err && err.rateLimited) {
          finish(t('站方限流中，已停止。等網站恢復正常瀏覽後再按修復續跑，已標記的保留。'));
          return;
        }
        if (/HTTP (404|410)/.test(err.message || '')) {
          markActressNameDead(meta, candidate.id);
          deadSkipped++;
          saveMeta(meta);
          status.textContent = tf('第 {n} 位女優頁不存在（404），已標記跳過，試下一位…', { n: pi + 1 });
          continue;
        }
        failures++;
        continue;
      }
      if (!probe.picked) {
        finish(t('女優頁解析不到姓名，已停止、沒有繼續抓。請截圖下面這段給我（遮住不想露出的標題）：') + '\n' +
          diagText(probe.entries));
        status.style.whiteSpace = 'pre-wrap';
        return;
      }
      first = candidate;
      probeIndex = pi;
      break;
    }
    if (!first) {
      var remain0 = collectInvalidActresses(meta).list.length;
      finish(tf('完成。{dead}{fail}{remain}',
        { dead: deadSkipped
            ? tf('{n} 位女優頁站方已不存在（404），已標記不再重試，名稱維持未解析但不擋修復。', { n: deadSkipped })
            : '',
          fail: failures ? tf('另有 {n} 位抓取失敗，稍後再按修復重試。', { n: failures }) : '',
          remain: remain0 ? tf('尚有 {n} 位未解析。', { n: remain0 }) : t('沒有其他未解析女優了。') }));
      return;
    }
    var inTitles = 0;
    Object.keys(meta).forEach(function (slug) {
      var hit = actressEntries(meta[slug]).some(function (a) { return a.id === first.id; });
      if (hit && (titleBySlug[slug] || '').indexOf(probe.picked.name) !== -1) inTitles++;
    });
    if (!confirm(tf('驗證第 1 位（收藏中 {count} 部）：解析出「{name}」（來源 {source}；你的收藏標題中有 {inTitles} 部含此名）。\n正確按「確定」繼續修復其餘 {rest} 位；不對按「取消」，我不會繼續抓。',
      { count: first.count, name: probe.picked.name, source: probe.picked.source,
        inTitles: inTitles, rest: invalid.list.length - probeIndex - 1 }))) {
      finish(t('你取消了驗證，未套用、未繼續抓。請截圖下面這段給我（遮住不想露出的標題）：') + '\n' +
        diagText(probe.entries));
      status.style.whiteSpace = 'pre-wrap';
      return;
    }
    cache[first.id] = probe.picked.name;
    saveJSON('jfp_models_v1', cache);
    filmsUpdated += applyActressName(meta, first.id, probe.picked.name);
    repaired++;
    saveMeta(meta);
    var rateLimited = false;
    for (var i = probeIndex + 1; i < invalid.list.length; i++) {
      if (cancelled) break;
      await sleep(2000 + Math.random() * 800);
      if (cancelled) break;
      var entry = invalid.list[i];
      try {
        var result = await fetchModelName(entry.id);
        if (result.picked) {
          cache[entry.id] = result.picked.name;
          filmsUpdated += applyActressName(meta, entry.id, result.picked.name);
          repaired++;
        } else {
          failures++;
          if (failureDiag.length < 10) {
            failureDiag.push(tf('ID {id}…（{count} 部）解析不到姓名，候選：{cands}',
              { id: String(entry.id).slice(0, 4), count: entry.count,
                cands: result.entries.slice(0, 4).map(function (e) {
                  return e.source + '=' + String(e.text || '').slice(0, 30);
                }).join('；') }));
          }
        }
      } catch (err) {
        if (err && err.rateLimited) { rateLimited = true; break; }
        if (/HTTP (404|410)/.test(err.message || '')) {
          markActressNameDead(meta, entry.id);
          deadSkipped++;
        } else {
          failures++;
          if (failureDiag.length < 10) {
            failureDiag.push(tf('ID {id}…（{count} 部）抓取失敗：{reason}',
              { id: String(entry.id).slice(0, 4), count: entry.count,
                reason: err.message || err }));
          }
        }
      }
      if ((i + 1) % 10 === 0) {
        saveMeta(meta);
        saveJSON('jfp_models_v1', cache);
      }
      if ((i + 1) % 5 === 0 || i === invalid.list.length - 1) {
        status.textContent = tf('修復中：{a} / {b} 位（成功 {ok}、失敗 {fail}）…',
          { a: i + 1, b: invalid.list.length, ok: repaired, fail: failures });
        bar.style.width = ((i + 1) / invalid.list.length * 100) + '%';
      }
    }
    saveJSON('jfp_models_v1', cache);
    var remain = collectInvalidActresses(meta).list.length;
    finish(tf('{head}本次修復 {a} / {b} 位女優，更新 {films} 部片的名稱{dead}{fail}{remain}{diag}',
      { head: rateLimited ? t('站方限流，已立即停止。等恢復後再按修復，只會續抓未修好的。')
          : cancelled ? t('已取消。') : t('完成。'),
        a: repaired, b: invalid.list.length, films: filmsUpdated,
        dead: deadSkipped ? tf('；{n} 位女優頁不存在（404）已標記不再重試', { n: deadSkipped }) : '',
        fail: failures ? tf('；{n} 位解析不到姓名（維持未解析）', { n: failures }) : '',
        remain: remain ? tf('；尚有 {n} 位未解析。', { n: remain }) : t('；全部女優名稱已解析。'),
        diag: failureDiag.length
          ? '\n' + t('失敗明細（可貼到 GitHub Issues）：') + '\n' + failureDiag.join('\n')
          : '' }));
    status.style.whiteSpace = 'pre-wrap';
  }


  function actressAuditReportText(audit) {
    var lines = [];
    lines.push(tf('收藏 {a} 部、女優ID {b} 個', { a: audit.totalFilms, b: audit.distinctIds }));
    lines.push(tf('無女優資料影片：{a} 部；無有效女優名影片：{b} 部',
      { a: audit.filmsNoActress, b: audit.filmsNoUsable }));
    lines.push(tf('未解析女優ID：{a} 個（影響 {films} 部）；女優頁已不存在：{dead} 個',
      { a: audit.unresolvedIds.length, films: audit.unresolvedFilms, dead: audit.deadIds.length }));
    lines.push(tf('同名多ID（可能是不同人同名、或同一人多頁）：{n} 組', { n: audit.homonyms.length }));
    audit.homonyms.slice(0, 15).forEach(function (h) {
      lines.push(tf('  {name}：{ids} 個ID、{films} 部', { name: h.name, ids: Object.keys(h.ids).length, films: h.films }));
    });
    lines.push(tf('同ID多名（同一ID被解析成不同名字）：{n} 個', { n: audit.multiNameIds.length }));
    audit.multiNameIds.slice(0, 15).forEach(function (x) {
      lines.push(tf('  ID {id}…：{names}（{films} 部）',
        { id: String(x.id).slice(0, 4), names: Object.keys(x.names).join(' / '), films: x.films }));
    });
    lines.push(tf('疑似截斷ID（舊版解析截斷 slug，可能合併不同人）：{n} 個',
      { n: audit.suspiciousIds.length }));
    audit.suspiciousIds.slice(0, 20).forEach(function (x) {
      lines.push(tf('  {id}：{films} 部，名稱 {names}',
        { id: x.id, films: x.films,
          names: Object.keys(x.names).join(' / ') || t('未解析') }));
    });
    lines.push(tf('純英文短名（需確認是否完整姓名）：{names}',
      { names: audit.genericNames.join('、') || t('無') }));
    lines.push(tf('手動歸類筆數：{a}；女優名快取與收藏不一致：{b} 個',
      { a: audit.manualEntries, b: audit.cacheMismatch }));
    return lines.join('\n');
  }

  function suspiciousActressFilms(items, meta) {
    var audit = computeActressAudit(items, meta, null);
    var badIds = {};
    audit.suspiciousIds.forEach(function (x) { badIds[x.id] = true; });
    audit.unresolvedIds.forEach(function (x) { badIds[x.id] = true; });
    return items.filter(function (it) {
      var m = meta[it.slug];
      if (m && m.dead) return false;
      return actressEntries(m).some(function (a) {
        return !a.manual && badIds[a.id];
      });
    });
  }

  // 重抓可疑影片頁：用修正後的完整 slug 解析取代舊的截斷ID，
  // 手動歸類與已移除清單保留；單線限速、限流即停。
  async function refetchSuspiciousFilms(onDone) {
    var all = getItems();
    var meta = getMeta();
    if (cleanStoredActressNames(meta)) saveMeta(meta);
    var targets = suspiciousActressFilms(all, meta);
    if (!targets.length) {
      alert(t('沒有可疑或未解析女優的影片需要重抓。'));
      return;
    }
    var estMin = Math.max(1, Math.round(targets.length * 2.4 / 60));
    if (!confirm(tf('將重抓 {n} 部影片頁，修正疑似截斷的女優ID與未解析女優（約 {min} 分鐘，單線限速、可取消，手動歸類保留）。繼續？',
      { n: targets.length, min: estMin }))) return;
    injectStyles();
    var back = el('div', 'jfp-modal-back');
    var modal = el('div', 'jfp-modal');
    modal.innerHTML = '<h2>' + t('重抓可疑女優影片') + '</h2><p class="jfp-img-status">' + t('準備中…') + '</p>' +
      '<div class="jfp-progress"><div></div></div><div class="jfp-row"></div>';
    back.appendChild(modal);
    document.body.appendChild(back);
    var status = modal.querySelector('.jfp-img-status');
    var bar = modal.querySelector('.jfp-progress>div');
    var row = modal.querySelector('.jfp-row');
    var cancelled = false;
    var cancelBtn = el('button', 'jfp-btn danger', t('取消（保留已抓）'));
    cancelBtn.addEventListener('click', function () { cancelled = true; });
    row.appendChild(cancelBtn);
    var idChanged = 0;
    var nameRecovered = 0;
    var stillUnresolved = 0;
    var failures = 0;
    var rateLimited = false;
    for (var i = 0; i < targets.length; i++) {
      if (cancelled || rateLimited) break;
      var it = targets[i];
      var old = meta[it.slug] || {};
      var oldIds = actressEntries(old).map(function (a) { return a.id; }).sort().join(',');
      try {
        var resp = await fetch(it.url, { credentials: 'same-origin' });
        var html = await resp.text();
        if (resp.status === 429 || resp.status === 403 ||
            /Error 1015|rate limited|banned you temporarily/i.test(html)) {
          rateLimited = true;
          break;
        }
        if (!resp.ok) throw new Error('HTTP ' + resp.status);
        var doc = new DOMParser().parseFromString(html, 'text/html');
        var parsed = parseMeta(doc);
        var entries = [];
        for (var ai = 0; ai < parsed.actresses.length; ai++) {
          entries.push({
            id: parsed.actresses[ai].id,
            name: await resolveActressName(parsed.actresses[ai]),
            idVerified: true
          });
        }
        entries = entries.filter(function (e) {
          return (old.removedActressIds || []).indexOf(e.id) === -1;
        });
        var manualEntries = actressEntries(old).filter(function (a) { return a.manual; });
        var finalEntries = entries.length
          ? entries.concat(manualEntries.filter(function (a) {
              return !entries.some(function (e) {
                return hasUsableActressName(e) &&
                  usableActressName(e) === usableActressName(a);
              });
            }))
          : actressEntries(old);
        var tags = (parsed.tags.length ? parsed.tags : (old.tags || []))
          .filter(function (t) { return (old.removedTags || []).indexOf(t) === -1; });
        (old.manualTags || []).forEach(function (t) {
          if (tags.indexOf(t) === -1) tags.push(t);
        });
        meta[it.slug] = Object.assign({}, old, {
          actresses: finalEntries, tags: tags, v: 2,
          at: new Date().toISOString()
        });
        delete meta[it.slug].needsFetch;
        var newIds = finalEntries.map(function (a) { return a.id; }).sort().join(',');
        if (newIds !== oldIds) idChanged++;
        if (finalEntries.some(hasUsableActressName)) nameRecovered++;
        else stillUnresolved++;
      } catch (err) {
        if (err && err.rateLimited) { rateLimited = true; break; }
        failures++;
      }
      saveMeta(meta);
      status.textContent = tf('重抓中：{a} / {b}（ID已修正 {fixed} 部、有女優名 {named} 部）…',
        { a: i + 1, b: targets.length, fixed: idChanged, named: nameRecovered });
      bar.style.width = ((i + 1) / targets.length * 100) + '%';
      if (i < targets.length - 1) await sleep(1800 + Math.random() * 800);
    }
    saveMeta(meta);
    var after = computeActressAudit(all, meta, loadModelCache());
    status.style.whiteSpace = 'pre-wrap';
    status.textContent = tf('{head}重抓 {n} 部：女優ID已修正 {fixed} 部、有有效女優名 {named} 部、仍無 {still}{fail}。\n重抓後稽核：未解析ID {unresolved} 個、同名多ID {homonyms} 組、同ID多名 {multi} 個、疑似截斷ID {suspicious} 個。{next}',
      { head: rateLimited ? t('站方限流，已立即停止，已抓的保留。')
          : cancelled ? t('已取消。') : t('完成。'),
        n: targets.length, fixed: idChanged, named: nameRecovered, still: stillUnresolved,
        fail: failures ? tf('，失敗 {n} 部', { n: failures }) : '',
        unresolved: after.unresolvedIds.length, homonyms: after.homonyms.length,
        multi: after.multiNameIds.length, suspicious: after.suspiciousIds.length,
        next: after.unresolvedIds.length
          ? '\n' + t('再按「修復女優名」處理剩下的未解析ID；失敗明細會列出原因。') : '' });
    bar.style.width = '100%';
    row.innerHTML = '';
    var closeBtn = el('button', 'jfp-btn primary', t('關閉'));
    closeBtn.addEventListener('click', function () {
      back.remove();
      if (onDone) onDone();
    });
    row.appendChild(closeBtn);
  }

  function actressAuditModal(onDone) {
    injectStyles();
    var items = getItems();
    var meta = getMeta();
    if (cleanStoredActressNames(meta)) saveMeta(meta);
    var audit = computeActressAudit(items, meta, loadModelCache());
    var targets = suspiciousActressFilms(items, meta);
    var back = el('div', 'jfp-modal-back');
    var modal = el('div', 'jfp-modal');
    modal.style.maxWidth = '680px';
    modal.innerHTML = '<h2>' + t('女優名稽核') + '</h2>' +
      '<p class="jfp-img-status" style="white-space:pre-wrap;max-height:55vh;overflow:auto"></p>' +
      '<div class="jfp-row">' +
      '<button class="jfp-btn jfp-audit-copy">' + t('複製報告') + '</button>' +
      '<button class="jfp-btn primary jfp-audit-refetch">' +
      tf('重抓可疑影片（{n} 部）', { n: targets.length }) + '</button>' +
      '<button class="jfp-btn jfp-audit-close">' + t('關閉') + '</button></div>';
    modal.querySelector('.jfp-img-status').textContent = actressAuditReportText(audit);
    back.appendChild(modal);
    document.body.appendChild(back);
    modal.querySelector('.jfp-audit-copy').addEventListener('click', function () {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(actressAuditReportText(audit));
      }
      this.textContent = t('已複製');
    });
    modal.querySelector('.jfp-audit-close').addEventListener('click', function () {
      back.remove();
    });
    modal.querySelector('.jfp-audit-refetch').addEventListener('click', function () {
      back.remove();
      refetchSuspiciousFilms(onDone);
    });
  }

  // 補抓未分類女優：只重抓「沒有任何有效女優名」的影片頁（約十餘部），
  // 不動已抓好的 2,200 多部；仍抓不到時回報遮罩結構供判讀。
  async function refetchNoActressFilms(onDone) {
    var all = getItems();
    var meta = getMeta();
    if (cleanStoredActressNames(meta)) saveMeta(meta);
    var targets = all.filter(function (it) {
      var m = meta[it.slug];
      if (m && m.dead) return false;
      return !actressEntries(m).some(hasUsableActressName);
    });
    if (!targets.length) {
      alert(t('沒有未分類女優的影片，每部都有至少一位有效女優名。'));
      return;
    }
    var estMin = Math.max(1, Math.round(targets.length * 2.4 / 60));
    if (!confirm(tf('有 {n} 部影片沒有有效女優名，將逐部重抓這些影片頁（約 {min} 分鐘，單線限速、可取消）。繼續？',
      { n: targets.length, min: estMin }))) return;
    injectStyles();
    var back = el('div', 'jfp-modal-back');
    var modal = el('div', 'jfp-modal');
    modal.innerHTML = '<h2>' + t('補抓未分類女優') + '</h2><p class="jfp-img-status">' + t('準備中…') + '</p>' +
      '<div class="jfp-progress"><div></div></div><div class="jfp-row"></div>';
    back.appendChild(modal);
    document.body.appendChild(back);
    var status = modal.querySelector('.jfp-img-status');
    var bar = modal.querySelector('.jfp-progress>div');
    var row = modal.querySelector('.jfp-row');
    var cancelled = false;
    var cancelBtn = el('button', 'jfp-btn danger', t('取消（保留已抓）'));
    cancelBtn.addEventListener('click', function () { cancelled = true; });
    row.appendChild(cancelBtn);
    var recovered = 0;
    var stillNone = 0;
    var failures = 0;
    var dead = 0;
    var rateLimited = false;
    var diagSample = '';
    for (var i = 0; i < targets.length; i++) {
      if (cancelled || rateLimited) break;
      var it = targets[i];
      try {
        var resp = await fetch(it.url, { credentials: 'same-origin' });
        var html = await resp.text();
        if (resp.status === 429 || resp.status === 403 ||
            /Error 1015|rate limited|banned you temporarily/i.test(html)) {
          rateLimited = true;
          break;
        }
        if (resp.status === 404 || resp.status === 410) {
          meta[it.slug] = Object.assign({}, meta[it.slug] || {},
            { v: 2, dead: true, at: new Date().toISOString() });
          delete meta[it.slug].needsFetch;
          dead++;
        } else if (!resp.ok) {
          throw new Error('HTTP ' + resp.status);
        } else {
          var doc = new DOMParser().parseFromString(html, 'text/html');
          var parsed = parseMeta(doc);
          var entries = [];
          for (var ai = 0; ai < parsed.actresses.length; ai++) {
            entries.push({
              id: parsed.actresses[ai].id,
              name: await resolveActressName(parsed.actresses[ai]),
              idVerified: true
            });
          }
          var old = meta[it.slug] || { actresses: [], tags: [] };
          var byId = {};
          actressEntries(old).forEach(function (a) { byId[a.id] = a; });
          entries.forEach(function (e) {
            var prev = byId[e.id];
            if (isValidActressName(e.name)) byId[e.id] = e;
            else if (!prev) byId[e.id] = e;
          });
          var removedIds = old.removedActressIds || [];
          var merged = Object.keys(byId).map(function (id) { return byId[id]; })
            .filter(function (a) { return a.manual || removedIds.indexOf(a.id) === -1; });
          var mergedTags = (parsed.tags.length ? parsed.tags : (old.tags || []))
            .filter(function (t) { return (old.removedTags || []).indexOf(t) === -1; });
          (old.manualTags || []).forEach(function (t) {
            if (mergedTags.indexOf(t) === -1) mergedTags.push(t);
          });
          meta[it.slug] = Object.assign({}, old, {
            actresses: merged,
            tags: mergedTags,
            v: 2, at: new Date().toISOString()
          });
          delete meta[it.slug].needsFetch;
          if (merged.some(hasUsableActressName)) recovered++;
          else {
            stillNone++;
            if (!diagSample) {
              var links = Array.prototype.slice.call(doc.querySelectorAll('a[href*="/models/"]'));
              var inH6 = links.filter(function (a) {
                var n = a.parentNode;
                while (n) {
                  if ((n.tagName || '').toLowerCase() === 'h6') return true;
                  n = n.parentNode;
                }
                return false;
              }).length;
              diagSample = tf('仍抓不到的樣本結構：/models/ 連結共 {a} 條（h6 內 {b} 條、導覽區 {c} 條），h6 元素 {d} 個，本次解析女優 {e} 位。',
                { a: links.length, b: inH6, c: links.filter(inChrome).length,
                  d: doc.querySelectorAll('h6').length, e: parsed.actresses.length });
            }
          }
        }
      } catch (err) {
        if (err && err.rateLimited) { rateLimited = true; break; }
        failures++;
      }
      saveMeta(meta);
      status.textContent = tf('補抓中：{a} / {b}（找回女優名 {ok} 部、仍無 {none} 部）…',
        { a: i + 1, b: targets.length, ok: recovered, none: stillNone });
      bar.style.width = ((i + 1) / targets.length * 100) + '%';
      if (i < targets.length - 1) await sleep(1800 + Math.random() * 800);
    }
    saveMeta(meta);
    status.style.whiteSpace = 'pre-wrap';
    status.textContent = tf('{head}共 {n} 部：找回有效女優名 {ok} 部、仍無 {none} 部{dead}{fail}。{diag}{more}',
      { head: rateLimited ? t('站方限流，已立即停止，已抓的保留。')
          : cancelled ? t('已取消。') : t('完成。'),
        n: targets.length, ok: recovered, none: stillNone,
        dead: dead ? tf('，頁面不存在 {n} 部已標記', { n: dead }) : '',
        fail: failures ? tf('，失敗 {n} 部', { n: failures }) : '',
        diag: stillNone && diagSample
          ? '\n' + diagSample + t('請把這段貼到 GitHub Issues，我照結構修解析。') : '',
        more: collectInvalidActresses(meta).list.length
          ? '\n' + tf('另有 {n} 位女優名未解析，按「修復女優名」處理。',
              { n: collectInvalidActresses(meta).list.length }) : '' });
    bar.style.width = '100%';
    row.innerHTML = '';
    var closeBtn = el('button', 'jfp-btn primary', t('關閉'));
    closeBtn.addEventListener('click', function () {
      back.remove();
      if (onDone) onDone();
    });
    row.appendChild(closeBtn);
  }

  async function fetchMetaAll(onDone) {
    var all = getItems();
    var meta = getMeta();
    var todo = all.filter(function (it) {
      var m = meta[it.slug];
      return !m || m.v !== 2 || m.needsFetch;
    });
    if (!todo.length) {
      var withTags0 = all.filter(function (it) {
        return meta[it.slug] && meta[it.slug].v === 2 && meta[it.slug].tags && meta[it.slug].tags.length;
      }).length;
      var invalid0 = collectInvalidActresses(meta).list.length;
      alert(tf('全部 {a} 部標籤都已抓過，其中 {b} 部有標籤。{more}',
        { a: all.length, b: withTags0,
          more: invalid0
            ? tf('另有 {n} 位女優名稱未解析，請按「修復女優名」按鈕（只抓女優頁）。', { n: invalid0 })
            : t('女優名稱也都已解析。') }));
      return;
    }
    var estMin = Math.max(1, Math.round(todo.length * 2.4 / 60));
    if (!confirm(tf('將逐部抓取 {n} 部的女優與站方標籤（約 {min} 分鐘，可取消，已抓的會保留）。繼續？',
      { n: todo.length, min: estMin }))) return;
    injectStyles();
    var back = el('div', 'jfp-modal-back');
    var modal = el('div', 'jfp-modal');
    modal.innerHTML = '<h2>' + t('補抓女優／標籤') + '</h2><p class="jfp-img-status">' + t('準備中…') + '</p>' +
      '<div class="jfp-progress"><div></div></div><div class="jfp-row"></div>';
    back.appendChild(modal);
    document.body.appendChild(back);
    var status = modal.querySelector('.jfp-img-status');
    var bar = modal.querySelector('.jfp-progress>div');
    var row = modal.querySelector('.jfp-row');
    var cancelled = false;
    var cancelBtn = el('button', 'jfp-btn danger', t('取消（保留已抓）'));
    cancelBtn.addEventListener('click', function () { cancelled = true; });
    row.appendChild(cancelBtn);
    var index = 0;
    var done = 0;
    var failures = 0;
    var failReasons = {};
    var dead = 0;
    var rateLimited = false;
    async function worker() {
      while (index < todo.length && !cancelled && !rateLimited) {
        var it = todo[index++];
        try {
          var resp = await fetch(it.url, { credentials: 'same-origin' });
          var html = await resp.text();
          if (resp.status === 429 || resp.status === 403 ||
              /Error 1015|rate limited|banned you temporarily/i.test(html)) {
            rateLimited = true;
            break;
          }
          if (resp.status === 404 || resp.status === 410) {
            // 站方頁面不存在：標記後不再重試，避免永遠卡在失敗清單
            meta[it.slug] = Object.assign({}, meta[it.slug] || {},
              { v: 2, dead: true, at: new Date().toISOString() });
            delete meta[it.slug].needsFetch;
            dead++;
            done++;
            if (done % 10 === 0 || done === todo.length) {
              status.textContent = tf('抓取中：{a} / {b}（失敗 {fail} 部、頁面不存在 {dead} 部）…',
                { a: done, b: todo.length, fail: failures, dead: dead });
              bar.style.width = (done / todo.length * 100) + '%';
            }
            await sleep(1800 + Math.random() * 800);
            continue;
          }
          if (!resp.ok) throw new Error('HTTP ' + resp.status);
          var doc = new DOMParser().parseFromString(html, 'text/html');
          var parsed = parseMeta(doc);
          var entries = [];
          for (var ai = 0; ai < parsed.actresses.length; ai++) {
            entries.push({
              id: parsed.actresses[ai].id,
              name: await resolveActressName(parsed.actresses[ai]),
              idVerified: true
            });
          }
          var oldM = meta[it.slug] || {};
          var manualEntries = actressEntries(oldM).filter(function (a) { return a.manual; });
          var keptEntries = entries.filter(function (e) {
            return (oldM.removedActressIds || []).indexOf(e.id) === -1 &&
              !manualEntries.some(function (a) { return a.id === e.id; });
          });
          var keptTags = parsed.tags.filter(function (t) {
            return (oldM.removedTags || []).indexOf(t) === -1;
          });
          (oldM.manualTags || []).forEach(function (t) {
            if (keptTags.indexOf(t) === -1) keptTags.push(t);
          });
          meta[it.slug] = Object.assign({}, oldM, {
            actresses: keptEntries.concat(manualEntries),
            tags: keptTags, v: 2,
            at: new Date().toISOString()
          });
          delete meta[it.slug].needsFetch;
        } catch (err) {
          if (err && err.rateLimited) rateLimited = true;
          failures++;
          var reason = (err && err.message) || t('未知錯誤');
          failReasons[reason] = (failReasons[reason] || 0) + 1;
        }
        done++;
        if (done % 20 === 0) saveMeta(meta);
        if (done % 10 === 0 || done === todo.length) {
          status.textContent = tf('抓取中：{a} / {b}（失敗 {fail} 部）…',
            { a: done, b: todo.length, fail: failures });
          bar.style.width = (done / todo.length * 100) + '%';
        }
        if (rateLimited) break;
        await sleep(1800 + Math.random() * 800);
      }
    }
    await worker();
    saveMeta(meta);
    var got = Object.keys(meta).length;
    var withTags = all.filter(function (it) {
      return meta[it.slug] && meta[it.slug].v === 2 && meta[it.slug].tags && meta[it.slug].tags.length;
    }).length;
    var withActresses = all.filter(function (it) {
      return meta[it.slug] && meta[it.slug].actresses && meta[it.slug].actresses.length;
    }).length;
    status.textContent = tf('{head}目前 {got} / {all} 部有資料，其中 {withTags} 部抓到標籤、{withActresses} 部抓到女優{dead}{fail}{more}。',
      { head: rateLimited
          ? t('站方限流（Error 1015），已立即停止。請等網站恢復正常瀏覽後再按補抓續跑，已抓資料保留。')
          : cancelled ? t('已取消。') : t('完成。'),
        got: got, all: all.length, withTags: withTags, withActresses: withActresses,
        dead: dead ? tf('，{n} 部站方頁面不存在（404）已標記、不再重試', { n: dead }) : '',
        fail: failures
          ? tf('，本次失敗 {n} 部（{reasons}；下次補抓會重試）',
              { n: failures,
                reasons: Object.keys(failReasons).map(function (r) {
                  return r + ' ×' + failReasons[r];
                }).join('、') })
          : '',
        more: collectInvalidActresses(meta).list.length
          ? tf('。另有 {n} 位女優名稱未解析，請按「修復女優名」按鈕只修女優頁，不用等標籤補抓完成、不用重抓影片。',
              { n: collectInvalidActresses(meta).list.length })
          : '' });
    bar.style.width = '100%';
    row.innerHTML = '';
    var closeBtn = el('button', 'jfp-btn primary', t('關閉'));
    closeBtn.addEventListener('click', function () {
      back.remove();
      if (onDone) onDone();
    });
    row.appendChild(closeBtn);
  }

  function getPreviews() {
    var previews = loadJSON('jfp_previews_v1', {});
    var dirty = false;
    Object.keys(previews).forEach(function (slug) {
      var fixed = fixPreviewUrl(previews[slug]);
      if (fixed && fixed !== previews[slug]) { previews[slug] = fixed; dirty = true; }
    });
    if (dirty) saveJSON('jfp_previews_v1', previews);
    return previews;
  }
  function cachePreview(slug, url) {
    url = fixPreviewUrl(url);
    if (!slug || !url) return;
    var previews = getPreviews();
    if (previews[slug] === url) return;
    previews[slug] = url;
    saveJSON('jfp_previews_v1', previews);
  }
  var previewState = { timer: null, video: null, slug: null, failures: {}, failCount: 0, deriveDisabled: false };
  function stopPreview() {
    clearTimeout(previewState.timer);
    previewState.timer = null;
    if (previewState.video) {
      try { previewState.video.pause(); } catch (e) {}
      previewState.video.removeAttribute('src');
      previewState.video.remove();
      previewState.video = null;
      previewState.slug = null;
    }
  }
  function attachHoverPreview(thumbEl, it) {
    if (!window.matchMedia || !window.matchMedia('(hover: hover)').matches) return;
    if (navigator.connection && navigator.connection.saveData) return;
    thumbEl.addEventListener('mouseenter', function () {
      clearTimeout(previewState.timer);
      previewState.timer = setTimeout(function () {
        var captured = fixPreviewUrl(it.preview || getPreviews()[it.slug] || null);
        var url = captured || (previewState.deriveDisabled ? null : derivePreviewUrl(it.thumb));
        if (!url) return;
        stopPreview();
        var video = el('video', 'jfp-thumb-video');
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.preload = 'auto';
        if (it.thumb) video.poster = it.thumb;
        video.src = url;
        previewState.video = video;
        previewState.slug = it.slug;
        video.addEventListener('canplay', function () {
          if (previewState.video !== video) return;
          video.classList.add('on');
          var pr = video.play();
          if (pr && pr.catch) pr.catch(function () {});
          cachePreview(it.slug, url); // 實測成功才寫快取
        });
        video.addEventListener('error', function () {
          if (previewState.video !== video) return;
          stopPreview();
          if (!captured && !previewState.failures[it.slug]) {
            previewState.failures[it.slug] = true;
            previewState.failCount++;
            if (previewState.failCount >= 3 && !previewState.deriveDisabled) {
              previewState.deriveDisabled = true;
              toast(t('預覽網址推導連續失敗，已停用。請回收藏頁按工具列「偵測預覽格式」，把結果貼到 GitHub Issues，我照真實結構修。'));
            }
          }
        });
        thumbEl.appendChild(video);
      }, 300);
    });
    thumbEl.addEventListener('mouseleave', stopPreview);
  }

  // 新介面開啟狀態記在 sessionStorage：同分頁重新整理自動重開，
  // 關閉新介面或新分頁不觸發。只是一個旗標，不含資料。
  function setOverlayOpenFlag(open) {
    try {
      if (open) sessionStorage.setItem('jfp_overlay_open', '1');
      else sessionStorage.removeItem('jfp_overlay_open');
    } catch (e) {}
  }
  function overlayOpenFlag() {
    try { return sessionStorage.getItem('jfp_overlay_open') === '1'; }
    catch (e) { return false; }
  }
  function openOverlay() {
    injectStyles();
    setOverlayOpenFlag(true);
    var existing = document.querySelector('.jfp-overlay');
    if (existing) return; // 已開啟不重複建立，避免 document 監聽疊加
    var items = getItems();
    var savedState = restoreOverlayState();
    if (!savedState) overlayState.shown = RENDER_BATCH;
    overlayState.mode = getQueue().mode || 'shuffle';
    // 舊版整頁掃描灌入的全站標籤（v!==2 且 >40 個）是已知垃圾，清掉縮小快取；
    // 女優 ID 保留，修復名稱時還要用。影片標籤之後補抓會重建。
    var metaPrune = getMeta();
    var pruned = 0;
    Object.keys(metaPrune).forEach(function (slug) {
      var m = metaPrune[slug];
      if (m && m.v !== 2 && m.tags && m.tags.length > 40) { m.tags = []; pruned++; }
    });
    var cleanedNames = cleanStoredActressNames(metaPrune);
    if (pruned || cleanedNames) saveMeta(metaPrune);
    loadModelCache(); // 順手清掉快取裡的「選片」等誤抓名稱

    var overlay = el('div', 'jfp-overlay');
    overlay.innerHTML =
      '<div class="jfp-ov-head"><div class="jfp-head-inner">' +
      '<div class="jfp-title-row"><h2>' + t("我的收藏") + '</h2>' +
      '<span style="color:#8b8b93;font-size:12px">Jable Favourites Plus v' +
      SCRIPT_VERSION + '</span><div class="jfp-meta"></div></div>' +
      '<div class="jfp-controls">' +
      '<input type="search" class="jfp-q" placeholder="' + t("在收藏內搜尋番號或標題…") + '">' +
      '<select class="jfp-rating-filter">' +
      '<option value="all">' + t("全部等級") + '</option><option value="rated">' + t("已評級") + '</option>' +
      '<option value="unrated">' + t("未評級") + '</option>' +
      '<option value="exact5">' + t("5 星") + '</option><option value="exact4">' + t("4 星") + '</option>' +
      '<option value="exact3">' + t("3 星") + '</option><option value="exact2">' + t("2 星") + '</option>' +
      '<option value="exact1">' + t("1 星") + '</option></select>' +
      '<select class="jfp-sort">' +
      '<option value="rating">' + t("依喜愛等級（高→低）") + '</option><option value="ratingAsc">' + t("依喜愛等級（低→高）") + '</option>' +
      '<option value="original">' + t("原始收藏順序") + '</option>' +
      '<option value="title">' + t("依標題") + '</option><option value="code">' + t("依番號") + '</option>' +
      '<option value="views">' + t("依觀看數（高→低）") + '</option><option value="viewsAsc">' + t("依觀看數（低→高）") + '</option>' +
      '<option value="hearts">' + t("依愛心數（高→低）") + '</option><option value="heartsAsc">' + t("依愛心數（低→高）") + '</option>' +
      '<option value="duration">' + t("依片長（長→短）") + '</option><option value="durationAsc">' + t("依片長（短→長）") + '</option></select>' +
      '<select class="jfp-dur-filter">' +
      '<option value="all">' + t("全部片長") + '</option><option value="lt60">' + t("1 小時內") + '</option>' +
      '<option value="60to120">' + t("1–2 小時") + '</option><option value="120to180">' + t("2–3 小時") + '</option>' +
      '<option value="gt180">' + t("3 小時以上") + '</option></select>' +
      '<select class="jfp-folder-filter"><option value="all">' + t("全部資料夾") + '</option></select>' +
      '<div class="jfp-actress-wrap">' +
      '<button type="button" class="jfp-btn jfp-actress-btn" data-tip="' + t("依女優篩選收藏") + '">' + t("全部女優 ▾") + '</button>' +
      '<div class="jfp-actress-panel" style="display:none">' +
      '<input type="search" class="jfp-tag-search jfp-actress-search" placeholder="' + t("搜尋女優…") + '">' +
      '<label class="jfp-tag-row"><input type="checkbox" class="jfp-multi-only">' +
      '<span class="jfp-tag-name">' + t("只看多人共演（2 位以上）") + '</span>' +
      '<span class="jfp-tag-count jfp-multi-count"></span></label>' +
      '<div class="jfp-actress-list"></div>' +
      '</div></div>' +
      '<div class="jfp-tag-wrap">' +
      '<button type="button" class="jfp-btn jfp-tag-btn" data-tip="' + t("依站方標籤篩選，可多選（AND）") + '">' + t("標籤（全部）▾") + '</button>' +
      '<div class="jfp-tag-panel" style="display:none">' +
      '<div class="jfp-tag-head"><span>' + t("同時擁有全部勾選標籤（AND）") + '</span>' +
      '<button type="button" class="jfp-btn small jfp-tag-clear">' + t("清除") + '</button></div>' +
      '<input type="search" class="jfp-tag-search" placeholder="' + t("搜尋標籤…") + '">' +
      '<label class="jfp-tag-row"><input type="checkbox" class="jfp-tag-none">' +
      '<span class="jfp-tag-name">' + t("未分類／未抓取") + '</span></label>' +
      '<div class="jfp-tag-list"></div>' +
      '</div></div>' +
      '<select class="jfp-cols" title="' + t("每列卡片數（2／3／4／5 欄）") + '">' +
      '<option value="2">' + t("2 欄") + '</option><option value="3">' + t("3 欄") + '</option><option value="4">' + t("4 欄") + '</option><option value="5">' + t("5 欄") + '</option></select>' +
      '</div>' +
      '<div class="jfp-actions">' +
      '<select class="jfp-mode" title="' + t("隨機播放模式，選項各有說明") + '">' +
      '<option value="shuffle" title="' + t("把目前範圍洗牌排隊，依序播完一輪才重洗，不會短期重複") + '">' + t("隨機：洗牌佇列") + '</option>' +
      '<option value="pure" title="' + t("每次從目前範圍完全隨機抽一部，可能連續抽到同一部") + '">' + t("隨機：純隨機") + '</option>' +
      '<option value="weighted" title="' + t("依星級加權抽選：星級越高越容易被抽到，未評級權重最低") + '">' + t("隨機：等級加權") + '</option></select>' +
      '<button class="jfp-btn primary jfp-random" data-tip="' + t("依目前篩選範圍與隨機模式抽一部（快捷鍵 R）") + '">' + t("隨機播放（目前範圍）") + '</button>' +
      '<button class="jfp-btn jfp-reshuffle" data-tip="' + t("清空洗牌佇列，下次隨機重新洗牌") + '">' + t("重洗佇列") + '</button>' +
      '<select class="jfp-tools-menu" title="' + t("資料夾、分類維護、備份與儲存診斷") + '">' +
      '<option value="">' + t("工具 ▾") + '</option>' +
      '<optgroup label="' + t("收藏管理") + '">' +
      '<option value="folders" title="' + t("建立、改名、刪除資料夾，把收藏分類歸檔") + '">' + t("管理資料夾") + '</option>' +
      '<option value="unfav" title="' + t("完整掃描站方收藏，列出已取消收藏但本機還留著的，確認後才移除") + '">' + t("檢查取消收藏") + '</option>' +
      '</optgroup>' +
      '<optgroup label="' + t("分類維護") + '">' +
      '<option value="fetch-meta" title="' + t("逐部抓站方女優與標籤補齊分類資料（單線慢速，約 2 秒一部）") + '">' + t("補抓標籤") + '</option>' +
      '<option value="refetch-none" title="' + t("只補抓還沒有女優／標籤資料的收藏，不重抓已有的") + '">' + t("補抓未分類") + '</option>' +
      '<option value="repair" title="' + t("到女優頁重新抓取正確全名，修掉截斷或誤抓的名字") + '">' + t("修復女優名") + '</option>' +
      '<option value="audit" title="' + t("檢查同名不同人、缺名、疑似錯誤 ID 等分類問題") + '">' + t("女優稽核") + '</option>' +
      '</optgroup>' +
      '<optgroup label="' + t("系統") + '">' +
      '<option value="backup" title="' + t("自動備份檔案／資料夾、提醒開關與上次備份時間") + '">' + t("備份設定") + '</option>' +
      '<option value="storage" title="' + t("查看 localStorage 與 GM 儲存各鍵大小、一致狀態與遷移階段") + '">' + t("儲存診斷") + '</option>' +
      '<option value="verify" title="' + t("抽 3 部重新解析女優／標籤，跟本機存檔比對是否一致") + '">' + t("驗證解析（3部）") + '</option>' +
      '</optgroup>' +
      '</select>' +
      '<span class="jfp-spacer"></span>' +
      '<select class="jfp-io-menu" title="' + t("匯出 Excel/CSV/JSON/TXT/圖片包，或匯入 JSON 備份") + '">' +
      '<option value="">' + t("匯入／匯出 ▾") + '</option>' +
      '<optgroup label="' + t("匯出") + '">' +
      '<option value="xlsx-img" title="' + t("每部嵌封面縮圖的 Excel，檔案較大") + '">' + t("Excel（含圖片）") + '</option>' +
      '<option value="xlsx" title="' + t("純資料 Excel，不含圖片") + '">Excel</option>' +
      '<option value="json" title="' + t("完整備份：收藏、評級、資料夾與分類，可匯入還原") + '">' + t("JSON 備份") + '</option>' +
      '<option value="csv" title="' + t("表格格式，適合自己再加工分析") + '">CSV</option>' +
      '<option value="txt" title="' + t("番號與標題的純文字清單") + '">TXT</option>' +
      '<option value="zip" title="' + t("把全部封面縮圖打包下載") + '">' + t("圖片包 ZIP") + '</option>' +
      '</optgroup>' +
      '<optgroup label="' + t("匯入") + '">' +
      '<option value="import" title="' + t("合併 JSON 備份的評級、資料夾與分類資料") + '">' + t("匯入 JSON") + '</option>' +
      '</optgroup>' +
      '</select>' +
      '<input type="file" class="jfp-import-file" accept="application/json,.json" style="display:none">' +
      '<select class="jfp-lang" title="' + t("介面語言") + '">' +
      '<option value="auto">' + t("跟隨系統") + '</option>' +
      '<option value="zh-TW">繁體中文</option><option value="zh-CN">简体中文</option>' +
      '<option value="en">English</option><option value="ja">日本語</option></select>' +
      '<button class="jfp-btn small jfp-close" data-tip="' + t("關閉新介面，篩選狀態會保存（Esc）") + '">' + t("關閉") + '</button>' +
      '</div>' +
      '</div></div>' +
      '<div class="jfp-grid"></div>' +
      '<button class="jfp-btn jfp-loadmore">' + t("載入更多") + '</button>';
    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';

    var grid = overlay.querySelector('.jfp-grid');
    var meta = overlay.querySelector('.jfp-meta');
    var loadMore = overlay.querySelector('.jfp-loadmore');
    overlay.querySelector('.jfp-mode').value = overlayState.mode;
    overlay.querySelector('.jfp-q').value = overlayState.query;
    overlay.querySelector('.jfp-rating-filter').value = overlayState.ratingFilter;
    overlay.querySelector('.jfp-dur-filter').value = overlayState.durFilter;
    overlay.querySelector('.jfp-sort').value = overlayState.sort;
    overlay.querySelector('.jfp-lang').value = getLang();
    var storedCols = getRaw('jfp_cols');
    if (window.innerWidth <= 640) {
      // 手機欄數選單只留 2/3 欄；enhance 前先移除，label 才同步
      overlay.querySelectorAll('.jfp-cols option[value="4"],' +
        '.jfp-cols option[value="5"]').forEach(function (opt) { opt.remove(); });
      overlay.querySelector('.jfp-cols').title = t('每列卡片數（2／3 欄）');
    }
    overlay.querySelector('.jfp-cols').value =
      (['2', '3', '4', '5'].indexOf(storedCols) !== -1 &&
        !(window.innerWidth <= 640 && +storedCols > 3))
        ? storedCols
        : (window.innerWidth <= 640 ? '2' : '4');
    if (/^\/videos\//.test(location.pathname)) {
      document.querySelectorAll('video').forEach(function (v) {
        try { v.pause(); } catch (e) {}
      });
    }

    function render() {
      stopPreview();
      var list = filteredItems();
      var queue = getQueue();
      var remainingText = overlayState.mode === 'shuffle' && queue.remaining
        ? tf('；洗牌佇列剩餘 {a} / {b}', { a: queue.remaining.length, b: list.length })
        : '';
      var missingThumb = items.filter(function (it) { return !it.thumb; }).length;
      var ratingsAll = getRatings();
      var metaAll = getMeta();
      var foldersAll = getFolders();
      var ratedVals = Object.keys(ratingsAll).map(function (k) { return ratingsAll[k]; })
        .filter(function (v) { return v > 0; });
      var totalHours = Math.round(items.reduce(function (sum, it) {
        return sum + (it.durationSec || 0);
      }, 0) / 3600);
      meta.textContent = tf('目前範圍 {a} / 全部 {b} 部', { a: list.length, b: items.length }) +
        ' · ' + tf('已評級 {n} 部', { n: ratedVals.length }) +
        (ratedVals.length
          ? tf('（平均 {n} 星）', { n: (ratedVals.reduce(function (a, b) { return a + b; }, 0) / ratedVals.length).toFixed(1) })
          : '') +
        ' · ' + tf('總片長約 {n} 小時', { n: totalHours.toLocaleString() }) +
        ' · ' + tf('標籤已抓 {a} / {b} 部', { a: items.filter(function (it) {
          var m = metaAll[it.slug];
          return m && m.v === 2 && m.tags && m.tags.length;
        }).length, b: items.length }) + remainingText +
        (missingThumb ? tf('；有 {n} 部缺封面', { n: missingThumb }) : '') +
        (countsStale(items) ? t('；觀看/愛心數為舊解析值，請重新整理收藏頁觸發自動修復掃描') : '') +
        t('。喜愛等級只存在本機瀏覽器，請定期匯出 JSON 備份；點卡片前往站方播放頁。');
      grid.innerHTML = '';
      var frag = document.createDocumentFragment();
      list.slice(0, overlayState.shown).forEach(function (it) {
        var card = el('div', 'jfp-card');
        var sub = [];
        if (it.views !== null && it.views !== undefined) sub.push(t('觀看') + ' ' + it.views.toLocaleString());
        if (it.hearts !== null && it.hearts !== undefined) sub.push(t('愛心') + ' ' + it.hearts.toLocaleString());
        card.innerHTML =
          '<div class="jfp-thumb" style="background:' + thumbGradient(it.slug) + '">' +
          (it.thumb
            ? '<img class="jfp-thumb-img" loading="lazy" decoding="async" src="' + escapeHtml(it.thumb) +
              '" alt="" onerror="this.remove()">'
            : '') +
          '<span class="jfp-code">' + escapeHtml(it.code) + '</span>' +
          (it.duration ? '<span class="jfp-dur">' + escapeHtml(it.duration) + '</span>' : '') +
          '</div>' +
          '<div class="jfp-card-body">' +
          '<div class="jfp-title">' + escapeHtml(it.title) + '</div>' +
          (sub.length ? '<div class="jfp-sub"><span>' + escapeHtml(sub.join('　')) + '</span></div>' : '') +
          chipsHtml(it, foldersAll, metaAll) +
          '</div>';
        attachHoverPreview(card.querySelector('.jfp-thumb'), it);
        attachRowTip(card.querySelector('.jfp-title'), it.code + ' ' + it.title);
        card.querySelector('.jfp-thumb').addEventListener('click', function () {
          stopPreview();
          saveOverlayState(overlay.scrollTop); location.href = it.url;
        });
        card.querySelector('.jfp-title').addEventListener('click', function () {
          saveOverlayState(overlay.scrollTop); location.href = it.url;
        });
        var starWrap = el('div');
        starWrap.style.display = 'flex';
        starWrap.style.alignItems = 'center';
        starWrap.appendChild(starRow(it.slug, render, ratingsAll));
        var tools = el('div', 'jfp-card-tools');
        var copyBtn = el('button', 'jfp-tool', t('複製番號'));
        copyBtn.addEventListener('click', function (ev) {
          ev.stopPropagation();
          if (navigator.clipboard) navigator.clipboard.writeText(it.code);
          copyBtn.textContent = t('已複製');
          setTimeout(function () { copyBtn.textContent = t('複製番號'); }, 1200);
        });
        var openBtn = el('button', 'jfp-tool', t('新分頁'));
        openBtn.addEventListener('click', function (ev) {
          ev.stopPropagation();
          window.open(it.url, '_blank');
        });
        var editBtn = el('button', 'jfp-tool', t('編輯歸類'));
        editBtn.addEventListener('click', function (ev) {
          ev.stopPropagation();
          var st = overlay.scrollTop;
          manualClassifyModal(it, function () {
            refreshFilterOptions();
            render();
            overlay.scrollTop = st;
          });
        });
        var folderBtn = el('button', 'jfp-tool', t('資料夾'));
        folderBtn.addEventListener('click', function (ev) {
          ev.stopPropagation();
          folderAssignModal(it, function () { refreshFilterOptions(); render(); });
        });
        tools.appendChild(folderBtn);
        tools.appendChild(editBtn);
        tools.appendChild(copyBtn);
        tools.appendChild(openBtn);
        starWrap.appendChild(tools);
        card.querySelector('.jfp-card-body').appendChild(starWrap);
        frag.appendChild(card);
      });
      grid.appendChild(frag);
      if (!list.length) {
        grid.appendChild(el('div', 'jfp-empty', t(items.length
          ? '目前篩選範圍沒有收藏，請放寬搜尋或篩選條件。'
          : '尚無本機收藏資料。\n請用右上「匯入／匯出 → 匯入 JSON」還原備份，或關閉新介面後按「掃描全部收藏並匯出」。')));
      }
      loadMore.style.display = list.length > overlayState.shown ? 'block' : 'none';
      loadMore.textContent = tf('載入更多（已顯示 {a} / {b}）',
        { a: Math.min(overlayState.shown, list.length), b: list.length });
    }

    var actressEntriesList = [];
    var folderDropdown = null;
    function buildActressList() {
      var metaAll = getMeta();
      var noneCount = items.filter(function (it) {
        return !actressEntries(metaAll[it.slug]).some(hasUsableActressName);
      }).length;
      var multiCount = items.filter(function (it) {
        var ids = {};
        actressEntries(metaAll[it.slug]).forEach(function (a) {
          if (hasUsableActressName(a)) ids[a.id] = true;
        });
        return Object.keys(ids).length >= 2;
      }).length;
      overlay.querySelector('.jfp-multi-count').textContent = '（' + multiCount + '）';
      overlay.querySelector('.jfp-multi-only').checked = !!overlayState.multiOnly;
      var rows = [
        { value: 'all', label: t('全部女優'), count: items.length },
        { value: '__none', label: t('未分類／未抓取'), count: noneCount }
      ].concat(actressEntriesList);
      document.querySelector('.jfp-actress-list').innerHTML = rows.map(function (e) {
        var selected = overlayState.actressFilter === e.value ? ' selected' : '';
        return '<button type="button" class="jfp-actress-row' + selected +
          '" data-value="' + escapeHtml(e.value) + '" data-name="' +
          escapeHtml(e.label.toLowerCase()) + '">' +
          '<span class="jfp-actress-name">' + escapeHtml(e.label) + '</span>' +
          '<span class="jfp-actress-count">（' + e.count + '）</span></button>';
      }).join('');
    }
    function updateActressButton() {
      var btn = document.querySelector('.jfp-actress-btn');
      var cur = overlayState.actressFilter;
      if (cur === 'all') btn.textContent = t('全部女優 ▾');
      else if (cur === '__none') btn.textContent = t('女優：未分類 ▾');
      else {
        var found = actressEntriesList.filter(function (e) {
          return e.value === cur;
        })[0];
        btn.textContent = tf('女優：{name} ▾', { name: found ? found.label
          : cur.indexOf('name:') === 0 ? cur.slice(5) : cur });
      }
      if (overlayState.multiOnly) {
        btn.textContent = btn.textContent.replace(/ ▾$/, '') + t('・多人共演') + ' ▾';
      }
      btn.removeAttribute('title');
      btn.setAttribute('data-tip', cur === 'all'
        ? t('依女優篩選收藏')
        : btn.textContent.replace(/ ▾$/, '') + t('（依女優篩選）'));
      btn.classList.toggle('jfp-filter-active',
        cur !== 'all' || !!overlayState.multiOnly);
    }
    function refreshFilterOptions() {
      var folders = getFolders();
      var meta = getMeta();
      function fill(select, allLabel, entries, current) {
        select.innerHTML = '';
        var all = el('option', '', allLabel);
        all.value = 'all';
        select.appendChild(all);
        var frag = document.createDocumentFragment();
        entries.forEach(function (e) {
          var o = el('option', '', e.label);
          o.value = e.value;
          frag.appendChild(o);
        });
        select.appendChild(frag);
        var none = el('option', '', t('未分類／未抓取'));
        none.value = '__none';
        select.appendChild(none);
        select.value = current;
        if (select.value !== current) select.value = 'all';
        return select.value;
      }
      var fCounts = {};
      Object.keys(folders.assign).forEach(function (slug) {
        folders.assign[slug].forEach(function (id) { fCounts[id] = (fCounts[id] || 0) + 1; });
      });
      overlayState.folderFilter = fill(overlay.querySelector('.jfp-folder-filter'), t('全部資料夾'),
        folders.list.map(function (f) {
          return { value: f.id, label: tf('📁 {name}（{n}）', { name: f.name, n: fCounts[f.id] || 0 }) };
        }), overlayState.folderFilter);
      if (folderDropdown) folderDropdown.rebuild();
      function topTagCounts() {
        var counts = {};
        items.forEach(function (it) {
          var m = meta[it.slug];
          if (!m || m.v !== 2) return;
          (m.tags || []).forEach(function (name) {
            counts[name] = (counts[name] || 0) + 1;
          });
        });
        return Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; })
          .map(function (name) { return { value: name, count: counts[name] }; });
      }
      function topActressCounts() {
        var byId = {};
        var nameIdCount = {};
        items.forEach(function (it) {
          var seenInFilm = {};
          actressEntries(meta[it.slug]).forEach(function (a) {
            if (seenInFilm[a.id]) return;
            seenInFilm[a.id] = true;
            if (!byId[a.id]) byId[a.id] = { count: 0, id: a.id, name: a.name, manual: a.manual };
            byId[a.id].count++;
            if (hasUsableActressName(a) && !hasUsableActressName(byId[a.id])) {
              byId[a.id].name = a.name;
              byId[a.id].manual = a.manual;
            }
          });
        });
        Object.keys(byId).forEach(function (id) {
          if (hasUsableActressName(byId[id])) {
            var nm = usableActressName(byId[id]);
            nameIdCount[nm] = (nameIdCount[nm] || 0) + 1;
          }
        });
        return Object.keys(byId).sort(function (a, b) { return byId[b].count - byId[a].count; })
          .map(function (id) {
            var rec = byId[id];
            var label = actressDisplayName(rec);
            if (hasUsableActressName(rec) && nameIdCount[usableActressName(rec)] > 1 &&
                id.indexOf('name:') !== 0) {
              label += '（ID ' + String(id).slice(0, 4) + '）';
            }
            return { value: id, label: label, count: rec.count };
          });
      }
      actressEntriesList = topActressCounts();
      if (overlayState.actressFilter !== 'all' &&
          overlayState.actressFilter !== '__none' &&
          overlayState.actressFilter.indexOf('name:') !== 0 &&
          !actressEntriesList.some(function (e) {
            return e.value === overlayState.actressFilter;
          })) overlayState.actressFilter = 'all';
      buildActressList();
      buildTagList(topTagCounts());
      overlayState.folderFilter = overlay.querySelector('.jfp-folder-filter').value;
      updateActressButton();
      updateTagButton();
      updateTagCounts();
    }

    function buildTagList(allEntries) {
      var entries = allEntries.slice(0, 1000);
      var present = {};
      entries.forEach(function (e) { present[e.value] = true; });
      overlayState.tagFilters.forEach(function (t) {
        if (!present[t]) {
          var found = allEntries.filter(function (e) { return e.value === t; })[0];
          entries.push(found || { value: t, count: 0 });
        }
      });
      document.querySelector('.jfp-tag-list').innerHTML = entries.map(function (e) {
        var checked = overlayState.tagFilters.indexOf(e.value) !== -1 ? ' checked' : '';
        return '<label class="jfp-tag-row" data-name="' + escapeHtml(e.value) + '">' +
          '<input type="checkbox" class="jfp-tag-check" value="' + escapeHtml(e.value) + '"' + checked + '>' +
          '<span class="jfp-tag-name">' + escapeHtml(e.value) + '</span>' +
          '<span class="jfp-tag-count" data-tag="' + escapeHtml(e.value) + '">（' + e.count + '）</span></label>';
      }).join('');
    }
    function updateTagButton() {
      var sel = overlayState.tagFilters;
      var btn = document.querySelector('.jfp-tag-btn');
      btn.textContent = overlayState.tagNone ? t('標籤：未抓取 ▾')
        : !sel.length ? t('標籤（全部）▾')
        : tf('標籤：{name} ▾', { name: sel.length <= 2 ? sel.join('＋')
            : tf('{name} 等 {n} 個', { name: sel[0], n: sel.length }) });
      btn.removeAttribute('title');
      btn.setAttribute('data-tip', sel.length
        ? tf('已選標籤：{name}', { name: sel.join('＋') })
        : t('依站方標籤篩選，可多選（AND）'));
      btn.classList.toggle('jfp-filter-active',
        !!(sel.length || overlayState.tagNone));
      document.querySelector('.jfp-tag-none').checked = !!overlayState.tagNone;
    }
    // 計數改為「再加上這個標籤還剩幾部」（已勾選組合的交集內計數）
    function updateTagCounts() {
      var meta = getMeta();
      var counts = {};
      items.forEach(function (it) {
        var m = meta[it.slug];
        if (!m || m.v !== 2 || !m.tags) return;
        if (!matchesAllTags(m.tags, overlayState.tagFilters)) return;
        m.tags.forEach(function (t) { counts[t] = (counts[t] || 0) + 1; });
      });
      document.querySelectorAll('.jfp-tag-count').forEach(function (span) {
        var n = counts[span.dataset.tag] || 0;
        span.textContent = '（' + n + '）';
        var row = span.parentElement;
        var box = row.querySelector('.jfp-tag-check');
        row.style.opacity = (!n && box && !box.checked) ? '0.45' : '';
      });
    }
    function onTagSelectionChanged() {
      updateTagButton();
      updateTagCounts();
      resetAndRender();
    }
    function syncPanelAria() {
      document.querySelector('.jfp-tag-btn').setAttribute('aria-expanded',
        document.querySelector('.jfp-tag-panel').style.display === 'block' ? 'true' : 'false');
      document.querySelector('.jfp-actress-btn').setAttribute('aria-expanded',
        document.querySelector('.jfp-actress-panel').style.display === 'block' ? 'true' : 'false');
    }
    function onDocClick(ev) {
      if (!ev.target.closest ||
          !ev.target.closest('.jfp-tag-wrap,.jfp-tag-panel')) {
        document.querySelector('.jfp-tag-panel').style.display = 'none';
      }
      if (!ev.target.closest ||
          !ev.target.closest('.jfp-actress-wrap,.jfp-actress-panel')) {
        document.querySelector('.jfp-actress-panel').style.display = 'none';
      }
      syncPanelAria();
    }
    refreshFilterOptions();
    overlay.querySelector('.jfp-lang').value = getLangPref();
    var colsDropdown = null;
    ['.jfp-rating-filter', '.jfp-sort', '.jfp-dur-filter', '.jfp-cols',
     '.jfp-mode', '.jfp-tools-menu', '.jfp-io-menu', '.jfp-lang'].forEach(function (sel) {
      var dd = enhanceSelect(overlay.querySelector(sel));
      if (sel === '.jfp-cols') colsDropdown = dd;
    });
    folderDropdown = enhanceSelect(overlay.querySelector('.jfp-folder-filter'));
    document.querySelector('.jfp-tag-btn').setAttribute('aria-haspopup', 'true');
    document.querySelector('.jfp-tag-btn').setAttribute('aria-expanded', 'false');
    document.querySelector('.jfp-actress-btn').setAttribute('aria-haspopup', 'true');
    document.querySelector('.jfp-actress-btn').setAttribute('aria-expanded', 'false');
    document.querySelector('.jfp-tag-btn').addEventListener('click', function () {
      var panel = document.querySelector('.jfp-tag-panel');
      panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
      document.querySelector('.jfp-actress-panel').style.display = 'none';
      syncPanelAria();
      if (panel.style.display === 'block') {
        adjustPanelInViewport(panel);
        document.querySelector('.jfp-tag-search').focus();
      }
    });
    document.addEventListener('click', onDocClick);
    document.querySelector('.jfp-tag-list').addEventListener('change', function (ev) {
      if (!ev.target.classList.contains('jfp-tag-check')) return;
      var tag = ev.target.value;
      if (ev.target.checked) {
        if (overlayState.tagFilters.indexOf(tag) === -1) overlayState.tagFilters.push(tag);
        overlayState.tagNone = false;
      } else {
        overlayState.tagFilters = overlayState.tagFilters.filter(function (t) { return t !== tag; });
      }
      onTagSelectionChanged();
    });
    document.querySelector('.jfp-tag-none').addEventListener('change', function (ev) {
      overlayState.tagNone = ev.target.checked;
      if (overlayState.tagNone) {
        overlayState.tagFilters = [];
        document.querySelectorAll('.jfp-tag-check').forEach(function (b) { b.checked = false; });
      }
      onTagSelectionChanged();
    });
    document.querySelector('.jfp-tag-clear').addEventListener('click', function () {
      overlayState.tagFilters = [];
      overlayState.tagNone = false;
      document.querySelectorAll('.jfp-tag-check').forEach(function (b) { b.checked = false; });
      onTagSelectionChanged();
    });
    document.querySelector('.jfp-tag-search').addEventListener('input', function (ev) {
      var q = ev.target.value.trim().toLowerCase();
      document.querySelectorAll('.jfp-tag-row[data-name]').forEach(function (row) {
        row.style.display = !q || row.dataset.name.toLowerCase().indexOf(q) !== -1 ? '' : 'none';
      });
    });
    document.querySelector('.jfp-actress-btn').addEventListener('click', function () {
      var panel = document.querySelector('.jfp-actress-panel');
      var opening = panel.style.display === 'none';
      panel.style.display = opening ? 'block' : 'none';
      if (opening) adjustPanelInViewport(panel);
      document.querySelector('.jfp-tag-panel').style.display = 'none';
      syncPanelAria();
      if (opening) {
        var search = document.querySelector('.jfp-actress-search');
        search.value = '';
        document.querySelectorAll('.jfp-actress-row').forEach(function (row) {
          row.style.display = '';
        });
        search.focus();
      }
    });
    document.querySelector('.jfp-actress-search').addEventListener('input', function (ev) {
      var q = ev.target.value.trim().toLowerCase();
      document.querySelectorAll('.jfp-actress-row').forEach(function (row) {
        row.style.display = !q || row.dataset.name.indexOf(q) !== -1 ? '' : 'none';
      });
    });
    overlay.querySelector('.jfp-multi-only').addEventListener('change', function (ev) {
      overlayState.multiOnly = ev.target.checked;
      updateActressButton();
      resetAndRender();
    });
    document.querySelector('.jfp-actress-list').addEventListener('click', function (ev) {
      var row = ev.target.closest ? ev.target.closest('.jfp-actress-row') : null;
      if (!row) return;
      overlayState.actressFilter = row.dataset.value;
      document.querySelector('.jfp-actress-panel').style.display = 'none';
      buildActressList();
      updateActressButton();
      resetAndRender();
    });

    function resetAndRender() {
      overlayState.shown = RENDER_BATCH;
      overlay.scrollTop = 0;
      render();
      saveOverlayState(0);
    }
    var searchTimer = null;
    overlay.querySelector('.jfp-q').addEventListener('input', function (ev) {
      overlayState.query = ev.target.value;
      clearTimeout(searchTimer);
      searchTimer = setTimeout(resetAndRender, 180);
    });
    overlay.querySelector('.jfp-rating-filter').addEventListener('change', function (ev) {
      overlayState.ratingFilter = ev.target.value; resetAndRender();
    });
    overlay.querySelector('.jfp-dur-filter').addEventListener('change', function (ev) {
      overlayState.durFilter = ev.target.value; resetAndRender();
    });
    var colsSelect = overlay.querySelector('.jfp-cols');
    // 存過 4/5 欄在手機被迫顯示 2 欄：不覆寫儲存值，回到桌面/iPad 寬度還原
    var colsForcedMobile = window.innerWidth <= 640 && +storedCols > 3;
    function applyCols() {
      // >640px（含 iPad 直向）一律照選單欄數，不再被 860px CSS 蓋掉
      grid.style.gridTemplateColumns =
        'repeat(' + effectiveCols(colsSelect.value, window.innerWidth) + ',1fr)';
    }
    function syncColOptions() {
      var mobile = window.innerWidth <= 640;
      var want = colOptionsForWidth(window.innerWidth);
      var prev = colsSelect.value;
      var have = Array.prototype.map.call(colsSelect.options,
        function (o) { return o.value; });
      if (have.join(',') !== want.join(',')) {
        colsSelect.innerHTML = want.map(function (v) {
          return '<option value="' + v + '">' + t(v + ' 欄') + '</option>';
        }).join('');
      }
      if (mobile && +prev > 3) {
        colsForcedMobile = true;
        colsSelect.value = '2';
      } else if (!mobile && colsForcedMobile) {
        colsSelect.value = ['2', '3', '4', '5'].indexOf(storedCols) !== -1
          ? storedCols : '4';
        colsForcedMobile = false;
      } else {
        colsSelect.value = want.indexOf(prev) !== -1 ? prev : (mobile ? '2' : '4');
      }
      colsSelect.title = t(mobile
        ? '每列卡片數（2／3 欄）' : '每列卡片數（2／3／4／5 欄）');
      if (colsDropdown) {
        var ddBtn = colsDropdown.wrap.querySelector('.jfp-dd-btn');
        if (ddBtn) ddBtn.setAttribute('data-tip', colsSelect.title);
        colsDropdown.rebuild(); // value 先設好再 rebuild，label 才同步
      }
      applyCols();
    }
    colsSelect.addEventListener('change', function () {
      storedCols = colsSelect.value;
      colsForcedMobile = false;
      setRaw('jfp_cols', colsSelect.value);
      applyCols();
    });
    applyCols();
    function onResizeCols() { if (overlay.isConnected) syncColOptions(); }
    window.addEventListener('resize', onResizeCols);
    overlay._jfpCleanup = function () {
      window.removeEventListener('resize', onResizeCols);
      cleanupMovedPanels(overlay);
    };
    overlay.querySelector('.jfp-sort').addEventListener('change', function (ev) {
      overlayState.sort = ev.target.value; resetAndRender();
    });
    overlay.querySelector('.jfp-folder-filter').addEventListener('change', function (ev) {
      overlayState.folderFilter = ev.target.value; resetAndRender();
    });
    async function verifyParse3() {
      var sample = items.slice(0, 3);
      var meta = getMeta();
      var lines = [t('樣本驗證（新解析 vs 舊存檔）：')];
      for (var i = 0; i < sample.length; i++) {
        try {
          var resp = await fetch(sample[i].url, { credentials: 'same-origin' });
          var html = await resp.text();
          if (resp.status === 429 || resp.status === 403 ||
              /Error 1015|rate limited/i.test(html)) {
            lines.push(t('站方限流，已停止驗證。'));
            break;
          }
          var parsed = parseMeta(new DOMParser().parseFromString(html, 'text/html'));
          var old = meta[sample[i].slug];
          lines.push(tf('第 {n} 部：新標籤 {tags} 個、女優 {actresses} 位（頁面直接給完整姓名 {named} 位，其餘補抓時解析）；舊存檔標籤 {oldTags} 個',
            { n: i + 1, tags: parsed.tags.length, actresses: parsed.actresses.length,
              named: parsed.actresses.filter(function (a) { return isValidActressName(a.name); }).length,
              oldTags: old && old.tags ? old.tags.length : 0 }));
        } catch (err) {
          lines.push(tf('第 {n} 部：抓取失敗 {reason}', { n: i + 1, reason: err.message || err }));
        }
        await sleep(1500);
      }
      lines.push(t('判讀：新標籤每部約 5–25 個＝正確；若仍破百＝解析還沒修好，先別全量重抓，把這段貼到 GitHub Issues。'));
      alert(lines.join('\n'));
    }
    var toolsMenu = overlay.querySelector('.jfp-tools-menu');
    toolsMenu.addEventListener('change', function () {
      var v = toolsMenu.value;
      if (!v) return;
      toolsMenu.value = '';
      toolsMenu.dispatchEvent(new Event('change', { bubbles: true }));
      var done = function () { refreshFilterOptions(); render(); };
      if (v === 'audit') actressAuditModal(done);
      else if (v === 'fetch-meta') fetchMetaAll(done);
      else if (v === 'repair') repairActressNames(done);
      else if (v === 'refetch-none') refetchNoActressFilms(done);
      else if (v === 'folders') manageFoldersModal(done);
      else if (v === 'verify') verifyParse3();
      else if (v === 'unfav') checkUnfavourited(done);
      else if (v === 'backup') backupSettingsModal();
      else if (v === 'storage') storageDiagnosticModal();
    });
    overlay.querySelector('.jfp-mode').addEventListener('change', function (ev) {
      overlayState.mode = ev.target.value;
      var q = getQueue(); q.mode = overlayState.mode; saveQueue(q);
      render();
    });
    overlay.querySelector('.jfp-random').addEventListener('click', function () {
      saveOverlayState();
      randomNavigate(filteredItems(), overlayState.mode);
    });
    overlay.querySelector('.jfp-reshuffle').addEventListener('click', function () {
      var q = getQueue(); q.remaining = []; q.scopeKey = ''; saveQueue(q); render();
      alert(t('洗牌佇列已重置，下次隨機播放會重新洗牌。'));
    });
    var fileInput = overlay.querySelector('.jfp-import-file');
    var ioMenu = overlay.querySelector('.jfp-io-menu');
    ioMenu.addEventListener('change', function () {
      var v = ioMenu.value;
      if (!v) return;
      ioMenu.value = '';
      ioMenu.dispatchEvent(new Event('change', { bubbles: true }));
      if (v === 'xlsx-img') exportExcelWithImages();
      else if (v === 'zip') exportImagesZip();
      else if (v === 'import') fileInput.click();
      else if (v) exportAll(v);
    });
    fileInput.addEventListener('change', function () {
      var file = fileInput.files && fileInput.files[0];
      fileInput.value = ''; // 重置，讓同一檔案可再次選取觸發 change
      if (!file) return;
      if (file.size > 20 * 1024 * 1024) {
        alert(t('匯入失敗：檔案超過 20MB，不像本工具的備份檔。'));
        return;
      }
      file.text().then(function (text) {
        try {
          var data = JSON.parse(text);
          var invalidReason = validateImportData(data);
          if (invalidReason) {
            alert(tf('匯入失敗：{reason}。未更動任何本機資料。', { reason: invalidReason }));
            return;
          }
          // 先把合併結果全部算好（驗證已通過），才開始寫入，
          // 避免算到一半出錯時只寫入一部分。
          var ratings = Object.assign({}, getRatings());
          var merged = 0;
          function mergeRating(slug, rating) {
            if (slug && rating >= 1 && rating <= 5) { ratings[String(slug).toLowerCase()] = rating; merged++; }
          }
          if (data.ratings) Object.keys(data.ratings).forEach(function (s) { mergeRating(s, data.ratings[s]); });
          var datasetPayload = null;
          if (Array.isArray(data.items)) {
            data.items.forEach(function (it) { if (it.rating) mergeRating(it.slug, it.rating); });
            if (!getItems().length) {
              datasetPayload = {
                items: sanitizeImportedItems(data.items),
                total: data.items.length, complete: true,
                nextPage: null, updated_at: new Date().toISOString()
              };
            }
          }
          var newFolders = null;
          if (data.folders && Array.isArray(data.folders.list)) {
            var curF = getFolders();
            newFolders = {
              list: curF.list.slice(),
              assign: Object.assign({}, curF.assign)
            };
            var idMap = {};
            data.folders.list.forEach(function (f) {
              var existing = newFolders.list.filter(function (x) { return x.name === f.name; })[0];
              if (existing) { idMap[f.id] = existing.id; }
              else {
                var nid = 'f' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
                newFolders.list.push({ id: nid, name: f.name });
                idMap[f.id] = nid;
              }
            });
            Object.keys(data.folders.assign || {}).forEach(function (slug) {
              var arr = (newFolders.assign[slug] || []).slice();
              (data.folders.assign[slug] || []).forEach(function (id) {
                if (idMap[id] && arr.indexOf(idMap[id]) === -1) arr.push(idMap[id]);
              });
              if (arr.length) newFolders.assign[slug] = arr;
            });
          }
          var newMeta = null;
          if (data.meta) {
            newMeta = Object.assign({}, getMeta());
            Object.keys(data.meta).forEach(function (slug) {
              newMeta[slug] = mergeImportedMeta(newMeta[slug], data.meta[slug]);
            });
          }
          if (datasetPayload) {
            saveJSON(KEYS.dataset, datasetPayload);
            items = getItems();
          }
          saveJSON(KEYS.ratings, ratings);
          if (newFolders) saveFolders(newFolders);
          if (newMeta) saveMeta(newMeta);
          refreshFilterOptions();
          alert(tf('匯入完成：合併 {n} 筆喜愛等級（以番號 slug 對應），資料夾與女優／標籤一併合併。', { n: merged }));
          render();
        } catch (e) {
          alert(t('匯入失敗：檔案不是有效的 JSON 備份。'));
        }
      });
    });
    loadMore.addEventListener('click', function () {
      overlayState.shown += RENDER_BATCH; render(); saveOverlayState();
    });
    var scrollTimer = null;
    overlay.addEventListener('scroll', function () {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(function () { saveOverlayState(); }, 300);
    });
    function closeOverlay() {
      if (overlay._jfpCleanup) overlay._jfpCleanup();
      setOverlayOpenFlag(false);
      stopPreview();
      saveOverlayState();
      overlay.remove();
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onDocClick);
    }
    function onKey(ev) {
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      if (ev.isComposing) return;
      var modalBacks = document.querySelectorAll('.jfp-modal-back');
      if (modalBacks.length) {
        if (ev.key === 'Escape') {
          var top = modalBacks[modalBacks.length - 1];
          var closeBtn = top.querySelector(
            '.jfp-mc-cancel, .jfp-folder-close, .jfp-bs-close, .jfp-backup-snooze');
          if (closeBtn) closeBtn.click();
        }
        return;
      }
      var typing = /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName);
      var tagPanel = document.querySelector('.jfp-tag-panel');
      var actressPanel = document.querySelector('.jfp-actress-panel');
      var openDd = document.querySelector('.jfp-dd-panel[style*="block"]');
      if (ev.key === 'Escape' && openDd) {
        closeAllDropdowns();
      } else if (ev.key === 'Escape' && actressPanel.style.display !== 'none') {
        actressPanel.style.display = 'none';
      } else if (ev.key === 'Escape' && tagPanel.style.display !== 'none') {
        tagPanel.style.display = 'none';
      } else if (ev.key === 'Escape') closeOverlay();
      else if (ev.key === '/' && !typing) {
        ev.preventDefault();
        overlay.querySelector('.jfp-q').focus();
      } else if ((ev.key === 'r' || ev.key === 'R') && !typing) {
        randomNavigate(filteredItems(), overlayState.mode);
      }
    }
    document.addEventListener('keydown', onKey);
    overlay.querySelector('.jfp-close').addEventListener('click', closeOverlay);
    var langSel = overlay.querySelector('.jfp-lang');
    langSel.addEventListener('change', function () {
      hideDropdownTips();
      setLang(langSel.value);
      saveOverlayState(overlay.scrollTop);
      if (overlay._jfpCleanup) overlay._jfpCleanup();
      overlay.remove();
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onDocClick);
      var tb = document.querySelector('.jfp-toolbar');
      if (tb) { cleanupMovedPanels(tb); tb.remove(); }
      document.body.style.overflow = '';
      rebuildFloatPanel();
      if (onFavouritesPage()) initFavouritesPage(); // 重建工具列（新語言）
      if (!document.querySelector('.jfp-overlay')) openOverlay();
    });
    overlay.querySelectorAll('.jfp-btn').forEach(function (b) { applyButtonTip(b); });
    render();
    if (savedState && savedState.scrollTop) overlay.scrollTop = savedState.scrollTop;
    // 開介面不立刻打站方：同步延後且 6 小時內只跑一次（syncNewFavourites 內節流），
    // 補抓標籤改為手動按鈕，不再開介面就跳確認框。
    setTimeout(function () {
      if (!overlay.isConnected) return;
      syncNewFavourites(function (added, err) {
        if (!overlay.isConnected) return;
        if (added) {
          items = getItems();
          refreshFilterOptions();
          render();
          toast(tf('已同步 {n} 部新收藏', { n: added }));
          maybeRemindBackup(tf('同步了 {n} 部新收藏', { n: added }));
        } else if (err && err.rateLimited) {
          toast(t('站方限流中，同步已停止，等恢復後再試'));
        }
      });
    }, 1500);
  }

  /* ============================================================
   * 收藏頁工具列
   * ============================================================ */
  function refreshToolbar() {
    var count = document.querySelector('.jfp-toolbar .jfp-count');
    if (!count) return;
    var items = getItems();
    var ds = getDataset();
    count.textContent = items.length
      ? tf('本機已存 {n} 部', { n: items.length }) + (ds && !ds.complete ? t('（未掃完）') : '')
      : t('尚未掃描');
  }

  function initFavouritesPage() {
    injectStyles();
    if (document.querySelector('.jfp-toolbar')) return;
    var bar = el('div', 'jfp-toolbar');
    bar.innerHTML = '<span class="jfp-brand">' + t('收藏增強') + ' v' + SCRIPT_VERSION +
      '</span><span class="jfp-count"></span>';
    bar.appendChild(scanButton('掃描全部收藏並匯出', 'primary', startScanFlow));
    bar.appendChild(scanButton('開啟新介面', 'accent', openOverlay));
    bar.appendChild(scanButton('同步收藏', '', function () {
      toast(t('同步收藏中…'));
      syncNewFavourites(function (added, err) {
        if (err) { toast(tf('同步失敗：{reason}', { reason: err.message || err })); return; }
        if (added) maybeRemindBackup(tf('同步了 {n} 部新收藏', { n: added }));
        var siteTotal = detectTotal();
        var localCount = getItems().length;
        if (siteTotal && localCount > siteTotal) {
          if (confirm(tf('本機 {local} 部，站方 {site} 部，本機多了 {diff} 部，可能是已取消收藏。\n要完整掃描比對、確認後移除嗎？',
              { local: localCount, site: siteTotal, diff: localCount - siteTotal }))) {
            checkUnfavourited(function () { refreshToolbar(); });
            return;
          }
        }
        toast(added ? tf('已同步 {n} 部新收藏', { n: added }) : t('沒有新收藏，已是最新'));
      }, true);
    }));
    bar.appendChild(scanButton('隨機播放', '', function () {
      randomNavigate(getItems(), getQueue().mode || 'shuffle');
    }));
    function diagCounts() {
      injectStyles();
      var items = collectCurrentPage().slice(0, 3);
      var lines = items.map(function (it, i) {
        return tf('卡片{n} 解析結果：觀看={views} 愛心={hearts}', { n: i + 1, views: it.views, hearts: it.hearts });
      });
      var anchors = document.querySelectorAll('a[href*="/videos/"]');
      var seen = {};
      var shown = 0;
      anchors.forEach(function (a) {
        if (shown >= 3) return;
        var slug = extractSlug(a.getAttribute('href'));
        if (!slug || seen[slug]) return;
        seen[slug] = true;
        shown++;
        var c = findCardContainer(a);
        var ps = c.querySelectorAll('p');
        lines.push(tf('卡片{n} p 元素數={count}', { n: shown, count: ps.length }));
        ps.forEach(function (pp, pi) {
          var kids = [];
          Array.prototype.forEach.call(pp.children, function (ch) {
            kids.push((ch.textContent || '').trim().replace(/\d/g, '#'));
          });
          lines.push(tf('  p{n} 子元素：[{kids}]', { n: pi, kids: kids.join(' | ') }));
        });
        lines.push(tf('  卡片文字（遮罩）：{text}',
          { text: (c.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 160).replace(/\d/g, '#') }));
      });
      var back = el('div', 'jfp-modal-back');
      var modal = el('div', 'jfp-modal');
      modal.innerHTML = '<h2>' + t('計數解析診斷') + '</h2><div class="jfp-diag" style="display:block"></div>' +
        '<div class="jfp-row"></div>';
      modal.querySelector('.jfp-diag').textContent = lines.join('\n');
      var closeBtn = el('button', 'jfp-btn primary', t('關閉'));
      closeBtn.addEventListener('click', function () { back.remove(); });
      modal.querySelector('.jfp-row').appendChild(closeBtn);
      back.appendChild(modal);
      document.body.appendChild(back);
    }
    function diagPreview() {
      injectStyles();
      function maskUrl(u) {
        return String(u || '').replace(/\d{3,}/g, '#').slice(0, 110);
      }
      var anchors = document.querySelectorAll('a[href*="/videos/"]');
      var seen = {};
      var cards = 0;
      var withPreview = 0;
      var patterns = {};
      var thumbPattern = '';
      var derivedPattern = '';
      anchors.forEach(function (a) {
        var slug = extractSlug(a.getAttribute('href'));
        if (!slug || seen[slug] || cards >= 24) return;
        seen[slug] = true;
        cards++;
        var c = findCardContainer(a);
        var preview = extractPreview(c, a);
        if (preview) {
          withPreview++;
          patterns[maskUrl(preview)] = true;
        }
        if (!thumbPattern) {
          var thumb = extractThumb(c, a);
          if (thumb) {
            thumbPattern = maskUrl(thumb);
            derivedPattern = maskUrl(derivePreviewUrl(thumb) || t('（無法推導）'));
          }
        }
        c.querySelectorAll('video,source,[data-preview],[data-video]').forEach(function (n) {
          Array.prototype.forEach.call(n.attributes || [], function (at) {
            if (/mp4|webm|preview/i.test(at.value)) {
              patterns[n.tagName.toLowerCase() + '[' + at.name + '] ' + maskUrl(at.value)] = true;
            }
          });
        });
      });
      var lines = [
        tf('本頁卡片：{cards} 張，DOM 直接帶預覽網址：{withPreview} 張',
          { cards: cards, withPreview: withPreview }),
        tf('封面網址型態（遮罩）：{pattern}', { pattern: thumbPattern || t('（未抓到）') }),
        tf('推導預覽型態（遮罩）：{pattern}', { pattern: derivedPattern || t('（無）') }),
        t('DOM 預覽候選型態：'),
        Object.keys(patterns).slice(0, 8).join('\n') ||
          t('（無，預覽可能是 hover 時才由站方 JS 注入；先在原站卡片上停留滑鼠播一次預覽，再按本按鈕）'),
        tf('已快取預覽：{n} 部', { n: Object.keys(getPreviews()).length })
      ];
      var back = el('div', 'jfp-modal-back');
      var modal = el('div', 'jfp-modal');
      modal.innerHTML = '<h2>' + t('預覽格式偵測') + '</h2><div class="jfp-diag" style="display:block"></div>' +
        '<div class="jfp-row"></div>';
      modal.querySelector('.jfp-diag').textContent = lines.join('\n');
      var closeBtn = el('button', 'jfp-btn primary', t('關閉'));
      closeBtn.addEventListener('click', function () { back.remove(); });
      modal.querySelector('.jfp-row').appendChild(closeBtn);
      back.appendChild(modal);
      document.body.appendChild(back);
    }
    function clearLocalData() {
      var itemCount = getItems().length;
      var ratingCount = Object.keys(getRatings()).length;
      if (!confirm(tf('第一次確認：將清除本機資料（收藏快取 {items} 部、喜愛等級 {ratings} 筆、資料夾、女優/標籤資料、隨機佇列）。\nGM 儲存與 localStorage 副本都會清除，自動備份檔案連結一併移除。站方收藏不受影響；未匯出的喜愛等級與手動歸類將無法復原。',
        { items: itemCount, ratings: ratingCount }))) return;
      var clearWord = t('清除確認字');
      var typed = prompt(tf('第二次確認：這是不可復原的操作。\n請輸入「{word}」後按確定，才會真的刪除。',
        { word: clearWord }));
      if (typed !== clearWord && typed !== '清除') {
        toast(t('已取消清除，本機資料未更動。'));
        return;
      }
      // localStorage 與 GM 鏡像兩邊一起清，否則鏡像會把資料留下來
      STORAGE_DATA_KEYS.concat([STORAGE_STATE_KEY]).forEach(function (key) {
        try { localStorage.removeItem(key); } catch (e) {}
        if (gmStorageAvailable()) {
          try { GM_deleteValue(key); } catch (e) {}
        }
      });
      jsonCache = {};
      modelNameCache = null;
      try {
        if (pageWindow().indexedDB) pageWindow().indexedDB.deleteDatabase('jfp-backup');
      } catch (e) {}
      refreshToolbar();
      alert(t('本機資料已清除。'));
    }
    var moreWrap = el('div', 'jfp-dd-wrap');
    var moreBtn = scanButton('更多工具 ▾', '', function (ev) {
      ev.stopPropagation();
      var opening = morePanel.style.display === 'none';
      closeAllDropdowns();
      morePanel.style.display = opening ? 'block' : 'none';
      if (opening) adjustPanelInViewport(morePanel);
    });
    var morePanel = el('div', 'jfp-dd-panel up');
    morePanel.style.display = 'none';
    [
      ['診斷計數', '', diagCounts,
        '檢查本頁卡片觀看／愛心數解析是否正確（回報問題用）'],
      ['偵測預覽格式', '', diagPreview,
        '檢查本頁封面 hover 預覽網址格式（回報問題用）'],
      ['清除本機資料', 'danger', clearLocalData,
        '刪除本機收藏快取、評級與分類（雙重確認，站方收藏不受影響）']
    ].forEach(function (entry) {
      var row = el('button', 'jfp-dd-row' + (entry[1] ? ' ' + entry[1] : ''), t(entry[0]));
      row.type = 'button';
      attachRowTip(row, t(entry[3]));
      row.addEventListener('click', function () {
        hideDropdownTips();
        morePanel.style.display = 'none';
        entry[2]();
      });
      morePanel.appendChild(row);
    });
    moreWrap.appendChild(moreBtn);
    moreWrap.appendChild(morePanel);
    moreBtn._jfpPanel = morePanel;
    bar.appendChild(moreWrap);
    var tbLang = makeLangSelect('jfp-lang');
    bar.appendChild(tbLang);
    var tbLangDd = enhanceSelect(tbLang);
    if (tbLangDd) tbLangDd.wrap.querySelector('.jfp-dd-panel').classList.add('up');
    document.body.appendChild(bar);
    refreshToolbar();
    maybePromptStorageMigration();
    if (overlayOpenFlag()) openOverlay(); // 重新整理前在新介面就直接回到新介面
    // 從原站卡片學真實預覽網址存快取（載入時掃一次，hover 注入時再補抓該卡）
    function learnPreviews() {
      collectCurrentPage().forEach(function (it) {
        if (it.preview) cachePreview(it.slug, it.preview);
      });
    }
    setTimeout(learnPreviews, 800);
    var learnTimer = null;
    if (!learnPreviewsBound) {
      learnPreviewsBound = true;
      document.addEventListener('mouseover', function (ev) {
      if (document.querySelector('.jfp-overlay')) return;
      var anchor = ev.target.closest ? ev.target.closest('a[href*="/videos/"]') : null;
      if (!anchor) return;
      clearTimeout(learnTimer);
      learnTimer = setTimeout(function () {
        var slug = extractSlug(anchor.getAttribute('href'));
        var url = slug && extractPreview(findCardContainer(anchor), anchor);
        if (url) cachePreview(slug, url);
      }, 450);
      });
    }
    setTimeout(function () { scheduleBackupCheck(t('資料有變更尚未備份')); }, 2500);
    setTimeout(function () {
      syncNewFavourites(function (added, err) {
        if (added) {
          toast(tf('已同步 {n} 部新收藏到本機清單', { n: added }));
          maybeRemindBackup(tf('同步了 {n} 部新收藏', { n: added }));
        }
        else if (err && err.rateLimited) toast(t('站方限流中，同步已停止，等恢復後再試'));
      });
    }, 1000);
    var existing = getItems();
    if (countsStale(existing) && !getRaw('jfp_auto_repair_1224')) {
      setRaw('jfp_auto_repair_1224', '1');
      setTimeout(function () {
        var ui = openScanModal();
        ui.status.textContent = t('偵測到舊版錯誤計數（觀看數幾乎全小於 1,000），自動重新掃描修復中…');
        runScan(ui, true);
      }, 600);
    }
  }

  /* ============================================================
   * 影片頁浮動面板（下一部隨機／上一部／評級／自動連播）
   * ============================================================ */
  var videoKeyBound = false;
  var videoObserverBound = false;
  function initVideoPage() {
    var slug = extractSlug(location.pathname);
    if (!slug || !getItems().length) return; // 無本機資料時不打擾
    injectStyles();
    if (document.querySelector('.jfp-float')) return;
    var queue = getQueue();
    var panel = el('div', 'jfp-float');
    panel.innerHTML = '<div class="jfp-float-title">' + t('收藏隨機播放') + ' · ' + escapeHtml(deriveCode(slug)) + '</div>';
    var starsHolder = el('div');
    function renderStars() {
      starsHolder.innerHTML = '';
      starsHolder.appendChild(starRow(slug, renderStars));
    }
    renderStars();
    panel.appendChild(starsHolder);
    var backRow = el('div', 'jfp-row');
    var backBtn = scanButton('回到收藏介面', 'primary', function () { openOverlay(); });
    backBtn.style.width = '100%';
    backRow.appendChild(backBtn);
    panel.appendChild(backRow);
    var row = el('div', 'jfp-row');
    row.appendChild(scanButton('下一部隨機', '', function () {
      randomNavigate(scopedPool(), getQueue().mode || 'shuffle');
    }));
    row.appendChild(scanButton('上一部', '', previousFromHistory));
    panel.appendChild(row);
    var label = el('label');
    var checkbox = el('input');
    checkbox.type = 'checkbox';
    checkbox.checked = !!queue.autoNext;
    checkbox.addEventListener('change', function () {
      var q = getQueue(); q.autoNext = checkbox.checked; saveQueue(q);
    });
    label.appendChild(checkbox);
    label.appendChild(document.createTextNode(t('播完自動下一部隨機（best-effort）')));
    panel.appendChild(label);
    document.body.appendChild(panel);

    // 自動連播：監聽頁面中 <video> 的 ended 事件（播放器若用 iframe 則無法偵測，屬已知限制）
    function bindEnded(video) {
      if (video.dataset.jfpBound) return;
      video.dataset.jfpBound = '1';
      video.addEventListener('ended', function () {
        if (getQueue().autoNext) randomNavigate(scopedPool(), getQueue().mode || 'shuffle');
      });
    }
    if (!videoKeyBound) {
      videoKeyBound = true;
      document.addEventListener('keydown', function (ev) {
        if (ev.ctrlKey || ev.metaKey || ev.altKey || ev.isComposing) return;
        if (/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) return;
        if (document.querySelector('.jfp-overlay, .jfp-modal-back')) return;
        if (ev.key === 'n' || ev.key === 'N') {
          randomNavigate(scopedPool(), getQueue().mode || 'shuffle');
        } else if (ev.key === 'p' || ev.key === 'P') {
          previousFromHistory();
        }
      });
    }
    document.querySelectorAll('video').forEach(bindEnded);
    if (!videoObserverBound) {
      videoObserverBound = true;
      new MutationObserver(function () {
        document.querySelectorAll('video').forEach(bindEnded);
      }).observe(document.body, { childList: true, subtree: true });
    }
  }

  /* ============================================================
   * 啟動
   * ============================================================ */
  if (/^\/my\/favourites\//.test(location.pathname)) initFavouritesPage();
  else if (/^\/videos\//.test(location.pathname)) initVideoPage();
})();
