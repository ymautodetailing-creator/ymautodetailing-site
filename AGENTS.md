# Instructions for AI coding assistants (Gemini / Antigravity / Claude / Copilot)

This is the website for **YM Auto Detailing**, a mobile car detailing business in Orlando, FL.
The owner is not a programmer. Explain what you change in plain English and keep changes small.

## How the site works
- Plain static site: HTML pages are **generated** by `build.mjs` (Node.js, no framework).
- **Never edit files in `dist/`**: it is rebuilt from scratch on every build and changes there are lost.
- Hosted on Cloudflare (Workers static assets). Config: `wrangler.jsonc`.

## Where things live
| What | File |
|---|---|
| Phone, booking link, hours, service areas, social links, reviews, quote-form key | `src/config.mjs` |
| Header, footer, shared buttons and page template | `src/layout.mjs` |
| Home page | `src/pages/home.mjs` |
| Ceramic coating prices/packages | `src/pages/ceramic.mjs` |
| Paint correction prices/packages | `src/pages/paint-correction.mjs` |
| Detailing prices/packages/add-ons | `src/pages/full-detail.mjs` |
| Contact page + quote form fields | `src/pages/contact.mjs` |
| Reviews page | `src/pages/reviews.mjs` (the reviews themselves go in `src/config.mjs`) |
| Blog posts | `src/pages/blog.mjs` (`posts` list, newest first) |
| Colors, fonts, layout | `public/css/styles.css` (colors are CSS variables at the top) |
| Menu + quote form behavior | `public/js/main.js` |
| Photos | originals in `assets/original-photos/`, web versions in `public/images/` |

## Commands
- `npm install`: first time only
- `npm run build`: build the site into `dist/`
- `npm run preview`: build and view at http://localhost:4321
- `npm run optimize-images`: after adding photos to `assets/original-photos/` (creates `public/images/<name>.webp`)
- `npm run deploy`: build and publish live (first time: `npx wrangler login`)

Always run `npm run build` after a change and fix any error before saying you're done.

## Rules
- Do **not** change page URLs (e.g. `/ceramic-coatings-orlando`, `/full-detail`). They match the old site and protect Google rankings. If a URL must change, add a 301 redirect in `build.mjs` (`redirects` list).
- `indexable` in `src/config.mjs` must stay `false` until the real domain (www.ymautodetailing.com) points to this site, then set it to `true`.
- Never invent customer reviews, prices, warranties or certifications. Only use what the owner provides.
- Keep the site fast: use `.webp` images from `public/images/`, no heavy libraries.
- Prices appear as "starting at" numbers in `tiers([cars, midSize, trucks])` calls.
