# Website architecture and content plan

## 1. The platform this website belongs to

The public website is one surface of a single DAIDAITO digital platform. Phase 2 (Prompt 2) adds one central Supabase project and an authenticated administration portal. Both surfaces read and write the same database. There is one database, one set of tables and one auth system.

```
                      ┌──────────────────────────────────────────┐
                      │        Supabase (one project, Phase 2)   │
                      │  Postgres + RLS · Auth · Storage · Edge  │
                      └───────▲───────────────▲──────────────────┘
                              │               │
           public reads only  │               │ authenticated staff
           (published rows)   │               │ (role-based)
                              │               │
┌─────────────────────────────┴──┐   ┌────────┴─────────────────────────┐
│ Public website (this repo)     │   │ Admin portal (Phase 2)           │
│ Astro static build on Netlify  │   │ News, events, publications,      │
│ Forms → Netlify Function →     │   │ enquiries inbox, Academy records │
│ Supabase insert (Phase 2)      │   │ (records never exposed publicly) │
└────────────────────────────────┘   └──────────────────────────────────┘
```

## 2. Stack

| Concern | Choice | Reason |
| --- | --- | --- |
| Framework | Astro 6+, static output | Ships almost no JavaScript, so pages load fast on Android phones and slow connections. Content can be pulled from Supabase at build time |
| Language | TypeScript (strict) | Shared domain types with the Phase 2 portal |
| Styling | Tailwind CSS v4 via Vite plugin | Design tokens in one CSS file |
| Fonts | Source Serif 4 and Public Sans, self-hosted (Fontsource) | No third-party font requests |
| Images | Pre-sized WebP at 480, 960 and 1600 px with `srcset` | Phones download the 480 or 960 version |
| Hosting | Netlify | Preview deploys per branch; functions for form handling |
| Forms now | Netlify Forms with honeypot and consent field | Works without a database; email notification to info@daidaitodev.org |
| Forms in Phase 2 | Netlify Function validates, checks Turnstile, inserts into Supabase with the service key server-side | No database key ever reaches the browser |
| Content now | Typed data modules and Markdown content collections | Read through the content service |
| Content in Phase 2 | Supabase tables, fetched at build time; portal "Publish" fires a Netlify build hook | Staff publish news without editing code; pages stay static and fast |

## 3. Service layer

All pages read data through `src/lib/services`. No page imports a data file or a database client directly.

```
src/lib/
  config/site.ts            organisation identity (single source of truth)
  types/domain.ts           types that mirror the planned database tables
  services/
    backend.ts              reads DATA_BACKEND env: "static" | "supabase"
    content/
      index.ts              getProgrammes(), getRelationships(), getNews(), ...
      static-adapter.ts     reads src/data and src/content (current)
      supabase-adapter.ts   Phase 2: same functions, Supabase queries
    forms/
      schema.ts             field rules shared by browser and server
      index.ts              buildSubmission(); form → endpoint mapping
  supabase/
    client.ts               build-time client, created only when env vars exist
netlify/functions/
  submit-enquiry.ts         Phase 2 endpoint (stub returns 501 until configured)
```

Switching to Supabase means setting `DATA_BACKEND=supabase` and the Supabase env vars. Page code does not change.

## 4. Sitemap

| Route | Page | Data source in Phase 2 |
| --- | --- | --- |
| `/` | Home | programmes, relationships, news (latest 3) |
| `/about` | About DAIDAITO | organisation settings, governance people (published only) |
| `/programmes` | Our programmes | programmes |
| `/academy` | DAIDAITO Development Academy | programmes, academy_info (public fields) |
| `/d-ifeg` | D-IFEG | programmes |
| `/partners` | Partners and institutional relationships | institutional_relationships |
| `/impact` | Impact and community presence | impact_updates, media |
| `/work-with-us` | Work with us | static content; partnership and volunteer forms |
| `/resources` | Publications and resources | publications (approved, public files in Storage) |
| `/news`, `/news/[slug]` | News and updates | news_posts, events |
| `/contact` | Contact | enquiry forms |
| `/privacy`, `/safeguarding` | Policies | static, versioned |

## 5. Features needing the database (Phase 2)

| Feature | Public site role | Table(s) | Public access |
| --- | --- | --- | --- |
| General enquiry | Submit | enquiries (type=general) | Insert via function only |
| Partnership enquiry | Submit | enquiries (type=partnership) | Insert via function only |
| Volunteer enquiry | Submit | enquiries (type=volunteer) | Insert via function only |
| Academy information enquiry | Submit (adult contact details and question only) | enquiries (type=academy) | Insert via function only |
| Newsletter | Subscribe, double opt-in | newsletter_subscribers | Insert via function only |
| News and updates | Read published | news_posts | Select where status = published |
| Events | Read published | events | Select where status = published |
| Publications | Read approved, download file | publications + Storage bucket `public-docs` | Select where status = published |
| Programmes | Read | programmes | Select where is_public |
| Relationships | Read | institutional_relationships | Select where is_public |
| Impact updates | Read | impact_updates | Select where status = published |
| Student registration | Not on public site | students, guardians, enrolments | No public access. Portal only |
| Programme applications (e.g. D-IFEG household selection) | Not on public site | applications, households | No public access. Portal only |

Student registration and programme applications collect children's and households' personal data. They live in the authenticated portal, entered by trained staff, under Row Level Security. The public site offers an Academy information enquiry for parents and an adult contact form, and never a child record form.

## 6. Homepage structure (built for review)

1. Header with logo, primary navigation and "Partner with us" action
2. Hero: purpose statement, Academy photograph, two actions
3. Legal identity strip: CAC IT number, registration date, Academy registration, communities
4. Who we are and the five registered areas of work
5. DAIDAITO Development Academy: approach and learning streams shown to donors
6. Programme portfolio with status labels
7. D-IFEG feature with design parameters labelled as proposed
8. Documented support and institutional relationships, each with its relationship type
9. Development priorities: five areas for collaboration
10. Community presence: photographs and a note that results will be published as they are verified
11. Work with us call to action and contact details
12. Footer with legal identity, policies and navigation

## 7. Design direction

- Palette taken from the logo: forest green `#123D29` and `#1B4332`, gold `#D4A017`, warm paper `#FAF7F0`, ink `#14201A`. Gold is used for accents on dark green only, since gold text on white fails contrast.
- Headings in Source Serif 4 to echo the logo's serif lettering; body in Public Sans.
- Sentence case headings, plain institutional voice, "we" throughout.
- No carousels, parallax or autoplay. One small CSS transition on interactive elements, disabled under `prefers-reduced-motion`.
- Status badges (Confirmed, Operating, Planned, Proposed pilot, Prospective) appear wherever a claim could be misread.
