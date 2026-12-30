# Valve Partners

Website for valvepartners.com.  VALVE is the family: Vincent, Ayden, Lauren, Vicki and Eric.

## Pages

- `index.html`: home page of the company, Valve Partners, with its two businesses under it
- `tidegate.html`: the IT service, Tidegate Technology
- `well-run-it.html`: old address, sends people on to `tidegate.html`
- `software.html`: software development and the Hub
- `family.html`: the earlier home page with the five partners, at valvepartners.com/family
- `contact.html`: the one contact form.  Every "Contact Vicki" style link opens it as `contact.html?to=vicki`, so the person is already picked.  Lauren's links can add `&about=sourdough` or `&about=soccer`.
- `buttons.html`: button style options page, six numbered styles (not linked from the menu)
- `tutoring.html`: Ayden's tutoring page (Humboldt County)
- `values.html`: core values page
- `logos.html`: logo options page (not linked from the menu)
- `lauren.html`: Lauren's page, bread and soccer training (bread photos go in `assets/lauren/`)

The first three pages carry their own styles and use `script.js` for the contact form.  Their pictures are in `img/`, made for this site, so no license is needed.

## Logo

The three company pages use the VE logo (inside the pages, icon in `img/mark.svg`).  The family pages keep the one below.

Chosen logo: "Under One Roof" in Gold on Navy (option H4).  Colors: navy #1B1F3B, soft blues #E9EEF6 #C8D4E6 #A6B9D6 #86A0C6, white, gold #C9A227.

- `assets/logo/valve-partners.svg`: main logo, gold on navy
- `assets/logo/valve-partners-light.svg`: version for white backgrounds
- `assets/logo/valve-partners-wide.svg`: wide version for headers and letterhead
- `assets/logo/valve-partners-icon.svg`: icon (site icon and profile pictures)
- `assets/logo/options/`: every option from all rounds

## Custom domain

The site runs at valvepartners.com (CNAME file).  DNS is in Cloudflare, set up the same way as caliit.com: three A records for valvepartners.com (185.199.109.153, 185.199.110.153, 185.199.111.153) and a www CNAME to hbliving33.github.io, all proxied, with SSL/TLS mode Full.

## Settings to change

- After changing `script.js` or `styles.css`, run `python3 stamp.py` so visitors get the new version right away.
- Contact forms: each form saves to the Supabase project "valve-partners" (table `contact_requests`, labeled by `site`) and emails a copy through Web3Forms.  Which inbox each person's messages go to is set in `MAIL_KEY` at the top of `script.js` (every key is Eric's inbox for now).
- Name button style on the home page: the `btn-N` class on `<body>` in `index.html` (1 to 6, see `buttons.html`).
- Vincent's business link (TopFlight Services): his name and the link with `id="vincent-link"` in `index.html`

