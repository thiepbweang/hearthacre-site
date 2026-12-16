# Hearth Acre Investments website

Live: https://hearthacre.netlify.app (main page `us.html`).

- Static HTML, no build step. Netlify deploys every push to `main`, and each production deploy costs 15 of 300 free monthly credits. Work on a staging branch (deploy previews are free) and merge to `main` once a week at most.
- `netlify.toml`: publish folder, security and cache headers. No build plugins (the Lighthouse plugin was removed 2026-12-15; run PageSpeed Insights by hand after a release).
- Forms (`offer`, `call`, `buyers`) are Netlify Forms. Submissions email hearthacrehomes@gmail.com and hearthacreinvestments@gmail.com.
- Video booking link: Google Calendar appointment page (in `us.html`).
- Keep the street address off public pages.
