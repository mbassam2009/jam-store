# JAM store

Storefront for JAM (velvet abayas and women's two-piece sets), live at https://sa-jam.com. Static site, no build step. English by default, with Arabic one tap away: the same pages, translated and laid out right to left.

## Files

- `index.html`: the page shell (top line, header, footer, bag drawer). Every view is drawn into `<main id="app">`.
- `css/style.css`: the whole look. White page, black type, no rounded corners; the clothes are the only color. The tokens are at the top of the file. It uses logical properties (`inline-start`, `inline-end`), so one stylesheet serves both directions.
- `js/lang.js`: picks the language before the page paints. English unless the visitor chose Arabic earlier, or came in through `/?lang=ar`.
- `js/data.js`: products, prices, stock and shipping rules. Every name a shopper reads is there in `en` and `ar`.
- `js/app.js`: the words of the interface in both languages (`T`), the pages (home, listings, product, checkout, delivery and returns), the bag, and the calls to the shop API.
- `fonts/`: IBM Plex Sans and IBM Plex Sans Arabic (text; thin Arabic for Arabic headings) and Bodoni Moda (the logo and English headings). All under the SIL Open Font License.
- `img/`: product photos.
  - `img/velvet/<key>-model.webp`, `<key>.webp`, `<key>-back.webp`: the velvet abayas, worn, on the hanger, and the back where there is one. 900 px wide.
  - `img/studio/<id>.webp`: the two-piece sets on a plain studio backdrop. The site shows these.
  - `img/<id>.webp`: the photos copied from the Salla store by `.github/workflows/photos.yml` (street shots and flat lays). The flat lays are the second photo of each set.
- `supabase/`: the shop API (orders, stock, payment check). See `supabase/README.md`.

## Pages

Addresses are hash routes: `#/` home, `#/abayas` the velvet abayas, `#/sets` the four two-piece sets, `#/set/amalfi` one set, `#/shop` everything, `#/p/velvet/marigold` or `#/p/amalfi/pink` a product, `#/checkout`, `#/returns` (delivery and returns). `/?lang=ar` opens the site in Arabic and remembers it.

## Changing things

- New abaya: add a row to `ABAYAS` in `js/data.js`, its photos to `img/velvet/`, and its stock row in Supabase (`sku` is `velvet-<key>`).
- New color of a set: add a row to `ROWS` in `js/data.js`, add the stock row in Supabase, add the photos (a studio version too).
- Price or shipping: `PRICE`, `COMPARE_AT`, `ABAYA_PRICE`, `SHIPPING` in `js/data.js`. The database has its own copy of the prices and of the free shipping limit (`products.price`, `create_order`) and must match.
- Wording: `T` in `js/app.js`, one entry per language. Product and set names are in `js/data.js`.
- After any change to a CSS or JS file, raise the `?v=` number on its tag in `index.html` so browsers fetch the new file.

## Checkout

Payments are by Moyasar (mada, Visa, Mastercard). Checkout only takes payments when the shop API says payments are on. Until then the form validates and shows a preview notice. While the API is in test mode, checkout opens only for a visitor who came in through `/?test=1`. Live mode starts by itself once the live Moyasar keys are saved in Supabase (see `supabase/README.md`).
