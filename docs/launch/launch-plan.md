# Launch plan and go / no-go gates

As of 2026-12-15. Companion to `README.md` (the checklist) and `instagram/` (the social kit).

## Where things stand
- **Ready:** app code (type-checks clean, 467 tests pass), website live at three63.com, waitlist form fixed and working, privacy and terms live, support@three63.com forwarding, App Store copy and answers drafted, database hardened, social kit built.
- **Not started, as far as the database shows:** no new account has been created since 2026-11-18 and there are no new waitlist sign-ups since the 2026-11-21 fix, so the TestFlight sign-up test has not been run.
- **Warning sign (2026-12-15):** the Supabase project did not answer for about a minute (HTTP 526, then recovered, and it reports a newer database version than a month ago). It is on the free tier, which pauses after a week of inactivity. A launch cannot depend on that.

## Gates: all must be true before you announce "available"
| Gate | Who | Check |
|------|-----|-------|
| Supabase on Pro (no pausing), leaked-password protection on, backups on | Owner | Dashboard shows Pro; advisor "leaked password" warning gone |
| "Confirm email" ON after the sign-up test passes | Owner | New sign-up needs the Resend email |
| Anthropic spend cap set | Owner | Cap visible in the Anthropic console |
| TestFlight build passes `testflight-qa-checklist.md` on a real iPhone | Owner | Every box ticked, incl. two-account DMs, AI, deletion |
| Demo accounts for App Review created, confirmed, friended | Owner | Credentials in the review notes |
| Reports process in place (Terms promise 24 h) | Owner | You know who checks `reports` and get an alert |
| Test accounts removed (keep the two demo accounts) | Owner, with me | Count in `auth.users` is what you expect |
| Listing, screenshots, privacy answers entered; build submitted | Owner | Status "Waiting for Review" |
| Approved by Apple | Apple | Status "Ready for Sale" (or phased release started) |

## Timeline (counting from the day you submit, T)
- **T minus 14 to 8:** Pro plan, Apple account and record, first Xcode archive, TestFlight internal test, QA checklist. Social: `s01` teaser and the carousel (the waitlist works now).
- **T minus 7 to 1:** Confirm email on, demo accounts, screenshots (6.9 inch), listing entered. Social: `s02` question story, `s03` poll, the reel.
- **T:** submit for review. Allow 1 to 2 days, and plan for one rejection round. Do not announce a date yet.
- **Approval day:** release (manual or phased). Post the "Now on the App Store" slides; email the waitlist (draft it with me; sending is your call). Watch Supabase, `reports` and the support inbox for the first 48 hours.
- **T plus 1 to 7:** one post per feature; answer every question and report quickly; fix the first crash.

## Metrics worth looking at
Waitlist rows per day, TestFlight installs and crashes (App Store Connect), accounts created, entries written on day one, reports received, support emails.

## Risks to watch
- Free-tier pause or an upgrade window takes the backend dark (seen today).
- Copy that promises more than the app does ("up to eight friends", "simple subscription"): resolve before release.
- Reports promised within 24 hours with no alerting.
