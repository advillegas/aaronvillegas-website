# Domain setup: aaronvillegas.com

Registrar: **Namecheap**. DNS host: **Vercel** (recommended) or Namecheap.

## Option A — Vercel nameservers (recommended)

1. In Vercel: Project → Settings → Domains → add `aaronvillegas.com`. Vercel will show two nameservers (e.g. `ns1.vercel-dns.com`, `ns2.vercel-dns.com`).
2. In Namecheap: Domain List → Manage → **Nameservers** → "Custom DNS" → paste the two Vercel nameservers → save.
3. Wait for propagation (minutes to a few hours, up to 48h worst case). Vercel auto-issues an SSL cert once DNS resolves.

After that, manage DNS records (MX, TXT for email, etc.) in Vercel.

## Option B — Keep Namecheap DNS, point records at Vercel

Use this if you want to keep email/MX management at Namecheap.

In Namecheap → Advanced DNS, set:

| Type  | Host | Value                  | TTL       |
| ----- | ---- | ---------------------- | --------- |
| A     | @    | `76.76.21.21`          | Automatic |
| CNAME | www  | `cname.vercel-dns.com` | Automatic |

Remove any existing parking / URL Redirect / conflicting A records on `@` and `www`.

In Vercel: add both `aaronvillegas.com` and `www.aaronvillegas.com` to the project. Pick one as primary; Vercel will redirect the other.

## Option C — Transfer registrar to Vercel (not required)

You only need this if you want Vercel to be the registrar of record. Most people don't.

Requirements: domain >60 days old at Namecheap, no recent transfers.

1. Namecheap: Domain → unlock + disable WhoisGuard temporarily + request EPP/auth code (emailed to you).
2. Vercel: Domains → "Transfer in" → enter domain + auth code + pay one year renewal (at-cost).
3. Approve the transfer email from Namecheap. Takes 5–7 days.

DNS continues working through the transfer if you've already configured Option A or B.
