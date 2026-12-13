# JAM store

Storefront for JAM (women's matching sets), live at https://sa-jam.com. Static site, no build step, Arabic and right to left.

## Files

- `index.html`: the page shell (top line, header, footer, cart drawer). Every view is drawn into `<main id="app">`.
- `css/style.css`: the whole look. White page, black type, no rounded corners; the clothes are the only color. The tokens are at the top of the file.
- `js/data.js`: products, prices, stock and shipping rules.
- `js/app.js`: pages (home, shop, product, checkout, delivery and returns), cart, and the calls to the shop API.
- `fonts/`: IBM Plex Sans Arabic (all Arabic text, thin for headings) and Bodoni Moda (the logo and the Latin set names). Both under the SIL Open Font License.
- `img/`: product photos.
  - `img/<id>.webp`: the photos copied from the Salla store by `.github/workflows/photos.yml` (street shots and flat lays). Run the workflow again from the Actions tab if a Salla photo is added to `js/data.js`.
  - `img/studio/<id>.webp`: the same on-model shots cut out and set on a plain studio backdrop. The site shows these, not the street shots. A new Salla photo needs a studio version made the same way before it is listed.
  - `img/versailles-*.webp` (900 by 1200): added by hand, already on a studio backdrop.
- `supabase/`: the shop API (orders, stock, payment check). See `supabase/README.md`.

## Pages

Addresses are hash routes: `#/` home, `#/shop` every set, `#/set/amalfi` one set, `#/p/amalfi/pink` a product, `#/checkout`, `#/returns` (delivery and returns).

## Changing things

- New color or set: add a row to `ROWS` in `js/data.js` (and the set to `SETS` and `SET_ORDER`), add the stock row in Supabase, add the photos.
- Price or shipping: `PRICE`, `COMPARE_AT`, `SHIPPING` in `js/data.js`. A set with its own price carries `price`, `compareAt` and `offer` in `SETS` (Versailles does). The database has its own copy of the prices and of the free shipping limit (`products.price`, `create_order`) and must match.
- After any change to a CSS or JS file, raise the `?v=` number on its tag in `index.html` so browsers fetch the new file.

## Checkout

Payments are by Moyasar (mada, Visa, Mastercard). Checkout only takes payments when the shop API says payments are on. Until then the form validates and shows a preview notice. While the API is in test mode, checkout opens only for a visitor who came in through `/?test=1`. Live mode starts by itself once the live Moyasar keys are saved in Supabase (see `supabase/README.md`).
