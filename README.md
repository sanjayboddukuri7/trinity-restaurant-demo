# Trinity Restaurant (Prototype)

A prototype by [Trinity Tech](https://trinity-tech.vercel.app) that explains **what a restaurant website is** and shows **4 sample restaurant websites**.

## Home page

- What a restaurant website does: menu, timings, location, orders and bookings
- What a restaurant keeps on a direct order vs a delivery-app order
- Food-app listing vs your own website
- Cards for each model and what every restaurant site includes

## The 4 restaurant websites

| Model | Made-up restaurant | Special feature |
|---|---|---|
| Cloud kitchen & delivery | Biryani Bazaar | Online ordering: cart, delivery or pickup, coupon `BAZAAR10`, order summary |
| Fine dining | Ember & Oak | Table reservations with dates, time slots, guests and occasion |
| Café & bakery | The Daily Crumb | Custom cake builder with live preview and price |
| South Indian tiffin centre | Annapurna Tiffins | Table QR code that opens a phone menu, plus today's special |

Each website has:

- Photo hero with live open / closed status
- Menu with categories, search, veg-only filter and veg / egg / non-veg marks
- About, photo gallery, reviews, opening hours and Google Maps directions

Restaurants, menus, prices, reviews, addresses and phone numbers are made up. Food photos are free-to-use images from [Unsplash](https://unsplash.com/license), credited in each site's footer. Orders, bookings and cake orders are not sent anywhere and no payment is taken; carts and bookings save only in the visitor's browser.

## Edit or add a restaurant

All content is in `src/restaurants.ts`.

## Run locally

```
npm install
npm run dev
```

Opens on http://127.0.0.1:4100.

## Deploy on Vercel

Import this repository as a new Vercel project (framework: Vite). Build command `npm run build`, output folder `dist`. No environment variables needed.
