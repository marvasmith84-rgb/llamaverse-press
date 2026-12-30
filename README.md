# Llamaverse Press
Independent digital bookstore and free sample library. No framework or build dependencies.

## Setup
Open `docs/index.html` or serve the site with `python -m http.server 8000 --directory docs`.

## Payments
The displayed prices are proposed. Checkout buttons remain disabled until individual product files are uploaded to a verified payment and digital-delivery provider. Set each matching HTTPS link in `docs/assets/checkout.js` and test purchases before promoting. Only previews and cover art are public; full ebooks and manuscripts must stay private and be delivered through the checkout provider.

## Deployment
Netlify: import this repository and use the checked-in netlify.toml (publish directory docs).
GitHub Pages: choose Deploy from a branch, main, /docs.
Netlify's local state is ignored by Git.
