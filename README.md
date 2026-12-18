# Poppin — The Survey Studio

No-code in-app survey popup builder with an instant live phone preview. Craft multi-question flows, branching logic, Lottie thank-you pages, per-corner radii, custom cross icons, and typography across **Content** & **Styling** tabs—plus interactive reports, flow map, presets, embed snippets, and JSON export.

**Repository:** [github.com/IshaPrajapati/Poppin-The-Survey-Studio](https://github.com/IshaPrajapati/Poppin-The-Survey-Studio)  
**Routes:** `/` (Editorial Studio Landing Page) · `/app` (Split-Screen Survey Builder & Reports Studio) · `*` (Custom 404 Page)

---

## Table of Contents

- [Why Poppin? Uniqueness & Effectiveness](#why-poppin-uniqueness--effectiveness)
- [End-to-End Site & Product Walkthrough](#end-to-end-site--product-walkthrough)
  - [1. Editorial Landing Page (`/`)](#1-editorial-landing-page-)
  - [2. Split-Screen Survey Builder (`/app`)](#2-split-screen-survey-builder-app)
  - [3. Live Phone Preview Engine](#3-live-phone-preview-engine)
  - [4. Survey Reports & Campaign Archive](#4-survey-reports--campaign-archive)
  - [5. Flow Map, Embed Generator & Command Palette](#5-flow-map-embed-generator--command-palette)
- [How It Works (User Journey)](#how-it-works-user-journey)
- [Tech Stack & Libraries](#tech-stack--libraries)
- [Performance & Motion Engineering](#performance--motion-engineering)
- [Project Structure](#project-structure)
- [Architecture Decisions](#architecture-decisions)
- [Getting Started & Scripts](#getting-started--scripts)
- [Deploying to Vercel](#deploying-to-vercel)
- [Keyboard Shortcuts](#keyboard-shortcuts)
- [Known Limitations](#known-limitations)
- [Author & Contact](#author--contact)

---

## Why Poppin? Uniqueness & Effectiveness

Most feedback tools hide customization behind nested modals, delay visual feedback until publish time, or lock mobile previews inside static screenshots. **Poppin** is engineered around immediate visual truth and tactile studio speed:

1. **Real Builder Engine in the Hero**: Instead of a fake hero graphic, `/` embeds the exact `SurveyPreview` phone component shared with `/app`, wired straight to the Zustand store. Visitors test accent colors, corner radius, all 4 option layouts, display delay, backdrop opacity, and title fonts live on first load—then click **Open the builder** to carry those exact choices straight into `/app`.
2. **Zero-Save Instant Sync**: Every edit across Content, Branching Logic, or Styling renders immediately inside the mobile popup and autosaves to `localStorage` with a **40-step Undo / Redo** stack (`Ctrl+Z` / `Ctrl+Shift+Z`).
3. **Editorial Paper Identity ("Not AI-Generic")**: Designed in Warm Paper (`#F4EFE6`), Cloud cards (`#FFFDF8`), Butter (`#F6D86B`), Ink (`#141414`), Moss (`#2F5D3A`), and a focused Vermilion (`#FF4F2B`) accent, pairing **Instrument Serif** display headlines, **DM Sans** body UI, and **JetBrains Mono** index labels—with a full Dark Mode toggle shared between `/` and `/app`.
4. **Full Campaign Lifecycle in One Place**: Author questions, define conditional routing, inspect the visual branching graph (**Flow map**), simulate user submissions in the phone, inspect aggregated analytics and historical benchmarks in **Reports**, and copy production **React TSX**, **HTML/JS**, or **JSON** code cleanly.
5. **Restrained, Zero-Bloat Motion**: An on-demand 2D `<canvas>` `InteractiveDotGrid` gently zooms monochrome grey paper dots near the cursor with zero idle CPU usage, paired with CSS conic phone bezel lighting, `SpotlightCard` edge glow, `Magnet` pull, and `ClickSpark` feedback—all respecting `prefers-reduced-motion`.

---

## End-to-End Site & Product Walkthrough

### 1. Editorial Landing Page (`/`)

| Section                        | Index  | Components                                            | What It Does                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ------------------------------ | ------ | ----------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Navbar**                     | —      | `LandingNavbar`                                       | Sticky header with scroll progress bar, `Poppin` editorial serif wordmark, navigation (`Preview`, `How it works`, `Features`), `⌘/` quick-nav button, Light/Dark theme switcher, mobile drawer, and `Open the builder` CTA.                                                                                                                                                                                                                                                                         |
| **Hero**                       | `(00)` | `LandingHero`, `LandingHeroPhone`, `HeroLiveControls` | Left column features staggered `Instrument Serif` headline, CTAs with state handoff + idle/hover chunk prefetching, and the **Live Controls** spotlight card (**Accent swatches**, **Corner radius slider**, **4 Option layouts**, **Display delay `0s / 2s / 4s`**, collapsible **Backdrop & Title font**, **Randomize**, **Reset**, **Copy JSON**). Right column displays the interactive `SurveyPreview` phone framed with an orbital `.phone-border-beam` and pointer-reactive bezel spotlight. |
| **Feature Ticker**             | —      | `LandingMarquee`, `Marquee`                           | Smooth pause-on-hover horizontal ticker highlighting core studio capabilities.                                                                                                                                                                                                                                                                                                                                                                                                                      |
| **Workflow Stack**             | `(01)` | `LandingSteps`                                        | Three CSS-sticky editorial cards (**Content**, **Styling**, **Preview**) wrapped in `SpotlightCard` with visual preview specimens (`/shots/step-*.svg`).                                                                                                                                                                                                                                                                                                                                            |
| **Product Anatomy**            | `(02)` | `LandingBento`                                        | Asymmetric 4-tile interactive bento grid letting visitors add/remove live option rows, preview answer branching (`Thank you / Follow-up / End`), toggle corner radius softness, and switch Thank You media modes (**Lottie**, **GIF**, **Image**).                                                                                                                                                                                                                                                  |
| **Theme Presets Gallery**      | `(03)` | `LandingPresetsGallery`                               | Live specimens of Poppin's 4 built-in themes (**Minimal**, **Midnight Ink**, **Warm Paper**, **Corporate**); clicking any card restyles the hero phone instantaneously.                                                                                                                                                                                                                                                                                                                             |
| **FAQ**                        | `(04)` | `LandingFaq`                                          | Crisp 4-question accordion answering autosave, branching logic, supported Thank You media formats, and app integration.                                                                                                                                                                                                                                                                                                                                                                             |
| **Final CTA & Contact Footer** | `(05)` | `LandingFooter`                                       | Dark Ink editorial closing CTA (`Magnet` + `StarBorder` + `ClickSpark`), interactive **Contact us** card (`ishapr1210@gmail.com` copy helper, Email, LinkedIn, GitHub, topic chips & feedback note form), and `Built by Isha` colophon.                                                                                                                                                                                                                                                             |
| **Quick Navigation**           | —      | `LandingQuickNav`                                     | Minimal command modal (`/` or `⌘K`) to jump cleanly to sections or open `/app`.                                                                                                                                                                                                                                                                                                                                                                                                                     |

---

### 2. Split-Screen Survey Builder (`/app`)

Built inside `AppShell` (`Header` + `TabSwitcher`), splitting the workspace into a ~60% left configuration panel (**Content**, **Styling**, and **Reports** views) and a sticky ~40% right **Live Mobile Preview** (collapsing cleanly into a responsive mobile drawer on viewports under `1024px`).

#### Content Tab (`src/components/content/`)

- **Survey Setup (`IntroductionSection`)**: Step number of survey pages between `1` and `20`. Adding pages creates clean default questions; reducing pages preserves remaining answers and prompts confirmation if an edited question is about to be trimmed. Includes live question jump chips.
- **Question Editor (`QuestionEditor`, `OptionsEditor`)**: Configure per-question title, subtitle/description, custom submit button CTA label, and an **Additional Comment Box** toggle. Manage answer options with a 2-option minimum guard, auto-focus on add, inline delete, and drag/reorder controls.
- **Branching Logic Engine (`LogicEditor` + `src/utils/logic.ts`)**: Attach option-level rules (`If answer is [option] → Go to Question N / Go to Thank You / End survey`). Prevents self-targeting loops, cleans up orphaned rules automatically on option deletion, and evaluates multi-select (`checkbox`) answers in priority rule order.
- **Thank You Screen (`ThankYouEditor`)**: Enable/disable Thank You screen, upload validated **PNG, JPG, JPEG, GIF, or Lottie (`.json`)** files up to `5 MB`, customize title/subtitle/CTA text, and choose completion actions (`Close survey`, `Redirect to URL` with URL validation, `Restart survey`, or `Next survey`).

#### Styling Tab (`src/components/styling/`)

Search across **10 modular styling sections**, reset any single group independently, reset everything at once, or switch instantaneously between **Minimal**, **Midnight Ink**, **Warm Paper**, and **Corporate** presets:

1. **Appearance**: Card background color, independent 4-corner border radius (`0–48px`) with link lock, timed display delay (`0–15s`), backdrop overlay color, and backdrop opacity (`0–100%`).
2. **Question Title** (`TextStyling`): Font family (12 options: Inter, Poppins, Roboto, Montserrat, Playfair Display, Lora, DM Sans, Space Grotesk, Nunito, Merriweather, Source Code Pro, System UI), font size, weight, Bold/Italic/Underline toggles, alignment, and 4-side margins.
3. **Question Subtitle** (`TextStyling`): Independent subtitle typography, color, alignment, and spacing.
4. **Option List**: 4 layouts (**Radio**, **Checkbox**, **Filled**, and 2-column **Alternative** grid), row height, bullet spacing, option gap, and corner radius.
5. **Selected Option** (`OptionStateStyling`): Active fill, border color/width, text color, and option font overrides.
6. **Unselected Option** (`OptionStateStyling`): Resting fill, border, text color, and typography.
7. **Comment Box** (`OptionStateStyling`): Styling for optional free-text comment inputs.
8. **CTA Button** (`ButtonStyling`): Full-width toggle, width/height, fill/text/border colors, typography, per-corner radius, alignment, and margins.
9. **Cross / Close Button**: Toggle visibility, choose from **6 built-in SVG styles** (`Classic`, `Rounded`, `Circle`, `Square`, `Thin`, `Bold`) or **Custom upload** (`SVG`/`PNG` up to `2 MB`), plus colors, size, and margins.
10. **Thank You Screen** (`ThankYouStyling`, `TextStyling`, `ImageStyling`, `ButtonStyling`): Media width/height/radius, Thank You title & subtitle typography, and completion CTA styling.

---

### 3. Live Phone Preview Engine

- **Realistic Device Frame (`PhoneFrame`)**: Logical `390×844` iOS-style viewport (and `720px` compact hero height) with Dynamic Island, status bar, home indicator, and interactive `RubberSegment` scale switcher (`sm`, `md`, `lg`).
- **Host App Simulation**: Toggle between Light and Dark mock host app backgrounds behind your survey backdrop.
- **Timed Delay & Replay**: When `delaySeconds > 0`, clicking **Replay** plays a live `Appears in Ns...` chip before animating the popup in.
- **Confetti & Safe Redirect Simulation**: Reaching Thank You fires a `canvas-confetti` burst (respecting reduced motion), while external redirects trigger safe toast previews instead of navigating away mid-edit.

---

### 4. Survey Reports & Campaign Archive

- Open the **Reports** tab inside `/app` to review both **live submissions captured from the preview phone** and **3 pre-seeded previous surveys** (`Onboarding Flow v2.4`, `Checkout Exit Pulse`, `Feature Discovery Q3`).
- Includes campaign switcher, completion/response KPIs, per-question option distribution bars, device breakdown, searchable comment feed, **Simulate Response** generator, **Export CSV**, and **Open in builder** to load any archived survey back into the editor for iteration.

---

### 5. Flow Map, Embed Generator & Command Palette

- **Flow Map (`FlowMapModal`)**: Visual diagram of every question, option logic branch, and termination outcome; click any node to jump the phone preview directly to that screen.
- **Embed Code Generator (`EmbedCodeModal`)**: Live generated **React TSX**, **HTML/JS SDK**, and raw **JSON** tabs with one-click copy.
- **Command Palette (`CommandPaletteModal`, `Ctrl+K` / `⌘K`)**: Jump screens, switch tabs, apply presets, or toggle Light/Dark mode from anywhere in `/app`.
- **JSON Import & Export**: Export full portable campaign `.json` files or import saved configurations anytime.

---

## How It Works (User Journey)

1. **Explore & Tweak on `/`**: Try accent colors, corner radius, option layout, and delay in the hero **Live Controls** while watching the real phone preview update on the right.
2. **Carry Into Studio (`/app`)**: Click **Open the builder** to transfer your live hero config via `configTransfer.ts` into the full workspace.
3. **Author Content & Logic**: Set question count (`1–20`), edit prompts and options, toggle optional comments, define option branching rules, and attach a Lottie/GIF/image Thank You screen.
4. **Fine-Tune Styling & Test**: Refine all 10 styling groups, test desktop/mobile preview sizes, replay entry delays, and submit sample answers to log results in **Reports**.
5. **Ship**: Export campaign JSON or copy the generated **React TSX** / **HTML/JS** snippet from the **Embed** modal.

---

## Tech Stack & Libraries

| Category                   | Technology                                                                                                                                                               | Purpose                                                                              |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| **Core**                   | React 19, TypeScript (strict), Vite 8, `react-router-dom`                                                                                                                | Routing (`/`, `/app`, `*`), strict type safety, fast HMR & build                     |
| **Styling**                | Tailwind CSS v4 (`@tailwindcss/vite`), inline `CSSProperties`                                                                                                            | Editorial Paper & Builder themes + zero-latency preview styles                       |
| **State & History**        | Zustand v5, `immer`, `zustand/middleware` (`persist`)                                                                                                                    | Unified store, `localStorage` autosave, 40-step Undo/Redo                            |
| **Animation & Effects**    | `motion` (`motion/react`), `canvas-confetti`                                                                                                                             | Smooth transitions, `layoutId` pills, confetti (`MotionConfig reducedMotion="user"`) |
| **Interactive Components** | [React Bits](https://reactbits.dev) (`ClickSpark`, `CountUp`, `Magnet`, `RubberSegment`, `SpotlightCard`, `StarBorder`) & [Magic UI](https://magicui.design) (`Marquee`) | Copied in-repo component primitives (`MIT` / `MIT + Commons Clause v1.0`)            |
| **Media & Pickers**        | `lottie-react`, `react-colorful`, `lucide-react`                                                                                                                         | Lazy Lottie rendering, hex/alpha pickers, UI iconography                             |
| **Utilities & Quality**    | `nanoid`, `clsx`, ESLint, `typescript-eslint`, Prettier                                                                                                                  | IDs, conditional classes, zero-`any` linting & formatting                            |

---

## Performance & Motion Engineering

- **Split Font Loading (`index.html` + `src/utils/loadFonts.ts`)**: Only 3 core families (`DM Sans`, `Instrument Serif`, `JetBrains Mono`) load upfront on initial paint; the remaining extended builder typefaces load asynchronously when opening `/app` or expanding `"More controls"`.
- **On-Demand Dot Grid (`InteractiveDotGrid.tsx`)**: Batches normal grey grid dots in one canvas path and only animates near the pointer or active click waves—dropping to `0%` idle CPU when stationary.
- **Route & Chunk Splitting (`vite.config.ts` + `src/utils/prefetch.ts`)**: Splits `react-vendor`, `motion-vendor`, and `lottie-vendor`, lazy-loads `ReportsPage`, `LazyLottie`, and modals, and prefetches `/app` on idle and CTA hover/focus.

---

## Project Structure

```text
public/
  favicon.svg                  # Brand SVG icon
  og-image.svg                 # Social share Open Graph artwork
  robots.txt                   # Search crawler config
  sitemap.xml                  # Route sitemap
  shots/                       # Step specimen SVGs (step-content, step-styling, step-preview)
src/
  main.tsx                     # App entrypoint
  App.tsx                      # BrowserRouter routes (/, /app, *)
  index.css                    # Design tokens, Editorial fonts, GPU border beam & keyframes
  constants/
    brand.ts                   # Single source for brand name, URLs, and author details
  data/
    builderMetadata.ts         # Option layouts, cross styles, real counts, and styling explorer metadata
  types/
    survey.ts                  # Campaign, styling, logic, preset, and report TypeScript interfaces
  store/
    useSurveyStore.ts          # Zustand + Immer + Persist store + 40-step history + report log actions
    useToastStore.ts           # Notification queue
    defaults.ts                # Default campaign, 12 fonts, and 4 presets
    reportSeeds.ts             # Pre-seeded previous campaigns for Reports archive
  utils/
    analytics.ts               # Event tracking helper
    configTransfer.ts          # Hero <-> Builder deep-link state serialization
    fileHelpers.ts             # Media/icon validation (size, MIME, Lottie metadata) & base64 conversion
    loadFonts.ts               # Deferred Google Fonts loader for extended typography
    logic.ts                   # Option-level branching rule resolver
    prefetch.ts                # Idle & hover route chunk prefetcher
    styleHelpers.ts            # Config -> CSSProperties mappers & dot-path state helper
  pages/
    LandingPage.tsx            # Marketing studio landing page (/)
    BuilderPage.tsx            # Builder workspace & Reports container (/app)
    NotFoundPage.tsx           # Styled 404 page
  components/
    landing/                   # InteractiveDotGrid, Navbar, Hero, HeroPhone, Marquee, Steps, Bento, Presets, FAQ, Footer, QuickNav, vendor/
    reactbits/                 # ClickSpark, CountUp, Magnet, RubberSegment, SpotlightCard
    layout/                    # AppShell, Header, TabSwitcher
    content/                   # ContentTab, IntroductionSection, QuestionEditor, OptionsEditor, LogicEditor, ThankYouEditor
    styling/                   # StylingTab + 10 modular styling editors
    preview/                   # PhoneFrame, SurveyPreview, PreviewBackdrop, QuestionScreen, OptionItem, CommentBox, CrossButton, ThankYouScreen, PreviewControls
    modals/                    # CommandPaletteModal, EmbedCodeModal, FlowMapModal
    reports/                   # ReportsPage analytics & previous campaigns view
    ui/                        # Reusable inputs, ColorField, FileUpload, FontFamilySelect, HoverSurface, LazyLottie, Toasts
```

---

## Architecture Decisions

1. **DRY Reusable Styling Panels**: `TextStyling` powers 4 targets (`questionTitle`, `questionSubtitle`, `thankYou.title`, `thankYou.subtitle`), `OptionStateStyling` powers 3 (`selectedOption`, `unselectedOption`, `comment`), and `ButtonStyling` powers 2 (`cta`, `thankYou.button`) via unified `updateStyling(path, value)` mutations.
2. **History Without Bloat**: `useSurveyStore` snapshots content/styling mutations up to `40` steps in memory (`past`/`future`) while `partialize` excludes history stacks from `localStorage`.
3. **Validated Media Storage**: Uploads verify extension + MIME type + `5 MB` cap (Thank You) or `2 MB` cap (custom close icon), and verify Lottie JSON structure (`v`, `layers`, `fr`) before encoding.

---

## Getting Started & Scripts

```bash
# 1. Clone the repository
git clone https://github.com/IshaPrajapati/Poppin-The-Survey-Studio.git
cd Poppin-The-Survey-Studio

# 2. Install dependencies
npm install

# 3. Start local dev server (http://localhost:5173)
npm run dev

# 4. Verify types, lint, format, and build
npx tsc --noEmit
npm run lint
npm run format
npm run build
npm run preview
```

---

## Deploying to Vercel

[vercel.json](vercel.json) configures SPA catch-all rewrites (`/(.*) -> /index.html`) so direct visits and refreshes to `/app` work seamlessly.

### Vercel CLI

```bash
npm i -g vercel
vercel --prod
```

### Vercel Dashboard

1. Push to GitHub (`main`).
2. Import `IshaPrajapati/Poppin-The-Survey-Studio` at [vercel.com/new](https://vercel.com/new).
3. Keep the detected **Vite** preset (`Build Command`: `npm run build`, `Output Directory`: `dist`) and click **Deploy**.

---

## Keyboard Shortcuts

| Shortcut                    | Scope            | Action                                            |
| --------------------------- | ---------------- | ------------------------------------------------- |
| `/` or `Ctrl+K` / `⌘K`      | `/` (Landing)    | Open Quick Navigation modal                       |
| `Ctrl+K` / `⌘K`             | `/app` (Builder) | Open Command Palette                              |
| `Ctrl+Z` / `⌘Z`             | `/app` (Builder) | Undo last content/styling change (up to 40 steps) |
| `Ctrl+Shift+Z` / `⌘Shift+Z` | `/app` (Builder) | Redo undone change                                |

---

## Known Limitations

- **Browser Storage Quota**: Uploaded images/GIFs/SVGs and Lottie JSONs persist locally as base64 data URLs inside `localStorage` (~5–10 MB total browser quota).
- **Simulated Redirects**: External redirect URLs and `"Next survey"` actions trigger preview toast notifications instead of leaving the editor mid-flow.
- **Client-Side Persistence**: Campaigns and analytics logs live locally in the browser without a remote database; use **JSON Export / Import** to move campaigns across devices.

---

## Author & Contact

Built by **Isha Prajapati**

- **GitHub**: [github.com/IshaPrajapati/Poppin-The-Survey-Studio](https://github.com/IshaPrajapati/Poppin-The-Survey-Studio)
- **Profile**: [github.com/IshaPrajapati](https://github.com/IshaPrajapati)
- **LinkedIn**: [linkedin.com/in/isha-prajapati-370254299](https://www.linkedin.com/in/isha-prajapati-370254299/)
- **Email**: [ishapr1210@gmail.com](mailto:ishapr1210@gmail.com)
