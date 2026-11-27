# Aivra by Shree Creation — website

Static site (HTML, CSS, JS). No build step, no server needed. Host on any static host
(Netlify, Vercel, Cloudflare Pages, GitHub Pages, cPanel, etc.).

## Pages
- `index.html` — Home (Collections and About Us are sections on this page)
- `products.html` — Shop with category filters and sorting (`?cat=festive` opens a category)
- `contact.html` — Contact form, WhatsApp, map

## Change business details (one place)
Edit `js/config.js`:
- `whatsappNumber` — digits only with country code, e.g. `919876543210`
- phone, email, address, map text, opening hours, social links, brand name
- `contactFormEndpoint` — optional Formspree/Getform/Web3Forms URL to get form messages by email.
  If empty, the contact form sends its message to your WhatsApp.

## Add / edit products
Edit `js/products.js`. Copy any product block, change the fields, save. Prices are plain numbers.

## Add real photos
1. Put images in `images/` (portrait 4:5, about 800 x 1000 px, JPG/WebP, under 150 KB each).
2. In `js/products.js`, add `image: "images/my-kurti.jpg"` to a product,
   or `image` on individual colours so the photo changes when a colour is selected.
Until a photo is added, a styled kurti illustration is shown.

## Before going live
- Replace the placeholder phone number, WhatsApp number and email in `js/config.js`.
- Replace the sample testimonials in `index.html` with real customer reviews.
- Check the pre-written text (shipping threshold, "Fits You Right", etc.) matches your policies.
- Update the domain in `<link rel="canonical">`, `robots.txt` and `sitemap.xml` if different from `shreecreationjaipur.com`.
- Add this website link to your Google Business Profile.
