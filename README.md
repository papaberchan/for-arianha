# For Arianha ♡ — New Year & Five Months Digital Love Letter

A romantic, interactive, mobile-first website created for **Arianha** to celebrate five months together and welcome the New Year across the distance.

Built with **React + Vite** and pure **Vanilla CSS**, with zero unnecessary backend or database dependencies so it is fast, easy to customize, and free to deploy on **Vercel** or **GitHub Pages**.

## What's Inside

1. **Opening Surprise Screen** — A midnight velvet welcome card with a wax-seal heart crest and *"Open your little surprise ♡"* transition button.
2. **My New Year's Message** — A heartfelt digital love letter styled on warm cream stationery with a subtle ruled-paper texture and handwritten accents.
3. **Five Months of Us ♡** — An alternating romantic timeline celebrating each of the first five months together.
4. **A Little Something Just for You** — An interactive button (*"Click if you need a reminder that I love you ♡"*) with a non-repeating shuffle deck of 16 sweet reminders and floating heart bursts.
5. **Our Little Love Gallery** — Six Polaroid-style frames with tasteful midnight placeholders ready to swap with real photos, plus a full lightbox preview modal.
6. **My Promise to You This Year ♡** — Interactive vow cards where Arianha can tap each promise to keep its little star glowing (saved gently in the browser).
7. **Final Surprise** — A dreamy midnight sky ending with a subtle starlight wish trigger and replay button so she can revisit the opening surprise anytime.
8. **Optional Background Music** — A floating play/pause pill appears **only** once you supply a music file in `siteConfig.js`.

## Project Structure

```text
for-arianha/
├── .github/workflows/deploy.yml   # Automatic GitHub Pages deployment
├── public/
│   ├── favicon.svg                # Heart & star favicon
│   ├── music/                     # Optional MP3/M4A song goes here
│   └── photos/                    # Drop your real photos here
├── src/
│   ├── components/                # Modular React sections & UI pieces
│   ├── config/
│   │   └── siteConfig.js          # Single place to edit ALL text, photos & music
│   ├── hooks/
│   │   └── useReveal.js           # Smooth IntersectionObserver scroll reveals
│   ├── styles/
│   │   ├── theme.css              # Colors, fonts & spacing tokens
│   │   ├── layout.css             # Global layout, nav, opening curtain & keyframes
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
Open [`src/config/siteConfig.js`](src/config/siteConfig.js). Every single line of text on the site—opening note, love letter paragraphs, 5-month milestones, reminder messages, gallery captions, promises, and closing lines—is organized right there.

### 2. Add Your Real Photos
1. Copy your photos into `public/photos/` (for example: `public/photos/us-1.jpg`, `public/photos/call-night.jpg`).
2. Keep images lightweight (ideally under ~400–600 KB each, WebP or JPG) so the page loads quickly on mobile phones.
3. Open [`src/config/siteConfig.js`](src/config/siteConfig.js) and set each item's `src` field inside `gallery.items`:
   ```js
   {
     id: 'memory-1',
     src: './photos/us-1.jpg',
     alt: 'Our favorite selfie together',
     caption: 'My favorite smile in the whole world',
     // ...
   }
   ```
   The placeholder frame automatically switches to your photo once `src` is filled in!

### 3. Add Optional Background Music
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
   The website will gently try to start playing when she clicks *"Open your little surprise ♡"*, and she can always pause or resume it with the floating button in the bottom-right corner.

### 4. Change Colors or Fonts
Edit the CSS custom properties at the top of [`src/styles/theme.css`](src/styles/theme.css) (`--bg-midnight`, `--rose-blush`, `--gold-soft`, `--paper-light`, etc.).

## Uploading to GitHub

1. Create a new empty repository on GitHub (without initializing a README or `.gitignore`).
2. From inside this project folder, run:
   ```bash
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git push -u origin main
   ```

## Deploying

This project uses `base: './'` in `vite.config.js` plus a `resolveAsset()` helper, so the exact same build works smoothly on **both** Vercel and GitHub Pages.

### Option A — Vercel (Recommended, works for Private or Public repos)
1. Push the repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import your repository.
3. Vercel automatically detects **Vite** (using `vercel.json`):
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Click **Deploy** and share the link with Arianha!

### Option B — GitHub Pages (Included workflow)
1. Push the repository to GitHub (note: GitHub Pages on free accounts requires a **Public** repository).
2. In your GitHub repo, open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` will automatically build and publish your site on every push to `main`.

---

*Made with love for Arianha ♡*
