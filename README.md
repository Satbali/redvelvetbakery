# Red Velvet Bakery — React Storefront

Modern editorial React web application for **Red Velvet Bakery** (Gardanibagh, Patna, Bihar 800001).

> **Note:** This build is a complete frontend storefront designed so backend APIs (Node/Express, Django, Firebase, Supabase, or Instagram Graph API) can be plugged in later via `src/services/orderService.js`.

## Business Details Included
- **Name:** Red Velvet Bakery
- **Google Rating:** 4.8 ★ (94 Reviews)
- **Address:** Evergreen Complex, Alkapuri More, PNB ATM Building, Gardanibagh, Patna, Bihar 800001
- **Hours:** Open Daily · Closes 9:00 PM
- **Phone / WhatsApp:** `096933 60075` (`https://wa.me/919693360075`)
- **Instagram:** [@redvelvet__bakery](https://www.instagram.com/redvelvet__bakery?hvrq=aXc4YmkyaWdnYWRn)
- **Google Maps & Order Online links** integrated directly in the header, menu, and location sections.

## Features
- Editorial patisserie aesthetic (velvet crimson, warm cream, champagne accents, Playfair Display + Plus Jakarta Sans)
- Interactive cake catalog with category filters, live search, and 100% Eggless toggle
- Product detail modal with weight selector (`0.5 kg` – `2 kg`), eggless/classic toggle, and custom cake message
- **Custom Cake Studio**: interactive cake estimator (occasion, flavor, weight, style, date, lettering) with pre-filled WhatsApp quote link and local draft saving
- **Instagram Feed Showcase** (`@redvelvet__bakery`) with reel badges and lightbox preview
- Slide-over **Bag / Cart Drawer** with `localStorage` persistence, store pickup vs. Patna delivery toggle, pre-formatted WhatsApp order summary, and backend-ready checkout stub
- Mobile-responsive navigation, smooth Framer Motion animations, and toast feedback

## Getting Started
```bash
npm install
npm run dev
```

To build for production:
```bash
npm run build
```

## Connecting a Backend Later
Update the async functions in [`src/services/orderService.js`](src/services/orderService.js):
- `fetchMenuCatalog()` → `GET /api/menu`
- `fetchInstagramFeed()` → `GET /api/instagram-feed` (Instagram Graph API proxy)
- `submitOrder(payload)` → `POST /api/orders`
- `submitCustomCakeInquiry(payload)` → `POST /api/custom-inquiries`
