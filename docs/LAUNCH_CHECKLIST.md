# Production launch checklist

Nothing goes to daidaitodev.org until the Executive Director approves in writing (item 7).

## 1. Content approval

- [ ] Executive Director has reviewed every page on the Netlify preview
- [ ] Written confirmation of parental or guardian consent for the classroom photographs (or a list of approved photos)
- [ ] Vision and mission: confirm Board adoption, or keep hidden (`visionMissionAdopted` in `src/data/organisation.ts`)
- [ ] Management team titles confirmed for public display, and each person agrees to be named
- [ ] Privacy notice and safeguarding statement approved (they show a "draft" label until then)
- [ ] The two news posts approved
- [ ] Partner logos obtained with permission, or approval to launch without logos

## 2. Accounts and access

- [ ] GitHub repository created in the DAIDAITO account; code pushed
- [ ] Netlify site connected to the repository; build succeeds
- [ ] Netlify team access for the Foundation's administrator

## 3. Preview checks (on `<site>.netlify.app`)

- [ ] Every page loads; navigation and mobile menu work
- [ ] Each form submits and appears in Netlify > Forms
- [ ] Email notification for each form reaches info@daidaitodev.org
- [ ] Spam test: a submission with the honeypot filled is rejected
- [ ] Lighthouse (mobile): Performance 90+, Accessibility 95+, Best Practices 95+, SEO 95+
- [ ] Test on one Android phone over mobile data

## 3a. Before connecting the domain

- [x] Remove the preview-only `X-Robots-Tag` line from `netlify.toml` and redeploy (5 Dec 2026)

## 4. DNS (see `DOMAIN_CONNECTION.md` and `ZOHO_DNS_CHECKLIST.md`)

- [ ] Zoho records recorded and screenshotted (checklist section 1)
- [ ] Netlify shows the exact target values for daidaitodev.org
- [ ] Approval obtained to add the two website records
- [ ] Records added; nothing else changed

## 5. After DNS

- [ ] https://daidaitodev.org and https://www.daidaitodev.org load over HTTPS
- [ ] Force HTTPS enabled
- [ ] Email checks passed (Zoho checklist section 3)
- [ ] Sitemap submitted to Google Search Console

## 6. Compliance reminders

- [ ] Tax clearance certificate renewed (current one expires 31 December 2026)
- [ ] Address on the next TCC corrected to No. 106, Ramin Gemu Street

## 7. Approval

- [ ] Executive Director's written approval to publish to the production domain: date ______
