# DAIDAITO Development Foundation website

Public website for DAIDAITO DEVELOPMENT FOUNDATION (CAC IT No. 9649936), to be served at https://daidaitodev.org.

This is the public surface of the DAIDAITO digital platform. Phase 2 connects it to one central Supabase database and an admin portal. Read `docs/ARCHITECTURE.md` and `docs/INTEGRATION_PLAN.md` before changing data or forms.

## Status

| Stage | State |
| --- | --- |
| Document audit and content inventory | Done (`docs/CONTENT_INVENTORY.md`) |
| Architecture and Supabase integration plan | Done |
| Homepage and all pages | Built |
| Local testing | Done (`docs/TESTING_REPORT.md`) |
| Domain and DNS documents | Done (`docs/DOMAIN_CONNECTION.md`, `docs/ZOHO_DNS_CHECKLIST.md`) |
| Netlify preview | Waiting for GitHub and Netlify access |
| Production | Waiting for approval (`docs/LAUNCH_CHECKLIST.md`) |

## Requirements

Node 22 and npm 10.

## Commands

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # type-checks, then builds static files to dist/
npm run preview   # serves dist/
```

## Project structure

```
src/
  pages/              routes (index.astro is the homepage)
  layouts/            BaseLayout: head, metadata, structured data, header, footer
  components/
    layout/           SiteHeader, SiteFooter
    home/             homepage cards
    ui/               Photo, StatusBadge, SectionHeading
  data/               programmes, relationships, photo manifest
  content/news/       interim news posts (Markdown)
  lib/
    config/site.ts    organisation identity: edit contact details here only
    types/domain.ts   types shared with the Phase 2 portal
    services/         content and forms service layer (static now, Supabase later)
    supabase/         build-time client stub
  styles/global.css   design tokens and base styles
public/
  images/photos/      approved photographs, pre-sized WebP
  images/brand/       logo
netlify/functions/    Phase 2 form endpoint (stub)
docs/                 audit, architecture, integration plan, draft schema
```

## Editing content now

- Contact details, address, motto: `src/lib/config/site.ts`
- Programmes and priorities: `src/data/programmes.ts`
- Partners and relationships: `src/data/relationships.ts`. Keep the relationship label tied to evidence.
- About page (history, team, values, vision and mission switch): `src/data/organisation.ts`
- Publications: `src/data/publications.ts`. Add a `filePath` only for an approved public PDF placed in `public/docs/`.
- News: add a Markdown file to `src/content/news/` (title, excerpt, publishedAt, optional cover photo slug). Until the Phase 2 portal exists this can be done in GitHub's web editor; Netlify rebuilds automatically.
- Photos: add the original to the photo script input, rerun it, and record consent before use.

## Content rules

- No enrolment or beneficiary numbers until management reconciles the records.
- Every programme carries a status: operating, planned or proposed pilot.
- D-IFEG figures are design parameters, never achievements.
- No children's names, records or forms on the public site.
- No legal documents published; they are available on request.

## Environment variables

See `.env.example`. Phase 1 needs none beyond the defaults in `netlify.toml`.
