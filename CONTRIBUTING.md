# Contributing

## 原則

- **先實測站方真實 DOM／回應結構再寫解析器**，不憑 class 名稱猜測；修復要附筆數／覆蓋率證據，合成測試通過不等於站方實測通過，請在 PR 說明哪些未驗證。
- **批次抓取保守節流**：單線、間隔 1.8 秒以上、429／403／1015 立即全停保留進度。不接受平行加速的 PR。
- **不破壞使用者本機資料**：更新腳本不得要求清除 localStorage；解析格式變更要處理既有壞快取（自動修復或標記重抓）。
- **隱私**：回報與截圖請遮住自己的收藏番號、標題與封面；診斷資訊只用聚合數字與遮罩結構。

## 開發流程

1. 修改 `jable-favourites-plus.user.js`（單檔交付，無建置步驟）。
2. 跑 `node --check jable-favourites-plus.user.js` 與 `node tests/run-tests.js`。
3. 行為變更請同步更新 README 與 CHANGELOG，並 bump `@version`。
