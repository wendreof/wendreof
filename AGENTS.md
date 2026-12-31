# AGENTS.md

GitHub profile repo: `README.md` renders at github.com/wendreof. Everything tracked here is public.

## UI design

- Before changing the site's UI or styles, read [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md). Visual language is Cybercore CSS 1.1.0 in `vendor/cybercore.min.css`; `design-system.css` owns page tokens/gutters and `styles.css` implements mobile-first layout.

## Non-negotiables

- No email address (or `mailto:`) ever enters a tracked file — history was purged of all address variants; contact goes through `linkedin.com/in/wendreof` only.
- Certificate scans may contain CPF or other government ID details; publish only privacy-reviewed, re-encoded copies, fully redacting any government identifiers. Never publish source scans.
- Never add a `push` trigger to `waka.yml` — it commits to master, which retriggers itself in an infinite loop (the daily `17 3 * * *` cron is the intended schedule).
- Never force-push `master` (the one exception — a history rewrite — already happened).

## README rendering (GitHub sanitizer)

- `<style>`/`<script>` are stripped. Panels live in code blocks, tables, or SVG images under `images/`. Verified live 2026-12-27: GitHub also strips inline `style` attributes entirely (heading `//` accents and stack category colors render uncolored) — put color in badge/SVG parameters instead, never in `style=`.
- Heading `//` accents are the shared `images/heading-accent.svg` chip (its SVG carries the ice/magenta color and its own dark background); prefix `#`/`##` headings with it as `<img src="images/heading-accent.svg" alt="" width="32" height="17" />`. The closing CTA h2 stays plain, matching the site.
- Palette: bg `#0D0E14`, panel `#1A2035`, ice `#96D4FF`, magenta `#FF2D95`, acid `#D7FF00`, text `#E8ECF4`, muted `#8A90B0`.
- Badge URL encoding: `C#` → `C%23`, `+` → `%2B`, spaces → `%20`. Services that are globally down stay out: `github-profile-trophy.vercel.app`, `github-readme-activity-graph.vercel.app` (402).
- GitHub's markdown-preview API rejects POSTs (WAF 403) — verify rendering by serving the repo over HTTP and screenshotting; `file://` is blocked in Playwright.

## Layout

- `master` — the profile. `output` — `github-snake.svg` / `github-snake-dark.svg`, written only by `snake.yml`; read-only for agents.
- `index.html` loads `vendor/cybercore.min.css`, then `design-system.css` and `styles.css`; icons come from `vendor/cybercore-icons.svg` and charts from `vendor/cybercore-charts.umd.min.js`. Keep those files listed in `sw.js` core assets and bump the cache version when changing cached assets.
- PWA files are `manifest.webmanifest`, `sw.js`, and `images/icon.svg`.
- `.github/workflows/waka.yml` — daily stats commit. Secrets: `WAKATIME_API_KEY` (WakaTime **OAuth** token; account API keys get 403) and `GH_TOKEN` (classic PAT with `repo`+`user`; the default Actions token fails `GET /user`). Its `-blue` badge color is hardcoded upstream — theming requires a post-step.
- `.github/workflows/snake.yml` — daily `37 3 * * *` + on push; publishes to `output`.

## Verifying

- `gh` is authenticated as `wendreof`; debug failed runs with `gh run view <id> --log-failed`.
- Actions bot commits race local pushes — after a rejected push, rebase onto `origin/master` and retry.
