# Survey Studio — Simplified Survey Campaign Builder

A modern, split-screen in-app survey campaign builder built with React 19, TypeScript, Tailwind CSS, Zustand + Immer, Framer Motion, and Lottie. Configure multi-page survey content, conditional branching logic, and granular visual styling on the left while watching an interactive mobile preview update instantaneously on the right.

## Deployment Link

> **Live Demo:** `[Deployment URL Placeholder — e.g. https://survey-studio.vercel.app]`

## Screenshots & Demo Placeholders

| Split-Screen Builder (Dark Mode) | Styling Presets & Mobile Preview |
| --- | --- |
| `![Builder Dark Mode](./docs/screenshot-builder-dark.png)` | `![Styling & Preview](./docs/screenshot-styling-preview.png)` |

| Conditional Logic & Flow | Thank You Page with Lottie & Confetti |
| --- | --- |
| `![Conditional Logic](./docs/screenshot-logic.png)` | `![Thank You Preview](./docs/screenshot-thankyou.png)` |

---

## Features Checklist

- **Split-Screen Live Builder**
  - ~60% left configuration panel (**Content** & **Styling** tabs) and ~40% sticky **Live Mobile Preview** (`390×844` logical viewport scaled cleanly).
  - Instant live updates with zero Save button or refresh required, plus automatic `localStorage` persistence (`Saved just now`).
  - Dark-first glassmorphism UI with a Light mode toggle, animated mesh-gradient backdrop, and responsive mobile preview drawer below `1024px`.
- **Content Configuration**
  - **Introduction Page**: Page count stepper (`1–20`, clamped), dynamic question creation/removal preserving remaining question data, confirmation prompt when removing edited questions, and animated live question chips.
  - **Question Pages**: Title, subtitle/description, dynamic answer options (minimum 2 enforced in both UI and store, auto-focus on add, animated delete, drag-to-reorder), Additional Comments toggle, Conditional Logic builder (`If answer is [option] → Go to Question N / Go to Thank You / End survey`), and custom Submit button text.
  - **Thank You Page**: Enable/disable toggle, drag-and-drop media upload supporting PNG, JPG, JPEG, GIF, and Lottie `.json` (validated up to 5 MB), Title, Subtitle, CTA text, and Redirect actions (`Close survey`, `Redirect to URL` with URL validation, `Restart survey`, `Next survey (mock)`).
- **Styling Configuration**
  - Search/filter bar across all 10 styling sections, per-section **Reset** buttons, global **Reset all**, and 4 one-click presets (**Minimal**, **Neon Night**, **Sunset**, **Corporate**).
  - **Appearance**: Card background, 4-corner radius with link-all lock, display delay (`0–15s`) with countdown chip & Replay, backdrop color & opacity (`0–100%`).
  - **Typography & Content**: Reusable `TextStyling` for Question Title, Question Subtitle, Thank You Title, and Thank You Subtitle (12 Google Fonts + System UI, size, weight, Bold/Italic/Underline, alignment, 4-side margins).
  - **Options & Comments**: Visual layout cards (`Radio Style`, `Checkbox Style`, `Filled Option`, `Alternative` 2-column pill grid), height, bullet spacing, option spacing, corner radius, and reusable `OptionStateStyling` for Selected, Unselected, and Comment boxes.
  - **Buttons & Close Icon**: Reusable `ButtonStyling` (full-width toggle, colors, font, dimensions, border, per-corner radius, alignment, margins) for CTA & Thank You buttons; `CrossButtonStyling` with 6 predefined SVG styles, custom SVG/PNG upload, colors, size, and margins.
- **Extras & Competition Enhancements**
  - **Survey Reports & Previous Campaigns Archive** (`Reports` tab): Dedicated analytics view recording real preview submissions alongside previous archived surveys (`Onboarding Flow v2.4`, `Checkout Exit Pulse`, `Feature Discovery Q3`), complete with KPI cards, per-question option distribution bars, device breakdown, searchable comments feed, CSV export, response simulation, and one-click **Open in builder** to iterate on any past survey.
  - **Cursor Hover & Performance Optimization**: GPU-accelerated cursor-tracked `HoverSurface` sheen and micro-lift interactions, lazy-loaded `ReportsPage`, `StylingTab`, modals, and `LazyLottie`, plus Vite `codeSplitting` vendor chunks for fast initial loading.
  - **React Bits Integration** (`components.json` `@react-bits` registry + `src/components/reactbits/`): `SpotlightCard` proofing stage, `RubberSegment` draggable device-scale control, `CountUp` animated roll counters, `ClickSpark` micro-feedback on preview CTAs, and `Magnet` Replay button.
  - **Branching Flow Map** (`Flow map`): Interactive campaign graph displaying every question, option rule, and completion endpoint with click-to-jump preview sync.
  - **Live Embed & SDK Code Generator** (`Embed`): Generates copy-ready React TSX, HTML/JS SDK mount snippet, and JSON config in real time.
  - **Command Palette (`Ctrl+K` / `⌘K`)**: Keyboard launcher to jump screens, switch tabs, apply presets, or toggle themes.
  - **Live Session Telemetry Strip**: Displays live answered count, evaluated next logic branch (`Rule → Thank you` / `Next → Q2`), and delay readout beneath the device frame.
  - Undo / Redo (`Ctrl+Z` / `Ctrl+Shift+Z`) history stack.
  - Full Campaign Export JSON & Import JSON.
  - Editing sync (focusing a question or Thank You section jumps the preview to that screen).
  - Confetti burst on Thank You screen (respects `prefers-reduced-motion`).

---

## Setup Instructions

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Type-check, lint, and build for production
npx tsc --noEmit
npm run lint
npm run build
```

---

## Tech Stack

- **Framework**: React 19 + TypeScript (strict mode) + Vite
- **Styling (Builder UI)**: Tailwind CSS v4
- **Styling (Live Preview)**: User-driven inline `CSSProperties` derived via `useMemo`
- **State Management**: Zustand + `immer` + `persist` (`localStorage`)
- **Animations**: Framer Motion (`AnimatePresence`, `layoutId`, `MotionConfig reducedMotion="user"`) + `canvas-confetti`
- **Media & Icons**: `lottie-react`, `lucide-react`, `react-colorful`
- **Utilities**: `nanoid`, `clsx`
- **Quality**: ESLint + TypeScript ESLint (`no-explicit-any: error`) + Prettier

---

## Folder Structure

```text
src/
  main.tsx
  App.tsx
  index.css
  types/
    survey.ts              # All TypeScript interfaces & store types
  store/
    useSurveyStore.ts      # Zustand + Immer + Persist store + undo/redo history
    useToastStore.ts       # Lightweight toast notification store
    defaults.ts            # Default campaign factory, fonts, and 4 theme presets
  utils/
    styleHelpers.ts        # Config -> CSSProperties mappers & deep-path helper
    fileHelpers.ts         # Media/icon validation, base64 read, Lottie parser
    logic.ts               # Conditional branching next-screen resolver
  components/
    layout/
      AppShell.tsx
      Header.tsx
      TabSwitcher.tsx
    ui/                    # Reusable, dumb form controls
      Section.tsx
      TextField.tsx
      TextAreaField.tsx
      NumberField.tsx
      SliderField.tsx
      ColorField.tsx
      SelectField.tsx
      ToggleSwitch.tsx
      SegmentedControl.tsx
      ToggleButtonGroup.tsx
      FileUpload.tsx
      FourSideInput.tsx
      FontFamilySelect.tsx
      ToastContainer.tsx
    content/
      ContentTab.tsx
      IntroductionSection.tsx
      QuestionEditor.tsx
      OptionsEditor.tsx
      LogicEditor.tsx
      ThankYouEditor.tsx
    styling/
      StylingTab.tsx
      AppearanceStyling.tsx
      TextStyling.tsx      # Reused for Question & Thank You titles/subtitles
      OptionListStyling.tsx
      OptionStateStyling.tsx # Reused for Selected, Unselected, and Comment boxes
      CommentStyling.tsx
      ButtonStyling.tsx    # Reused for CTA & Thank You buttons
      CrossButtonStyling.tsx
      ThankYouStyling.tsx
      ImageStyling.tsx
    preview/
      PhoneFrame.tsx
      SurveyPreview.tsx
      PreviewBackdrop.tsx
      QuestionScreen.tsx
      OptionItem.tsx
      CommentBox.tsx
      CrossButton.tsx
      ThankYouScreen.tsx
      PreviewControls.tsx
```

---

## Architecture & Design Decisions

1. **Single Zustand Store with Immer & History**:
   - All campaign state lives in `useSurveyStore` (`introduction`, `questions`, `thankYou`, `styling`, plus `ui`).
   - Every content/styling mutation snapshots the previous config into `past` (capped at 40 entries) for instant Undo/Redo without bloating `localStorage` (`partialize` excludes `past`/`future`).
   - Styling updates use a unified `updateStyling(path, value)` action backed by `setByPath`, keeping styling components DRY and declarative.
2. **Data-Driven Reusable Styling Components**:
   - `TextStyling` is reused 4 times (`questionTitle`, `questionSubtitle`, `thankYou.title`, `thankYou.subtitle`).
   - `OptionStateStyling` is reused 3 times (`selectedOption`, `unselectedOption`, `comment`).
   - `ButtonStyling` is reused 2 times (`cta`, `thankYou.button`).
3. **Conditional Logic Engine (`src/utils/logic.ts`)**:
   - Rules are evaluated in order against the currently selected option ID(s) when the user clicks the question's Submit button.
   - Self-targeting rules are disallowed, and deleting an option automatically purges orphaned logic rules.
   - In `Checkbox Style` (multi-select), the first matching rule in rule order takes precedence; if none match, the preview advances sequentially or transitions to Thank You / Ended.
4. **Lottie & Media Validation (`src/utils/fileHelpers.ts`)**:
   - Thank You media is capped at 5 MB and validated by both extension and MIME type.
   - `.json` files are parsed and verified to include Lottie animation metadata (`v` string, `layers` array, `fr` number) before storing as a base64 data URL so uploads survive page reloads cleanly.
5. **Display Delay & Preview Simulation**:
   - When `delaySeconds > 0`, clicking **Replay** triggers a live countdown chip (`Appears in Ns...`) inside the phone frame before presenting the survey card.
   - Redirect actions (`URL`, `Close`, `Restart`, `Next survey`) simulate real SDK behavior safely inside the preview via toast notifications and optional user-confirmed tab opening.

---

## Deploying to Vercel

`vercel.json` is pre-configured for Vite SPA routing.

### Option A: Vercel CLI
```bash
npm i -g vercel
vercel --prod
```

### Option B: Vercel Git Integration
1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Keep the detected **Vite** preset (`Build Command`: `npm run build`, `Output Directory`: `dist`).
4. Click **Deploy**.

---

## Known Limitations

- **Local Storage Quota**: Uploaded images/GIFs/Lottie JSONs are persisted as base64 data URLs in `localStorage` (browser limit ~5–10 MB total). Very large media files near 5 MB may exceed `localStorage` quota across multiple edits if not cleared.
- **Mock Host App & Redirects**: External URL redirects and "Next survey" actions are simulated via toast notifications for safety inside the builder preview.
- **Single-Campaign Scope**: Export/Import JSON supports saving and switching campaigns locally without a remote backend database.
