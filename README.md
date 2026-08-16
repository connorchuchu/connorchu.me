# your about site

A plain, simple "about me" page — one long scroll, section by section, in the
spirit of https://rolandyang.dev/about/. Built with React + Vite.

## Run it locally

```bash
npm install
npm run dev
```

Then open the local URL it prints (usually http://localhost:5173).

## Edit your content

Open **`src/data.js`**. That's the only file you should need to touch. It's a
plain set of arrays and objects — one per section (about, background,
education, experience, awards, misc, socials). Fill in your own info, delete
what you don't want, add more entries where you want more.

A few notes:

- **Photos**: drop image files into the `public/` folder, then reference
  them as `"/your-photo.jpg"` (no `public/` prefix) in `data.js`.
- **"Click to see more"**: any `experience` or `oddJobs` entry with items in
  `extra` (bullet points) or `photos` automatically gets a collapsible
  toggle, matching the reference site's behavior.
- **Sections auto-hide**: if you leave an array empty (e.g. `awards: []`),
  that whole section just won't render — no need to edit `App.jsx`.

## Change the look

Everything visual lives in `src/App.css`, and the six variables at the very
top (`--bg`, `--ink`, `--muted`, `--accent`, `--line`, `--font-sans`) control
the whole palette and typeface. Change those first before touching anything
else — it goes a long way.

## Deploy it

The simplest path is [Vercel](https://vercel.com) or
[Netlify](https://netlify.com): connect the GitHub repo, both auto-detect
Vite and it just works. Or build a static bundle yourself:

```bash
npm run build
```

This outputs a `dist/` folder you can host anywhere static (GitHub Pages,
Cloudflare Pages, S3, etc.).
# connorchu.me
