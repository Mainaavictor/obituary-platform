# Obituary Platform

A Node.js/Express web application for submitting, managing, and displaying
obituaries, built for the WEB2 CAT3 assignment. Includes SEO and Social
Media Optimization features so obituaries are discoverable and share well.

## Tech Stack

- **Backend:** Node.js, Express
- **Database:** MySQL (via `mysql2`)
- **Templating:** EJS (for the SEO-driven list/detail pages)
- **Frontend:** Plain HTML/CSS/JS for the submission form

## Project Structure

```
obituary-platform/
├── server.js                  # App entry point, route wiring, error handling
├── config/db.js               # MySQL connection pool
├── db/
│   ├── schema.sql             # Task 2: database + table definition
│   └── init.js                # Runs schema.sql programmatically
├── routes/
│   ├── submit_obituary.js     # Task 4: form submission + insertion
│   ├── view_obituaries.js     # Task 5: retrieval + pagination
│   └── sitemap.js             # Task 6: XML sitemap generation
├── views/
│   ├── obituaries.ejs         # Paginated list, meta tags, structured data
│   ├── obituary.ejs           # Detail page, OG tags, share buttons
│   └── error.ejs              # Shared error page
└── public/
    ├── obituary_form.html     # Task 3: submission form
    ├── css/                   # form.css, list.css
    └── js/form-validate.js    # Client-side validation
```

## Setup (Task 1: Environment Setup)

1. **Install Node.js** (v18+) and **MySQL** locally.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy the environment template and fill in your local DB credentials:
   ```bash
   cp .env.example .env
   ```
4. Create the database and table:
   ```bash
   npm run init-db
   ```
   This runs `db/init.js`, which executes `db/schema.sql` against your
   local MySQL server. You can also run `db/schema.sql` directly in a
   MySQL client (Workbench, `mysql` CLI, etc.) if you prefer.
5. Start the app:
   ```bash
   npm start
   ```
   or, with auto-reload during development:
   ```bash
   npm run dev
   ```
6. Visit `http://localhost:3000` — it redirects to `/obituaries`.

## How It Maps to the Assignment Tasks

| Task | Where it lives |
|------|-----------------|
| 1. Environment Setup | `.env.example`, `config/db.js`, this README |
| 2. Database Creation | `db/schema.sql`, `db/init.js` |
| 3. HTML Form | `public/obituary_form.html`, `public/css/form.css`, `public/js/form-validate.js` |
| 4. Submission Script | `routes/submit_obituary.js` (`POST /submit_obituary`) |
| 5. Retrieval Script | `routes/view_obituaries.js` (`GET /obituaries`, `GET /obituaries/:slug`) |
| 6. SEO & Social Media | Meta tags, Open Graph tags, canonical tags, and JSON-LD structured data in `views/obituaries.ejs` and `views/obituary.ejs`; `routes/sitemap.js` for `/sitemap.xml`; `/robots.txt` in `server.js`; share buttons in `views/obituary.ejs` |
| 7. Testing & Validation | See "Testing Notes" below |

## SEO & Social Media Optimization Details

- **Meta tags** — title, description, and keywords are generated per-page
  from the obituary's own data (name, dates, author).
- **Structured data** — `Article` schema (with a nested `Person`) on detail
  pages, and an `ItemList` schema on the listing page, both as JSON-LD.
- **Open Graph + Twitter Card tags** — for rich previews when a link is
  shared on Facebook, X, or WhatsApp.
- **Canonical tags** — on both the paginated list and each detail page, to
  avoid duplicate-content issues.
- **Sitemap** — `/sitemap.xml` is generated dynamically from the current
  contents of the `obituaries` table, and `/robots.txt` points crawlers to it.
- **Share buttons** — Facebook, X (Twitter), and WhatsApp share links on
  each obituary's detail page.
- **Slugs** — human-readable, unique URLs (e.g. `/obituaries/jane-doe`)
  generated from the obituary's name at submission time.

## Testing Notes (Task 7)

- Submit the form with valid data and confirm the obituary appears at
  `/obituaries` and at its own `/obituaries/<slug>` page.
- Submit with missing/invalid fields (e.g. death date before birth date,
  future dates, empty content) and confirm both the client-side and
  server-side validation reject it with a clear message.
- Stop the MySQL service and confirm the app returns a friendly error page
  (HTTP 503) instead of crashing.
- Load `/obituaries?page=2` etc. once you have more than 10 records, to
  confirm pagination.
- View page source on a detail page and confirm the meta tags, Open Graph
  tags, canonical link, and JSON-LD block all reflect that obituary's data.

## Deliverables Checklist

- [x] `public/obituary_form.html`
- [x] `routes/submit_obituary.js`
- [x] `routes/view_obituaries.js`
- [x] `db/schema.sql` (database + `obituaries` table)
- [x] This documentation
