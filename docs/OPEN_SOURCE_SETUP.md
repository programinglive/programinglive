# Open-source local setup record

Evidence record for the setup commands shown on the open-source pages (`/open-source` and `/id/open-source`). Every recorded command was executed on the host below on **14 December 2026**. Where an original card command was incomplete for the repository's stack, the card now shows the verified path.

## Test host and toolchain

- Host: HELLOWORLD (Windows); clones under `D:\code\` and `C:\Users\DHIKA\dev\`.
- Node.js v24.22.3, npm 12.2.3.
- PHP 8.4.5 (scoop); `php.ini` created 14 Dec 2026 enabling mbstring, openssl, curl, fileinfo, pdo_sqlite, pdo_mysql, gd, intl, zip, and friends.
- Composer (ComposerSetup install) and Rust cargo 1.90.0 available.

## Results

| # | Project | Recorded command (before) | Verified command (now on the cards) | Result | Notes |
|---|---------|---------------------------|-------------------------------------|--------|-------|
| 1 | ProgramingLive Portal & Docs | `npm ci && npm test` | unchanged | PASS | `npm ci` clean (0 vulnerabilities); `node --test`: 56/56 pass. |
| 2 | Belajar | `git clone && cd belajar` (clone only) | clone + `composer install && npm ci && cp .env.example .env && php artisan key:generate && php artisan migrate --seed` | PASS | `php artisan test`: 34 passed, 289 assertions. Dependencies and `.env`/SQLite pre-existed on the clone; the recorded path is the README's How To Use. Prereqs: PHP 8.3+, Composer, Node, database configured in `.env`. `composer run dev` starts server + queue + Vite together. |
| 3 | Commiter | `npm install && npm test` | unchanged | PASS | `npm test`: 85/85 pass (about 92 s). |
| 4 | Zettly Editor | `npm install && npm test` | clone + `npm install && npm run build && npm test` | PASS after build | Without a fresh `tsup` build the subprocess CLI tests fail (13 of 82); with it: 82/82 pass. The `package-lock.json` drift from `npm install` (+6 `dev: true` markers) was committed as zettly-editor PR #18 on 14 Dec 2026. |
| 5 | Windows Gaming + Development Toolkit | `git clone && cd …` (clone only) | clone + `./tests/Test-Syntax.ps1` | PASS | All 9 scripts parse OK — the same check the "PowerShell validation" CI runs. Toolkit actions need an Administrator PowerShell; the audit script is read-only. No package-manager install step exists. |
| 6 | Zettly | `npm install && npm run build` | unchanged | PASS | Vite build plus PWA service worker generated (92 manifest entries). The Laravel backend (composer/artisan) is outside this recorded command's scope. |
| 7 | HRIS Community | `composer install && npm install` | clone + `composer install && npm ci --legacy-peer-deps` | PASS | `composer install` OK (108 packages). The README requires `--legacy-peer-deps` for the React 19 peer conflict, so the verified command uses `npm ci --legacy-peer-deps`. `.env` + key + SQLite + `migrate` + `db:seed` OK; `npm run build` OK (about 10 s). The recording-time run showed 240 passed, 27 skipped, 1 failed — a Windows path-separator artifact in `InertiaPagesExistTest` (the test assumed Linux separators; the production host is Linux). Fixed the same day via hris issue #58 / PR #59: the test now strips the prefix with `DIRECTORY_SEPARATOR`, and the full suite is green on Windows (241 passed, 27 skipped, 1920 assertions). |
| 8 | DB Pinball | `npm install` | unchanged | PASS | One esbuild postinstall blocked by npm allowScripts (warning only). A full Tauri desktop build additionally needs the Rust toolchain — cargo 1.90.0 is present on the test host but the desktop build was not exercised. |

## Verdict

All eight featured repositories have an executed, recorded setup as of 14 December 2026. The remaining P3 work is creating scoped beginner issues and confirming reviewer availability — issue links and reviewer readiness are still presented as unconfirmed on the cards.

## Reproducing

Run each card command from a fresh clone on a machine with the prerequisites above and compare the test counts with the table. Update this file whenever a command or its evidence changes, and keep the card commands in `app/open-source/page.tsx` and `app/id/open-source/page.tsx` identical to the verified column.

## Beginner issues (14 December 2026)

One scoped `good first issue` now exists in every featured repository, derived from the card task suggestions; each issue states its acceptance criteria and the confirmed maintainer review:

| Project | Issue |
|---|---|
| ProgramingLive Portal & Docs | [#16 — Audit public docs and page copy](https://github.com/programinglive/programinglive/issues/16) |
| Belajar | [#6 — Expand one starter exercise](https://github.com/programinglive/belajar/issues/6) |
| Commiter | [#8 — Framework integration examples](https://github.com/programinglive/commiter/issues/8) |
| Zettly Editor | [#17 — Accessibility and mobile touch](https://github.com/programinglive/zettly-editor/issues/17) |
| Windows Gaming + Development Toolkit | [#2 — Reversible registry tweak test](https://github.com/programinglive/windows-gaming-dev-toolkit/issues/2) |
| Zettly | [#74 — Matrix drag-and-drop or note linking](https://github.com/programinglive/zettly/issues/74) |
| HRIS Community | [#58 — Windows path-separator test fix](https://github.com/programinglive/hris/issues/58) |
| DB Pinball | [#67 — Query runner performance](https://github.com/programinglive/dbpinball/issues/67) |

Reviewer availability: ProgramingLive maintainers (owner confirmed 14 December 2026).