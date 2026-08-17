# Falcon Corporation — React + Tailwind + Framer Motion

This is the "lively" version of your site: same content and branding, rebuilt in **React** with **Tailwind CSS** for styling and **Framer Motion** for animation (scroll-reveals, hover lifts, a marquee, animated glows, smooth accordion transitions).

## Run it in VS Code

1. Unzip this folder and open it in VS Code (**File → Open Folder**).
2. Open a terminal in VS Code (**Terminal → New Terminal**) and run:
   ```bash
   npm install
   npm run dev
   ```
3. Vite will print a local URL (usually `http://localhost:5173`) — open it in your browser. The page hot-reloads as you edit.

You'll need **Node.js** installed (v18+). If you don't have it, get it from [nodejs.org](https://nodejs.org).

## Project structure

```
index.html              ← HTML shell + Google Fonts
src/
  main.jsx              ← React entry point
  App.jsx                ← assembles all sections in order
  index.css              ← Tailwind + a couple of global styles
  components/
    Nav.jsx
    Hero.jsx              ← animated headline, glowing background, credentials plaque
    Sectors.jsx           ← scrolling "who we serve" marquee
    RequestConsole.jsx    ← the material request form (category chips, delivery toggle, mailto submit)
    WhyFalcon.jsx
    Guarantee.jsx         ← spinning seal badge
    Categories.jsx
    FinalCta.jsx
    Footer.jsx
tailwind.config.js       ← colors, fonts, the marquee animation
```

## Where to make common changes

**Colors** — edit `tailwind.config.js` under `theme.extend.colors`. Every component references these names (`accent`, `chrome1`, `panel`, etc.), so changing one value updates the whole site.

**Fonts** — Google Fonts are loaded in `index.html`. Font family names are mapped in `tailwind.config.js` under `theme.extend.fontFamily`.

**Layout / order of sections** — reorder or remove component tags in `src/App.jsx`.

**Animations** — each section uses Framer Motion (`motion.div`, `whileHover`, `whileInView`, etc.) directly in its component file. Look for the `Reveal.jsx` component — it's the reusable scroll-in-view wrapper used across sections; adjust its `transition` values to make things faster/slower.

**Contact details** — search for `rigwelladdison6@gmail.com`, `233249615833`, and `+233249615833` across `src/components/`.

## Build for deployment

```bash
npm run build
```
This outputs a static `dist/` folder you can deploy to Netlify, Vercel, GitHub Pages, or any static host.

## Note on the original HTML/CSS/JS version

Your original plain HTML/CSS/JS site (no build step required) still works fine on its own — this React version is a drop-in visual upgrade with the same content, contact links, and form logic, just with added motion and a component-based structure that's easier to extend.
