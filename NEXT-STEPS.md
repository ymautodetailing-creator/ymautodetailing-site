# YM Auto Detailing website: handoff and next steps

## What this is
A rebuilt version of www.ymautodetailing.com (currently hosted on Duda by the agency Detailers Roadmap).
Same pages, prices, photos and web addresses, but hosted for free on Cloudflare.

- Working preview: https://ym-auto-detailing.ym-auto-detailing.workers.dev
- The preview is hidden from Google on purpose (`indexable: false` in `src/config.mjs`) so it doesn't compete with the current live site.
- How the code is organized: see `AGENTS.md`. How to edit and publish: see `README.md`.

## Current setup and costs
| Item | Today | After switching |
|---|---|---|
| Website hosting | Paid to the agency (amount unknown) | $0 (Cloudflare free plan) |
| Domain (ymautodetailing.com) | Owned in the owner's Squarespace account, about $20/year, renews June 1, 2027 | Same (or about $10.50/year if moved to Cloudflare later) |
| Jobber (booking/invoicing) | $120/month ($1,440/year) | Keep, downgrade to Core (about $29–49/mo), or switch to Square Appointments free + Google Voice free |
| Email at the domain | None | Free forwarding through Cloudflare (e.g. info@ymautodetailing.com → Gmail) |
| Quote form | Part of the agency site | Free (Web3Forms, 250 requests/month) |

## Next steps (in order)
1. **Install the tools:** Node.js LTS (nodejs.org) and Google Antigravity (antigravity.google). Unzip this folder and open it in Antigravity.
2. **Preview the site on your computer:** run `npm install`, then `npm run preview`, then open http://localhost:4321
3. **Create a free Cloudflare account** at cloudflare.com.
4. **Publish to your own Cloudflare account:** run `npx wrangler login` (one time), then `npm run deploy`. You get your own preview link ending in `.workers.dev`.
5. **Add your domain to Cloudflare:** Cloudflare dashboard → Add a domain → `ymautodetailing.com` → Free plan. Cloudflare shows 2 nameservers.
6. **Point the domain at Cloudflare (in Squarespace):** Domains → ymautodetailing.com → DNS settings.
   - If DNSSEC is on, turn it OFF first.
   - Domain Nameservers → Use custom nameservers → delete all 8 current entries and enter Cloudflare's 2.
   - Wait for Cloudflare's "your domain is active" email (usually under an hour, up to 24 hours). The old site keeps working meanwhile.
   - The domain currently only points to the Duda website. There are no email or verification records to copy over.
7. **Connect the domain to the site:** Cloudflare dashboard → Workers & Pages → ym-auto-detailing → Settings → Domains & Routes → add `www.ymautodetailing.com` and `ymautodetailing.com` as Custom domains. Then add a redirect so `ymautodetailing.com` goes to `www.ymautodetailing.com` (Rules → Redirect Rules → "Redirect from root to WWW" template).
8. **Turn Google indexing on:** in `src/config.mjs` set `indexable: true`, then run `npm run deploy`.
9. **Check www.ymautodetailing.com shows the new site** on a phone and a computer.
10. **Cancel the agency/Duda plan.** Check the contract for a notice period or cancellation fee first.

## Optional, anytime
- **Quote form by email:** get a free key at web3forms.com, then put it in `web3formsKey` in `src/config.mjs` and deploy. Without it, the form opens a pre-filled text message to (407) 779-9257 instead.
- **Reviews:** paste 4–6 real Google reviews into the `reviews` list in `src/config.mjs`.
- **Booking:** every "Schedule Online" button uses `bookingUrl` in `src/config.mjs`. It currently points to Jobber. If switching to Square, paste the Square booking link there.
- **Domain email:** Cloudflare dashboard → Email → Email Routing.

## Questions the owner should answer about the content
- System X Crystal+ is titled "2 Years" but its description says "up to 3 years." Which is right?
- Which Jobber features are actually used (online booking, quotes/invoices, payments, automated texts)? This decides whether to keep, downgrade or switch.
