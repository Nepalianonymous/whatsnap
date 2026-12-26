# WhatsNep Aurora v27 — visual rebuild

Complete visual rebuild on the live stack (GitHub Pages single-file PWA + Firebase).
A Next.js/Vercel/Supabase rewrite cannot deploy on the current free setup and would
break the live app, so the surface was rebuilt in place; features, data, routes,
localStorage keys, backend and game commands are unchanged.

## Design system
- Tokens: --ink-900 #070910, --ink-800 #0D111B, --ink-700 #131827, --ink-600 #1B2233,
  --line rgba(255,255,255,.07), --text-hi #F2F5FF, --text-mid #9AA5BF, --text-lo #5F6B85,
  --accent-a #E2374E (Rhododendron), --accent-b #FF8A3D, --mint #2FD6C3, --gold #F5B544,
  --violet #8B7BFF, --danger #FF5C68. All old brand hex codes remapped out of the
  stylesheet, inline styles and JS-rendered markup (legacy check in test-aurora.js).
- Type: Plus Jakarta Sans + Noto Sans Devanagari + JetBrains Mono (commands).
- Shape: radius 10/16/24/999, 1px top inner highlight + soft shadows, glass header/nav
  (blur 24px), 44px tap targets, 2px accent focus ring, prefers-reduced-motion.
- Layout: mobile bottom tab bar with accent active dot + safe-area; desktop ≥1024px
  72px icon rail, wider shell. Chat bubbles: own = accent gradient, other = raised ink.
- Room composer: `.` command hint bar with autocomplete chips (.join .start .dice
  .dice 20 .quiz .wordle .cricket .ludo .ttt .blackjack .help) — commands unchanged.
- Back buttons are inline SVG chevrons (no stray characters).

## Migration map (old surface -> Aurora)
Auth card -> aurora hero card; top bar -> glass header; profile bar -> ink-800 strip;
home tiles/room rows/cards -> ink-700 cards; chat -> accent/ink bubbles; game lobby,
shop, friends, explore, admin, drawers/modals -> ink surfaces with Aurora accents;
bottom nav -> glass tab bar / desktop rail. No screen, route or feature removed.

## QA
- Legacy check: old hex list absent, tokens/fonts present, game commands present,
  branding WhatsNep, no duplicate/stray characters — 35/35 (test-aurora.js).
- Inline scripts syntax 7/7. Auth screenshots at 390px and 1440px captured.
- Partial/honest: light theme, 3-pane desktop with context panel, Lucide icon set
  everywhere, 3D dice/cards, screenshot set for every screen, Lighthouse — not done;
  emoji remain as content/labels in some existing controls. Dfn phone test pending.
