![Jable Favourites Plus](docs/banner.svg?v=4)

# Jable Favourites Plus

[![CI](https://github.com/milochen0106/jable-favourites-plus/actions/workflows/ci.yml/badge.svg)](https://github.com/milochen0106/jable-favourites-plus/actions/workflows/ci.yml)
[![Version](https://img.shields.io/github/v/release/milochen0106/jable-favourites-plus)](CHANGELOG.md)
[![License: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)

**繁體中文**：[README.md](README.md) · **简体中文**：[README.zh-CN.md](README.zh-CN.md) · **English** · **日本語**：[README.ja.md](README.ja.md)

Adds the collection-management features Jable doesn't have: **full favourites scan, actress/tag classification and auditing, search and filters, five-star ratings, folders, multi-actress filter, random playback, hover previews, unfavourite check, multi-format export, backups and storage migration**. All data stays in your browser; the site's own scripts cannot read it.

> Unofficial tool, not affiliated with or endorsed by Jable. For adults organising their own account's favourites only; follow the site's terms of service and your local laws.

## Screenshots

![Overlay](docs/screenshots/overlay.en.png?v=2)

![Favourites toolbar](docs/screenshots/toolbar.en.png?v=2)

| Tools menu | Sort menu | Random panel on video page |
|---|---|---|
| ![Tools menu](docs/screenshots/tools-menu.en.png?v=2) | ![Sort menu](docs/screenshots/sort-menu.en.png?v=2) | ![Random panel](docs/screenshots/float-panel.en.png?v=2) |

## Features

- **Scan all favourites**: page-by-page scan with checkpoint resume and count verification — no fake success; new favourites sync automatically afterwards.
- **Actress/tag data**: fetches each video's actresses and tags from the site (single-threaded, throttled, stops on rate limits, cancellable and resumable); actresses are identified by site ID, so different people sharing a name stay separate.
- **Actress audit**: lists unresolved names, same-name-multiple-ID, same-ID-multiple-name and suspected truncated IDs locally, with one-click refetch of suspicious videos.
- **Manual classification**: add/remove actress names and tags per video (including custom tags); automatic fetching never overwrites manual data.
- **New interface**: search; rating/duration/folder/actress (searchable panel)/multi-tag AND/multi-actress filters; multiple sort orders; hover cover previews; filter and scroll state preserved.
- **Ratings and folders**: five-star ratings and multi-folder assignment, stored locally.
- **Random playback**: shuffle queue / pure random / rating-weighted, drawn only from the current filter scope; floating panel on video pages for next/previous/rate. Shortcuts: in the interface, Esc closes, `/` focuses search, R plays random; on video pages, N next random, P previous.
- **Export/import**: Excel (with embedded covers), CSV, full JSON backup, TXT, cover image ZIP; JSON import restores ratings, folders and classification data.
- **Unfavourite check**: full scan of site favourites, lists items you unfavourited on the site but still have locally, removes local records only after per-item confirmation (site favourites untouched); sync warns proactively when local count exceeds the site's.
- **Storage migration and diagnostics**: data migrates from `localStorage` to Tampermonkey storage (`GM_setValue`) in three phases — dual-write, switch reads, delete the old copy — each phase exporting a JSON backup and verifying every key first, aborting cleanly on failure. "Tools → Storage diagnostics" shows per-key sizes and consistency, and can restore the `localStorage` mirror.
- **Interface details**: grouped Tools and Import/Export menus with hover descriptions; refreshing returns you to the new interface; dropdown panels stay inside the viewport at any browser zoom; dark thin scrollbars matching the theme.
- **Backup reminders / auto-backup**: reminds you to export JSON when new favourites sync or data changes without a backup; can overwrite a chosen file or keep the latest 7 timestamped backups in a chosen folder (Chromium browsers), falling back to auto-download elsewhere.

## Interface layout

- **Favourites-page toolbar** (site page): scan all favourites and export, open new interface, sync favourites, random playback; "More tools" holds site-page diagnostics (count diagnostics, preview-format detection) and clear local data.
- **New interface** (collection management): search, filters and card wall; "Tools" menu grouped into collection management / classification maintenance / system (folders, unfavourite check, refetch tags, repair actress names, actress audit, backup settings, storage diagnostics, parser verification); "Import/Export" grouped into export / import.

## Installation

1. Install Tampermonkey (Chrome / Edge / Firefox / Vivaldi all work).
2. Open `jable-favourites-plus.user.js` attached to the latest [Release](https://github.com/milochen0106/jable-favourites-plus/releases/latest); Tampermonkey will prompt to install. Or open the raw link of the same file in this repo, or install from [Greasy Fork](https://greasyfork.org/zh-TW/scripts/613039) or [Sleazy Fork](https://sleazyfork.org/zh-TW/scripts/613039) (visible to guests) (auto-synced updates).
3. Log in to Jable and open your favourites page; a "收藏增強" (Favourites Plus) toolbar at the bottom means it worked.
4. Run "掃描全部收藏並匯出" (scan all favourites and export) first, then export a JSON backup right away.
5. Upgrading from an older version shows the three-phase storage migration dialogs in order; export a JSON backup and confirm as instructed, or postpone and start later from "Tools → Storage diagnostics".

**Safari (iOS / macOS)**: install the Userscripts app from the App Store, add the script inside the app from the raw link `https://raw.githubusercontent.com/milochen0106/jable-favourites-plus/main/jable-favourites-plus.user.js`, and allow it to run on jable.tv. GM storage there is asynchronous, so the tool automatically falls back to `localStorage` (smaller quota, lost when site data is cleared — export a JSON backup regularly), and auto-backup file modes are not supported. Safari is not device-tested.

**Mobile build**: the same repo also ships [`jable-favourites-plus-mobile.user.js`](jable-favourites-plus-mobile.user.js) (raw link `https://raw.githubusercontent.com/milochen0106/jable-favourites-plus/main/jable-favourites-plus-mobile.user.js`). On narrow screens (≤640px) the toolbar, filter row and action row become single horizontally-scrolling rows and cards default to 2 columns (only 2/3 columns offered; landscape not supported for now — iPad and desktop keep 2–5 columns), so controls cover as little of the videos as possible; the main file has the same narrow-screen layout. The mobile build is a separate script with **data separate from desktop** — move data by exporting JSON on desktop and using Import/Export → Import JSON on mobile (and vice versa).

iOS Safari installation:

1. Install the Userscripts app from the App Store.
2. Open Settings → Apps → Safari → Extensions and turn on Userscripts.
3. Download the mobile file `jable-favourites-plus-mobile.user.js` (raw link above), save it in the Files app, and move it into the "On My iPhone → Userscripts" folder.
4. Open jable.tv in Safari, sign in and go to your favourites page, tap ᴀA in the address bar → Userscripts, and confirm the script is enabled and allowed to run on jable.tv.
5. Reload the favourites page; the toolbar appearing means the install worked.

Android: **not device-tested**. In theory the same mobile file can be installed in a browser that supports userscripts (for example Firefox for Android + Tampermonkey), with the same narrow-screen horizontally-scrolling layout; but this is untested and not guaranteed to work.

## Privacy and request behaviour

- All data (favourites list, ratings, folders, actress/tag cache) stays in your browser and is never sent to any third-party server. After the three-phase storage migration (v1.25.0 dual-write → v1.26.0 switch reads → v1.27.0 delete old copy), data lives only in Tampermonkey storage (`GM_setValue`: unreadable by site scripts, not bound by the `localStorage` quota); check per-key status or restore the `localStorage` mirror under "Tools → Storage diagnostics".
- The script only requests `jable.tv` and its CDNs (`assets-cdn.jable.tv`, `assets.jable.tv`): scan pages, per-video actress/tag fetching, hover previews and image export.
- Actress/tag batch fetching is always **single-threaded with conservative intervals** (about 1.8–2.8 s per request). Cover ZIP export uses 5 parallel CDN thumbnail downloads (static files). Actress/tag fetching stops immediately and keeps progress on 429 / 403 / Cloudflare 1015. Do not parallelise it yourself; your account/IP may be temporarily blocked by the site.
- Never handles account passwords, never adds/removes/moves site favourites, never downloads video files.
- Shared computers: the local cache contains your favourites' titles; clear local data from "More tools" when done (double confirmation).

## Known limitations

- Site redesigns (DOM structure, URL formats) can break parsing; built-in diagnostics (actress audit, parser verification, preview-format detection) help report issues.
- Each browser's data is independent (its own Tampermonkey storage); switching browsers on the same computer does not share data. To transfer: export JSON in the old browser, open the new interface in the new browser and restore via "Import/Export → Import JSON" — no rescan needed. Don't point two browsers' auto-backup at the same file.
- Ratings, folders and manual classification exist only locally; clearing site data before migration completes loses them; after migration, GM storage survives site-data clearing, but removing the script or clearing Tampermonkey data still loses everything — **your JSON export is your backup**, export regularly.
- The embedded-image Excel file is large (one cover per video); on older Excel versions use the embedded-image export, not the formula one.
- Interface fully switches between Traditional Chinese / Simplified Chinese / English / Japanese (interface, dialogs, prompts and export column headers all follow the language); the language selector sits on the favourites-page toolbar and at the top right of the new interface, defaults to following the system (browser) language until you pick one, and can be switched back to "Follow system" anytime; mainly verified on Chromium browsers (Vivaldi). Firefox is code-compatible (GM synchronous storage and CSS all supported), but auto-backup file/folder modes rely on the File System Access API, which Firefox lacks, so it falls back to auto-download; Firefox/Safari are not fully device-tested.

## Development

```bash
node --check jable-favourites-plus.user.js   # syntax check
node tests/run-tests.js                      # pure-function synthetic tests
```

The main file `jable-favourites-plus.user.js` is the only source; the mobile build `jable-favourites-plus-mobile.user.js` is generated by `node build-mobile.js` (identity and update URLs only) — re-run it after editing the main file, never hand-edit the mobile build. Read [CONTRIBUTING.md](CONTRIBUTING.md) before contributing; security issues in [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE)

## Version history

See [CHANGELOG.md](CHANGELOG.md) for every version's changes. Behaviour changes bump the version; Tampermonkey checks for updates via `@updateURL`; updating never clears local data.
