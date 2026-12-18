# Poppin — The Survey Studio

A visual, no-code studio for designing in-app survey popups with an instant live mobile preview. Author multi-question campaigns, configure answer-based branching, style every element from corner radii to typography, simulate real submissions in a phone frame, inspect survey analytics, and export production code or JSON—all in one fast web app.

**Repository:** [github.com/IshaPrajapati/Poppin-The-Survey-Studio](https://github.com/IshaPrajapati/Poppin-The-Survey-Studio)  
**Pages:** `/` (Showcase & Interactive Hero Studio) · `/app` (Split-Screen Builder & Reports Workspace)

---

## Why Poppin?

- **Try the Real Tool Immediately**: The landing page embeds the actual interactive phone preview—not a static mockup—so anyone can switch accents, adjust rounded corners, test layouts, and preview delays before opening the full studio.
- **No Save Button, Zero Guesswork**: Every change in text, logic, spacing, or color updates the phone popup live and autosaves locally in your browser with Undo/Redo support.
- **Editorial Craft Over Clutter**: Built with a warm paper palette, high-contrast typography, light and dark themes, and responsive mobile drawers instead of buried settings menus.
- **Complete Workflow in One Place**: Move smoothly from content authoring to styling, flow mapping, interactive preview testing, response analytics, and developer-ready export.

---

## Site Overview & Features

### 1. Landing Experience (`/`)

- **Interactive Hero & Live Controls**: Adjust accent colors, corner radius, 4 option layouts, display delay, backdrop opacity, and title font live next to the phone preview—plus **Randomize**, **Reset**, and **Copy JSON** actions. Clicking **Open the builder** carries your live hero style straight into `/app`.
- **Workflow Cards**: Three sticky overview cards walking through **Content**, **Styling**, and **Live Preview**.
- **Feature Showcase**: Interactive bento tiles where you can add/remove answer rows, test answer branching rules, morph corner radii, and switch Thank You media modes (**Lottie**, **GIF**, **Image**).
- **Theme Presets Gallery**: Preview and apply **Minimal**, **Midnight Ink**, **Warm Paper**, and **Corporate** themes directly to the hero phone.
- **FAQ, Quick Navigation & Contact Footer**: Expandable Q&A accordion, `/` / `⌘K` quick jump menu, Light/Dark theme switch, and a **Contact us** section with email copy, message form, LinkedIn, and GitHub links.

---

### 2. Survey Builder Workspace (`/app`)

A split-screen studio with the editor on the left and a sticky interactive phone preview on the right (plus a slide-over preview drawer on mobile screens).

#### Content Tab

- **Survey Pages (`1–20`)**: Add or remove survey questions dynamically while keeping existing answers intact.
- **Question Authoring**: Customize title, subtitle, submit button label, dynamic answer choices (minimum 2 options, drag-to-reorder), and an optional free-text comment box.
- **Answer-Based Branching Logic**: Route any answer option to jump to a specific question, skip to the Thank You screen, or close the survey immediately.
- **Thank You Screen**: Toggle on/off, upload **PNG, JPG, JPEG, GIF, or Lottie animations**, customize messaging and button text, and choose completion actions (`Close`, `Redirect URL`, `Restart`, or `Next survey`).

#### Styling Tab

- **One-Click Themes & Reset**: Switch between 4 built-in presets, filter across all 10 styling sections, reset individual groups, or reset the full campaign.
- **Appearance & Motion**: Background color, independent 4-corner radius with link lock, timed display delay (`0–15s`), and backdrop color/opacity.
- **Full Typography**: Style question titles, subtitles, and Thank You text across 12 fonts, weights, Bold/Italic/Underline, alignment, and margins.
- **Option Layouts & States**: Choose **Radio**, **Checkbox**, **Filled**, or **Alternative (2-column)** layouts and style selected, unselected, and comment states separately.
- **CTA & Close Buttons**: Customize button sizing, borders, corners, alignment, and choose from 6 SVG close-icon styles or upload your own custom icon.

#### Live Mobile Preview

- **Device Frame Controls**: Switch preview scale (`Small`, `Medium`, `Large`), toggle Light/Dark mock host app screens, replay timed entry delays, jump between screens, and celebrate Thank You completions with confetti.

#### Survey Reports & Utilities

- **Reports Tab**: View completion metrics, response counts, option breakdowns, device distribution, and searchable respondent comments across live preview submissions and pre-loaded sample campaigns—plus CSV export and one-click **Open in builder**.
- **Flow Map**: Visual map of questions, branching rules, and endpoints.
- **Embed & Export**: Copy ready-to-use **React**, **HTML/JS**, or **JSON** snippets, or export/import full campaign `.json` files.
- **Command Palette & Undo/Redo**: Jump screens or switch modes via `Ctrl+K` / `⌘K` and undo/redo up to 40 steps.

---

## How It Works

1. **Test on the Home Page**: Adjust colors, radius, and layouts in the Hero **Live Controls** to watch the phone popup react immediately.
2. **Build Your Questions**: Open `/app`, set your number of pages, write questions, and connect answer-based logic.
3. **Style to Match Your App**: Customize fonts, corners, close icons, backdrop dimmers, and Thank You media.
4. **Preview & Review**: Step through the survey inside the mobile frame and inspect results in the **Reports** tab.
5. **Export & Ship**: Copy your **Embed** snippet or download campaign JSON for production.

---

## Tech Stack (High-Level)

- **Frontend**: React, TypeScript, Vite, React Router
- **Styling & UI**: Tailwind CSS, custom Light/Dark design tokens
- **State & Storage**: Zustand with automatic browser persistence & Undo/Redo history
- **Motion & Media**: Motion (Framer Motion), Lottie animations, Canvas Confetti, Lucide icons

---

## Project Structure (Overview)

```text
Poppin-The-Survey-Studio/
├── public/                 # Static icons, Open Graph image, and step preview illustrations
├── src/
│   ├── pages/              # Route views: Landing (/), Builder (/app), and 404
│   ├── components/
│   │   ├── landing/        # Landing page sections, interactive dot canvas, navbar & footer
│   │   ├── layout/         # Builder shell, header, and tab switcher
│   │   ├── content/        # Question, option, logic, and Thank You editors
│   │   ├── styling/        # Theme & visual styling control panels
│   │   ├── preview/        # Live mobile phone frame and interactive survey screens
│   │   ├── reports/        # Survey analytics and historical campaigns view
│   │   ├── modals/         # Flow Map, Embed Code, and Command Palette modals
│   │   └── ui/             # Shared form controls, color pickers, uploads, and toasts
│   ├── store/              # Campaign state, presets, and seed analytics
│   ├── types/              # TypeScript interfaces
│   └── utils/              # Logic evaluation, file validation, and export helpers
└── vercel.json             # SPA routing config for deployment
```

---

## Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/IshaPrajapati/Poppin-The-Survey-Studio.git
cd Poppin-The-Survey-Studio

# 2. Install dependencies
npm install

# 3. Run local development server
npm run dev

# 4. Build for production
npm run build
```

---

## Deploying to Vercel

[vercel.json](vercel.json) is pre-configured for SPA routing so `/app` links load directly without 404 errors.

1. Push the repository to GitHub (`main`).
2. Import **Poppin-The-Survey-Studio** at [vercel.com/new](https://vercel.com/new) using the **Vite** preset (`npm run build`, output `dist`).
3. Click **Deploy**.

---

## Keyboard Shortcuts

| Shortcut                    | Where            | Action                |
| --------------------------- | ---------------- | --------------------- |
| `/` or `Ctrl+K` / `⌘K`      | Landing (`/`)    | Open Quick Navigation |
| `Ctrl+K` / `⌘K`             | Builder (`/app`) | Open Command Palette  |
| `Ctrl+Z` / `⌘Z`             | Builder (`/app`) | Undo change           |
| `Ctrl+Shift+Z` / `⌘Shift+Z` | Builder (`/app`) | Redo change           |

---

## Author & Contact

Built by **Isha Prajapati**

- **GitHub**: [github.com/IshaPrajapati/Poppin-The-Survey-Studio](https://github.com/IshaPrajapati/Poppin-The-Survey-Studio)
- **LinkedIn**: [linkedin.com/in/isha-prajapati-370254299](https://www.linkedin.com/in/isha-prajapati-370254299/)
- **Email**: [ishapr1210@gmail.com](mailto:ishapr1210@gmail.com)
