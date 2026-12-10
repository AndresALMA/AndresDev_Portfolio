# spaportv2 refactor — reference-design portfolio

**Objective:** Migrate the Angular 21 SPA to the high-contrast reference design (pure black, plum/indigo gradients, `#fafafa` light sections, wide radii) defined in `utilities/design-migration-portafolio-ref.md`, preserving SSR/prerender, hydration, real project data, autoplay video and the test suite. The earlier Art Deco (`deco-*`) direction is retired.
**Branch:** `refactor/spaportv2`
**Delivery strategy:** `ask-on-risk` (default). No push/PR without user decision.
**Test runner:** `npm test -- --watch=false` (Vitest) and `npm run build`.
**Source spec:** `utilities/design-migration-portafolio-ref.md` (authoritative visual spec) + real content from `public/projects.json`, `src/app/core/data/skills.ts`, `profile.ts`, `/videos/`, `/logos/`, `/specialties/`.

## Specs

- **S0 — Content source of truth (decision).** The reference site contributes **design, layout, tokens and CSS structure only**. All copy, project data, real stack, tech/tool lists, links, contact channels and metrics come from the current portfolio (`public/projects.json`, `src/app/core/data/skills.ts`, `profile.ts`, existing SEO). Reference placeholder projects (`NeoHW`, `Trackifly`, `Nova Salud`) and invented metrics (`<40ms`, `100+ req/s`, `Groq LLM`) are never imported.
- **S1 — Design tokens.** `tailwind.config.js` exposes the `ref-*` palette (`ref-black #000000`, `ref-light #fafafa`, `ref-void #090214`, `ref-plum #1a0833`, `ref-blueprint-start/mid/end`, `ref-whatsapp #25D366`) and the per-card palette (`card-violet-* #170B2F/#7C3AED`, `card-emerald-* #022019/#059669`, `card-blue-* #081326/#1D4ED8`), `fontFamily.sans` = `DM Sans`, `fontFamily.mono` = native monospace stack, and the rounded radius scale. No `deco-*` tokens remain.
- **S2 — Document shell.** `src/index.html`: `<html lang="es" class="dark scroll-smooth">`, `theme-color #000000`, DM Sans Google Fonts, body `bg-black text-white font-sans antialiased selection:bg-purple-500 selection:text-white overflow-x-clip`. SEO layer kept and coherent with the Spanish default.
- **S3 — Base utilities.** `src/styles.css` holds `@keyframes marquee-scroll` + `.animate-marquee` (with hover pause) and the `.star-border-glass` glass card with `star-movement-top/bottom` border animations. No `<style>` blocks or `style="..."` in component templates (locked by `app.spec.ts`).
- **S4 — Local assets.** All assets live under `public/` with root-absolute paths. No external reference URLs. Specialty images at `/specialties/{backend,web,data}.jpg` derived from existing local posters.
- **S5 — Models & catalog.** `SectionId`, `VideoMode`, `Locale`, `NavItem`, `VideoItem`, `SpecialtyItem`; `Project` extended with `indexLabel`, `category`, `statusBadge`, `stackLabel`, `subtitle`, `metaRight`, `highlights`, `icon`, `liveUrl`; `ProjectCatalog.validateCatalog()` hardens those fields without breaking existing specs.
- **S6 — i18n.** Bilingual with `LocaleService` (`signal<Locale>('es')`), Spanish default, `ES / EN` toggle in the header that syncs the whole UI, `<html lang>` (SSR-safe via `isPlatformBrowser`) and CV download (`/cv-es.pdf` vs `/cv-en.pdf`). No mixing of English/Spanish copy on one screen.
- **S7 — Header.** `SiteHeader` is `fixed top-0 z-50`: transparent at the top (`pt-6`), and `bg-black/80 backdrop-blur-md shadow-2xl border-b border-white/10` once `isScrolled()` (SSR-safe `afterNextRender` + `DestroyRef`). Brand left, 4 centred anchors (`#inicio/#proyectos/#ingenieria/#contacto`) with active underline, right-side `GitHub` outline, `app-cv-download`, solid white `Hablemos` and functional `ES/EN` toggle. Accessible mobile menu (`aria-expanded`, `aria-controls`).
- **S8 — Projects.** `#proyectos` on `bg-[#fafafa]` with `overflow-visible`; heading `<span class="text-zinc-400">Proyectos</span> Destacados`. Each `<app-project-card>` is a **standalone card** (`rounded-[30px]`, no `sticky`, no `z-index` stacking) with its own palette, `135deg` gradient banner, decorative waves, frosted icon and a `Demo / Repo` pill. Cards stack vertically one below the other (`space-y-12` / `md:space-y-20`) with no overlap. Card body (category pill, description, 2-column highlights, tech pills, repository, `Ver código`) is always visible; only the video/case-study panel is expandable (`aria-expanded`/`aria-controls`, `project-panel-<id>`). Video invariants preserved: `[muted]="true"` before `[src]`, `autoplay`, `loop`, `playsinline`, `preload`, `disablepictureinpicture`, `disableremoteplayback`, **no** `controls`, **no** "Open video".
- **S9 — Engineering showcase.** `#ingenieria` on `bg-gradient-to-b from-[#090214] via-[#1a0833] to-[#090214]` with a centred purple glow, Sparkles eyebrow, gradient-clipped H2 and 3 white `rounded-[26px]` specialty cards (amber/emerald badges, glass icon, pill CTA). The `Video Fijo` / `Deslizable` toggle (`aria-pressed`) drives real local videos/posters.
- **S10 — Contact & footer.** `#contacto` on `bg-[#fafafa]` with a single `rounded-[32px]` blueprint banner (`#130b30 → #1e104b → #0c183d`), purple badge, philosophy quote, white pill CTA to WhatsApp, pulsing availability dot and a glass terminal card with real channels (LinkedIn, GitHub, WhatsApp, CV ES/EN). `SiteFooter` adds an upper CTA banner (`min-h-[500px]`) plus a `md:grid-cols-4` directory with circular social buttons and a legal bar. `WhatsappFloat` uses `bg-[#25D366]` with the green glow shadow and `buildWhatsAppLink()`.
- **S11 — Quality gates.** `npm test -- --watch=false` (48/48) and `npm run build` (prerender + budgets) must pass before a phase is considered done; deterministic tests only.
- **S12 — Angular 21 invariants (immutable).** Standalone components; Signals + `input()`/`viewChild()`; `inject()`; native `@if/@for`/`@switch` with `track`; no `any` without justification; no `document.querySelectorAll`-driven UI; HTTP through the `ProjectCatalog` boundary; SSR-safe DOM access; real data only.

## Tasks

| ID | Task | Specs | Route | Status / commit |
| :-- | :--- | :--- | :--- | :--- |
| T1 | Design system: tokens, document shell, base utilities | S1–S4 | inline | done — `79bee54` |
| T2 | Models, catalog, i18n (`LocaleService`) | S5, S6 | inline | done — `7e41f87`, presentation fields in `ffbc14d` |
| T3 | Header, CV pill, WhatsApp float | S7, S10 | inline | done — `4dd569e` |
| T4 | Home: hero, marquee, sticky project cards | S8, S0 | inline | done — `ffbc14d` |
| T5 | Engineering showcase + specialty assets | S9 | inline | done — `3012a0b` |
| T6 | Footer CTA banner, directory, light skills section | S10, S6 | inline | done — `8bd1b87` |
| T7 | Spec alignment + build/tests green | S11, S12 | inline | in progress — tests 48/48 and build green; visual QA pending |

## Log

- **L1 (user, verbatim):** "quiero comenzar a refactorizar este proyecto de acuerdo a lo que tenemos en la carpeta C:\Users\Usuario\Desktop\AndresDev_Portfolio\design-sandbox\proyecto stitch"
- **L2 (decision):** Language strategy = bilingual with `ES / EN` toggle, Spanish default (`LocaleService` with Signals). Chosen by the user.
- **L3 (T1 assets):** The Stitch asset URLs (`lh3.googleusercontent.com/aida/...`) no longer resolve — they return a Google sign-in HTML page. Replaced the marble with a self-contained procedural SVG at `/textures/black-marble.svg`; the hero keeps the real `/hero/tup.jpg`.
- **L4 (decision, user):** "la info del proyecto stitch no es la que corresponde... la información que corresponde es la que tenemos actualmente en nuestro portfolio... en cuanto a tecnologías y herramientas es el que esté más completo". Encoded as S0.
- **L5 (T2 done):** Added `models/portfolio.ts`, extended `Project` with optional presentation fields, hardened `validateCatalog()`, added `LocaleService`. New specs: `locale.spec.ts` + 1 catalog case.
- **L6 (T2 closure):** Added `SpecialtyItem` and enriched `public/projects.json` with real presentation fields derived from existing portfolio content (S0).
- **L7 (T3 done):** Migrated the shared shell with signals + SSR-safe scroll-spy (`IntersectionObserver` in `afterNextRender` + `DestroyRef`), locale-aware labels, CV download and accessible mobile menu.
- **L8 (superseded direction):** The first pass delivered the Stitch **Art Deco** identity (`deco-*` tokens, Cinzel/Commissioner, gold borders). Superseded by L9.
- **L9 (user, verbatim):** "de acuerdo a design-migration-portafolio-ref.md quiero saber que cosas le faltan de acabar"
- **L10 (decision, user, verbatim):** "si" — finish the red tests, remove the `deco-*` tokens and commit the work by work unit.
- **L11 (fixes):** `home.html` marquee used `track skill.id + '-' + pass`, and `pass` is not in scope for a inner `@track` expression (NG8009) — changed to `track skill.id`. Realigned 6 stale specs with the reference markup: home heading/contact/locale copy, project-card screenshot `alt` selector and the collapsed state (summary stays visible; only `#project-panel-<id>` is removed), engineering EN label casing. Removed the dead `deco-*` tokens plus the unused Art Deco `fontSize`/`spacing`/`transitionDuration`/keyframes blocks from `tailwind.config.js`.
- **L12 (verification):** `npm test -- --watch=false` => 48/48 pass (10 files). `npm run build` => success, 1 prerendered route.
- **L13 (next):** Pending — manual visual QA at 1440px and 375px, confirming SSR hydration is clean and cards stack vertically without overlap at both breakpoints. Optional Phase 2 (not scheduled): dedicated `/proyectos`, `/sobre-mi`, `/contacto` routes with filters/search.
- **L14 (decision):** Project cards now stack vertically one below the other without overlap (`space-y-12` / `md:space-y-20`). Removed `position: sticky`, per-index `top`/`z-index`, tilted mini-mockups and dead `deco-*` tokens per user preference. Updated S8 accordingly.
