# For Arianha ♡ — New Year & Five Months Digital Love Letter

A romantic, interactive, mobile-first website created for **Arianha** to celebrate five months together and welcome the New Year across the distance.

Built with **React + Vite** and pure **Vanilla CSS**, with zero unnecessary backend or database dependencies so it is fast, easy to customize, and free to deploy on **GitHub Pages** or **Vercel**.

## What's Inside

1. **Opening Mail Surprise** — An interactive 3D sealed burgundy envelope with an embossed heart wax seal. Clicking the seal or *"Open your little surprise ♡"* breaks the seal, lifts the flap open, slides the cream love letter out with rising hearts and sparkles, and seamlessly reveals the main page.
2. **My New Year's Message** — A heartfelt digital love letter styled on warm cream stationery with a subtle ruled-paper texture, handwritten accents, and a minimal LDR two-hearts horizon motif.
3. **Five Months of Us ♡** — An alternating romantic timeline celebrating each of the first five months together.
4. **A Little Something Just for You** — An interactive button (*"Click if you need a reminder that I love you ♡"*) with a non-repeating shuffle deck of 16 sweet reminders and floating heart bursts.
5. **My Promise to You This Year ♡** — Interactive vow cards where Arianha can tap each promise to keep its little star glowing (saved gently in the browser).
6. **Final Surprise** — A dreamy midnight sky ending with a subtle starlight wish trigger and replay button so she can reopen the mail surprise anytime.
7. **Optional Background Music** — A floating play/pause pill appears **only** once you supply a music file in `siteConfig.js`.

## Project Structure

```text
for-arianha/
├── .github/workflows/deploy.yml   # Automatic GitHub Pages deployment
├── public/
│   ├── favicon.svg                # Heart & star favicon
│   └── music/                     # Optional MP3/M4A song goes here
├── src/
│   ├── components/                # Modular React sections & UI pieces
│   ├── config/
│   │   └── siteConfig.js          # Single place to edit ALL text & optional music
│   ├── hooks/
│   │   └── useReveal.js           # Smooth IntersectionObserver scroll reveals
│   ├── styles/
│   │   ├── theme.css              # Colors, fonts & spacing tokens
│   │   ├── layout.css             # Global layout, nav, 3D mail envelope & keyframes
│   │   └── sections.css           # Styles for each story section
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vercel.json                    # Vercel deployment config
├── vite.config.js                 # Uses relative base './' for both hosts
└── package.json
```

## Quick Local Setup

Make sure you have **Node.js 18+** installed (Node 22 recommended).

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

To test the production bundle locally:

```bash
npm run build
npm run preview
```

## Easy Customization

### 1. Edit Messages, Call Signs, Milestones & Promises
Open [`src/config/siteConfig.js`](src/config/siteConfig.js). Every single line of text on the site—opening note, envelope preview, love letter paragraphs, 5-month milestones, reminder messages, promises, and closing lines—is organized right there.

### 2. Add Optional Background Music
The play/pause button stays hidden until you provide a song file:
1. Drop an audio file (e.g. `our-song.mp3`) inside `public/music/`.
2. Open [`src/config/siteConfig.js`](src/config/siteConfig.js) and update `music`:
   ```js
   music: {
     src: './music/our-song.mp3',
     title: 'Our Song',
     artist: 'For Arianha & Me',
     volume: 0.45,
   },
   ```
   The website will gently try to start playing when she opens the envelope, and she can always pause or resume it with the floating button in the bottom-right corner.

### 3. Change Colors or Fonts
Edit the CSS custom properties at the top of [`src/styles/theme.css`](src/styles/theme.css) (`--bg-midnight`, `--rose-blush`, `--gold-soft`, `--paper-light`, etc.).

## Deploying

This project uses `base: './'` in `vite.config.js` plus a `resolveAsset()` helper, so the exact same build works smoothly on **both** GitHub Pages and Vercel.

### Option A — GitHub Pages (Included workflow)
1. In your GitHub repo (`papaberchan/for-arianha`), open **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` automatically builds and publishes the site on every push to `main`.

### Option B — Vercel
1. Go to [vercel.com/new](https://vercel.com/new) and import `papaberchan/for-arianha`.
2. Vercel automatically detects **Vite** (using `vercel.json`):
   - Build Command: `npm run build`
   - Output Directory: `dist`
3. Click **Deploy** and share the link with Arianha!

---

*Made with love for Arianha ♡*
