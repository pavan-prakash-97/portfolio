# Pavan Kumar P — Portfolio

React + Vite + TypeScript · Tailwind CSS v4 · React Three Fiber · Framer Motion

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build → dist/
npm run preview   # serve the production build
```

## Where things live

| Path | What |
| --- | --- |
| `src/data/portfolioData.ts` | **All content** — profile, links, metrics, services, projects, repos, experience, education, tech stack. Edit here only. |
| `tailwind.config.ts` | Palette (`crimson` #B8201B, `jet` #050202, `paper` #FFFFFF, `peach` #FCE1D6, `rose` #C75852), fonts. Loaded via `@config` in `src/index.css`. |
| `src/index.css` | Base styles + shared classes (`.glass`, `.pill-dark`, `.eyebrow`, `.chip`, `.display`). |
| `src/components/three/HeroScene.tsx` | 3D scene: floating shards, dust, pointer parallax. Lazy-loaded. |
| `src/components/*.tsx` | One file per section (Navbar, Hero, Metrics, Services, Projects, Experience, TechStack, Contact, ContactModal). |
| `src/assets/portrait-head.webp` | Transparent head-and-shoulders portrait used in the minimal hero. |
| `src/assets/portrait-hero.webp` | Transparent full-body portrait used with the 3D scene in the Contact section. |
| `src/components/PortraitStage.tsx` | Full-body portrait + floating 3D elements + glass badges (rendered in Contact). |
| `public/Resume-Pavan-Kumar-P.pdf` | File served by the "Download resume" button. |

## How the 3D depth works

The portrait is a normal `<img>`. The WebGL canvas sits on top of it and draws an invisible,
depth-only copy of the same cut-out, so any 3D shape passing *behind* the figure is hidden and
anything in front stays visible. PortraitStage.tsx measures the image and passes its box to the scene,
so the two stay aligned at every screen size.

Performance: three.js is code-split, the render loop pauses when the stage scrolls out of view, the scene only mounts as the Contact section approaches,
DPR is capped and drops automatically on slow devices, and `prefers-reduced-motion` stops the animation.
