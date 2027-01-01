# NovaGear — Dummy E-Commerce Website for GTM, GA4, Google Ads & Meta Ads Practice

A clean, zero-backend static e-commerce store built specifically to help you host and practice **all 33 Google Tag Manager, GA4, Google Ads, Meta Pixel, and Meta Tags topics**.

## Pages Included
- **`index.html`** — Homepage (Hero, all 5 products, File Downloads, Outbound & Cross-Domain links, Mock Video Play event, Newsletter & Lead Inquiry forms, FAQ accordion, and Scroll Depth markers at ~35%, ~55%, ~75%, ~90%)
- **`products.html`** — Catalog of all 5 products with category filters, search, and price sorting
- **5 Dedicated Product Pages** (`products/*.html`):
  1. `products/aeropulse-running-shoes.html` (`SKU-101` — Footwear — `$129.00`)
  2. `products/nimbus-anc-headphones.html` (`SKU-102` — Audio — `$249.00`)
  3. `products/chronofit-smart-watch.html` (`SKU-103` — Wearables — `$199.00`)
  4. `products/nomad-backpack.html` (`SKU-104` — Accessories — `$89.00`)
  5. `products/lumen-desk-lamp.html` (`SKU-105` — Accessories — `$59.00`)
- **`cart.html`** — Shopping Cart (quantity updates, item removal, coupon codes **`SAVE10`** and **`WELCOME20`**)
- **`checkout.html`** — Checkout Page (dummy contact, shipping, payment & Enhanced Conversions fields)
- **`thank-you.html`** — Order Confirmation Page (unique `transaction_id`, refresh guard + manual **Re-fire purchase event** button, `user_data` preview, `gclid`/`fbclid` readout)
- **`tracking-guide.html`** — In-site 33-Topic GTM Practice Lab

## Extra Built-in Helpers
- **Live DataLayer Log Drawer**: Click the floating **DataLayer Log** button in the bottom-right corner on any page to inspect every `window.dataLayer.push()` in real time.
- **Sample Download Files** (`downloads/`): `novagear-catalog.pdf`, `novagear-size-guide.csv`, and `warranty-info.txt`.
- **Rich Open Graph & Product Meta Tags**: Every page includes `og:*` and `product:*` tags so the **Meta Tags** browser extension displays full metadata.

---

## Step 1: Run Locally or Host for Free
### Option A — Host Free on Netlify Drop (Fastest, 1 minute)
1. Go to https://app.netlify.com/drop
2. Drag and drop this entire folder (`Test`) into the browser.
3. You immediately get a live `https://*.netlify.app` URL (works great with GTM Preview Mode, Meta Pixel Helper, and GA4 DebugView!).

### Option B — Host Free on GitHub Pages
1. Push this folder to a GitHub repository.
2. Go to **Settings → Pages → Build and deployment → Branch: `main` / `/ (root)`**.
3. Save and open the generated `https://<username>.github.io/<repo>/` URL.

### Option C — Run Locally with Python
```bash
python -m http.server 8000
```
Then open `http://localhost:8000`.

---

## Step 2: Connect Your Google Tag Manager Container
1. Go to [Google Tag Manager](https://tagmanager.google.com/) and create an **Account** + **Web Container**.
2. Copy your Container ID (looks like `GTM-XXXXXXX`).
3. In **all HTML files** (`index.html`, `products.html`, `cart.html`, `checkout.html`, `thank-you.html`, `tracking-guide.html`, and the 5 files inside `products/`):
   - Uncomment the `<script>` GTM block in `<head>` and replace `GTM-XXXXXXX` with your ID.
   - Uncomment the `<noscript>` GTM block right after `<body>` and replace `GTM-XXXXXXX` with your ID.
4. Keep `window.dataLayer = window.dataLayer || [];` **above** the GTM `<script>`.

---

## Step 3: Core `dataLayer` Events Already Firing

| Event Name | Where It Fires | Key Parameters |
|---|---|---|
| `page_context_ready` | Every page load | `page_type`, `page_category`, `currency`, `gclid`, `fbclid`, `cart_item_count` |
| `view_item_list` | Homepage & Catalog | `ecommerce.item_list_name`, `ecommerce.items[]` |
| `select_item` | Clicking a product card | `ecommerce.items[]` |
| `view_item` | Each of the 5 product pages | `ecommerce.value`, `ecommerce.currency`, `ecommerce.items[]`, `content_ids`, `content_name` |
| `add_to_cart` | Any **Add to Cart** / **Buy Now** click | `ecommerce.value`, `ecommerce.items[]`, `content_ids`, `added_quantity` |
| `remove_from_cart` | Removing item on Cart page | `ecommerce.value`, `ecommerce.items[]` |
| `view_cart` | Cart page load | `ecommerce.value`, `ecommerce.coupon`, `ecommerce.items[]` |
| `coupon_applied` | Applying `SAVE10` or `WELCOME20` | `coupon` |
| `begin_checkout` | Checkout page load | `ecommerce.value`, `ecommerce.items[]`, `content_ids`, `num_items` |
| `add_shipping_info` | Changing shipping tier / submitting checkout | `ecommerce.shipping_tier`, `ecommerce.value` |
| `add_payment_info` | Submitting checkout | `ecommerce.payment_type`, `ecommerce.value` |
| `purchase` | Thank You page | `ecommerce.transaction_id`, `ecommerce.value`, `ecommerce.tax`, `ecommerce.shipping`, `ecommerce.currency`, `ecommerce.items[]`, `user_data`, `content_ids`, `num_items` |
| `newsletter_signup` | Homepage newsletter form | `form_id`, `user_data.email` |
| `generate_lead` | Homepage inquiry form | `form_id`, `inquiry_topic`, `value`, `currency`, `user_data.email` |
| `faq_toggle` | Clicking FAQ item | `faq_question` |
| `video_start_custom` | Clicking mock video button | `video_title`, `video_duration` |
| `file_download_custom` | Clicking `.pdf` / `.csv` / `.txt` links | `file_name`, `file_extension`, `link_text` |
| `outbound_click_custom` | Clicking external footer/card links | `outbound_platform`, `link_url`, `link_text` |
| `product_filter` | Clicking category filter pills | `filter_category` |
| `search` | Typing in catalog search box | `search_term` |

---

## Step 4: Quick Setup Checklist for GA4, Google Ads & Meta Pixel
1. **GA4**
   - Create a **Google Tag** with your Measurement ID (`G-XXXXXXXXXX`) firing on **Initialization – All Pages**.
   - Create **GA4 Event** tags for `view_item`, `add_to_cart`, `begin_checkout`, `purchase`, `newsletter_signup`, `generate_lead` (enable **Send Ecommerce data → Data Layer**!).
2. **Google Ads**
   - Add **Conversion Linker** tag on **All Pages**.
   - Add **Google Ads Conversion Tracking** tag triggered on Custom Event `purchase`:
     - Conversion Value: `{{DLV - ecommerce.value}}`
     - Transaction ID: `{{DLV - ecommerce.transaction_id}}`
     - Currency Code: `{{DLV - ecommerce.currency}}`
   - Enable **Enhanced Conversions** using a **User-Provided Data** variable pointing to `user_data.email`, `user_data.phone_number`, and `user_data.address`.
   - Test click-ID capture by visiting your site with `?gclid=TEST12345`.
3. **Meta Pixel + Meta Pixel Helper**
   - Create a **Custom HTML** base pixel tag firing on **All Pages**.
   - Create event tags for `ViewContent` (`view_item`), `AddToCart` (`add_to_cart`), `InitiateCheckout` (`begin_checkout`), `Lead` (`generate_lead`), and `Purchase` (`purchase`).
   - Install **Meta Pixel Helper** Chrome extension and walk through Home → Product → Add to Cart → Checkout → Thank You to verify green checkmarks!
