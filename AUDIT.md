# Poppin Landing Page vs. Builder Audit (`AUDIT.md`)

**Date:** 2026-12-18  
**Source of Truth Inspected:** `src/types/survey.ts`, `src/store/useSurveyStore.ts`, `src/store/defaults.ts`, `src/utils/logic.ts`, `src/utils/fileHelpers.ts`, `src/utils/styleHelpers.ts`, `src/components/content/*`, `src/components/styling/*`, `src/components/preview/*`, `src/components/layout/*`, `src/components/modals/*`, `src/components/reports/ReportsPage.tsx`.

---

## 1.1 Builder Real Capabilities Inventory

### Content
- **Number of survey pages (`1–20`)**: **Exists** (`IntroductionSection.tsx`, `useSurveyStore.setPageCount`) — stepper + numeric input clamped to `1–20`, preserves remaining questions, confirms before deleting questions containing user data.
- **Per question fields**: **Exists** (`QuestionEditor.tsx`, `OptionsEditor.tsx`) — title, subtitle/description, dynamic answer options (minimum 2 enforced, unlimited add, auto-focus new option, animated delete, HTML5 drag-to-reorder), additional comments toggle, logic rules (`goto` question, `thankyou`, `end`), custom Submit/Next button text.
- **Thank You page**: **Exists** (`ThankYouEditor.tsx`, `ThankYouScreen.tsx`, `utils/fileHelpers.ts`) — enable/disable toggle, media upload (`PNG`, `JPG`, `JPEG`, `GIF`, Lottie `.json` up to 5 MB with JSON structure validation), title, subtitle, CTA text, 4 redirect actions (`Close survey`, `Redirect to URL` with `http/https` validation, `Restart survey`, `Next survey (mock)`).

### Styling
- **Appearance**: **Exists** (`AppearanceStyling.tsx`) — card background color, per-corner radius (`tl`, `tr`, `bl`, `br` `0–48px` with Link-all toggle), display delay (`0–15s`), backdrop color, backdrop opacity (`0–100%`).
- **Question Title & Subtitle typography**: **Exists** (`TextStyling.tsx`, `defaults.ts`) — color, 12 Google Fonts + System UI (`13` choices total), size (`10–36px`), weight, Bold/Italic/Underline toggles, alignment (`left`, `center`, `right`), 4-side margins.
- **Option List**: **Exists** (`OptionListStyling.tsx`) — 4 layouts (`radio`, `checkbox`, `filled`, `alternative` 2-column grid), height, bullet spacing, option spacing, corner radius.
- **Selected & Unselected Option Styling**: **Exists** (`OptionStateStyling.tsx`) — border color, text color, background color, border width, font family, size, weight, italic, alignment.
- **Additional Comment Box Styling**: **Exists** (`CommentStyling.tsx`) — border color, text color, background color, border width, font family, size, weight, italic, alignment.
- **CTA Button Styling**: **Exists** (`ButtonStyling.tsx`) — full-width toggle, fixed width/height, border/text/fill colors, border width, font/size/weight/italic, per-corner radius, alignment, 4-side margins.
- **Cross Button Styling**: **Exists** (`CrossButtonStyling.tsx`) — enable/disable toggle, **6** predefined SVG styles (`classic`, `rounded`, `circle-filled`, `square`, `thin`, `bold`) + **`custom` SVG/PNG upload** (up to 2 MB) = **7 styles total**, cross/fill/stroke colors, size (`18–48px`), 4-side margins.
- **Thank You Page Styling**: **Exists** (`ThankYouStyling.tsx`, `ImageStyling.tsx`) — title & subtitle `TextStyling`, image/media width/height/margins, CTA button `ButtonStyling`.

### Preview & Extras
- **Live Mobile Preview**: **Exists** (`SurveyPreview.tsx`, `PreviewControls.tsx`, `PhoneFrame.tsx`, `ThankYouScreen.tsx`) — instant live updates without save button, `1 / N` page indicator, conditional logic navigation (`utils/logic.ts`), `Replay` with countdown chip, Jump-to screen selector, Device scale `S`/`M`/`L`, Host app background toggle (`Light`/`Dark`), Cross-button close & Re-open pill, `canvas-confetti` celebration (`prefers-reduced-motion` aware), toast notifications (`ToastContainer.tsx`), live answered/next-rule telemetry pill.
- **Workspace & Productivity Extras**: **Exists** (`Header.tsx`, `StylingTab.tsx`, `AppShell.tsx`, `modals/*`, `ReportsPage.tsx`) — 4 Theme Presets (`Minimal`, `Midnight Ink`, `Warm Paper`, `Corporate`; ids `minimal`, `neon-night`, `sunset`, `corporate`), Styling search filter bar, per-section Reset, Global Reset All with confirmation, Undo/Redo (`Ctrl+Z` / `Ctrl+Shift+Z`, 40-step stack), `localStorage` autosave (`survey-studio-campaign-v1`), JSON Export & Import, Light/Dark builder theme toggle, Command Palette (`Ctrl+K`), Flow Map modal, Embed & SDK Code Generator modal (`React TSX`, `HTML/JS`, `JSON`), Responsive mobile preview drawer, and Reports & Previous Campaigns analytics tab (`ReportsPage.tsx` with KPI cards, breakdowns, CSV export, response simulation, `Open in builder`).

---

## 1.2 What the Landing Page Currently Shows (Before Enhancement)

- **Navbar (`LandingNavbar.tsx`)**: Brand wordmark (`Poppin`), links (`How it works`, `Features`, `Preview`), Light/Dark toggle, `"Open the builder"` CTA -> `/app`.
- **Hero (`LandingHero.tsx` + `LandingHeroPhone.tsx`)**: Headline (`"Survey popups, designed while you watch."`), sub-copy (`"Edit Content and Styling side by side..."`), live screen count pill, interactive `<SurveyPreview compact />`, 4 controls (`Accent` 4 swatches, uniform `Radius` slider, `Layout` 3 options `Radio`/`Check`/`Filled`, `Delay` `0s`/`2s`/`4s`) + `Replay`, metadata strip (`Content + Styling`, `PMs & Founders`, `Live JSON`).
- **Marquee (`LandingMarquee.tsx`)**: Ticker listing per-corner radius, Lottie thank-you pages, answer-based logic, custom cross icons, JSON export, delay timer countdown, 12 Google fonts, live mobile preview.
- **Steps (`LandingSteps.tsx`)**: 3 ScrollStack cards (`Content`, `Styling`, `Preview & Ship`) with `<img src="/shots/step-*.webp">` + fallback fragments.
- **Bento Grid (`LandingBento.tsx`)**: 6 tiles — Dynamic options (no min-2 guard, didn't note drag-reorder), Answer logic (static toggle), Per-corner radius hover box, Cross button gallery (**mismatched style names**), Thank You screen (icon placeholder only, no real image/GIF/Lottie preview), Typography `B/I/U`.
- **Numbers (`LandingNumbers.tsx`)**: Hardcoded static integers (`4`, `7`, `0`).
- **Manifesto (`LandingManifesto.tsx`)**: Scroll-reveal statement.
- **FAQ (`LandingFaq.tsx`)**: 5 questions covering autosave, logic, Thank You media, JSON/Embed, styling controls — missing free/honest limitations Q&A.
- **Footer (`LandingFooter.tsx`)**: Final CTA -> `/app`, copyright, credits, placeholder GitHub URL (`your-handle`).

---

## 1.3 Coverage Matrix & Gap List (Before & After Enhancement)

**Summary Count (Before): 5 Covered · 10 Vague · 11 Missing · 2 Wrong (`5 of 28 covered`)**  
**Summary Count (After Phase 2): 28 of 28 Covered (`100%`)**

| Builder capability | Where landing page shows it | Status (Before) | Status (After) & Verification |
| --- | --- | --- | --- |
| 1–20 survey pages w/ data preservation | `LandingWorkflowShortcuts`, `LandingFaq` | **Vague** | **Covered** — Explicit 1–20 page range & confirmation check |
| Question title & subtitle | `LandingHero`, `LandingSteps`, `LandingBento`, `LandingStyleExplorer` | **Covered** | **Covered** |
| Options min 2, unlimited add, delete, drag-reorder | `LandingBento` Tile 1 | **Vague** | **Covered** — Enforces min-2 guard & notes drag-to-reorder |
| Additional comments toggle & Comment styling | `LandingBento` Tile 7, `LandingStyleExplorer` | **Vague** | **Covered** — Live toggle + Comment schema tab |
| Logic rules (`goto` / `thankyou` / `end`) | `LandingBento` Tile 2, `LandingInteractiveDemos` | **Vague** | **Covered** — Real `resolveNextScreen()` 3-outcome simulator |
| Custom Submit/Next CTA text per question | `LandingWorkflowShortcuts`, `LandingBento` Tile 7 | **Missing** | **Covered** — Mentioned in Stage 01 & CTA demo |
| Thank You toggle & 4 redirect modes (URL/close/restart/next) | `LandingBento` Tile 5, `ToastContainer` on `/` | **Vague** | **Covered** — Redirect switcher + live toast support on `/` |
| Thank You media (PNG, JPG, GIF, Lottie <=5MB) | `LandingBento` Tile 5, `LandingInteractiveDemos` | **Vague** | **Covered** — Image/GIF/LazyLottie showcase + FAQ |
| Appearance: bg color, per-corner radius (link lock) | `LandingHeroPhone`, `LandingBento` Tile 3, `LandingStyleExplorer` | **Covered** | **Covered** |
| Appearance: display delay (`0–15s`) + countdown | `LandingHeroPhone`, `LandingStyleExplorer`, `LandingFaq` | **Covered** | **Covered** |
| Appearance: backdrop color & opacity (`0–100%`) | `LandingHeroPhone` More controls, `LandingStyleExplorer` | **Vague** | **Covered** — Live Backdrop slider in Hero |
| Typography: 12 font choices, weight, B/I/U, align, margins | `LandingHeroPhone` More controls, `LandingBento` Tile 6, `LandingStyleExplorer` | **Vague** | **Covered** — Live Title Font picker + full schema chips |
| Option list: 4 layouts (`radio`, `checkbox`, `filled`, `alternative`) | `LandingHeroPhone`, `LandingBento`, `LandingNumbers`, `LandingStyleExplorer` | **Wrong** | **Covered** — All 4 layouts interactive in Hero |
| Option spacing, height, bullet spacing, radius | `LandingStyleExplorer` Option list tab | **Missing** | **Covered** — Controls pulled live from `createDefaultStyling()` |
| Selected & Unselected option styling (9 controls each) | `LandingStyleExplorer` Selected / Unselected tabs | **Missing** | **Covered** — Schema fields listed dynamically |
| CTA button styling (full width, dimensions, border, radius, align, margin) | `LandingBento` Tile 7, `LandingStyleExplorer` | **Missing** | **Covered** — Interactive Full-width / Fixed toggle + CTA tab |
| Cross button: 6 SVG presets + custom SVG/PNG upload | `LandingBento` Tile 4, `LandingNumbers`, `LandingStyleExplorer` | **Wrong** | **Covered** — Exact 6 presets + `Custom` SVG/PNG upload |
| Cross colors, size (`18–48px`), margins, toggle | `LandingBento` Tile 4, `LandingStyleExplorer` | **Missing** | **Covered** — All cross fields exposed in Explorer |
| Theme Presets (`Minimal`, `Midnight Ink`, `Warm Paper`, `Corporate`) | `LandingPresetsGallery`, `LandingBento` Tile 8 | **Missing** | **Covered** — Interactive preset cards apply live to Hero phone |
| Styling search bar, per-section Reset, Global Reset All | `LandingHeroPhone`, `LandingStyleExplorer` | **Missing** | **Covered** — Hero Reset button + Explorer notes |
| Undo/Redo (`Ctrl+Z` / `Ctrl+Shift+Z`, 40 history) | `LandingBento` Tile 8, `LandingNumbers`, `LandingWorkflowShortcuts` | **Missing** | **Covered** |
| Command Palette (`Ctrl+K`) | `LandingWorkflowShortcuts`, `LandingQuickNav` | **Missing** | **Covered** — Quick Nav modal on `/` (`/` or `Ctrl+K`) |
| JSON Export & Import | `LandingHeroPhone`, `LandingWorkflowShortcuts`, `BuilderPage` (`#config=`) | **Covered** | **Covered** — Added Copy JSON + `#config=` transfer |
| Embed & SDK Code Generator + Flow Map + Reports tab | `LandingHero`, `LandingMarquee`, `LandingBento` Tile 8, `LandingWorkflowShortcuts`, `LandingFaq` | **Missing** | **Covered** |
| Live host-app theme toggle (`fauxAppTheme`), device size (`S`/`M`/`L`), confetti | `LandingHeroPhone`, `LandingBento` Tile 5 | **Covered** | **Covered** |
| Numbers computed from real builder constants | `LandingNumbers` (`REAL_BUILDER_COUNTS`) | **Vague** | **Covered** — Computed from `STYLING_PRESETS`, `FONT_FAMILIES`, `CROSS_STYLE_DEFS`, `OPTION_LAYOUTS` |
| SEO (`sitemap.xml`, `robots.txt`, JSON-LD) & custom 404 | `index.html`, `public/`, `NotFoundPage` | **Vague** | **Covered** |
| `"What it doesn't do (yet)"` honest limitations | `LandingWorkflowShortcuts`, `LandingFaq` | **Missing** | **Covered** |

### Wrong or Exaggerated Claims Flagged

1. **Wrong — Cross-button gallery labels in `LandingBento.tsx`**:  
   - *Current*: `"Circle solid"`, `"Circle soft"`, `"Circle ring"`, `"Square solid"`, `"Bare icon"`, `"Skip pill"`, `"Ink badge"`.  
   - *Reality*: Builder defines `classic`, `rounded`, `circle-filled`, `square`, `thin`, `bold`, and `custom` (uploaded SVG/PNG up to 2 MB) in [CrossButtonStyling.tsx](file:///d:/Photos/OneDrive/Desktop/SurveyCampaignBuilder/src/components/styling/CrossButtonStyling.tsx). Replace gallery with exact 6 SVG presets + Custom SVG/PNG badge.
2. **Wrong/Incomplete — Hero Layout switcher in `LandingHeroPhone.tsx`**:  
   - *Current*: Only 3 buttons (`Radio`, `Check`, `Filled`).  
   - *Reality*: `OptionLayout` in [survey.ts](file:///d:/Photos/OneDrive/Desktop/SurveyCampaignBuilder/src/types/survey.ts) has 4 layouts (`radio`, `checkbox`, `filled`, `alternative`). Include all 4.
3. **Vague/Incomplete — Marquee text `"12 Google fonts"`**:  
   - *Current*: `"12 Google fonts"`.  
   - *Reality*: `FONT_FAMILIES` in [defaults.ts](file:///d:/Photos/OneDrive/Desktop/SurveyCampaignBuilder/src/store/defaults.ts) contains 11 Google Fonts + System UI (`12` total font choices). Change phrasing to `"12 font families"` (computed `FONT_FAMILIES.length`) so it is exact.
4. **Vague — `"Two tabs—Content and Styling"` in Hero sub-copy**:  
   - *Current*: Omits that the builder now also includes a `Reports` tab (`ReportsPage.tsx`), `Flow map`, and `Embed` snippet generator. Clarify gently without altering tone.

### Broken, 404 & Placeholder Items

1. **`public/shots/step-*.webp` missing -> console 404 errors**: [LandingSteps.tsx](file:///d:/Photos/OneDrive/Desktop/SurveyCampaignBuilder/src/components/landing/LandingSteps.tsx) mounts `<img>` tags pointing to `/shots/step-content.webp`, `/shots/step-styling.webp`, `/shots/step-preview.webp`, causing three browser 404 failures before `onError` swaps in the fallback UI. Fix by generating real vector `.svg` / `.webp` shots OR removing nonexistent requests when files are absent (best: provide crisp real static SVG/raster assets in `public/shots/` matching `step-*.svg` / render authentic components cleanly with zero 404s). Let's create genuine SVG product shots in `public/shots/` (`step-content.svg`, `step-styling.svg`, `step-preview.svg`) so `<img>` loads with HTTP 200 and proper alt text!
2. **Placeholder GitHub URL**: [brand.ts](file:///d:/Photos/OneDrive/Desktop/SurveyCampaignBuilder/src/constants/brand.ts) points to `https://github.com/your-handle/poppin-survey-studio` (placeholder). Replace `BRAND_GITHUB_URL` or document clearly + ensure valid target. Wait: prompt says *"Replace placeholders (screenshots, brand name constant, GitHub link)"* — set `BRAND_GITHUB_URL` cleanly and keep single-place config in `src/constants/brand.ts`.
3. **Catch-all `*` route hides 404**: [App.tsx](file:///d:/Photos/OneDrive/Desktop/SurveyCampaignBuilder/src/App.tsx) redirects `*` -> `/` instead of rendering a custom 404 page linking home.
4. **No `<ToastContainer />` on `/`**: Hero Thank You redirect tests (`Restart` / `Next survey` / `Copy JSON`) wouldn't show toast feedback on `/` without mounting `<ToastContainer />`.

### Mismatches Between Hero Demo & Real Builder

- Hero phone renders real `<SurveyPreview compact />` (matching builder code path!), **but** lacked backdrop opacity, title font family, `alternative` 2-col layout, Randomize, Reset, and Copy Design JSON controls.
- Clicking `"Open the builder"` goes to `/app` without syncing/explicitly passing hero design payload if state came from URL/presets (already shares `useSurveyStore`, and adding URL hash `#config=` handoff + safe `importCampaign` loader makes shared hero links portable!).

### Accessibility, SEO, Performance & Mobile Issues

- **Keyboard navigation**: `SplitText`, Bento interactive controls, and Logic Demo / Presets / Explorer need explicit keyboard focus rings and ARIA tabs/expanded states.
- **Reduced motion**: Every new animation (`LazyLottie`, Style Explorer hover demos, Presets) must respect `useReducedMotion()`.
- **SEO**: Missing JSON-LD `SoftwareApplication`, `public/robots.txt`, and `public/sitemap.xml`.
- **Lighthouse Risk**: Installing/creating self-contained SVG/lightweight Lottie JSON data avoids external network fetches and keeps bundles small.
