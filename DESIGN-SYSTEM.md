# Design system

This is the visual source of truth for the public profile site. Preserve both influences: cyberpunk supplies the visual language; FIAP supplies editorial composition. The site should feel like one deliberate portfolio, not a generic dashboard or a copy of another brand.

## Brand direction

- **Cyberpunk visual language:** build on deep dark surfaces, high-contrast text, neon pink and cyan accents, occasional acid-green signals, technical monospace details, and restrained glow.
- **FIAP-inspired composition:** use bold editorial section openers, clear content destinations, generous spacing, proof tied to outcomes, a standout case study, and a direct closing call to action.
- Treat FIAP as a reference for hierarchy and storytelling, not for its exact colors, logos, imagery, or copy. Keep the portfolio's own palette and voice.
- Keep most surfaces calm and readable; reserve neon, glow, and strong contrast for hierarchy and emphasis.

## Sources of truth

- `design-system.css` owns the actual color, typography, spacing, and radius token values. Reuse those tokens rather than introducing near-duplicates.
- `styles.css` owns page layout and component variants.
- `index.html` owns content, semantics, and English/Portuguese strings.
- Keep each component's styles scoped to its component selectors. Update this document when a component's intended visual pattern changes.

## Component patterns

- **Hero:** use a dark, image-led backdrop with subtle pink/cyan atmosphere, a readable overlay, a strong headline, and clear actions.
- **Section openers:** use the established large uppercase heading and pink `//` marker, with enough space to distinguish each section.
- **Cards and panels:** use a darker, slightly elevated panel gradient, a tight 8px radius, and restrained shadow depth. Keep fills below `#1A2035`; use pink/cyan edge rules and labels to distinguish roles without brightening the surfaces. Keep controls less rounded; use pill shapes for compact badges and chips rather than every element.
- **Featured content:** make a flagship project or achievement more prominent through composition and context. State the role, work, and outcome instead of relying on decoration alone.
- **Grouped content:** use clear headings and consistent card patterns for education, activity, and technology categories; keep career context in the work-history timeline.
- **Stack heatmap:** pink/cyan atmosphere and acid-green markers may distinguish the eight featured technologies. Keep other items visually neutral and unranked unless reliable usage measurements are added; label the featured state in text and explain what the visualization represents.
- **Closing action:** end with a clear next step through LinkedIn or the résumé; contact is not provided by email.

## Responsive and accessible behavior

- Compose grids from available space and let them collapse cleanly on narrow screens. At 320px, the page must not scroll horizontally.
- Keep interactive controls at least 44px high and preserve visible keyboard focus.
- Maintain readable text and component-boundary contrast. Never use color or glow as the only way to communicate meaning.
- Keep motion subtle and enable it only when `prefers-reduced-motion: no-preference`.
- Keep English and Portuguese content in sync. Add translations for every new visible string and use semantic markup for labels, headings, and grouped lists.

## Review checklist

- The cyberpunk palette and FIAP-inspired editorial hierarchy are both present.
- Emphasis reflects content priority; decorative effects do not replace content or meaning.
- Responsive layout, keyboard focus, contrast, reduced-motion behavior, and both locales remain intact.
