# ZR1X Finder

Mobile-first static landing page for a ZR1X-only buyer / seller lead generation site.

Recommended GitHub repo name: `zr1x-finder`

## Files

- `index.html` — root fallback page
- `corvette-zr1x-for-sale/index.html` — primary SEO landing page
- `styles.css` — mobile-first visual system using rem/em units and em media queries
- `script.js` — mailto form handler
- `assets/zr1x-hero.avif` — hero image
- `favicon.svg` — simple ZR1X icon
- `robots.txt` and `sitemap.xml` — basic SEO files
- `vercel.json` — sends the root URL to `/corvette-zr1x-for-sale` and enables clean URLs

## Before launch

1. Open `script.js`.
2. Replace `contact@zr1xfinder.com` with the email address that should receive leads.
3. Open `index.html`.
4. Replace `https://www.zr1xfinder.com/corvette-zr1x-for-sale` with your real domain/slug when you have it.
5. Open `robots.txt` and `sitemap.xml` and replace the domain there too.

## Deploy to Vercel

No build step is needed. This is a static site.

For Vercel settings:

- Framework Preset: Other
- Build Command: leave blank
- Output Directory: leave blank or `.`
- Install Command: leave blank

## Business model baked into the page

- Buyer lead capture
- Private owner seller lead capture
- Dealer allocation / demo model lead capture
- Seller-paid success fee positioning
- Buyer concierge positioning
- ZR1X-only messaging
