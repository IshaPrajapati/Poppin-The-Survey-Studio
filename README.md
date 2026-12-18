# Poppin — The Survey Studio

A visual, no-code **in-app survey campaign studio** built with **React 19, TypeScript, Tailwind CSS v4, Vite, Zustand + Immer, Motion, and Lottie**. Author multi-page survey flows, branching logic, and granular component styling on the left while watching an interactive mobile popup preview update instantaneously on the right—complete with an editorial marketing landing page (`/`), split-screen builder workspace (`/app`), response analytics (`Reports`), interactive branching flow map, and production code/JSON export.

**Repository:** [github.com/IshaPrajapati/Poppin-The-Survey-Studio](https://github.com/IshaPrajapati/Poppin-The-Survey-Studio)  
**Author:** [Isha Prajapati](https://github.com/IshaPrajapati) · [LinkedIn](https://www.linkedin.com/in/isha-prajapati-370254299/) · `ishaprajapati207@gmail.com` / `ishapr1210@gmail.com`

---

## Table of Contents

1. [Routes & Architecture Overview](#routes--architecture-overview)
2. [Landing Page (`/`) Features](#landing-page--features)
3. [Builder Workspace (`/app`) Features](#builder-workspace-app-features)
4. [Reports & Survey Archive](#reports--survey-archive)
5. [Power-User Modals & Export Tools](#power-user-modals--export-tools)
6. [Design System, Performance & Cursor UX](#design-system-performance--cursor-ux)
7. [Tech Stack](#tech-stack)
8. [Complete Folder Structure](#complete-folder-structure)
9. [Keyboard Shortcuts](#keyboard-shortcuts)
10. [Local Setup & Scripts](#local-setup--scripts)
11. [Deploying to Vercel](#deploying-to-vercel)
12. [Libraries & Credits](#libraries--credits)
13. [Known Limitations](#known-limitations)

---

## Routes & Architecture Overview

Poppin ships as a single-page application (`react-router-dom`) backed by one shared Zustand campaign store (`useSurveyStore` with Immer + `localStorage` persistence):

| Route  | Component      | Purpose                                                                                                                                                                                                             |
| ------ | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`    | `LandingPage`  | Editorial showcase featuring the **real live `SurveyPreview` phone** in the hero wired to interactive controls, workflow walkthrough, interactive feature tiles, theme presets gallery, FAQ, and Contact Us footer. |
| `/app` | `BuilderPage`  | Split-screen workspace with **Content**, **Styling**, and **Reports** tabs, live sticky phone preview (`390×844`), Undo/Redo, JSON export/import, Flow Map, Embed Code generator, and Command Palette.              |
| `*`    | `NotFoundPage` | Paper/Ink styled 404 screen with direct return links to `/` and `/app`.                                                                                                                                             |

When a visitor customizes the hero phone on `/` and clicks **Open the builder**, [src/utils/configTransfer.ts](src/utils/configTransfer.ts) transfers that active configuration into `/app` so editing continues without losing a single tweak.

---

## Landing Page (`/`) Features

- **Editorial Navbar ([LandingNavbar.tsx](src/components/landing/LandingNavbar.tsx))**: Sticky bar with the **Instrument Serif** `Poppin` wordmark, ordered section navigation (`Preview`, `How it works`, `Features`) with active section tracking, thin scroll-progress hairline, Quick Nav trigger (`/` or `Ctrl+K`), Light/Dark theme switcher, and `Open the builder` CTA with route prefetching.
- **Interactive Hero Studio ([LandingHero.tsx](src/components/landing/LandingHero.tsx) & [LandingHeroPhone.tsx](src/components/landing/LandingHeroPhone.tsx))**:
  - Word-by-word animated display headline (_"Survey popups, designed while you watch."_) paired with the live builder `SurveyPreview` phone in `compact` bezel mode (`#hero-preview`).
  - **Live Controls** positioned cleanly on the left underneath the CTAs:
    - **Accent Swatches**: Vermilion (`#FF4F2B`), Moss (`#2F5D3A`), Ink (`#141414`), and Cobalt (`#2563EB`) updating CTA, Thank You button, and selected option styling live.
    - **Corner Radius Slider**: `0–36px` slider mutating card corners instantaneously.
    - **Option Layout Switcher**: Animated sliding pill across all 4 layouts (`Radio`, `Check`, `Filled`, `Alt 2x`).
    - **Display Delay**: `0s`, `2s`, and `4s` delay buttons triggering the preview's live replay countdown.
    - **More Controls**: Expandable backdrop opacity slider (`0–100%`) and title font family selector (loads extended fonts lazily on open).
    - **Quick Actions**: `Replay`, `Randomize`, `Reset`, and `Copy JSON` with clipboard toast feedback.
- **Product Capability Marquee ([LandingMarquee.tsx](src/components/landing/LandingMarquee.tsx))**: Pause-on-hover horizontal ticker summarizing core capabilities.
- **Workflow Stack ([LandingSteps.tsx](src/components/landing/LandingSteps.tsx))**: 3 sticky editorial cards (`01 Content`, `02 Styling`, `03 Preview`) with `SpotlightCard` cursor-reactive borders and SVG builder previews (`/shots/step-*.svg`).
- **Interactive Feature Bento ([LandingBento.tsx](src/components/landing/LandingBento.tsx))**: Asymmetric 4-tile grid with live working demos inside `SpotlightCard` tiles (dynamic add/delete answer options, branching logic routing switcher, hover-morphing 4-corner radius box, and close-button + Lottie/GIF/Image Thank You switcher).
- **Live Presets Gallery ([LandingPresetsGallery.tsx](src/components/landing/LandingPresetsGallery.tsx))**: Interactive specimen cards for the builder's 4 real presets (**Minimal**, **Neon Night**, **Sunset**, **Corporate**)—clicking any preset applies it live to the hero phone.
- **FAQ Accordion ([LandingFaq.tsx](src/components/landing/LandingFaq.tsx))**: Focused 4-item accordion with smooth height/rotation micro-motion.
- **Dark CTA & Contact Us Footer ([LandingFooter.tsx](src/components/landing/LandingFooter.tsx))**: Single high-contrast Ink (`#141414`) band with `StarBorder` + `Magnet` CTA, Contact Us card (`ishapr1210@gmail.com` copy-email button + quick feedback form), GitHub/LinkedIn/Email colophon, and `Built by Isha`.

---

## Builder Workspace (`/app`) Features

Opens by default in warm Light mode (with instant Dark mode toggle) and autosaves every change directly to `localStorage` with zero Save button.

### 1. Content Tab (`ContentTab`)

- **Introduction Section ([IntroductionSection.tsx](src/components/content/IntroductionSection.tsx))**:
  - Page count stepper (`1–20` questions) creating or removing questions while preserving existing data.
  - Confirmation guard before removing questions that already contain user edits, plus quick-jump question pills synced with the phone preview.
- **Question Editor ([QuestionEditor.tsx](src/components/content/QuestionEditor.tsx), [OptionsEditor.tsx](src/components/content/OptionsEditor.tsx), [LogicEditor.tsx](src/components/content/LogicEditor.tsx))**:
  - Title, subtitle/description, and customizable Submit button text.
  - Answer options list enforcing a minimum of 2 options in both UI and store, auto-focusing newly added rows, animated deletion, and drag-to-reorder.
  - **Additional Comments** toggle for optional free-text feedback below options.
  - **Conditional Logic Engine (`If answer is [Option] → Go to Question N / Go to Thank You / End survey`)**: Disallows self-targeting rules and automatically cleans up rules if an option is removed.
- **Thank You Screen Editor ([ThankYouEditor.tsx](src/components/content/ThankYouEditor.tsx))**:
  - Enable/disable toggle, drag-and-drop media upload (`PNG`, `JPG`, `JPEG`, `GIF`, and validated **Lottie `.json`** up to 5 MB persisted as base64 data URLs), Title, Subtitle, CTA text, and Redirect behavior (`Close survey`, validated `Redirect to URL`, `Restart survey`, `Next survey`).

### 2. Styling Tab (`StylingTab`)

- Live search/filter across all **10 styling sections**, per-section **Reset**, global **Reset all**, and 4 one-click theme presets (**Minimal**, **Neon Night**, **Sunset**, **Corporate**).
- **Appearance ([AppearanceStyling.tsx](src/components/styling/AppearanceStyling.tsx))**: Card surface color, 4-corner border radius (`0–48px`) with link-all lock, display delay (`0–15s`), backdrop tint & opacity (`0–100%`).
- **Typography ([TextStyling.tsx](src/components/styling/TextStyling.tsx))**: Shared across Question Title, Question Subtitle, Thank You Title, and Thank You Subtitle with 12 Google Fonts + System UI, font size, font weight, Bold/Italic/Underline toggles, alignment, and 4-side margins.
- **Option Lists & States ([OptionListStyling.tsx](src/components/styling/OptionListStyling.tsx), [OptionStateStyling.tsx](src/components/styling/OptionStateStyling.tsx), [CommentStyling.tsx](src/components/styling/CommentStyling.tsx))**:
  - Visual selectors for 4 layouts: **Radio Style**, **Checkbox Style**, **Filled Option**, and **Alternative** (2-column pill grid), plus option height, bullet spacing, option spacing, and corner radius.
  - Shared state editors for **Selected Option**, **Unselected Option**, and **Comment Box** (text, background, border color/width, font styling, alignment).
- **Buttons & Close Icon ([ButtonStyling.tsx](src/components/styling/ButtonStyling.tsx), [CrossButtonStyling.tsx](src/components/styling/CrossButtonStyling.tsx), [ThankYouStyling.tsx](src/components/styling/ThankYouStyling.tsx), [ImageStyling.tsx](src/components/styling/ImageStyling.tsx))**:
  - Shared `ButtonStyling` for Question Submit CTA and Thank You CTA (full-width toggle, colors, dimensions, borders, per-corner radii, alignment, margins).
  - `CrossButtonStyling` with enable/disable toggle, **6 built-in SVG presets** (`classic`, `rounded`, `circle-filled`, `square`, `thin`, `bold`) + custom SVG/PNG upload up to 2 MB (7 total styles), icon/container colors, size, and margins.

### 3. Live Phone Preview (`SurveyPreview` & `PhoneFrame`)

- Logical `390×844` phone shell (`720px` height in Hero compact mode) with simulated status bar, Dynamic Island, light/dark faux host app backdrop (`Northstar Analytics`), and responsive `<1024px` drawer.
- Interactive runtime: live delay countdown badge (`Appears in Ns...`), progress indicator (`1 / N`), conditional rule routing, interactive **Replay**, device size switcher (`sm`/`md`/`lg` via `RubberSegment`), screen jump selector, real submission recording, and **confetti burst** on completion (`canvas-confetti`, disabled automatically under `prefers-reduced-motion`).

---

## Reports & Survey Archive

Available directly via the **Reports** tab inside `/app` ([ReportsPage.tsx](src/components/reports/ReportsPage.tsx) & [reportSeeds.ts](src/store/reportSeeds.ts)):

- Captures real interactive submissions tested inside the preview alongside 3 realistic pre-seeded historical survey campaigns (_Onboarding Flow v2.4_, _Checkout Exit Pulse_, _Feature Discovery Q3_).
- **KPI Overview**: Animated `CountUp` counters for total responses, completion rate, average answer time, and comment ratio.
- **Breakdowns**: Per-question horizontal bar charts per option, device/platform distribution, and searchable respondent comment feed.
- **Actions**: Simulate test responses, download **CSV export**, or click **Open in builder** on any historical survey to load its full configuration back into the editor.

---

## Power-User Modals & Export Tools

- **Flow Map ([FlowMapModal.tsx](src/components/modals/FlowMapModal.tsx))**: Visual node graph showing every question, attached option branching rules, and termination screens (`Thank You` / `End`), with click-to-jump preview syncing.
- **Embed & SDK Code Generator ([EmbedCodeModal.tsx](src/components/modals/EmbedCodeModal.tsx))**: Live code tabs outputting copy-ready **React TSX**, **HTML/JS mount script**, and raw **JSON campaign config**.
- **JSON Export & Import ([Header.tsx](src/components/layout/Header.tsx))**: Export the full campaign configuration (`introduction`, `questions`, `thankYou`, `styling`) to `.json` or import an exported file back into the store.
- **Command Palette ([CommandPaletteModal.tsx](src/components/modals/CommandPaletteModal.tsx))**: `Ctrl+K` / `⌘K` launcher in `/app` to jump tabs, jump screens, apply styling presets, open modals, or toggle Light/Dark mode.
- **Undo / Redo History ([useSurveyStore.ts](src/store/useSurveyStore.ts))**: 40-step immutable undo/redo stack (`past`/`future` excluded from `localStorage` persistence so storage remains compact).

---

## Design System, Performance & Cursor UX

- **Warm Paper & Classic Light Default**: Designed around warm Paper (`#F4EFE6`), Ink (`#141414`), Cloud cards (`#FFFDF8`), Butter highlights (`#F6D86B`), Moss (`#2F5D3A`), and single Vermilion (`#FF4F2B`) accent in Light mode (default across `/` and `/app`), plus a balanced Dark mode toggle.
- **Subtle Monochrome Interactive Dot Grid ([InteractiveDotGrid.tsx](src/components/landing/InteractiveDotGrid.tsx))**: Lightweight 2D `<canvas>` layer synchronized with scroll offset that gently zooms monochrome grey dots (`1.15px` → `2.45px`) near the cursor and runs `requestAnimationFrame` strictly on demand (`0%` idle CPU).
- **Cursor & Border Micro-Interactions**:
  - GPU CSS `.phone-border-beam` orbit + pointer-tracking Vermilion radial glow ring on the Hero phone bezel ([LandingHeroPhone.tsx](src/components/landing/LandingHeroPhone.tsx), [index.css](src/index.css)).
  - `SpotlightCard` reactive borders on Live Controls, Workflow Steps, and Feature Bento tiles, plus `HoverSurface`, `Magnet`, and `ClickSpark` tactile feedback.
- **Load & Runtime Speed Optimizations**:
  - [index.html](index.html) loads only the 3 critical editorial fonts upfront (`DM Sans`, `Instrument Serif`, `JetBrains Mono`); [loadFonts.ts](src/utils/loadFonts.ts) defers the remaining builder typography families until `/app` mounts or `"More controls"` / `Randomize` is clicked.
  - [prefetch.ts](src/utils/prefetch.ts) preloads `/app` (`BuilderPage`) during browser idle time and on CTA hover/focus.
  - Vite Rolldown [vite.config.ts](vite.config.ts) isolates `react-vendor`, `motion-vendor`, and `lottie-vendor`, while `ReportsPage`, `LazyLottie`, and modals code-split asynchronously.

---

## Tech Stack

| Layer            | Technologies                                                                                                        |
| ---------------- | ------------------------------------------------------------------------------------------------------------------- |
| Core & Routing   | React 19, TypeScript (strict), Vite 8, `react-router-dom` v7                                                        |
| Styling          | Tailwind CSS v4 (`@tailwindcss/vite`), CSS custom properties, derived inline `CSSProperties` (`useMemo`)            |
| State & Storage  | Zustand v5 + Immer + `persist` (`localStorage`)                                                                     |
| Motion & Effects | `motion` (`motion/react`, `MotionConfig reducedMotion="user"`), `canvas-confetti`, React Bits & Magic UI primitives |
| Media & Controls | `lottie-react`, `lucide-react`, `react-colorful`, `nanoid`, `clsx`                                                  |
| Code Quality     | ESLint 9, `typescript-eslint`, Prettier                                                                             |

---

## Complete Folder Structure

```text
public/
  favicon.svg
  og-image.svg
  robots.txt
  sitemap.xml
  shots/
    step-content.svg
    step-preview.svg
    step-styling.svg
src/
  main.tsx
  App.tsx                                  # BrowserRouter: /, /app, * routes
  index.css                                # Theme tokens, typography helpers, marquee & phone border-beam keyframes
  constants/
    brand.ts                               # Centralized BRAND_NAME, author, email, GitHub & LinkedIn links
  types/
    survey.ts                              # Core campaign, logic, styling, report, and store types
  data/
    builderMetadata.ts                     # Canonical option layouts, cross styles, counts, explorer groups
  store/
    defaults.ts                            # Default campaign factory, 12 font families, 4 presets
    reportSeeds.ts                         # Pre-seeded historical survey campaigns for Reports view
    useSurveyStore.ts                      # Zustand + Immer + Persist store + 40-step undo/redo + submissions
    useToastStore.ts                       # Toast notification queue
  utils/
    analytics.ts                           # Lightweight event tracking hook
    configTransfer.ts                      # Hero -> Builder URL hash & sessionStorage config transfer
    fileHelpers.ts                         # Image/Lottie/SVG validation, file limits, base64 encoding
    loadFonts.ts                           # Lazy builder Google Fonts stylesheet loader
    logic.ts                               # Answer-based branching next-screen evaluator
    prefetch.ts                            # Idle & hover chunk prefetcher for /app
    styleHelpers.ts                        # Deep path setter & config -> CSSProperties mappers
  pages/
    LandingPage.tsx                        # Editorial marketing homepage (/)
    BuilderPage.tsx                        # Split-screen studio + Reports container (/app)
    NotFoundPage.tsx                       # Styled 404 fallback
  components/
    landing/
      InteractiveDotGrid.tsx               # Subtle monochrome cursor-zoom dot canvas across /
      LandingNavbar.tsx                    # Sticky nav, scroll progress, quick-nav trigger, theme switch
      LandingHero.tsx                      # Word-stagger hero + Live Controls + SurveyPreview
      LandingHeroPhone.tsx                 # Hero phone bezel spotlight/beam + HeroLiveControls
      LandingMarquee.tsx                   # Pause-on-hover feature ticker
      LandingSteps.tsx                     # 3-step sticky workflow cards
      LandingBento.tsx                     # 4 interactive product anatomy tiles
      LandingPresetsGallery.tsx            # 4 one-click live preset cards
      LandingFaq.tsx                       # 4-question accordion
      LandingFooter.tsx                    # Dark CTA, Contact Us form & author colophon
      LandingQuickNav.tsx                  # Keyboard section palette for /
      vendor/                              # Marquee.tsx, StarBorder.tsx
    layout/
      AppShell.tsx                         # Split workspace layout + responsive mobile drawer
      Header.tsx                           # Builder topbar (tabs, Undo/Redo, Flow, Embed, Export/Import, Reset)
      TabSwitcher.tsx                      # Content / Styling / Reports segmented switcher
    content/
      ContentTab.tsx
      IntroductionSection.tsx              # 1–20 pages stepper & jump chips
      QuestionEditor.tsx                   # Title, subtitle, comment toggle, CTA label
      OptionsEditor.tsx                    # Add/delete/drag-reorder answer options
      LogicEditor.tsx                      # Answer-based branching rule builder
      ThankYouEditor.tsx                   # Media upload (Image/GIF/Lottie), copy & redirect config
    styling/
      StylingTab.tsx                       # Section filter, presets & reset controls
      AppearanceStyling.tsx
      TextStyling.tsx                      # Shared by Question & Thank You titles/subtitles
      OptionListStyling.tsx
      OptionStateStyling.tsx               # Shared by Selected, Unselected & Comment boxes
      CommentStyling.tsx
      ButtonStyling.tsx                    # Shared by Question CTA & Thank You CTA
      CrossButtonStyling.tsx
      ThankYouStyling.tsx
      ImageStyling.tsx
    preview/
      PhoneFrame.tsx                       # Scaled 390×844 / 390×720 bezel with host chrome
      SurveyPreview.tsx                    # Live interactive survey player + logic + confetti
      PreviewBackdrop.tsx
      QuestionScreen.tsx
      OptionItem.tsx
      CommentBox.tsx
      CrossButton.tsx
      ThankYouScreen.tsx
      PreviewControls.tsx                  # Replay, jump-to-screen, device scale, host theme
    reports/
      ReportsPage.tsx                      # Analytics KPIs, charts, comments feed & CSV export
    modals/
      FlowMapModal.tsx                     # Visual branching diagram
      EmbedCodeModal.tsx                   # React TSX / JS SDK / JSON generator
      CommandPaletteModal.tsx              # Ctrl+K / Cmd+K builder palette
    reactbits/
      ClickSpark.tsx
      CountUp.tsx
      Magnet.tsx
      RubberSegment.tsx
      SpotlightCard.tsx
    ui/                                    # Reusable ColorField, FileUpload, FontFamilySelect, FourSideInput,
                                           # HoverSurface, LazyLottie, NumberField, Section, SegmentedControl,
                                           # SelectField, SliderField, TextAreaField, TextField,
                                           # ToastContainer, ToggleButtonGroup, ToggleSwitch
```

---

## Keyboard Shortcuts

| Shortcut                    | Route  | Action                                          |
| --------------------------- | ------ | ----------------------------------------------- |
| `/` or `Ctrl+K` / `⌘K`      | `/`    | Open Landing Quick Navigation palette           |
| `Ctrl+K` / `⌘K`             | `/app` | Open Builder Command Palette                    |
| `Ctrl+Z` / `⌘Z`             | `/app` | Undo last campaign change (outside text inputs) |
| `Ctrl+Shift+Z` / `⌘Shift+Z` | `/app` | Redo campaign change (outside text inputs)      |

---

## Local Setup & Scripts

```bash
# 1. Clone the repository
git clone https://github.com/IshaPrajapati/Poppin-The-Survey-Studio.git
cd Poppin-The-Survey-Studio

# 2. Install dependencies
npm install

# 3. Start local dev server (http://localhost:5173)
npm run dev

# 4. Run quality checks & production build
npx prettier --check .
npx tsc --noEmit
npm run lint
npm run build
npm run preview
```

---

## Deploying to Vercel

[vercel.json](vercel.json) is pre-configured with Vite build settings and SPA fallback rewrites (`/(.*)` → `/index.html`) so `/app` refreshes and shared config URLs resolve without 404 errors.

```bash
# Deploy directly via Vercel CLI
npm i -g vercel
vercel --prod
```

Or import **IshaPrajapati/Poppin-The-Survey-Studio** inside [vercel.com/new](https://vercel.com/new) using the detected **Vite** preset (`Build Command`: `npm run build`, `Output Directory`: `dist`).

---

## Libraries & Credits

| Component / Library                                                                                                                                                                 | License                   | Source                                                                         |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- | ------------------------------------------------------------------------------ |
| `StarBorder` ([vendor](src/components/landing/vendor/StarBorder.tsx)), `ClickSpark`, `CountUp`, `Magnet`, `RubberSegment`, `SpotlightCard` ([reactbits](src/components/reactbits/)) | MIT + Commons Clause v1.0 | [React Bits](https://reactbits.dev)                                            |
| `Marquee` ([vendor](src/components/landing/vendor/Marquee.tsx))                                                                                                                     | MIT                       | [Magic UI](https://magicui.design)                                             |
| `motion`, `react-router-dom`, `zustand`, `immer`, `lucide-react`, `lottie-react`, `react-colorful`                                                                                  | MIT                       | Open-source ecosystem                                                          |
| `canvas-confetti`                                                                                                                                                                   | ISC                       | [github.com/catdad/canvas-confetti](https://github.com/catdad/canvas-confetti) |

---

## Known Limitations

- **Browser `localStorage` Quota**: Uploaded images, GIFs, SVG/PNG close icons, and Lottie JSONs are saved locally as base64 data URLs (~5–10 MB browser quota total). Extremely large assets across multiple edits can approach storage limits.
- **Simulated Redirects**: External URL redirects and _"Next survey"_ Thank You actions display toast previews / confirmation cues safely inside the builder instead of hijacking the editor window.
- **Local-First Scope**: All edits and analytics run purely client-side without a remote database backend; use **Export JSON** / **Import JSON** to store or share campaign configs.

---

## Author & Contact

Built by **Isha Prajapati**

- **Repository**: [github.com/IshaPrajapati/Poppin-The-Survey-Studio](https://github.com/IshaPrajapati/Poppin-The-Survey-Studio)
- **GitHub Profile**: [github.com/IshaPrajapati](https://github.com/IshaPrajapati)
- **LinkedIn**: [linkedin.com/in/isha-prajapati-370254299](https://www.linkedin.com/in/isha-prajapati-370254299/)
- **Email**: `ishaprajapati207@gmail.com` · `ishapr1210@gmail.com`
