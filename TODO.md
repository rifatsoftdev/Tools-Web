# DTing Tools - TODO

## Phase 1: App shell + design system
- [ ] Create `src/styles/global.css` with premium dark + glassmorphism design tokens and component styles.
- [ ] Implement theme helper: `src/lib/theme.ts` (dark/light/system).
- [ ] Build layout components:
  - [ ] `src/components/Navbar.astro`
  - [ ] `src/components/Sidebar.astro`
  - [ ] `src/components/Footer.astro`
  - [ ] Reusable UI components (`Card`, `ToolCard`, `Button`, `Modal`, `Toast`, `Input`, `Select`, `Checkbox`, `Switch`, `Slider`, `Tabs`).
- [ ] Add shared client helpers:
  - [ ] toast + copy + download utilities
  - [ ] keyboard shortcuts wiring
- [ ] Update `src/layouts/Layout.astro` to render Navbar/Sidebar/Footer + main container + privacy section.

## Phase 2: Routing + pages
- [ ] Replace `src/pages/index.astro` with homepage dashboard listing all tools.
- [ ] Create 9 tool pages under `src/pages/tools/`:
  - [ ] `password-generator`
  - [ ] `password-strength-checker`
  - [ ] `passphrase-generator`
  - [ ] `pin-generator`
  - [ ] `uuid-generator`
  - [ ] `hash-generator`
  - [ ] `random-string-generator`
  - [ ] `random-number-generator`
  - [ ] `color-generator`

## Phase 3: Tool implementations (client-side, no backend)
- [ ] Implement shared crypto/random utils in `src/utils/`.
- [ ] Implement each tool engine + UI bindings on its page.
- [ ] Ensure copy animations, history (in-memory only), loading/empty states.

## Phase 4: SEO + PWA-ready static
- [ ] Add `public/robots.txt`, `public/sitemap.xml`, `public/manifest.webmanifest`.
- [ ] Add lightweight offline/PWA support (static service worker if feasible).
- [ ] Add metadata + OG/Twitter tags per page.

## Phase 5: QA
- [ ] Accessibility audit (focus rings, aria labels for modal/toast).
- [ ] Lighthouse/perf sanity: no heavy deps, fast initial render.
- [ ] Build passes: `npm run build`.

