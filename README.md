# FossilUI

![FossilUI logo](./public/Rex.svg)

> Free templates and micro-animated components for modern developers.

FossilUI is a developer-first platform for cloning page templates and installing animated React components. Templates ship with a live deployment, browseable source, and a public GitHub repo. Components ship on npm as `@fossilui/react` (and standalone family packages) — no sign-up, no paywall.

## What's inside

This repository contains:

- **The FossilUI platform** (this folder) — a React + Vite + Tailwind app that powers the template catalog, component docs, live configurators, and code viewer.
- **[@fossilui/react](./packages/fossil-ui)** (npm **0.11.0**) — animated components: buttons, cards, modals, inputs, navbars, heroes, alerts, toasts, tabs, accordions, dropdowns, selects, tooltips, toggles, status (badge / progress / skeleton), quiet (divider / tag / avatar / breadcrumb / pagination / empty), overlays (popover / context menu / popconfirm / hover card), and motion display (segmented / steps / timeline / statistic / carousel / marquee). Import the full library or install a standalone family (`@fossilui/buttons`, `@fossilui/popover`, `@fossilui/segmented`, and the rest under `packages/`).
- **Standalone templates** — each is a self-contained React + Vite + Tailwind project with its own `package.json` and deployment.

```
fossilUI/
├── src/                      # FossilUI platform source
├── atelier_09/               # Boutique studio portfolio
├── eleven/                   # Eleven CRM dashboard
├── evently/                  # Events & ticketing landing
├── glimpse/                  # Photography / visual story
├── iron_volt/                # Gym and performance coaching site
├── nebula/                   # AI / DevTool SaaS
├── northbound_labs/          # Research lab marketing site
├── norwin_ai/                # AI product marketing
└── olea/                     # Premium e-commerce
```

## Tech stack

| Concern               | Choice                                 |
| --------------------- | -------------------------------------- |
| Framework             | React 19 + Vite 8                      |
| Styling               | Tailwind CSS v4                        |
| Animation             | Framer Motion + GSAP ScrollTrigger     |
| Smooth scrolling      | Lenis                                  |
| 3D hero backdrop      | Three.js (lightweight, no Spline dep)  |
| Code viewer           | CodeMirror 6 (`@uiw/react-codemirror`) |
| Routing               | React Router v7                        |
| Icons                 | Lucide + inline brand icons            |

## Routes

| Path                   | Page                                                  |
| ---------------------- | ----------------------------------------------------- |
| `/`                    | Home — templates + components, featured families      |
| `/templates`           | Templates grid (search + category filter)             |
| `/templates/:slug`     | Detail — live preview + CodeMirror file viewer        |
| `/components`          | Component library index (all families)                |
| `/components/*`        | Family docs — variants, configurator, API             |
| `/code`                | Alias to `/templates`                                 |
| `/docs`                | Quick start for templates + components, FAQ           |
| `/contact`             | Contact form                                          |

## Local development

```bash
npm install
npm run dev          # http://localhost:5173
npm run build
npm run preview
```

The platform reads each template's source via `import.meta.glob` (lazy, raw text) so the file viewer always reflects what's on disk.

## License

MIT — use freely in commercial or personal projects.
