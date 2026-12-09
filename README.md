# Tree of Life Consulting, LLC — Website

Marketing site for Tree of Life Consulting: HR consulting, coaching, and
HR 101 for Leaders. Built with **Astro**, content editable by the owner in
**Sveltia CMS** (`/admin`), bookings through **Cal.com**, forms through
**Netlify Forms**, hosted on **Netlify**.

## Where things live

| Path | Purpose |
|---|---|
| `src/content/pages/*.json` | Text of each page (edited from `/admin`) |
| `src/content/site.json` | Site-wide: email, socials, footer, $5 offer box, bottom call-to-action |
| `src/content/testimonials.json` | Testimonials (shown on Home, Coaching, Consulting) |
| `src/content/blog/*.md` | Blog articles |
| `src/pages/` | Page templates (`index`, `coaching`, `hr-101`, `consulting`, `about`, `quote`, `book`, `contact`, `privacy`, `blog/`) |
| `src/layouts/Base.astro` | Header, menu, footer shared by every page |
| `src/styles/site.css` | All styles (from the homepage redesign mockup) |
| `public/admin/` | Sveltia CMS (`index.html`) and its settings (`config.yml`) |
| `public/assets/`, `public/uploads/` | Logos, and images uploaded from the editor |
| `netlify.toml` | Build, headers, redirects from old addresses |

## Forms and booking

- `contact` (`/contact`) and `quote` (`/quote`) are Netlify Forms
  (`data-netlify="true"` + hidden `form-name` + `bot-field` honeypot).
  Success message shown via `?ok=1`.
- `/book` embeds Cal.com. Each type of call has its own Cal.com link, set in
  the editor (Pages → Book a call). Empty link = fallback message with email.

## Content editor (Sveltia CMS)

1. On Netlify: create a GitHub OAuth app and add it under
   *Site configuration → Access & security → OAuth → GitHub*.
2. Open `https://<site>/admin`, click *Sign in with GitHub*.
   The editor needs write access to this repository.
3. Each save is a commit on the branch set in `public/admin/config.yml`
   (`backend.branch`); Netlify rebuilds the site in about a minute.

## Domains

- Staging: `https://treeoflife.izi-corp.net` (Netlify primary domain today).
- Official: `https://treeoflife-consulting.com`.

The site address comes from Netlify's `URL` variable at build time (canonical
links, sitemap). On any domain other than the official one, pages get
`noindex` and `robots.txt` blocks crawlers. At launch: set the official domain
as primary in Netlify and update `site_url` / `display_url` in
`public/admin/config.yml`.

## Local development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

## License

© Tree of Life Consulting, LLC. All rights reserved.
