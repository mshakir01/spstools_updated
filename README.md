# SPS website

Designed by Muhammad Riaz. Built with React and Vite.

    npm install
    npm run dev      # work on the site
    npm run build    # make the live site in dist/
    npm run serve    # open dist/ with the live security headers

Needs Node 20.19 or newer.

## Before launch

1. Set `SITE_URL` in `src/data/site.js` to the live domain, then build again.
2. Upload everything in `dist/`. Netlify and Cloudflare Pages read `_headers` by themselves. For Vercel, copy `dist/vercel.json` to the project root. For other servers, add the headers from `scripts/security.mjs`.
3. Serve the site over HTTPS and set `404.html` as the error page.
4. Submit `/sitemap.xml` in Google Search Console.

## Where things are

| Folder | What it holds |
| --- | --- |
| `src/data` | All text, products, phone numbers and SEO |
| `src/pages` | One file per page |
| `src/sections` | Page sections, named as in Figma |
| `src/components` | Small shared parts |
| `src/hooks` | Scroll reveal and drag |
| `src/styles` | `tokens.css` for colours and timings, `motion.css` for all animation |
| `scripts` | Saves pages as HTML and writes the security files |
