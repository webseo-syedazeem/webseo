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
| `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH` | Login for the dashboard at `/admin`. Create the hash with `npm run hash-password`. Plain `ADMIN_PASSWORD` still works when no hash is set |
| `SESSION_SECRET` | Random string (32+ characters) that signs the login cookie |
| `NEXT_PUBLIC_SITE_URL` | Optional. Public URL used for canonical links and the sitemap |

## Security and caching

- **Login**: 5 attempts per IP address in 15 minutes, counted before the password is checked; then that address is locked out until the window ends. Counters live in MongoDB (`rate_limits`).
- **Sessions**: stored in MongoDB (`admin_sessions`). Signing out removes the session on the server; changing the admin email, password or `SESSION_SECRET` signs everyone out.
- **Uploads**: `POST /admin/media/upload` checks the origin, the session and the size before reading the file, then verifies the image from its bytes.
- **Contact form**: 5 messages per hour and 20 per day per IP address, plus honeypot, timing and link checks.
- **Headers**: set in `next.config.ts`. The Content Security Policy is Report-Only; rename the header there to enforce it.
- **404s**: unknown service, industry and blog URLs return a real HTTP 404.
- **Caching**: public pages are prerendered. Saving in the dashboard clears the matching cache tag at once. Uploaded images are cached and cleared when deleted.
- **Health check**: `/api/health/db` answers signed-in administrators only.
- **Activity log**: sign-ins and dashboard changes are recorded in `admin_activity` and shown under Security → Activity Log. Passwords, cookies and anything typed into the login form are never recorded. Entries expire after 180 days.
- **Database user**: the site only needs `readWrite` on its own database. Check a user with `npm run check-db` before using it, and save a copy of the data with `npm run backup-db` (written to `../db-backups/`, outside the repository). Both read the connection string from `.env.local` and never print it.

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

## Backups and restore

- **Make a backup:** `npm run backup-db`. Every collection is written to `../db-backups/<database>-<date>/` as one `.jsonl` file per collection (Extended JSON, so ObjectIds, dates and uploaded images are kept), plus `_summary.json` with document counts and indexes. The folder is outside the repository and is never committed.
- **When:** weekly, and before any change to the database, its users or the hosting setup. The backup holds contact-form messages, so keep it private: copy the folder to encrypted off-device storage (for example an encrypted archive in a private cloud drive) and keep at least the last four.
- **Restore one collection:** `mongoimport --uri "<connection string>" --db webseo --collection posts --file posts.jsonl` (add `--drop` to replace the collection instead of adding to it). MongoDB Compass can import the same files. Restore into a test database first when in doubt.
- **After a restore:** indexes are recreated by the website on the next sign-in; cached pages refresh when content is saved in the dashboard or on the next deployment.

## Optional integrations (off until configured)

- **Google Analytics 4:** save the Measurement ID in Admin → Site Settings. The Google script loads on public pages only, and only after a visitor accepts the consent prompt.
- **Enquiry emails:** set `RESEND_API_KEY`, `LEAD_NOTIFY_TO` and `LEAD_NOTIFY_FROM` (see `.env.example`). Leads are always saved first; an email failure never affects the visitor.
- **Custom domain:** set `NEXT_PUBLIC_SITE_URL` to the final address (for example `https://webseo.com.pk`) and redeploy. Canonical links, the sitemap, robots.txt, Open Graph and structured data all use it.
- **Responsive images:** after adding or replacing a file in `public/images/home` or `public/images/pages`, run `npm run images` and commit the generated copies.
