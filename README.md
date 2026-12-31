# Hearth Acre Investments website

Live: https://hearthacre.netlify.app (main page `us.html`).

- Static HTML, no build step. Publish rule (operating manual, section 14): open a PR, let the free Deploy Preview build, check phone and desktop, then click "Publish deploy" on that preview at app.netlify.com/projects/hearthacre/deploys (0 credits). Never click "Trigger deploy": a production build costs 15 of the 300 monthly credits. Builds from `main` are skipped on purpose, so `main` is the record and the published preview is the live site.
- `hearthacre.com` is not this site (it is a parked domain). Never give it out.
- `netlify.toml`: publish folder, security and cache headers. No build plugins (the Lighthouse plugin was removed 2026-12-15; run PageSpeed Insights by hand after a release).
- Forms (`offer`, `call`, `buyers`) are Netlify Forms. Submissions email hearthacrehomes@gmail.com and hearthacreinvestments@gmail.com.
- Video booking link: Google Calendar appointment page (in `us.html`).
- Keep the street address off public pages.
