# Poppin — The Survey Studio

No-code in-app survey popup builder with an instant live phone preview. Craft multi-question flows, branching logic, Lottie thank-you pages, per-corner radii, custom cross icons, and typography across **Content** & **Styling** tabs—plus reports, flow map, presets & JSON export. Built with React, TypeScript & Tailwind.

**Repository:** [github.com/IshaPrajapati/Poppin-The-Survey-Studio](https://github.com/IshaPrajapati/Poppin-The-Survey-Studio)  
**Routes:** `/` (Editorial Landing Page) · `/app` (Split-Screen Survey Builder & Reports Studio)

---

## Table of Contents

- [Highlights](#highlights)
- [Product Architecture](#product-architecture)
  - [Landing Page (`/`)](#landing-page-)
  - [Builder Studio (`/app`)](#builder-studio-app)
  - [Reports & Campaign Archive](#reports--campaign-archive)
- [Tech Stack & Third-Party Credits](#tech-stack--third-party-credits)
- [Performance & Motion Engineering](#performance--motion-engineering)
- [Project Structure](#project-structure)
- [Design System & Architecture Decisions](#design-system--architecture-decisions)
- [Getting Started](#getting-started)
- [Deploying to Vercel](#deploying-to-vercel)
- [Keyboard Shortcuts](#keyboard-shortcuts)
- [Known Limitations](#known-limitations)
- [Author & Contact](#author--contact)

---

## Highlights

- **Real Builder Engine in the Hero**: Instead of static marketing mockups, the landing page embeds the builder's actual `SurveyPreview` phone wired straight into the shared `useSurveyStore` alongside live hero controls (**Accent swatches**, **Corner radius slider**, **4 Option layouts**, **Display delay**, collapsible **Backdrop & Title font**, **Randomize**, **Reset**, and **Copy JSON**).
- **Zero-Save Instant Sync**: Every edit across Content, Logic, and Styling updates the mobile preview live and autosaves to `localStorage` with a 40-step Undo/Redo history stack.
- **Branching Logic & Flow Visualization**: Attach option-level rules (`Go to Question N`, `Go to Thank You`, or `End survey`) and inspect the entire campaign graph inside the interactive **Flow map** modal.
- **10 Modular Styling Groups & 4 Built-in Presets**: Control appearance, per-corner radii, display delays, backdrop dimmers, typography (12 Google Fonts + System UI), 4 option layouts, selected/unselected/comment box states, CTA styling, 6 SVG cross icons (+ custom SVG/PNG upload up to 2 MB), and Thank You screen styling.
- **Thank You Media & Confetti**: Upload validated PNG, JPG, JPEG, GIF, or Lottie (`.json`) animations up to 5 MB with interactive preview confetti bursts and configurable redirects (`Close`, `URL`, `Restart`, `Next survey`).
- **Survey Reports Dashboard**: Inspect response funnels, per-question answer distributions, device mix, and searchable respondent comments across live preview submissions and archived campaigns (`Onboarding Flow v2.4`, `Checkout Exit Pulse`, `Feature Discovery Q3`), export CSV reports, or reopen any archived survey directly in `/app`.
- **Developer Export & Embed Snippets**: Export or import campaign JSON files anytime, or copy generated **React TSX**, **HTML/JS SDK**, and raw **JSON** snippets from the **Embed** modal.
- **Editorial Paper Light Mode + Dark Mode**: Warm Paper (`#F4EFE6`) and Cloud (`#FFFDF8`) light theme by default with a synchronized Light/Dark theme toggle shared across `/` and `/app`.

---

## Product Architecture

### Landing Page (`/`)

| Section             | Index  | Component                                             | Purpose                                                                                                                                                                                                                                                 |
| ------------------- | ------ | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Navbar**          | —      | `LandingNavbar`                                       | Sticky header with wordmark, `Preview` → `How it works` → `Features` links, scroll progress rule, quick nav button (`⌘/`), theme toggle, and `Open the builder` CTA.                                                                                    |
| **Hero**            | `(00)` | `LandingHero`, `LandingHeroPhone`, `HeroLiveControls` | Left-aligned `Instrument Serif` headline, CTAs with deep-link config handoff to `/app`, interactive **Live Controls** card (`SpotlightCard`), and right-side live `SurveyPreview` phone framed with a CSS conic border beam and pointer spotlight ring. |
| **Ticker**          | —      | `LandingMarquee`                                      | Pause-on-hover mono feature strip highlighting core capabilities.                                                                                                                                                                                       |
| **Workflow**        | `(01)` | `LandingSteps`                                        | Native CSS sticky stacked cards (`Content`, `Styling`, `Preview`) paired with preloaded SVG workspace previews and cursor spotlight borders.                                                                                                            |
| **Product Anatomy** | `(02)` | `LandingBento`                                        | Asymmetric 4-tile interactive bento showing live option add/delete, branching logic rules, animated 4-corner radius preview, and cross-button styles + Lottie screen.                                                                                   |
| **Theme Presets**   | `(03)` | `LandingPresetsGallery`                               | Live specimens of all 4 builder presets (**Minimal**, **Neon Night**, **Sunset**, **Corporate**) that restyle the hero phone on click.                                                                                                                  |
| **Questions**       | `(04)` | `LandingFaq`                                          | Clean 4-item accordion answering persistence, branching, uploaded media formats, and export workflows.                                                                                                                                                  |
| **CTA & Contact**   | `(05)` | `LandingFooter`                                       | Final dark Ink (`#141414`) CTA band, feedback/contact form, and bottom colophon with **Built by Isha**, email, LinkedIn, and GitHub links.                                                                                                              |

### Builder Studio (`/app`)

- **Content Tab** (`src/components/content/`):
  - **Introduction**: Survey page count stepper (`1–20`) preserving existing questions when resizing, deletion safeguards for customized pages, and quick jump pills.
  - **Question Editors**: Question title, subtitle, dynamic answer options (min 2 enforced in store and UI, auto-focus new option, drag-to-reorder handles), optional Additional Comments toggle, Answer Logic rule builder, and customizable CTA text.
  - **Thank You Screen**: Enable/disable toggle, validated media upload (PNG/JPG/JPEG/GIF/Lottie `.json` ≤ 5 MB), title, subtitle, CTA label, and redirect target action (`Close`, `URL`, `Restart`, `Next survey`).
- **Styling Tab** (`src/components/styling/`):
  - Searchable accordion across 10 groups (`Appearance`, `Question title`, `Question subtitle`, `Option list`, `Selected option`, `Unselected option`, `Comment box`, `Submit CTA`, `Cross button`, `Thank You`) with per-section Reset and 4 theme presets.
- **Sticky Mobile Preview** (`src/components/preview/`):
  - Framed `390×844` iOS viewport (`sm` / `md` / `lg` scale presets + `compactHeight` mode), Light/Dark host app simulation, live delay countdown timer + Replay button, screen jump selector, real interactive tapping & logic progression, and responsive drawer for smaller screens.

### Reports & Campaign Archive

- Accessible from the workspace header (`Reports` mode inside `/app`).
- Automatically records real preview survey completions into local state alongside 3 pre-seeded baseline campaigns (`Onboarding Flow v2.4`, `Checkout Exit Pulse`, `Feature Discovery Q3`).
- Includes response simulation for testing dashboards, option share bars, device distribution (`iOS`, `Android`, `Web`), searchable respondent comments, CSV export, and one-click **Open in builder**.

---

## Tech Stack & Third-Party Credits

### Core Dependencies (`package.json`)

| Category                 | Packages                                                                                  | Purpose                                                                  |
| ------------------------ | ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| **Core & Routing**       | `react` (`^19.3.1`), `react-dom`, `react-router-dom` (`^7.18.8`), `typescript` (`~5.7.3`) | UI runtime, multi-route SPA (`/` + `/app`), strict TypeScript            |
| **Build & Styling**      | `vite` (`^8.4.3`), `tailwindcss` (`^4.3.5`), `@tailwindcss/vite`, `clsx`                  | Fast ESM bundling, Rolldown chunk splitting, utility styling             |
| **State Management**     | `zustand` (`^5.1.0`), `immer` (`^11.2.15`)                                                | Immutable campaign state, `localStorage` persistence, 40-step Undo/Redo  |
| **Motion & Celebration** | `motion` (`^15.0.3`), `lottie-react` (`^3.1.2`), `canvas-confetti` (`^1.9.4`)             | Reduced-motion-aware transitions, spring tabs, Lottie playback, confetti |
| **UI & Controls**        | `lucide-react`, `react-colorful`, `nanoid`                                                | Crisp icons, hex/alpha color pickers, collision-free entity IDs          |
| **Tooling**              | `eslint`, `typescript-eslint`, `prettier`                                                 | Strict lint rules (`no-explicit-any: error`) & formatting                |

### UI Pattern Credits

| Component / Pattern                                                                                                                                 | License                   | Source                              |
| --------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- | ----------------------------------- |
| `StarBorder` (`src/components/landing/vendor/`) & `CountUp`, `SpotlightCard`, `Magnet`, `ClickSpark`, `RubberSegment` (`src/components/reactbits/`) | MIT + Commons Clause v1.0 | [React Bits](https://reactbits.dev) |
| `Marquee` (`src/components/landing/vendor/`)                                                                                                        | MIT                       | [Magic UI](https://magicui.design)  |

---

## Performance & Motion Engineering

- **Critical Fonts Only at Boot**: `index.html` preloads only the 3 editorial fonts (`Instrument Serif`, `DM Sans`, `JetBrains Mono`) so first paint stays fast; extended builder fonts load asynchronously on demand via `loadBuilderFonts()` in [src/utils/loadFonts.ts](src/utils/loadFonts.ts).
- **Zero-Idle-CPU Interactive Dot Grid**: [src/components/landing/InteractiveDotGrid.tsx](src/components/landing/InteractiveDotGrid.tsx) batches unhovered dots in a single canvas `fill()`, only runs `requestAnimationFrame` while pointer velocity or click waves are active, and disables animations under `prefers-reduced-motion`.
- **Route & Chunk Splitting**: Lazy route loading for `/app`, `ReportsPage`, `LazyLottie`, and modals, paired with explicit Vite `codeSplitting.groups` (`react-vendor`, `motion-vendor`, `lottie-vendor`) in [vite.config.ts](vite.config.ts) and idle + hover route prefetching via [src/utils/prefetch.ts](src/utils/prefetch.ts).

---

## Project Structure

```text
public/
  favicon.svg
  og-image.svg
  robots.txt
  sitemap.xml
  shots/                     # SVG UI previews rendered inside workflow step cards
src/
  main.tsx
  App.tsx                    # React Router setup (/, /app, * -> NotFoundPage)
  index.css                  # Editorial Paper/Ink CSS variables, grain, GPU border beam
  constants/
    brand.ts                 # Single-source brand name, tagline, author & repository links
  data/
    builderMetadata.ts       # Shared styling group schemas, cross styles, layouts & counts
  types/
    survey.ts                # Full TypeScript models for survey schema & store state
  store/
    useSurveyStore.ts        # Zustand + Immer + localStorage persist + Undo/Redo stack
    useToastStore.ts         # Toast queue state
    defaults.ts              # Default campaign, font list, and 4 theme presets
    reportSeeds.ts           # Pre-seeded historical survey campaigns for Reports tab
  utils/
    analytics.ts             # Event tracking hook helper
    configTransfer.ts        # Hero -> Builder deep-link state serialization
    fileHelpers.ts           # Image/SVG/Lottie validation & base64 conversion
    loadFonts.ts             # Lazy Google Fonts loader for extended builder typography
    logic.ts                 # Conditional branching next-screen evaluator
    prefetch.ts              # Idle & hover chunk prefetcher for /app
    styleHelpers.ts          # Styling config -> inline CSSProperties mappers & path helpers
  pages/
    LandingPage.tsx          # / marketing landing page
    BuilderPage.tsx          # /app builder & reports workbench
    NotFoundPage.tsx         # 404 fallback page
  components/
    landing/                 # LandingNavbar, InteractiveDotGrid, Hero, Bento, Presets, FAQ, Footer
    reactbits/               # ClickSpark, CountUp, Magnet, RubberSegment, SpotlightCard
    layout/                  # AppShell, Header, TabSwitcher
    content/                 # ContentTab, IntroductionSection, QuestionEditor, OptionsEditor, LogicEditor, ThankYouEditor
    styling/                 # StylingTab + 10 modular styling editors
    preview/                 # PhoneFrame, SurveyPreview, QuestionScreen, ThankYouScreen, OptionItem, CommentBox, CrossButton
    modals/                  # CommandPaletteModal, EmbedCodeModal, FlowMapModal
    reports/                 # ReportsPage analytics & previous campaigns view
    ui/                      # Reusable form primitives, ColorField, FileUpload, LazyLottie, HoverSurface, Toasts
```

---

## Design System & Architecture Decisions

1. **Single Store with Immer & History (`src/store/useSurveyStore.ts`)**: Content and styling updates flow through a unified store where `past`/`future` maintain up to 40 undoable snapshots excluded from `localStorage` persistence.
2. **DRY Reusable Styling Panels**: `TextStyling` drives 4 typography targets (`questionTitle`, `questionSubtitle`, `thankYou.title`, `thankYou.subtitle`); `OptionStateStyling` drives `selectedOption`, `unselectedOption`, and `comment`; `ButtonStyling` drives `cta` and `thankYou.button`.
3. **Hero Config Handoff (`src/utils/configTransfer.ts`)**: Clicking **Open the builder** from the landing page transfers any live edits made in the hero controls directly into `/app` cleanly.
4. **Editorial Paper Palette**: Warm Paper (`#F4EFE6`), Cloud cards (`#FFFDF8`), Ink (`#141414`), Butter (`#F6D86B`), Moss (`#2F5D3A`), and single Vermilion accent (`#FF4F2B`), paired with Light/Dark theme support.

---

## Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/IshaPrajapati/Poppin-The-Survey-Studio.git
cd Poppin-The-Survey-Studio

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Run checks & production build
npx tsc --noEmit
npm run lint
npm run build
npm run preview
```

---

## Deploying to Vercel

[vercel.json](vercel.json) includes SPA catch-all rewrites (`/(.*) -> /index.html`) so deep links to `/app` work cleanly.

### Vercel CLI

```bash
npm i -g vercel
vercel --prod
```

### Vercel Git Integration

1. Push this repository to GitHub (`main`).
2. Import `IshaPrajapati/Poppin-The-Survey-Studio` at [vercel.com/new](https://vercel.com/new).
3. Keep the detected **Vite** preset (`Build Command`: `npm run build`, `Output Directory`: `dist`) and click **Deploy**.

---

## Keyboard Shortcuts

| Shortcut                                 | Action                                    |
| ---------------------------------------- | ----------------------------------------- |
| `Ctrl+K` / `⌘K` (or `/` on landing page) | Open Quick Navigation / Command Palette   |
| `Ctrl+Z` / `⌘Z`                          | Undo last builder change (up to 40 steps) |
| `Ctrl+Shift+Z` / `⌘Shift+Z`              | Redo builder change                       |

---

## Known Limitations

- **Browser Storage Quota**: Uploaded PNG/JPG/GIF/SVG and Lottie JSON assets persist locally as base64 data URLs in `localStorage` (~5–10 MB browser cap).
- **Simulated Redirects**: External URL redirects and `"Next survey"` trigger safe preview notifications inside the studio instead of navigating away mid-design.
- **Client-Side Persistence**: Campaigns and report logs persist locally in your browser without a remote database; use JSON Export/Import to share or back up campaigns across machines.

---

## Author & Contact

Built by **Isha Prajapati**

- **GitHub**: [github.com/IshaPrajapati](https://github.com/IshaPrajapati)
- **LinkedIn**: [linkedin.com/in/isha-prajapati-370254299](https://www.linkedin.com/in/isha-prajapati-370254299/)
- **Email**: [ishapr1210@gmail.com](mailto:ishapr1210@gmail.com)
