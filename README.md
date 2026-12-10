https://www.patelpoultry.co.in/
# BPM — Poultry & Veterinary Solutions (Phase 1)

A static catalogue and enquiry-oriented website built with HTML, CSS and vanilla JavaScript.

## Included
- BPM logo supplied by the business owner
- Responsive homepage, solutions and product catalogue sections
- Search, category filters and A–Z sorting
- Product detail modal with category-specific cautionary notes
- Static enquiry form validation
- No live checkout, customer accounts, database, backend or payment processing

## Run locally

1. Extract the project folder.
2. Open `index.html` directly in a browser, or start a local static server from the project folder:

   ```powershell
   py -m http.server 5500
   ```

3. Visit `http://localhost:5500`.

## Customize before publishing

1. Replace the illustrative entries in `js/app.js` with BPM's approved product catalogue.
2. Update `CONTACT_EMAIL` in `js/app.js` with BPM's actual enquiry email.
3. Add BPM's actual phone number, address, social profiles and business details after confirming them.
4. Confirm all product names, labels, product images, availability and regulatory details before publication.
5. Never add vaccine dosing or administration instructions unless they are taken from approved product labelling and reviewed by a qualified veterinary professional.

## Deploy to Cloudflare Pages

For a Git-connected Pages project, push the contents of this folder to a GitHub repository. In Cloudflare Pages, connect the repository, set the build command to `exit 0`, and set the build output directory to `.`. For Direct Upload, upload the contents of this folder (not the parent folder) as a Pages project.

## Phase 1 limitation

The contact form only validates the fields in the browser. It does not submit or store a request unless a real email address is configured, in which case it opens the visitor's email application with a prefilled message. A proper online enquiry workflow will be added with the backend in a later phase.
