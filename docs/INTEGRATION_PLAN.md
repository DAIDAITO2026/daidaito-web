# Supabase integration plan (handover to Prompt 2)

Status: design only. No Supabase project, keys or tables have been created. Nothing in this repository connects to a database today.

## 1. Rules for Phase 2

1. One Supabase project for the whole DAIDAITO platform. The public website and the admin portal share it.
2. Netlify Forms is a temporary inbox. When the Supabase form endpoint goes live, existing Netlify submissions are exported into `enquiries` and Netlify Forms is switched off. No parallel store remains.
3. The browser never receives the service role key. The public site uses the anon key only at build time (server side), and only for tables whose RLS allows public reads of published rows.
4. Children's and beneficiary data (students, guardians, enrolments, households, D-IFEG applications, attendance, savings, enterprise records) are portal-only. No RLS policy grants `anon` any access to them. They are never fetched by the website build.
5. Every public table has a `status` or `is_public` column, and RLS filters on it.

## 2. Draft schema

See `docs/supabase/draft-schema.sql`. It is a proposal for Prompt 2 to review and apply, written so that `src/lib/types/domain.ts` matches it field for field.

Public-facing tables:

| Table | Purpose | Key fields |
| --- | --- | --- |
| `organisation_settings` | Single row: name, IT number, address, contact, motto | id = 1 |
| `programmes` | Programme portfolio | slug, title, area, status (`active`, `designed`, `emerging`, `planned`), summary, body, sort_order, is_public |
| `institutional_relationships` | Partners and relationships | slug, name, relationship_type, description, evidence_note, website_url, logo_path, documented_on, is_public, sort_order |
| `news_posts` | News and updates | slug, title, excerpt, body_md, cover_path, published_at, status (`draft`, `in_review`, `published`, `archived`), author_id |
| `events` | Events | slug, title, starts_at, ends_at, location, body_md, status |
| `publications` | Downloadable documents | slug, title, category, file_path, file_size_kb, published_on, status |
| `impact_updates` | Verified results and activity reports | slug, title, period, body_md, evidence_note, status, verified_by |
| `media_assets` | Approved photographs | path, alt, consent_reference, is_public |

Inbound tables (insert from the Netlify Function only):

| Table | Purpose |
| --- | --- |
| `enquiries` | All enquiry types: general, partnership, volunteer, academy, technical_assistance, in_kind |
| `newsletter_subscribers` | Email, consent timestamp, confirmation token, confirmed_at |

Portal-only tables (outline for Prompt 2; no public access):

`profiles` (staff, role), `students`, `guardians`, `enrolments`, `learning_streams`, `attendance`, `households`, `programme_applications`, `difeg_participants`, `audit_log`.

## 2a. Field data collection

The Institutional Profile plans a mobile case management system using KoboToolbox or ODK. To keep one database, Kobo or ODK should act as a capture tool only: submissions sync into the Supabase portal tables through a scheduled Edge Function or webhook, and Supabase stays the system of record. No separate reporting database should be kept.

## 3. Roles

| Role | Can do |
| --- | --- |
| `anon` | Select published rows from public tables. Nothing else |
| `editor` | Create and edit news, events, publications, impact drafts |
| `publisher` | Publish content (triggers website rebuild) |
| `programme_officer` | Read and write Academy and programme records |
| `meal_officer` | Read programme records, write impact updates |
| `admin` | Manage users, settings, relationships |

Roles live in `profiles.role` and are read in RLS policies through a `security definer` helper function.

## 4. Data flows

### Publishing (news, events, publications, impact)

1. Staff member drafts in the portal; a publisher sets `status = 'published'`.
2. A database webhook (or portal action) calls the Netlify build hook `NETLIFY_BUILD_HOOK_URL`.
3. Netlify rebuilds; the content service's Supabase adapter queries published rows with the anon key.
4. Static pages go live in about a minute. Visitors never query the database.

### Form submission

1. Browser posts JSON to `/.netlify/functions/submit-enquiry`.
2. The function validates against `src/lib/services/forms/schema.ts`, checks the honeypot and the Cloudflare Turnstile token, rate-limits by IP hash.
3. The function inserts into `enquiries` with the service role key.
4. The function sends a notification to info@daidaitodev.org through Zoho SMTP or a transactional mail provider (decision for Prompt 2).
5. The portal shows the enquiry in the inbox with status `new`, `in_progress`, `closed`.

## 5. Environment variables

| Variable | Where | Phase | Notes |
| --- | --- | --- | --- |
| `DATA_BACKEND` | Netlify build | 1 | `static` now; `supabase` in Phase 2 |
| `PUBLIC_SITE_URL` | Netlify build | 1 | `https://daidaitodev.org` |
| `FORMS_BACKEND` | Netlify build | 1 | `netlify` now; `supabase` in Phase 2 |
| `SUPABASE_URL` | Netlify build + functions | 2 | Not prefixed with PUBLIC_, so Astro keeps it server side |
| `SUPABASE_ANON_KEY` | Netlify build | 2 | Used only during build for published rows |
| `SUPABASE_SERVICE_ROLE_KEY` | Netlify functions only | 2 | Never in the build or browser |
| `NETLIFY_BUILD_HOOK_URL` | Supabase webhook / portal | 2 | Triggers rebuild on publish |
| `PUBLIC_TURNSTILE_SITE_KEY` | Netlify build | 2 | Browser widget |
| `TURNSTILE_SECRET_KEY` | Netlify functions | 2 | Server verification |
| `NOTIFY_EMAIL_TO` | Netlify functions | 2 | `info@daidaitodev.org` |
| `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS` | Netlify functions | 2 | If Zoho SMTP is chosen |

`.env.example` lists them. No real values are committed.

## 6. Dependencies to add in Phase 2

- `@supabase/supabase-js` (build-time adapter and function)
- `@netlify/functions` types
- `zod` for server-side validation (already available through `astro/zod` for content)

## 7. Files Prompt 2 will touch

| File | Change |
| --- | --- |
| `src/lib/services/content/supabase-adapter.ts` | Implement the query functions (signatures already defined) |
| `src/lib/supabase/client.ts` | Already reads env vars; no change expected |
| `netlify/functions/submit-enquiry.ts` | Replace the 501 stub with insert and notify |
| `src/components/forms/EnquiryForm.astro` | Switch `action` when `FORMS_BACKEND=supabase` (already wired) |
| `docs/supabase/draft-schema.sql` | Review, then move into `supabase/migrations/` in the platform repo |

## 8. Open decisions for management

1. Admin portal location: subdomain `portal.daidaitodev.org` (recommended) or a path on the main site.
2. Notification route for enquiries: Zoho SMTP from info@daidaitodev.org, or a transactional provider.
3. Data protection: name a data protection lead for NDPA 2023 compliance before child records enter the portal.
4. Interim news publishing before the portal exists: Markdown files edited through GitHub's web editor, or wait for the portal.
