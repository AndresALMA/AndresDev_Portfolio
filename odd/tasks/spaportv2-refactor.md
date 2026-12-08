# spaportv2 refactor — Art Deco portfolio

**Objective:** Migrate the Angular 21 SPA (`v1`, dark-slate minimal) to the `spaportv2` Art Deco identity (black/gold/teal-esmeralda) defined in `design-sandbox/proyecto stitch/`, preserving SSR/prerender, hydration, real project data, autoplay video and the test suite.
**Branch:** `refactor/spaportv2`
**Delivery strategy:** `ask-on-risk` (default). No push/PR without user decision.
**Test runner:** `npm test -- --watch=false` (Vitest) and `npm run build`.
**Source spec:** `design-sandbox/proyecto stitch/spaportv2-migration-spec.md` + `maximas-y-recomendaciones-spaportv2.txt` + `proy.md.txt`.

## Specs

- **S0 — Content source of truth (decision).** The Stitch prototype contributes **design and structure only**. All copy, project data, real stack, tech/tool lists, links, contact channels and metrics come from the **current portfolio** (`public/projects.json`, `src/app/core/data/skills.ts`, `profile.ts`, existing SEO). Stitch's placeholder copy, fake repos/emails and invented stacks/`C#`/`IA` badges are never imported. For technologies/tools, use the most complete **real** set available.
- **S1 — Design tokens.** `tailwind.config.js` extends with the exact `deco-*` palette (`deco-black #0B0A0D`, `deco-surface #141118`, `deco-surface-elevated #1C1622`, `deco-magenta #096965`, `deco-magenta-deep #05444A`, `deco-magenta-bright #2DD4BF`, `deco-gold #D4AF37`, `deco-ochre #B8860B`, `deco-gold-soft #FAF0C8`, `deco-ivory #FBF7F4`, `deco-muted #CBE5E6`, `deco-border-gold #7D6320`, `deco-success #34D399`), font families (`Cinzel` display/headline, `Commissioner` title/body/label, `Red Hat Mono` mono), the display/headline/title/body/label/mono font-size scale, gutter/section/page-margin spacing, borderRadius scale, and `state-change` 150ms duration.
- **S2 — Document shell.** `src/index.html`: `<html lang="es" class="scroll-smooth">`, `theme-color #0B0A0D`, body `bg-deco-black text-deco-ivory font-body antialiased`, Google Fonts (Cinzel 600/700/800, Commissioner 400/500/600/700, Red Hat Mono 500) + Material Symbols Outlined, SEO layer kept and made coherent with the Spanish default (`og:locale es_AR`, JSON-LD `inLanguage` `es`).
- **S3 — Base utilities.** `src/styles.css` adds the `.material-symbols-outlined` base utility. No inline `<style>` blocks or `style="..."` in components (locked by `app.spec.ts`).
- **S4 — Local assets.** All assets live under `public/` with root-absolute paths. No `lh3.googleusercontent.com` URLs, no `../../` paths. Black marble texture at `/textures/black-marble.jpg`; specialty images at `/specialties/*.jpg`.
- **S5 — Models & catalog.** Add `SectionId`, `VideoMode`, `Locale` types; extend `Project` with `indexLabel`, `category`, `statusBadge`, `stackLabel`, `subtitle`, `metaRight`, `highlights`, `icon`, `liveUrl`; add `VideoItem`/`SpecialtyItem`; enrich `public/projects.json`; update `ProjectCatalog.validateCatalog()` without breaking existing specs.
- **S6 — i18n.** Bilingual with `LocaleService` (`signal<Locale>('es')`), Spanish default, `ES / EN` toggle in the header that syncs the whole UI, `<html lang>` (SSR-safe via `isPlatformBrowser`) and CV download (`/cv-es.pdf` vs `/cv-en.pdf`). No mixing of English/Spanish copy on the same screen.
- **S7 — Header.** Sticky Art Deco `SiteHeader` (`bg-deco-black border-b border-deco-border-gold`, brand `font-display text-deco-gold uppercase`), links to `#inicio/#proyectos/#ingenieria/#contacto`, SSR-safe scroll-spy with `IntersectionObserver` in `afterNextRender` + `DestroyRef` cleanup, `activeSection` signal, accessible mobile menu (`aria-expanded`, `aria-controls`), GitHub + `app-cv-download` + gold `Hablemos` CTA.
- **S8 — Projects accordion.** Overlapped labelled accordion (`-mt-3`, `z-10/20/30`), first project expanded, `expandedIndex` signal + `toggleProject(index)` (only one open), `aria-expanded`, rotating chevron. Autoplay demo video inside the expanded body: `[muted]="true"` before `[src]`, `muted`, `autoplay`, `loop`, `playsinline`, real `poster`, `preload`, `disablepictureinpicture`, `disableremoteplayback`, **no** native `controls`, **no** "Open video" button. Keep `problem`/`role`/`evidence`/`nextImprovement` case-study content.
- **S9 — Engineering showcase.** `EngineeringShowcase` with `videoMode = signal<VideoMode>('fixed')` and `Video Fijo` / `Deslizable` toggle (`aria-pressed`, `snap-x snap-mandatory` carousel), fed by the real `/videos/*.mp4` + `/videos/posters/*.jpg`, plus 3 specialty cards with local imagery and CTA to `#contacto`.
- **S10 — Contact & footer.** Philosophy block + final CTA on black marble; `SiteFooter` 3-column Art Deco layout (bio · nav · real contact: GitHub, LinkedIn, WhatsApp, CV ES/EN) + `© 2026 Andres Almarcha` bar; `WhatsappFloat` preserved using `buildWhatsAppLink` with a prefilled message.
- **S11 — Quality gates.** `npm test -- --watch=false` and `npm run build` (prerender + budgets) pass before any phase is considered done; deterministic tests only.
- **S12 — Angular 21 invariants (immutable).** Standalone components only; Signals + `input()`/`viewChild()`; `inject()` not constructor injection; native `@if/@for`/`@switch` with `track`; no `any` without justification; no `document.querySelectorAll`-driven UI; HTTP through `ProjectCatalog` boundary with `loading/ready/failed`; SSR-safe DOM access; real data only — zero placeholders, invented metrics or fake links.

## Tasks

| ID | Task | Specs | Route | Status |
| :-- | :--- | :--- | :--- | :--- |
| T1 | Assets + design system (tailwind tokens, index.html shell, styles.css) | S1–S4, S11 | inline | in progress |
| T2 | Models, catalog, i18n (`LocaleService`) | S5, S6 | inline | done |
| T3 | Header, footer, whatsapp float | S7, S10 | inline | pending |
| T4 | Home: hero, projects accordion, engineering, contact | S8, S9, S10 | delegated/inline | pending |
| T5 | Tests, SSR/prerender verification, budgets | S11, S12 | inline | pending |

## Log

- **L1 (user, verbatim):** "quiero comenzar a refactorizar este proyecto de acuerdo a lo que tenemos en la carpeta C:\Users\Usuario\Desktop\AndresDev_Portfolio\design-sandbox\proyecto stitch"
- **L2 (decision):** Language strategy = bilingual with `ES / EN` toggle, Spanish default (`LocaleService` with Signals). Chosen by the user.
- **L3 (T1 assets):** The Stitch asset URLs (`lh3.googleusercontent.com/aida/...`) no longer resolve — they return a Google sign-in HTML page (verified: downloaded bytes started with `<!doctype html>`). Replaced the marble with a self-contained procedural SVG at `/textures/black-marble.svg`; the hero keeps the real `/hero/tup.jpg`. Specialty imagery will use real material (project posters/icons) in T4, per S12.
- **L4 (decision, user):** "la info del proyecto stitch no es la que corresponde... la información que corresponde es la que tenemos actualmente en nuestro portfolio... en cuanto a tecnologías y herramientas es el que esté más completo". Encoded as S0: Stitch = design/structure only; content/stack/links = current portfolio; tech lists = most complete real set.
- **L5 (T2 done):** Added `models/portfolio.ts` (`SectionId`, `VideoMode`, `Locale`, `NavItem`, `VideoItem`), extended `Project` with optional presentation fields, hardened `validateCatalog()` for those fields, and added `LocaleService` (signal locale, SSR-safe `<html lang>` sync, `cvPath()`, `buildWhatsAppLink()`). New specs: `locale.spec.ts` (5) + 1 catalog case. `npm test` 40/40, `npm run build` green.
