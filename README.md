# NovaGear

A clean, static e-commerce storefront (HTML, CSS, JavaScript) with:
- **Homepage** (`index.html`) — Hero spotlight, trust strip, featured collection, promo banner, newsletter signup, customer support form, and FAQ.
- **Shop Catalog** (`products.html`) — Category filters, search, and price sorting.
- **5 Product Pages** (`products/*.html`) — AeroPulse Running Shoes, Nimbus ANC Headphones, ChronoFit Smart Watch, Nomad Weatherproof Backpack, Lumen Portable Desk Lamp.
- **Cart** (`cart.html`) — Quantity controls, remove items, promo codes (`SAVE10`, `WELCOME20`).
- **Checkout** (`checkout.html`) — Contact, shipping, and payment form (client-side only; no real payments).
- **Order Confirmation** (`thank-you.html`) — Displays the order summary and generated Order ID.

## Hosting
Upload this folder to **Netlify Drop**, **GitHub Pages**, or **Vercel** — no backend or build step required.

For local viewing:
```bash
python -m http.server 8000
```

## Connecting Google Tag Manager
Each HTML file includes a commented GTM `<script>` snippet in `<head>` and `<noscript>` right after `<body>`. Uncomment both blocks and replace `GTM-XXXXXXX` with your Container ID.

Standard `window.dataLayer` ecommerce events (`view_item_list`, `select_item`, `view_item`, `add_to_cart`, `remove_from_cart`, `view_cart`, `begin_checkout`, `add_shipping_info`, `add_payment_info`, `purchase`), `user_data`, `newsletter_signup`, `generate_lead`, and Open Graph / `product:*` meta tags run quietly in the background with no debug UI shown on the site.
