# Poppin — The Survey Studio

**Design in-app survey popups while you watch.**

Poppin is a visual, no-code survey campaign builder built for product managers, growth teams, and founders who care about how their in-app prompts actually look and feel. Instead of guessing inside multi-step forms and hitting "Save" to preview changes, Poppin gives you an interactive mobile preview right on screen—updating on every keystroke, color pick, slider drag, and branching rule.

**Live Site (Landing → Builder):** [poppin-the-survey-studio.vercel.app](https://poppin-the-survey-studio.vercel.app)  
**Builder Studio Direct:** [poppin-the-survey-studio.vercel.app/app](https://poppin-the-survey-studio.vercel.app/app)  
**Repository:** [github.com/IshaPrajapati/Poppin-The-Survey-Studio](https://github.com/IshaPrajapati/Poppin-The-Survey-Studio)  
**Built by:** [Isha Prajapati](https://github.com/IshaPrajapati) · [LinkedIn](https://www.linkedin.com/in/isha-prajapati-370254299/) · `ishaprajapati207@gmail.com`

---

## What Makes Poppin Unique?

- **Try the Real Product on the Landing Page (`/`)**: Most sites show fake screenshots on their homepage. Poppin embeds its **actual live phone preview** right inside the Hero—tweak accent colors, round the card corners, switch option layouts, test popup delay timers, or hit **Randomize**, and when you click **Open the builder**, your exact design carries straight into the editor.
- **No Save Button, Zero Guesswork (`/app`)**: Every text edit, branching condition, font tweak, and spacing change updates the `390×844` mobile frame instantaneously and autosaves locally in your browser with a 40-step Undo/Redo history.
- **Editorial Paper Aesthetic (Not Another Generic Dark SaaS UI)**: Crafted around a warm off-white Paper (`#F4EFE6`), high-contrast Ink (`#141414`), Cloud cards (`#FFFDF8`), Butter highlights (`#F6D86B`), and a single Vermilion (`#FF4F2B`) accent—defaulting to a classic, readable Light mode with a smooth Dark mode switch whenever you want it.
- **Complete End-to-End Campaign Lifecycle**: Go from initial copy and conditional routing to Lottie celebration screens, interactive flow visualization, response reports with CSV export, and ready-to-paste React TSX / JS embed snippets in one fast workspace.
- **Thoughtful Cursor Feel & Fast Loading**: Subtle monochrome background dots respond gently to cursor movement, interactive cards and the phone bezel react cleanly on hover, and non-critical fonts and routes load lazily so both `/` and `/app` feel snappy.

---

## Table of Contents

1. [How It Works (Start to End)](#how-it-works-start-to-end)
2. [Landing Showcase (`/`)](#landing-showcase-)
3. [Builder Workspace (`/app`)](#builder-workspace-app)
4. [Reports & Past Surveys Archive](#reports--past-surveys-archive)
5. [Power Tools for Builders & Developers](#power-tools-for-builders--developers)
6. [Tech Stack](#tech-stack)
7. [Project Structure](#project-structure)
8. [Keyboard Shortcuts](#keyboard-shortcuts)
9. [Running Locally](#running-locally)
10. [Deploying to Vercel](#deploying-to-vercel)
11. [Author & Contact](#author--contact)

---

## How It Works (Start to End)

1. **Explore & Test Live (`/`)**: Play with the interactive phone in the Hero—change accent colors (`Vermilion`, `Moss`, `Ink`, `Cobalt`), drag the corner radius slider, flip between 4 option layouts, test popup delay timers, or click presets below to watch the survey restyle in real time.
2. **Launch the Studio (`/app`)**: Click **Open the builder**. Your live Hero customizations load automatically into the split-screen workspace.
3. **Write Content & Branching Rules**: Set how many questions your campaign needs (`1–20`), craft options, enable optional comment boxes, set smart jump rules (_"If user picks Option A → go to Thank You"_), and upload an image, GIF, or Lottie animation for the completion screen.
4. **Fine-Tune Every Pixel**: Open the **Styling** tab to adjust per-corner card radii, 12 Google Fonts, selected/unselected card styles, custom close buttons, and button sizing—or apply a one-click preset (**Minimal**, **Neon Night**, **Sunset**, **Corporate**).
5. **Inspect, Test & Export**: Preview your flow inside the simulated phone host app, review submission analytics in **Reports**, inspect paths in the **Flow Map**, and copy React TSX, JavaScript SDK, or JSON output to ship in your own product.

---

## Landing Showcase (`/`)

The homepage introduces Poppin while letting visitors use the product immediately:

- **Sticky Navigation Bar**: Quick access to **Preview**, **How it works**, and **Features**, plus a scroll progress bar, Command/Quick Nav launcher (`/` or `Ctrl+K`), Light/Dark toggle, and a direct button to `/app`.
- **Interactive Hero & Live Controls**: Pairs an animated display headline with Live Controls (`Accent`, `Corner radius`, `Option layout`, `Display delay`, expandable `Backdrop opacity` & `Title font family`, `Replay`, `Randomize`, `Reset`, and `Copy JSON`) controlling the phone right beside it.
- **Workflow Stack (`How it works`)**: Three sticky visual cards breaking down **Content**, **Styling**, and **Preview**.
- **Interactive Feature Grid (`Features`)**: Hands-on mini demos for adding/removing answer options, switching branching logic targets, previewing per-corner radius morphing, and testing close buttons + Thank You media modes.
- **One-Click Presets Gallery**: Preview cards for **Minimal**, **Neon Night**, **Sunset**, and **Corporate**—clicking any card applies that look straight to the Hero phone.
- **FAQ & Contact Us Footer**: Clear answers to common questions alongside a quick Contact Us form and direct links (`Email`, `LinkedIn`, `GitHub`).

---

## Builder Workspace (`/app`)

A clean split-screen workspace (`~60%` editor controls on the left, sticky live mobile phone preview on the right, with a slide-out preview drawer on tablets and phones):

### Content Tab

- **Campaign Length (`1–20` Pages)**: Add or trim questions dynamically with preserved existing data and a safety prompt before deleting edited screens.
- **Question Editor**: Customize question title, subtitle/description, optional **Additional Comments** input box, and Submit button copy.
- **Dynamic Options**: Add, edit, drag-to-reorder, and delete options (minimum of 2 options kept automatically for valid surveys).
- **Conditional Branching Logic**: Route respondents based on what they select—jump to any question, skip straight to the **Thank You** screen, or close the survey immediately. Broken/orphaned rules clean up automatically if options change.
- **Thank You Screen**: Toggle on/off, upload **PNG, JPG, JPEG, GIF, or Lottie `.json`** animations (up to 5 MB, validated cleanly and stored so reloads never lose media), and choose what happens after CTA click (`Close survey`, `Redirect to URL`, `Restart survey`, or `Next survey`).

### Styling Tab

- **Quick Search & Presets**: Filter across all **10 styling sections**, reset individual sections without losing the rest, reset globally, or switch presets anytime.
- **Appearance**: Surface color, independent 4-corner radius (`0–48px`) with link lock, popup display delay (`0–15s`) with live countdown badge, and backdrop tint/opacity (`0–100%`).
- **Full Typography**: Consistent controls for Question Title, Question Subtitle, Thank You Title, and Thank You Subtitle across **12 Google Fonts** + System UI, size, weight, Bold/Italic/Underline, text alignment, and 4-side margins.
- **4 Option Layouts**: Switch effortlessly between **Radio Style**, **Checkbox Style**, **Filled Cards**, and **Alternative** (2-column compact pill grid), plus height, spacing, and separate **Selected**, **Unselected**, and **Comment Box** styling.
- **Buttons & Close Icon**: Full styling for CTA & Thank You buttons (width, height, fill, border, per-corner radius, margins) and **7 close-button styles** (6 built-in SVG presets + custom SVG/PNG upload up to 2 MB).

### Live Phone Preview

- Realistic `390×844` mobile frame with status bar, Dynamic Island, light/dark host app backdrop toggle, device scale selector (`sm`, `md`, `lg`), interactive **Replay** (showing delay countdown), page indicator (`1 / N`), click-to-jump editor sync, real branching navigation, and celebratory confetti on completion (automatically disabled when `prefers-reduced-motion` is on).

---

## Reports & Past Surveys Archive

Open the **Reports** tab inside `/app` to analyze how surveys perform:

- **Live + Historical Data**: Records every survey response you submit inside the phone preview alongside 3 pre-populated previous campaigns (_Onboarding Flow v2.4_, _Checkout Exit Pulse_, _Feature Discovery Q3_).
- **Visual Insights**: KPI summary cards (total responses, completion rate, average time, comment share), horizontal option-breakdown bars per question, device split stats, and a searchable respondent feedback feed.
- **Simulate, Export & Re-Open**: Generate sample test responses, download clean **CSV** reports, or click **Open in builder** on any past survey to load and refine it right inside the editor.

---

## Power Tools for Builders & Developers

- **Flow Map**: Opens a visual branching diagram of your entire campaign—showing each question, option condition, and endpoint—so you can audit paths and click any node to jump straight to that screen.
- **Embed & SDK Snippet Generator**: Generates copy-ready **React TSX**, **HTML/JS mount code**, and formatted **JSON** matching your live design.
- **JSON Export & Import**: Save any campaign locally as `.json` and re-import it later to switch between projects.
- **Command Palette (`Ctrl+K` / `⌘K`)**: Jump across tabs and questions, toggle Light/Dark mode, apply presets, or launch modals from the keyboard.

---

## Tech Stack

- **Frontend**: React 19, TypeScript (strict mode), Vite 8, `react-router-dom`
- **Styling**: Tailwind CSS v4, CSS custom properties, derived inline styles (`useMemo`)
- **State & Persistence**: Zustand + Immer + `localStorage` autosave + 40-step Undo/Redo
- **Motion & Media**: `motion`, `lottie-react`, `canvas-confetti`, `lucide-react`, `react-colorful`
- **Code Quality**: ESLint, TypeScript ESLint, Prettier

---

## Project Structure

```text
public/
  favicon.svg, og-image.svg, robots.txt, sitemap.xml
  shots/                        # Workflow preview SVGs (content, styling, preview)
src/
  App.tsx                       # App router (/, /app, and * fallback)
  index.css                     # Light/Dark paper palette, typography, keyframes
  constants/brand.ts            # Brand name, tagline, author & contact links
  types/survey.ts               # Campaign, logic, styling & report schemas
  data/builderMetadata.ts       # Option layouts, close styles & builder metadata
  store/
    defaults.ts                 # Default campaign, font options & 4 presets
    reportSeeds.ts              # Sample archived survey reports
    useSurveyStore.ts           # Zustand + Immer store, undo/redo & responses
    useToastStore.ts            # Notification queue
  utils/
    configTransfer.ts           # Transfers hero config seamlessly into /app
    fileHelpers.ts              # Validates images, GIFs, SVGs & Lottie JSONs
    loadFonts.ts                # Defers extended Google Fonts until needed
    logic.ts                    # Evaluates answer-based branching rules
    prefetch.ts                 # Preloads /app during idle & CTA hover
    styleHelpers.ts             # Maps campaign styling config to CSSProperties
  pages/
    LandingPage.tsx             # Showcase homepage (/)
    BuilderPage.tsx             # Split-screen studio + Reports (/app)
    NotFoundPage.tsx            # Custom 404 screen
  components/
    landing/                    # Navbar, Hero, Live Controls, Marquee, Steps, Bento, Presets, FAQ, Footer, DotGrid
    layout/                     # AppShell, Header, TabSwitcher
    content/                    # Introduction stepper, Question, Options, Logic & Thank You editors
    styling/                    # Appearance, Text, OptionList, OptionState, Button & Cross styling panels
    preview/                    # PhoneFrame, SurveyPreview, QuestionScreen, ThankYouScreen, PreviewControls
    reports/                    # ReportsPage analytics & CSV export
    modals/                     # FlowMapModal, EmbedCodeModal, CommandPaletteModal
    ui/                         # Reusable inputs, sliders, color pickers, toggles & toasts
```

---

## Keyboard Shortcuts

| Shortcut                    | Where            | What It Does                  |
| --------------------------- | ---------------- | ----------------------------- |
| `/` or `Ctrl+K` / `⌘K`      | Landing (`/`)    | Open Quick Section Navigation |
| `Ctrl+K` / `⌘K`             | Builder (`/app`) | Open Builder Command Palette  |
| `Ctrl+Z` / `⌘Z`             | Builder (`/app`) | Undo last campaign edit       |
| `Ctrl+Shift+Z` / `⌘Shift+Z` | Builder (`/app`) | Redo campaign edit            |

---

## Running Locally

```bash
# 1. Clone the repository
git clone https://github.com/IshaPrajapati/Poppin-The-Survey-Studio.git
cd Poppin-The-Survey-Studio

# 2. Install dependencies
npm install

# 3. Start development server (http://localhost:5173)
npm run dev

# 4. Verify types, lint & production bundle
npx tsc --noEmit
npm run lint
npm run build
```

---

## Deploying to Vercel

This project includes [vercel.json](vercel.json) with SPA fallback routing (`/(.*)` → `/index.html`) so refreshing `/app` works cleanly in production.

```bash
npm i -g vercel
vercel --prod
```

Or connect **IshaPrajapati/Poppin-The-Survey-Studio** directly in [vercel.com/new](https://vercel.com/new) with the **Vite** framework preset (`npm run build`, output directory `dist`).

---

## Author & Contact

Designed and built by **Isha Prajapati**.

- **Live Site**: [poppin-the-survey-studio.vercel.app](https://poppin-the-survey-studio.vercel.app) (`/app` for Builder)
- **Repository**: [github.com/IshaPrajapati/Poppin-The-Survey-Studio](https://github.com/IshaPrajapati/Poppin-The-Survey-Studio)
- **GitHub**: [github.com/IshaPrajapati](https://github.com/IshaPrajapati)
- **LinkedIn**: [linkedin.com/in/isha-prajapati-370254299](https://www.linkedin.com/in/isha-prajapati-370254299/)
- **Email**: `ishaprajapati207@gmail.com` · `ishapr1210@gmail.com`
