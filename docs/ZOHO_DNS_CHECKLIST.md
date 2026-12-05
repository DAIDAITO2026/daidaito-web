# Zoho Mail DNS preservation checklist

Purpose: connect the website without changing anything that delivers email for `@daidaitodev.org`.

## 1. Record the current email records (before any change)

Fill this table from Namecheap > Advanced DNS (and Mail Settings), and from Zoho Mail Admin Console > Domains > daidaitodev.org > Email Configuration. Do not proceed until every row is filled.

| Purpose | Type | Host | Value (copy exactly) | Present? |
| --- | --- | --- | --- | --- |
| Mail exchanger 1 | MX | `@` | `mx.zoho.com` (priority 10) or regional equivalent | |
| Mail exchanger 2 | MX | `@` | `mx2.zoho.com` (priority 20) | |
| Mail exchanger 3 | MX | `@` | `mx3.zoho.com` (priority 50) | |
| SPF | TXT | `@` | `v=spf1 include:zoho.com ~all` or similar | |
| DKIM | TXT | `<selector>._domainkey` | `v=DKIM1; k=rsa; p=...` | |
| DMARC | TXT | `_dmarc` | `v=DMARC1; ...` | |
| Zoho domain verification | TXT or CNAME | as issued by Zoho | | |
| Any other Zoho record | | | | |

The MX hostnames and priorities above are typical; the account may use a regional variant (for example `mx.zoho.eu`). Copy what is actually there.

Save the screenshots in the Foundation's records with the date.

## 2. Rules during the website change

- Do not change nameservers.
- Do not edit, delete or re-create any row recorded in section 1.
- Do not change the Mail Settings dropdown in Namecheap.
- Do not add a CNAME on `@`.
- Do not add a second SPF record. If a future service needs to send email as `@daidaitodev.org` (for example form notifications), its `include:` is added to the existing SPF record, with approval, as a separate change.
- Only the `@` ALIAS (or A) and `www` CNAME records in `DOMAIN_CONNECTION.md` are added.

## 3. Checks after the change

| Check | How | Result |
| --- | --- | --- |
| MX unchanged | Compare Advanced DNS with the "before" screenshot | |
| SPF, DKIM, DMARC unchanged | Same comparison | |
| Inbound mail | Send from an outside address to info@daidaitodev.org | |
| Outbound mail | Send from info@daidaitodev.org to an outside address; check it is not in spam | |
| Authentication | In the received message, view original headers: SPF pass, DKIM pass, DMARC pass | |
| Zoho console | Zoho Admin Console shows MX, SPF and DKIM as verified | |

If any check fails, roll back the website records immediately (see `DOMAIN_CONNECTION.md`) and compare against the screenshots.
