# Forma — Avatar Studio

A modern, responsive avatar generator built with React and Vite. Pick from 20 curated portrait and illustrated styles, customize seeds, backgrounds, and shapes, save your favorites locally, and grab ready-to-use API endpoints or code snippets.

---

## Features

- **Avatar Generator (`#generator`)**
  - **20 Styles** across **Illustrated** (18 DiceBear styles) and **Photos** (2 Pravatar portrait collections) with category filter tabs.
  - **Custom Seed & Randomizer**: Enter any name, username, or text for deterministic avatars, or press `R` (outside text inputs) / click **Make another** to roll a new look.
  - **DiceBear Customizer**: Customize background color (preset swatches + custom color picker), corner radius (`Square`, `Soft`, `Squircle`, `Circle`), and horizontal flip.
  - **Export Options**: Choose pixel dimensions (`128px` – `1000px`) and formats (`SVG`, `PNG`, `JPG`, `WebP`, `AVIF` for illustrations; `JPG` up to `1000px` for portrait photos).
  - **Recent History Strip**: Step back through the last 6 generated avatars in your current session.
  - **Quick Actions**: Large preview modal, one-click URL copy, `<img>` embed copy, direct file download, and Web Share API support.

- **Saved Collection (`#saved`)**
  - Dedicated gallery storing up to **24 avatars** in `localStorage` (`forma-avatar-favorites`).
  - Search by style, seed, or format, and filter by **All**, **Illustrated**, or **Photos**.
  - Load any saved avatar back into the generator, copy its URL, download it, or remove it.
  - **Export / Import JSON** backups and two-step **Clear all** protection.

- **Developer API Quickstart (`#api`)**
  - Live endpoint preview synced with your active studio selection.
  - Copy-ready code snippets for **HTML**, **React**, **JavaScript (`fetch`)**, and **cURL**.
  - Clickable **Style Directory** to copy any DiceBear style slug.

---

## Project Flow

```text
Hash Router (#generator | #saved | #api) in src/App.jsx
   │
   ├──► #generator (GeneratorPage.jsx)
   │       ├─ Select style / filter category
   │       ├─ Customize seed, backdrop, radius, flip, size, format
   │       ├─ Build URL via createAvatarUrl() -> DiceBear / Pravatar
   │       ├─ Push to session history (max 6)
   │       └─ Save to favorites (localStorage) / Download / Share / Preview
   │
   ├──► #saved (SavedPage.jsx)
   │       ├─ Search & filter persisted favorites (max 24)
   │       ├─ Export or Import JSON collection
   │       └─ Load saved avatar back into #generator
   │
   └──► #api (ApiPage.jsx)
           ├─ Reflects active avatar URL & parameters
           ├─ Generates HTML / React / Fetch / cURL snippets
           └─ Lists all DiceBear style slugs for quick copy
```

---

## Project Structure

```text
forma-avatar/
├── public/
│   └── avt.png                 # Fallback avatar image
├── src/
│   ├── components/
│   │   ├── Footer.jsx          # Site footer with page links
│   │   ├── Header.jsx          # Sticky responsive nav with saved badge
│   │   └── PreviewModal.jsx    # Lightbox modal for large avatar preview
│   ├── data/
│   │   └── avatarConfig.js     # Styles, presets, URL builder, validation & download helpers
│   ├── pages/
│   │   ├── ApiPage.jsx         # Developer API docs, snippets & style slugs
│   │   ├── GeneratorPage.jsx   # Main avatar studio & customizer
│   │   └── SavedPage.jsx       # Dedicated saved avatars manager
│   ├── App.css                 # App & responsive layout styles
│   ├── App.jsx                 # Root state, hash routing & localStorage sync
│   ├── index.css               # Base styles & Tailwind import
│   └── main.jsx                # React entry point
├── eslint.config.js            # ESLint 9 configuration
├── index.html                  # HTML shell
├── package.json                # Dependencies & scripts
└── vite.config.js              # Vite + SWC + Tailwind CSS config
```

---

## Tech Stack

- **Framework:** React 19 (`react`, `react-dom`)
- **Build Tool:** Vite 7 (`@vitejs/plugin-react-swc`)
- **Styling:** Tailwind CSS 4 (`@tailwindcss/vite`) + custom CSS
- **Icons & Notifications:** RemixIcon (`remixicon`), React Toastify (`react-toastify`)
- **Linting:** ESLint 9 (`eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)

---

## Repository Setup

### Prerequisites

- **Node.js** `18+` (recommended `20+`)
- **npm** (comes with Node.js)

### Local Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd forma-avatar
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   Open the local URL printed in your terminal (typically `http://localhost:5173`).

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite development server with Hot Module Replacement (HMR) |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview the production `dist/` build locally |
| `npm run lint` | Run ESLint across all project files |

---

## External APIs

- **Illustrated Avatars:** [DiceBear HTTP API](https://www.dicebear.com/integrations/http-api/) (`https://api.dicebear.com/11.x/{style}/{format}`)
- **Portrait Photos:** [Pravatar](https://pravatar.cc/) (`https://i.pravatar.cc/{size}?img={id}`)

> Both APIs are third-party public services and require no API key. Review their usage terms before deploying to high-traffic production environments.
