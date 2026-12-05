# WebSEO Website

Company website and admin dashboard built with Next.js 16 (App Router, Cache Components) and MongoDB.

## Setup

1. Copy `.env.example` to `.env.local` and fill in the values.
2. Install dependencies: `npm install`
3. Start the dev server: `npm run dev`, then open http://localhost:3000

On Vercel, add the same variables under **Settings → Environment Variables** and redeploy.

| Variable | Purpose |
| --- | --- |
| `MONGODB_URI`, `MONGODB_DB` | Database for blog posts, page SEO, settings, leads and media |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Login for the dashboard at `/admin` |
| `SESSION_SECRET` | Random string (32+ characters) that signs the login cookie |
| `NEXT_PUBLIC_SITE_URL` | Optional. Public URL used for canonical links and the sitemap |

## Pages

| Route | Content source |
| --- | --- |
| `/` | `components/home`, `config/home.ts` |
| `/services`, `/services/[slug]` | `config/services.ts` (6 services) |
| `/solutions`, `/industries`, `/industries/[slug]` | `config/industries.ts` (6 industries) |
| `/portfolio` | `config/projects.ts` |
| `/blog`, `/blog/[slug]` | Dashboard → Blog Posts |
| `/about`, `/contact` | Page files; contact form saves leads to MongoDB |
| `/sitemap.xml`, `/robots.txt` | Generated automatically |

To add a service or industry, add an entry to its config file. The menu, footer, sitemap and SEO list update automatically.

## Dashboard (`/admin`)

- **Dashboard:** post, lead and SEO overview.
- **Blog Posts:** Markdown editor with preview, cover image upload, scheduling, and an SEO panel (focus keyword, meta fields, Google preview and score).
- **Media Library:** upload images (stored in MongoDB, served from `/media/<id>`).
- **Pages SEO:** title, description, keywords, social image, canonical and noindex for every page.
- **Site Settings:** default SEO, Google/Bing verification, phone, email, address and social links shown on the site.
- **Leads:** contact form submissions with status tracking.

Changes in the dashboard go live immediately. The public pages are cached and refreshed on save.

## Design system

See `DESIGN-SYSTEM.md`. Colours, fonts, font sizes and spacing are tokens in `app/globals.css`.
