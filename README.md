# Portfolio Frontend

Personal introduction website for Abimanyu Bhamakerti — built with React, TypeScript, Vite, and Tailwind CSS.

## Tech Stack

- **React 18** + **TypeScript**
- **Vite 4** (dev server & bundler)
- **Tailwind CSS** (styling)
- **React Icons**

## Requirements

- Node.js >= 18 (or Node 16 with Vite 4)
- npm >= 8

## Getting Started

```bash
npm install
npm run dev
```

Runs on **http://localhost:5173** by default.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview production build locally |

## Project Structure

```
src/
├── components/
│   ├── Navbar.tsx         # Sticky nav, menu button on small screens
│   ├── Hero.tsx           # Name, intro, CV link
│   ├── CareerTimeline.tsx # Chart of every role, drawn from the experience data
│   ├── Experience.tsx     # Roles in detail
│   ├── Portfolio.tsx      # Project list
│   ├── Skills.tsx         # Skills by area and level
│   ├── Education.tsx      # Degrees + languages
│   ├── Contact.tsx        # Email, phone, GitHub
│   └── Footer.tsx
├── data/
│   └── portfolio.ts       # All content (CV data, projects, skills)
└── index.css              # Global styles, animations, CSS variables
public/
└── cv/
    └── CV_Abimanyu_Bhamakerti_2026.pdf
```

## Updating Content

All site content is centralized in [`src/data/portfolio.ts`](src/data/portfolio.ts). Edit that file to:

- Update personal info, email, phone, location
- Add or remove portfolio projects
- Add new skills or change proficiency levels
- Update work experience entries

## Production Build

```bash
npm run build
```

Output goes to `dist/`. Copy it to the backend's static serving path or deploy to any static host (Vercel, Netlify, Cloudflare Pages, etc.).

## API Proxy

In development, requests to `/api/*` are proxied to the Go backend at `http://localhost:8080`. Configured in `vite.config.ts`.
