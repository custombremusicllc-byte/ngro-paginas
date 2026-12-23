# Northgate Global — ngro.store

Static pilot site for Northgate Global: Business Tools, Home Living, Pet Care, and the Daily Brief.
Source of truth for the live root site. No popunders, no earnings promises; affiliate links disclosed.

- Contact: contact@ngro.store
- Deploy: files uploaded to Cloudflare R2 prefix `northgate/` and served by the `r2-router` Worker (see deploy notes in the project registry), until Pages is connected to Git.
- Analytics/Adsterra: insert only verified IDs/codes copied from the panels; placeholders are marked in page head comments.

## Professional editorial redesign (2026-12-22)
- Masthead with approved Northgate Global logo (navy #0A1633, gold #C9A24B), section navigation, editorial homepage, article cards, byline/date block, full legal footer, responsive layout, skip link and visible focus.
- Assets `assets/logo.png`, `assets/favicon.png`, `assets/hero.jpg` and `assets/og-image.jpg` are derived from the approved brand identity files and deployed to R2 with the site; regenerate them from the identity masters if the brand changes.
- Style references (structure only, no copied content): see `referentes-estilo-northgate.md` in the project files.
