# Connecting daidaitodev.org to Netlify

Domain: `daidaitodev.org`, registered at Namecheap. Nameservers stay at Namecheap. Email stays on Zoho Mail.

No DNS change is made without written approval from the Executive Director. Complete `ZOHO_DNS_CHECKLIST.md` first.

## Current state (5 December 2026)

An automated request to https://daidaitodev.org on 5 December 2026 got no response, so no website appears to be served on the domain yet. Confirm by looking at the Namecheap Advanced DNS tab before starting. Namecheap may have default parking records for `@` and `www`.

## Approach

Netlify supports domains whose DNS stays with an outside provider ("external DNS"). Two website records are needed and nothing else:

| Host | Type | Value | Purpose |
| --- | --- | --- | --- |
| `@` | ALIAS | `apex-loadbalancer.netlify.com` | Points daidaitodev.org to Netlify. Namecheap supports ALIAS records |
| `www` | CNAME | `<site-name>.netlify.app` | Points www.daidaitodev.org to the Netlify site |

If ALIAS is unavailable on the account, use instead: `@` A record `75.2.60.5` (Netlify's published load balancer IP for the standard network).

Never create a CNAME record on `@`. A CNAME at the root would override the MX and TXT records and stop email.

Netlify recommends `www` as the primary domain when DNS is external, because a www CNAME routes through Netlify's global network while a root record points at a single load balancer. The brief names `https://daidaitodev.org` as the address, so the site is configured with the root as canonical. Choosing `www` as primary later is a one-line change in `astro.config.mjs` and a setting in Netlify. Decision for management.

## Steps

### A. Netlify (no DNS impact)

1. Connect the GitHub repository to a new Netlify site. Build command `npm run build`, publish directory `dist` (already in `netlify.toml`).
2. Deploy and review the preview at `<site-name>.netlify.app`.
3. In Netlify > Forms, enable form detection and add an email notification to `info@daidaitodev.org` for each form.
4. In Netlify > Domain management, add `daidaitodev.org` as a custom domain. Choose "Add domain" and do not choose "Set up Netlify DNS". Netlify will show "Awaiting External DNS" and the exact target values for this site.
5. Copy the exact values Netlify shows. Use them in place of the values in the table above if they differ.

### B. Namecheap (requires approval)

1. Sign in to Namecheap > Domain List > `daidaitodev.org` > Manage.
2. On the Domain tab, confirm Nameservers reads "Namecheap BasicDNS". Do not change it.
3. Open Advanced DNS. Take a full-page screenshot of every record before editing and save it with the date.
4. Under Host Records, delete only parking or redirect records on `@` and `www` (for example a `URL Redirect Record` on `@`, or a CNAME `www` pointing to `parkingpage.namecheap.com`).
5. Add the two records from the table above. TTL: Automatic.
6. Do not touch the Mail Settings section, MX records, or any TXT or CNAME record listed in the Zoho checklist.
7. Take a second screenshot after saving.

### C. Verify

1. Wait 30 minutes to a few hours for propagation.
2. In Netlify, Domain management should show the domain as verified. Netlify then issues the free Let's Encrypt HTTPS certificate automatically.
3. Turn on "Force HTTPS".
4. Check https://daidaitodev.org and https://www.daidaitodev.org both load and one redirects to the other.
5. Send a test email to `info@daidaitodev.org` from an outside address, and send one from it. Both must arrive.
6. Run the email checks in `ZOHO_DNS_CHECKLIST.md` section 3.

## Rollback

Delete the two records added in step B5 and restore the parking records from the "before" screenshot. Email records are never edited, so rollback does not affect mail.
