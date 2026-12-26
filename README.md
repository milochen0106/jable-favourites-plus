![Jable Favourites Plus](docs/banner.svg?v=4)

# Jable Favourites Plus

[![CI](https://github.com/milochen0106/jable-favourites-plus/actions/workflows/ci.yml/badge.svg)](https://github.com/milochen0106/jable-favourites-plus/actions/workflows/ci.yml)
[![Version](https://img.shields.io/github/v/release/milochen0106/jable-favourites-plus)](CHANGELOG.md)
[![License: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)

**繁體中文** · **简体中文**：[README.zh-CN.md](README.zh-CN.md) · **English**：[README.en.md](README.en.md) · **日本語**：[README.ja.md](README.ja.md)

替 Jable 會員收藏補上站方沒有的整理功能：**全量掃描、女優／標籤分類與稽核、搜尋篩選、五星評級、資料夾、多人共演篩選、隨機播放、hover 預覽、取消收藏檢查、多格式匯出、備份與儲存遷移**。資料全存本機，站方腳本讀不到。

> 非官方工具，與 Jable 無關聯、未獲其背書。僅供已成年使用者整理自己帳號的收藏；請遵守站方服務條款與當地法律。

## 截圖

![新介面](docs/screenshots/overlay.png)

![收藏頁工具列](docs/screenshots/toolbar.png)

| 工具選單 | 排序選單 | 影片頁隨機面板 |
|---|---|---|
| ![工具選單](docs/screenshots/tools-menu.png) | ![排序選單](docs/screenshots/sort-menu.png) | ![隨機面板](docs/screenshots/float-panel.png) |

## 功能

- **掃描全部收藏**：逐頁讀取、checkpoint 續跑、完成後核對筆數，不假裝成功；之後自動同步新收藏。
- **女優／標籤資料**：逐部抓取站方女優與標籤（單線節流、限流即停、可取消續跑）；女優以站方 ID 認定同一人，同名不同人分開列。
- **女優稽核**：本機一次列出未解析、同名多 ID、同 ID 多名、疑似截斷 ID 等問題，可一鍵重抓可疑影片修正。
- **手動歸類**：逐部補／刪女優名與標籤（含自創標籤），自動抓取不會覆蓋手動資料。
- **新介面**：搜尋、等級／片長／資料夾／女優（可搜尋面板）／標籤複選 AND／多人共演篩選、多種排序、hover 封面預覽、篩選與捲動狀態保存。
- **評級與資料夾**：五星喜愛等級、多資料夾歸類，皆存本機。
- **隨機播放**：洗牌佇列／純隨機／等級加權，只從目前篩選範圍抽；影片頁有浮動面板可下一部／上一部／評級。快捷鍵：新介面 Esc 關閉、/ 聚焦搜尋、R 隨機；影片頁 N 下一部隨機、P 上一部。
- **匯出／匯入**：Excel（含嵌圖）、CSV、JSON 完整備份、TXT、封面圖片包 ZIP；JSON 可匯入還原評級、資料夾與分類資料。
- **取消收藏檢查**：完整掃描站方收藏，列出已取消收藏但本機還留著的項目，逐項確認後才移除本機紀錄（不動站方收藏）；同步時若本機比站方多會主動提示。
- **儲存遷移與診斷**：資料由 `localStorage` 三階段遷移至 Tampermonkey 儲存（`GM_setValue`）——雙寫、切換讀取、清除舊副本，每階段先匯出 JSON 備份並逐鍵驗證才進行，失敗自動維持原狀。「工具→儲存診斷」可查看各鍵大小與一致狀態，也可恢復 `localStorage` 鏡像。
- **介面細節**：工具／匯入匯出選單分組並附滑鼠懸停說明欄、重新整理自動回到新介面；下拉面板在瀏覽器縮放時自動收進視窗不裁切；深色細滑動桿與介面配色一致。
- **備份提醒／自動備份**：同步到新收藏或資料變更且尚未備份時提醒匯出 JSON；可指定一個檔案覆寫，或指定資料夾保留最近 7 份帶時間戳的版本備份（Chromium 系瀏覽器），不支援的瀏覽器退回自動下載。

## 介面分工

- **收藏頁工具列**（站方頁面）：掃描全部收藏並匯出、開啟新介面、同步收藏、隨機播放；「更多工具」放站方頁面診斷（診斷計數、偵測預覽格式）與清除本機資料。
- **新介面**（收藏資料管理）：搜尋篩選與卡片牆；「工具」選單分收藏管理／分類維護／系統三組（資料夾、檢查取消收藏、補抓標籤、修復女優名、女優稽核、備份設定、儲存診斷、驗證解析）；「匯入／匯出」分匯出／匯入兩組。

## 安裝

1. 安裝 Tampermonkey（Chrome／Edge／Firefox／Vivaldi 皆可）。
2. 開啟最新 [Release](https://github.com/milochen0106/jable-favourites-plus/releases/latest) 附上的 `jable-favourites-plus.user.js`，Tampermonkey 會跳出安裝確認；或開 repo 內同名檔案的 raw 連結；也可以從 [Greasy Fork](https://greasyfork.org/zh-TW/scripts/613039) 或 [Sleazy Fork](https://sleazyfork.org/zh-TW/scripts/613039)（遊客可見）安裝（自動同步更新）。
3. 登入 Jable 並開啟會員收藏頁，畫面下方出現「收藏增強」工具列即成功。
4. 先按「掃描全部收藏並匯出」，完成後建議立刻匯出 JSON 備份。
5. 舊版使用者更新後會依序跳出儲存遷移視窗（三階段），照指示先匯出 JSON 備份再確認即可；也可延後，從「工具→儲存診斷」開始。

**Safari（iOS／macOS）**：安裝 App Store 的 Userscripts app，在 app 內以 raw 連結 `https://raw.githubusercontent.com/milochen0106/jable-favourites-plus/main/jable-favourites-plus.user.js` 新增腳本，並允許它在 jable.tv 執行。該環境的 GM 儲存為非同步，工具會自動退回 `localStorage`（容量較小、清除網站資料會遺失，請定期匯出 JSON 備份），自動備份的檔案模式也不支援。Safari 未實機驗證。

**手機版**：同 repo 另有 [`jable-favourites-plus-mobile.user.js`](jable-favourites-plus-mobile.user.js)（raw 連結 `https://raw.githubusercontent.com/milochen0106/jable-favourites-plus/main/jable-favourites-plus-mobile.user.js`）。窄螢幕（≤640px）工具列、篩選列與動作列改單排橫向捲動，卡片預設 2 欄（欄數只提供 2／3 欄，暫不支援橫向畫面；iPad 與桌面維持 2–5 欄），盡量不擋影片；主檔在窄螢幕也有相同版面。手機版是獨立腳本，**資料與桌面版分開**，互通靠桌面匯出 JSON、手機「匯入／匯出 → 匯入 JSON」（反之亦然）。

iOS Safari 安裝步驟：

1. 從 App Store 安裝 Userscripts app。
2. 開「設定 → App → Safari → 擴充功能」，開啟 Userscripts。
3. 下載手機版檔案 `jable-favourites-plus-mobile.user.js`（上方 raw 連結）存入「檔案」app，移到「我的 iPhone → Userscripts」資料夾。
4. 用 Safari 開 jable.tv、登入並進入收藏頁，點網址列的 ᴀA → Userscripts，確認腳本已啟用並允許它在 jable.tv 執行。
5. 重新整理收藏頁，工具列出現即安裝成功。

Android：**未實機驗證**。理論上可用支援 userscript 的瀏覽器（例如 Firefox for Android＋Tampermonkey）安裝同一個手機版檔案，版面同為窄螢幕橫移設計；但未經測試，不保證可用。

## 隱私與請求行為

- 所有資料（收藏清單、評級、資料夾、女優／標籤快取）只存在你的瀏覽器本機，不傳送到任何第三方伺服器。儲存遷移三階段（v1.25.0 雙寫 → v1.26.0 切換讀取 → v1.27.0 清除舊副本）完成後，資料只存 Tampermonkey 儲存（`GM_setValue`，站方腳本讀不到、不受 `localStorage` 配額限制）；可在「工具→儲存診斷」查看各鍵狀態或恢復 `localStorage` 鏡像。
- 腳本僅向 `jable.tv` 與其 CDN（`assets-cdn.jable.tv`、`assets.jable.tv`）發送請求：掃描分頁、逐部抓女優／標籤、hover 預覽與圖片匯出。
- 女優／標籤批次抓取一律**單線、保守間隔**（約 1.8–2.8 秒／請求）。封面圖片包匯出為 CDN 縮圖 5 路並行，屬靜態檔案下載。女優／標籤抓取遇到 429／403／Cloudflare 1015 立即全停並保留進度。請勿自行改成平行抓取，可能導致帳號／IP 被站方暫時封鎖。
- 不處理帳號密碼、不新增／刪除／移動站方收藏、不下載影片本體。
- 共用電腦注意：本機快取含你的收藏標題清單，用完請從「更多工具」清除本機資料（雙重確認）。

## 已知限制

- 站方改版（DOM 結構、網址格式）可能使解析失效；工具內建診斷（女優稽核、驗證解析、偵測預覽格式）協助回報問題。
- 每個瀏覽器的資料彼此獨立（存在各自的 Tampermonkey 儲存），同台電腦換瀏覽器不會自動共用；轉移方式是原瀏覽器匯出 JSON、新瀏覽器開啟新介面後「匯入／匯出 → 匯入 JSON」還原，不需重新掃描。自動備份不要兩個瀏覽器寫同一個檔案互相覆蓋。
- 評級、資料夾、手動歸類只存在本機；遷移完成前清除網站資料會遺失；完成後 GM 儲存不受清除網站資料影響，但移除腳本或清除 Tampermonkey 資料仍會遺失——**JSON 匯出就是你的備份**，請定期匯出。
- Excel 嵌圖版檔案較大（每部一張封面）；舊版 Excel 請用嵌圖版而非公式版。
- 介面完整支援繁體中文／简体中文／English／日本語 切換（介面、視窗、提示與匯出欄位標題皆隨語言切換），語言選單在收藏頁工具列與新介面右上角，未選過時預設跟隨系統（瀏覽器）語言，也可隨時切回「跟隨系統」；主要在 Chromium 系瀏覽器（Vivaldi）驗證。Firefox 程式碼層相容（GM 同步儲存、CSS 皆支援），但自動備份選檔案／資料夾模式依賴 File System Access API，Firefox 不支援、會退回自動下載；Firefox／Safari 未實機完整測試。

## 開發

```bash
node --check jable-favourites-plus.user.js   # 語法檢查
node tests/run-tests.js                      # 純函式合成測試
```

主檔 `jable-favourites-plus.user.js` 為唯一原始碼；手機版 `jable-favourites-plus-mobile.user.js` 由 `node build-mobile.js` 產生（只改腳本身分與更新網址），改完主檔記得重跑，不要手改手機版。貢獻前請讀 [CONTRIBUTING.md](CONTRIBUTING.md)，安全問題見 [SECURITY.md](SECURITY.md)。

## 授權

[MIT](LICENSE)

## 版本歷史

每個版本的變更見 [CHANGELOG.md](CHANGELOG.md)。行為變更會 bump 版本號，Tampermonkey 依 `@updateURL` 自動檢查更新；更新不會清除本機資料。
