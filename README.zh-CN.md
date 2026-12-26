![Jable Favourites Plus](docs/banner.svg?v=4)

# Jable Favourites Plus

[![CI](https://github.com/milochen0106/jable-favourites-plus/actions/workflows/ci.yml/badge.svg)](https://github.com/milochen0106/jable-favourites-plus/actions/workflows/ci.yml)
[![Version](https://img.shields.io/github/v/release/milochen0106/jable-favourites-plus)](CHANGELOG.md)
[![License: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)

**繁體中文**：[README.md](README.md) · **简体中文** · **English**：[README.en.md](README.en.md) · **日本語**：[README.ja.md](README.ja.md)

为 Jable 会员收藏补上站方没有的整理功能：**全量扫描、女优／标签分类与稽核、搜索筛选、五星评级、资料夹、多人共演筛选、随机播放、hover 预览、取消收藏检查、多格式导出、备份与储存迁移**。数据全存本机，站方脚本读不到。

> 非官方工具，与 Jable 无关联、未获其背书。仅供已成年使用者整理自己帐号的收藏；请遵守站方服务条款与当地法律。

## 截图

![新界面](docs/screenshots/overlay.zh-CN.png?v=2)

![收藏页工具列](docs/screenshots/toolbar.zh-CN.png?v=2)

| 工具菜单 | 排序菜单 | 视频页随机面板 |
|---|---|---|
| ![工具菜单](docs/screenshots/tools-menu.zh-CN.png?v=2) | ![排序菜单](docs/screenshots/sort-menu.zh-CN.png?v=2) | ![随机面板](docs/screenshots/float-panel.zh-CN.png?v=2) |

## 功能

- **扫描全部收藏**：逐页读取、checkpoint 续跑、完成后核对笔数，不假装成功；之后自动同步新收藏。
- **女优／标签数据**：逐部抓取站方女优与标签（单线节流、限流即停、可取消续跑）；女优以站方 ID 认定同一人，同名不同人分开列。
- **女优稽核**：本机一次列出未解析、同名多 ID、同 ID 多名、疑似截断 ID 等问题，可一键重抓可疑影片修正。
- **手动归类**：逐部补／删女优名与标签（含自创标签），自动抓取不会覆盖手动数据。
- **新介面**：搜索、等级／片长／资料夹／女优（可搜索面板）／标签复选 AND／多人共演筛选、多种排序、hover 封面预览、筛选与滚动状态保存。
- **评级与资料夹**：五星喜爱等级、多资料夹归类，皆存本机。
- **随机播放**：洗牌队列／纯随机／等级加权，只从目前筛选范围抽；影片页有浮动面板可下一部／上一部／评级。快捷键：新介面 Esc 关闭、/ 聚焦搜索、R 随机；影片页 N 下一部随机、P 上一部。
- **导出／导入**：Excel（含嵌图）、CSV、JSON 完整备份、TXT、封面图片包 ZIP；JSON 可导入还原评级、资料夹与分类数据。
- **取消收藏检查**：完整扫描站方收藏，列出已取消收藏但本机还留着的项目，逐项确认后才移除本机记录（不动站方收藏）；同步时若本机比站方多会主动提示。
- **储存迁移与诊断**：数据由 `localStorage` 三阶段迁移至 Tampermonkey 储存（`GM_setValue`）——双写、切换读取、清除旧副本，每阶段先导出 JSON 备份并逐键验证才进行，失败自动维持原状。「工具→储存诊断」可查看各键大小与一致状态，也可恢复 `localStorage` 镜像。
- **介面细节**：工具／导入导出选单分组并附滑鼠悬停说明栏、重新整理自动回到新介面；下拉面板在浏览器缩放时自动收进视窗不裁切；深色细滚动杆与介面配色一致。
- **备份提醒／自动备份**：同步到新收藏或数据变更且尚未备份时提醒导出 JSON；可指定一个档案覆写，或指定资料夹保留最近 7 份带时间戳的版本备份（Chromium 系浏览器），不支援的浏览器退回自动下载。

## 介面分工

- **收藏页工具列**（站方页面）：扫描全部收藏并导出、开启新介面、同步收藏、随机播放；「更多工具」放站方页面诊断（诊断计数、侦测预览格式）与清除本机数据。
- **新介面**（收藏数据管理）：搜索筛选与卡片墙；「工具」选单分收藏管理／分类维护／系统三组（资料夹、检查取消收藏、补抓标签、修复女优名、女优稽核、备份设定、储存诊断、验证解析）；「导入／导出」分导出／导入两组。

## 安装

1. 安装 Tampermonkey（Chrome／Edge／Firefox／Vivaldi 皆可）。
2. 开启最新 [Release](https://github.com/milochen0106/jable-favourites-plus/releases/latest) 附上的 `jable-favourites-plus.user.js`，Tampermonkey 会跳出安装确认；或开 repo 内同名档案的 raw 链接；也可以从 [Greasy Fork](https://greasyfork.org/zh-TW/scripts/613039) 或 [Sleazy Fork](https://sleazyfork.org/zh-TW/scripts/613039)（游客可见）安装（自动同步更新）。
3. 登入 Jable 并开启会员收藏页，画面下方出现「收藏增强」工具列即成功。
4. 先按「扫描全部收藏并导出」，完成后建议立刻导出 JSON 备份。
5. 旧版使用者更新后会依序跳出储存迁移视窗（三阶段），照指示先导出 JSON 备份再确认即可；也可延后，从「工具→储存诊断」开始。

**Safari（iOS／macOS）**：安装 App Store 的 Userscripts app，在 app 内以 raw 链接 `https://raw.githubusercontent.com/milochen0106/jable-favourites-plus/main/jable-favourites-plus.user.js` 新增脚本，并允许它在 jable.tv 执行。该环境的 GM 储存为非同步，工具会自动退回 `localStorage`（容量较小、清除网站数据会遗失，请定期导出 JSON 备份），自动备份的档案模式也不支援。Safari 未实机验证。

**手机版**：同 repo 另有 [`jable-favourites-plus-mobile.user.js`](jable-favourites-plus-mobile.user.js)（raw 链接 `https://raw.githubusercontent.com/milochen0106/jable-favourites-plus/main/jable-favourites-plus-mobile.user.js`）。窄屏（≤640px）工具列、筛选列与动作列改单排横向滚动，卡片预设 2 栏（栏数只提供 2／3 栏，暂不支援横向画面；iPad 与桌面维持 2–5 栏），尽量不挡影片；主档在窄屏也有相同版面。手机版是独立脚本，**数据与桌面版分开**，互通靠桌面导出 JSON、手机「导入／导出 → 导入 JSON」（反之亦然）。

iOS Safari 安装步骤：

1. 从 App Store 安装 Userscripts app。
2. 开「设置 → App → Safari → 扩展功能」，开启 Userscripts。
3. 下载手机版档案 `jable-favourites-plus-mobile.user.js`（上方 raw 链接）存入「文件」app，移到「我的 iPhone → Userscripts」资料夹。
4. 用 Safari 开 jable.tv、登入并进入收藏页，点网址列的 ᴀA → Userscripts，确认脚本已启用并允许它在 jable.tv 执行。
5. 重新整理收藏页，工具列出现即安装成功。

Android：**未实机验证**。理论上可用支援 userscript 的浏览器（例如 Firefox for Android＋Tampermonkey）安装同一个手机版档案，版面同为窄屏横移设计；但未经测试，不保证可用。

## 隐私与请求行为

- 所有数据（收藏清单、评级、资料夹、女优／标签快取）只存在你的浏览器本机，不传送到任何第三方伺服器。储存迁移三阶段（v1.25.0 双写 → v1.26.0 切换读取 → v1.27.0 清除旧副本）完成后，数据只存 Tampermonkey 储存（`GM_setValue`，站方脚本读不到、不受 `localStorage` 配额限制）；可在「工具→储存诊断」查看各键状态或恢复 `localStorage` 镜像。
- 脚本仅向 `jable.tv` 与其 CDN（`assets-cdn.jable.tv`、`assets.jable.tv`）发送请求：扫描分页、逐部抓女优／标签、hover 预览与图片导出。
- 女优／标签批次抓取一律**单线、保守间隔**（约 1.8–2.8 秒／请求）。封面图片包导出为 CDN 缩图 5 路并行，属静态档案下载。女优／标签抓取遇到 429／403／Cloudflare 1015 立即全停并保留进度。请勿自行改成平行抓取，可能导致帐号／IP 被站方暂时封锁。
- 不处理帐号密码、不新增／删除／移动站方收藏、不下载影片本体。
- 共用电脑注意：本机快取含你的收藏标题清单，用完请从「更多工具」清除本机数据（双重确认）。

## 已知限制

- 站方改版（DOM 结构、网址格式）可能使解析失效；工具内建诊断（女优稽核、验证解析、侦测预览格式）协助回报问题。
- 每个浏览器的数据彼此独立（存在各自的 Tampermonkey 储存），同台电脑换浏览器不会自动共用；转移方式是原浏览器导出 JSON、新浏览器开启新介面后「导入／导出 → 导入 JSON」还原，不需重新扫描。自动备份不要两个浏览器写同一个档案互相覆盖。
- 评级、资料夹、手动归类只存在本机；迁移完成前清除网站数据会遗失；完成后 GM 储存不受清除网站数据影响，但移除脚本或清除 Tampermonkey 数据仍会遗失——**JSON 导出就是你的备份**，请定期导出。
- Excel 嵌图版档案较大（每部一张封面）；旧版 Excel 请用嵌图版而非公式版。
- 介面完整支援繁体中文／简体中文／English／日本語 切换（介面、视窗、提示与导出栏位标题皆随语言切换），语言选单在收藏页工具列与新介面右上角，未选过时预设跟随系统（浏览器）语言，也可随时切回「跟随系统」；主要在 Chromium 系浏览器（Vivaldi）验证。Firefox 程式码层相容（GM 同步储存、CSS 皆支援），但自动备份选档案／资料夹模式依赖 File System Access API，Firefox 不支援、会退回自动下载；Firefox／Safari 未实机完整测试。

## 开发

```bash
node --check jable-favourites-plus.user.js   # 语法检查
node tests/run-tests.js                      # 纯函式合成测试
```

主档 `jable-favourites-plus.user.js` 为唯一原始码；手机版 `jable-favourites-plus-mobile.user.js` 由 `node build-mobile.js` 产生（只改脚本身份与更新网址），改完主档记得重跑，不要手改手机版。贡献前请读 [CONTRIBUTING.md](CONTRIBUTING.md)，安全问题见 [SECURITY.md](SECURITY.md)。

## 授权

[MIT](LICENSE)

## 版本历史

每个版本的变更见 [CHANGELOG.md](CHANGELOG.md)。行为变更会 bump 版本号，Tampermonkey 依 `@updateURL` 自动检查更新；更新不会清除本机数据。
