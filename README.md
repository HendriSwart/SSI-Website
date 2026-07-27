# SSI Group Website — Static Redesign

Visual redesign of https://www.ssigroup.co.za/ as a fully static site. All copy, prices,
images, links, slugs, and functionality (Zoho CRM contact form, Mapplic live sales maps,
Google Maps, YouTube) are carried over from the live site unchanged. See `DESIGN.md` for
the design system.

## Folder layout

```
index.html                          /               Home
current-developments/index.html     /current-developments
ponta-de-cruz/index.html            /ponta-de-cruz
imbali-estate/index.html            /imbali-estate
live-sales-maps/index.html          /live-sales-maps
live-sales-map-ponta-de-cluz/       /live-sales-map-ponta-de-cluz   (historical slug — canonical)
live-sales-map-imbali-estate/       /live-sales-map-imbali-estate
live-sales-map-ponta-de-cruz/       redirect → the "cluz" slug
about/index.html                    /about
contact/index.html                  /contact
thank-you/index.html                /thank-you      (Zoho form return URL)
assets/css/main.css                 all styling (design tokens at the top)
assets/js/main.js                   nav, reveals, parallax, tilt, gallery lightbox
assets/fonts/                       self-hosted Fraunces + Archivo (variable woff2)
photoset/                           all gallery photos (full size + .name_m.jpg thumbnails)
*.jpg / *.png                       logos, billboards (original filenames preserved)
*.pdf                               info packs and floor plans (original filenames preserved)
_redirects                          Netlify redirect config
.htaccess                           Apache redirect + caching config
serve-local.ps1                     local preview server (Windows, no dependencies)
```

## Preview locally

```powershell
powershell -ExecutionPolicy Bypass -File .\serve-local.ps1
# then open http://localhost:8080/
```

Note: the reCAPTCHA on the contact form shows a domain error on localhost — expected.
Its site key is registered to ssigroup.co.za and works once deployed there.

## Deploy

Upload the whole folder (everything except `serve-local.ps1`, `DESIGN.md`, `README.md`,
which are harmless but unnecessary) to any static host:

- **Netlify / Cloudflare Pages:** drag-and-drop the folder. `_redirects` handles the
  `/live-sales-map-ponta-de-cruz` → `/live-sales-map-ponta-de-cluz` redirect and clean URLs
  work automatically (`/about` serves `about/index.html`).
- **Apache hosting (cPanel etc.):** upload to `public_html`. `.htaccess` is included.
- **Nginx:** add `try_files $uri $uri/ =404;` and a 301 for the misspelled map slug.

Point the `www.ssigroup.co.za` DNS at the new host when ready. Canonical URLs in every
page already reference `https://www.ssigroup.co.za/...`.

## Updating content later

- **Prices / specs:** each unit's pricing block lives in `ponta-de-cruz/index.html` or
  `imbali-estate/index.html` inside a `<article class="spec-sheet">`. Prices appear twice
  per unit (the big price and inside the bond-repayment text) — search for the old figure
  (e.g. `R1,380,000`) and replace every occurrence. The home and
  `current-developments` pages repeat the two "From R…" prices — update those too.
- **PDFs (info packs / floor plans):** replace the PDF files in the root keeping the same
  filenames, or update the `href` in both dev pages if the filename changes.
- **Photos:** drop new photos into the matching `photoset/<set>/` folder as `N.jpg` plus a
  small thumbnail named `.N.jpg_m.jpg`, then copy one `<button data-full=…>` block inside
  the relevant `.gallery-grid` and adjust the number.
- **Live sales maps:** the embeds are in the two `live-sales-map-*` pages — the Mapplic
  map ID is in the `data-json` attribute. Swapping a map = swapping that ID.
- **Contact form:** the Zoho CRM form is embedded verbatim (marked with Zoho's
  "Do not remove" comments). If you regenerate the form in Zoho CRM, paste the new embed
  inside `<div class="form-shell">` on `contact`, `ponta-de-cruz` and `imbali-estate`
  pages; the CSS reskin targets Zoho's own class names and will restyle it automatically.
- **Colours / fonts / spacing:** all design tokens are CSS variables at the top of
  `assets/css/main.css`.

## Known content quirks (preserved deliberately from the live site)

These exist on the current live site and were kept byte-for-byte per the redesign brief
("visual redesign only"). Fix them in the HTML if you want:

1. "Imbali **Esate**" headline on Home and Current Developments (missing "t").
2. "2.. Half Size Soccer Field" numbering on the Imbali Features list.
3. "Live Sales Map - Imbali **estate**" heading (lowercase e) on that map page.
4. The nav label "Live Sales Map / Ponta de **Cluz**" and its slug spelling.
5. The Imbali floor-plans PDF is named "Imbali **Esate** - Site - Floor Plans…pdf".

One presentation change: the blue "CONTACT DETAILS" clip-art image was replaced by a
designed "Contact Details" heading (same words). The original image is still in the root
(`Gemini_Generated_Image_9kdqxr9kdqxr9kdq.png`) if you ever want it back.
