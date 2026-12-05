# Website testing report

Date: 5 December 2026. Build: local production build (`npm run build`) served with `astro preview`. Not yet tested on Netlify.

## Summary

| Area | Result |
| --- | --- |
| Type check (`astro check`, 46 files) | 0 errors, 0 warnings |
| Production build | 17 pages built |
| Routes | All 16 public routes return 200; unknown routes return the custom 404 page |
| Internal links | 0 broken |
| External links | 6, each checked to resolve to the organisation's official site or a public map |
| Accessibility (axe-core, WCAG 2.0 A/AA and 2.1 AA, at 390 px) | 0 violations on every page after fixes |
| Mobile layout (390 × 844) | No horizontal scrolling on any page |
| Metadata | Every page has a title, description, canonical URL and social image; one h1 per page |
| Structured data | Organisation (schema.org NGO) on every page |
| Sitemap and robots | `sitemap-index.xml` lists 15 public URLs (thank-you and 404 excluded); `robots.txt` points to it |
| Page weight | Homepage first view on a phone about 330 KB (HTML 44 KB, CSS 35 KB, images 135 KB, fonts 117 KB). No JavaScript framework; one small inline script for the mobile menu |
| Security headers | Set in `netlify.toml`: CSP, HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy |

## Page results

| Route | Status | h1 | Description | Social image | Horizontal scroll | axe violations | Forms |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 200 | 1 | yes | yes | none | 0 | newsletter[netlify] |
| `/about` | 200 | 1 | yes | yes | none | 0 | newsletter[netlify] |
| `/programmes` | 200 | 1 | yes | yes | none | 0 | newsletter[netlify] |
| `/academy` | 200 | 1 | yes | yes | none | 0 | newsletter[netlify] |
| `/d-ifeg` | 200 | 1 | yes | yes | none | 0 | newsletter[netlify] |
| `/partners` | 200 | 1 | yes | yes | none | 0 | newsletter[netlify] |
| `/impact` | 200 | 1 | yes | yes | none | 0 | newsletter[netlify] |
| `/work-with-us` | 200 | 1 | yes | yes | none | 0 | partnership-enquiry[netlify], volunteer-enquiry[netlify], newsletter[netlify] |
| `/resources` | 200 | 1 | yes | yes | none | 0 | newsletter[netlify] |
| `/news` | 200 | 1 | yes | yes | none | 0 | newsletter[netlify] |
| `/news/ehealth-africa-laptops` | 200 | 1 | yes | yes | none | 0 | newsletter[netlify] |
| `/news/jolly-phonics-resources` | 200 | 1 | yes | yes | none | 0 | newsletter[netlify] |
| `/contact` | 200 | 1 | yes | yes | none | 0 | general-enquiry[netlify], partnership-enquiry[netlify], volunteer-enquiry[netlify], academy-enquiry[netlify], newsletter[netlify] |
| `/privacy` | 200 | 1 | yes | yes | none | 0 | newsletter[netlify] |
| `/safeguarding` | 200 | 1 | yes | yes | none | 0 | newsletter[netlify] |
| `/thank-you` | 200 | 1 | yes | yes | none | 0 | newsletter[netlify] |
| `/does-not-exist` | 404 | 1 | yes | yes | none | 0 | newsletter[netlify] |
## Issues found and fixed during testing

| Issue | Fix |
| --- | --- |
| Homepage photo gallery rendered blank (grid rows with no height) | Fixed aspect ratios on each image |
| Call-to-action buttons wrapped onto two lines | Shorter labels and no-wrap |
| Lowercase initials on one partner card | Initials uppercased |
| Wide tables on About, Academy and Impact not reachable by keyboard (axe: scrollable-region-focusable) | Table wrappers made focusable regions with labels |
| Sitemap listed the thank-you page | Excluded by filter |

## Forms

All five forms (general, partnership, volunteer, Academy information, newsletter) render with required-field validation, maximum lengths, a required consent checkbox linked to the privacy notice, a hidden honeypot field and Netlify Forms attributes. No form asks for information about a child; the Academy form says so on screen.

Not yet tested: actual submission and email notification. Netlify Forms only works on a Netlify deployment, so these are checked on the preview (see `LAUNCH_CHECKLIST.md`).

## Not yet tested

- Real devices on a Nigerian mobile network (planned on the Netlify preview: one mid-range Android on 3G/4G)
- Lighthouse scores on the deployed preview
- Form submissions and notification emails
- HTTPS certificate and redirects on daidaitodev.org
