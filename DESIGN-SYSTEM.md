# Design system

The public profile site uses [Cybercore CSS](https://sebyx07.github.io/cybercore-css/) 1.1.0 as its visual system. Keep the portfolio voice and content hierarchy; use Cybercore tokens, components, and effects instead of a custom neon kit.

## Brand direction

- Dark-only Cybercore surfaces, ice accent (`data-theme="ice"`, `#96d4ff`), magenta as a secondary signal.
- Editorial section order stays: identity, experience, career, stack, projects, education, activity, credentials, closing action.
- Keep most surfaces calm. Reserve glow, glitch, scanlines, and marquee for one or two moments per view.
- Contact stays LinkedIn or the résumé. No email.

## Sources of truth

- `vendor/cybercore.min.css` owns Cybercore tokens and `cyber-*` components. Do not invent new `cyber-*` class names.
- `design-system.css` owns page gutters, skip-link placement, and wrap width.
- `styles.css` owns mobile-first page layout.
- `index.html` owns content, semantics, and English/Portuguese strings.
- Update this document when a component's intended pattern changes.

## Component patterns

- **Nav:** `cyber-nav` with a popover menu under 768px. Current in-page section uses `aria-current="location"`.
- **Hero:** image backdrop, `cyber-status`, display heading, and `cyber-btn` actions. Primary action is LinkedIn.
- **About:** `cyber-hud` plus a `cyber-terminal` mission log.
- **Stats and activity:** `cyber-stat` tiles plus Cybercore Charts bar charts of the WakaTime and GitHub snapshot values. Activity shows `cyber-spinner` / `cyber-skeleton` while the snapshot loads.
- **Experience, education:** `cyber-card`, `cyber-chip`, `cyber-badge`, `cyber-dl`.
- **Education diplomas:** each education card previews its matching privacy-reviewed scan on hover, keyboard focus, or the Preview diploma button. The preview is a `popover="auto"` with the redacted image and a full-image link.
- **Projects:** one `cyber-card` pattern for every project. `h3` title, short subtitle, one summary paragraph, chips, then actions. The lead project spans the row from tablet up. Do not put paragraph copy in `cyber-dl--stacked`.
- **Icons:** Cybercore sprite at `vendor/cybercore-icons.svg`, decorative icons `aria-hidden="true"`, color from `currentColor` so ice stays the accent.
- **Career:** `cyber-timeline`. The old wide SVG is not the mobile source of truth.
- **Stack:** `cyber-tree` of grouped technologies around the .NET/C# core. Do not restore the hex-orbit diagram.
- **Command palette:** `cyber-dialog cyber-command`.
- **Closing action:** LinkedIn button. Contact is not provided by email.

## Responsive and accessible behavior

- Compose from the phone layout first. At 320px the page must not scroll horizontally.
- Interactive controls stay at least 44px on touch screens.
- Keep visible keyboard focus. Never use color or glow as the only meaning.
- Motion follows `prefers-reduced-motion` and the footer motion switch (`data-motion="reduce"`).
- Keep English and Portuguese in sync for every new visible string.

## Review checklist

- Cybercore components and tokens are the visual language.
- Phone layout is usable before desktop enhancements.
- Keyboard focus, contrast, reduced motion, and both locales remain intact.
