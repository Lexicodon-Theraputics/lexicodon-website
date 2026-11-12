# Lexicodon Therapeutics website

Responsive English website implemented from **Present — English★** in the approved Figma design. Five pages share one header, footer, mobile menu, and responsive content source.

## Preview locally

Requires Node.js 20 or newer. No package installation is needed.

```sh
npm run dev
```

Open the Local URL printed in the terminal (normally http://localhost:3000). Alternatively, open `dist/index.html` directly to review the generated static pages.

## Edit

- `src/pages/home.html`, `platform.html`, `news.html`, `careers.html`, `about.html`: page content and structure, with Figma node IDs for traceability.
- `src/site.css`: responsive rules, brand tokens and shared component styling.
- `src/design.css`: baseline styling translated from Figma.
- `src/app.js`: mobile navigation behavior.
- `scripts/build.mjs`: shared navigation/footer and page metadata.
- `public/assets/`: local original images, exported vectors, and self-hosted fonts.

Desktop and mobile use the same page HTML. After editing, run:

```sh
npm run build
npm run check
```

`dist/` is the deployable website. Commit source and assets to GitHub. `dist/` is included for convenient local review; Cloudflare rebuilds it from source.

## Cloudflare Pages (later step)

Connect the GitHub repository, then set:

- Production branch: `main`
- Framework preset: None
- Build command: `npm run build`
- Build output directory: `dist`
- Node.js: 20 or newer

No API keys, database, or environment variables are required. Do not upload `.openai/`, which is used only for the private review copy.

## Current fidelity and content notes

- The News Explore more button opens the supplied WeChat article.
- Recruitment buttons open `careers@lexicodon.com`.
- The home hero uses the original Figma static video poster. The video file was not supplied by the available export; replace this with the original MP4 when provided.
- Existing design copy is preserved, including the difference between the home page's 82.9% / 29 hits and News page's 80% / 28 hits. Confirm the intended research figures before public release.
- Scientific charts use complete original Figma figure exports with responsive intrinsic sizing and full-size links. Protein structures use uncropped original images; surrounding page content and legends remain HTML.
- No GitHub push, company Cloudflare deployment, or domain change has been performed by this project build.
