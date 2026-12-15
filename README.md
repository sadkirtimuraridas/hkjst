# Hare Krishna Jan Seva Trust — Phase 3

A responsive standalone website built with HTML5, CSS3 and Vanilla JavaScript.

## Run locally

Open `index.html` in a browser, or serve this folder with a local static server (recommended):

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Project structure

- `index.html` — homepage, gallery, donation information and contact enquiry form
- `css/style.css` — design foundation, homepage styles and interactive component styles
- `css/responsive.css` — responsive breakpoints
- `js/main.js` — mobile navigation, gallery lightbox, donation enquiry selection and form validation
- `assets/images/` — supplied programme photographs
- `assets/videos/` — reserved for an approved Trust video asset

## Phase 3 functionality

- Mobile navigation opens and closes accessibly; the page remains scrollable while the menu is open.
- Gallery lightbox supports previous/next controls, keyboard arrows, Escape to close and focus return.
- Donation and volunteering links preselect the relevant enquiry type in the contact form. No payment processing is present.
- Contact form validates name, email, enquiry type and message in the browser. Valid submission opens a prefilled email draft addressed to the Trust; it does not send automatically and does not require a backend.
- Native HTML5 video enhancement is ready for an approved `<video data-seva-video>` element. No video file was supplied, so no video content or player section has been fabricated.

## Important content and privacy notes

- Donation bank/UPI details have not been published; visitors are directed to contact the Trust for verified details.
- No payment gateway or payment processing is implemented.
- The contact form does not store or transmit data to a server. It prepares an email draft in the visitor's email application.
- No street address, map pin, event date, beneficiary count or programme statistics have been invented.

## Verification

- Local image, stylesheet and script paths were checked and resolve.
- JavaScript syntax passes `node --check`.
- CSS brace counts are balanced.
- HTML was parsed; all eight homepage sections, six gallery triggers and the contact form are present.
- Manual testing on physical mobile devices and in target browsers is still recommended before deployment.


## Phase 4 — Additional pages

Added dedicated `about.html`, `gallery.html`, and `contact.html` pages. The pages reuse the approved header, footer, logo, styles, and navigation behaviour. Gallery images open in the existing lightbox. The contact form retains the client-side validation and email-draft workflow; it does not send data to a server.


## Phase 5 — Testing and optimisation

- Added page-specific SEO titles and meta descriptions for all four pages.
- Added Open Graph and Twitter summary metadata for social sharing previews.
- Added a compact PNG favicon generated from the supplied Trust logo.
- Added a basic `robots.txt` allowing public pages to be crawled.
- Preserved deferred JavaScript, responsive CSS, lazy-loaded below-the-fold images, and metadata-only video preloading.
- Domain-specific canonical URLs and sitemap entries are intentionally not included until the production domain is confirmed.
- Automated checks cover local asset references, page metadata, headings, JavaScript syntax and CSS structure. Manual testing on real phones and multiple browsers is still required.
