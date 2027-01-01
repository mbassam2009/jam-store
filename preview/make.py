#!/usr/bin/env python3
"""Builds preview/ : a copy of the shop that shows a proposed price list.
The main site's files are read, never changed. Run from the repo root:  python3 preview/make.py
Each patch must match exactly the stated number of times, so a change to the main files that
breaks a patch stops the build instead of producing a half-patched page."""
import json, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'preview'
VERSION = '1'

# The proposed prices, in the order of the lineup that opens the home page (left to right).
PRICES = [
    ('velvet-marigold', 390), ('velvet-midnight-lace', 420), ('velvet-garnet-lace', 370),
    ('velvet-silver-dot', 310), ('velvet-sage-lace', 390),
    ('lyon-chestnut', 390), ('lyon-smoke', 390), ('lyon-aubergine', 390), ('verona-charcoal', 390),
    ('velvet-copper-fringe', 420), ('velvet-onyx-crystal', 290), ('velvet-mauve-lace', 380),
    ('velvet-botanical', 420), ('velvet-gold-chevron', 360),
    ('verona-plum', 390), ('sintra-black', 390), ('kyoto-teal', 390), ('siena-taupe', 390),
    ('velvet-cocoa-lace', 420), ('velvet-silver-loop', 340), ('velvet-bordeaux-crystal', 290),
    ('velvet-graphite-chevron', 390), ('velvet-eclipse-lace', 420),
]

def patch(text, old, new, count=1, name=''):
    n = text.count(old)
    if n != count:
        sys.exit('patch failed (%s): expected %d, found %d: %r' % (name, count, n, old[:70]))
    return text.replace(old, new)

def main():
    data = (ROOT / 'js/data.js').read_text(encoding='utf-8')
    app = (ROOT / 'js/app.js').read_text(encoding='utf-8')
    html = (ROOT / 'index.html').read_text(encoding='utf-8')

    # The lineup order in app.js must still be the order the prices were given in.
    lineup = re.findall(r"\['([a-z]+)', '([a-z-]+)', [\d.]+, [\d.]+\]", app.split('var LINEUP = [')[1].split('];')[0])
    order = [a + '-' + b for a, b in lineup]
    if order != [s for s, _ in PRICES]:
        sys.exit('the lineup order changed: ' + ', '.join(order))

    # ---- data.js: photos one folder up, no shop API (no orders, no payment), a price per piece
    data = patch(data, "var IMG = 'img/';", "var IMG = '../img/';", name='img')
    data = patch(data, "var API = 'https://divkgblwymgiyknynyen.supabase.co/functions/v1/shop';",
                 "var API = ''; // the preview takes no orders", name='api')
    table = '  // Proposed prices, one per piece. A piece not listed keeps the price of its group.\n  var PREVIEW_PRICES = ' + \
        json.dumps(dict(PRICES), indent=4).replace('\n', '\n  ') + ';\n\n  return {'
    data = patch(data, '\n  return {', '\n' + table, name='table')
    data = patch(data, "price: function (p) { return SETS[p.set].price || PRICE; },",
                 "price: function (p) { return PREVIEW_PRICES[p.sku] || SETS[p.set].price || PRICE; },\n"
                 "    // the lowest price among the pieces of a group that are in stock\n"
                 "    from: function (set) {\n"
                 "      var list = PRODUCTS.filter(function (p) { return p.set === set && p.stock > 0; });\n"
                 "      return Math.min.apply(null, list.map(function (p) { return PREVIEW_PRICES[p.sku] || SETS[p.set].price || PRICE; }));\n"
                 "    },", name='price')

    # ---- app.js
    app = patch(app, '<img src="img/lineup/\'', '<img src="../img/lineup/\'', name='lineup')
    app = patch(app, "'jam-cart'", "'jam-cart-preview'", count=2, name='cart key')
    # the abayas no longer share one price: say "from"
    app = patch(app, "heroLine: '{n} new designs in velvet. Free size. {p} each.'",
                "heroLine: '{n} new designs in velvet. Free size. From {p}.'", name='hero en')
    app = patch(app, "heroLine: '{n} تصميم جديد من المخمل. فري سايز. {p} للعباية.'",
                "heroLine: '{n} تصميم جديد من المخمل. فري سايز. من {p}.'", name='hero ar')
    app = patch(app, "t('heroLine', { n: num(abayas.length), p: sar(velvet.price) })",
                "t('heroLine', { n: num(abayas.length), p: sar(J.from('velvet')) })", name='hero price')
    app = patch(app, "t('freeSize') + '. ' + sar(v.price) + '.', true)",
                "t('freeSize') + '. ' + t('fromPrice', { p: sar(J.from('velvet')) }), true)", name='abayas head')
    # the bar at the top and the checkout notice say what this page is
    app = patch(app, "previewOff: 'Preview copy. Payment is not switched on.',",
                "previewOff: 'Price preview. These prices are a proposal, and ordering is off on this page.',\n"
                "      fromPrice: 'From {p}.',", name='bar en')
    app = patch(app, "previewOff: 'نسخة معاينة. الدفع غير مفعّل بعد.',",
                "previewOff: 'معاينة أسعار. هذي الأسعار مقترحة، والطلب غير مفعّل في هذي الصفحة.',\n"
                "      fromPrice: 'من {p}.',", name='bar ar')

    app = patch(app, "payOff: 'Online payment is not available right now, and no order was placed. Try again shortly or message us on WhatsApp.',",
                "payOff: 'This page is a price preview, so no order was placed.',", name='pay en')
    app = patch(app, "payOff: 'الدفع الإلكتروني غير متاح الحين، وما تسجّل أي طلب. جربي بعد شوي أو كلمينا واتساب.',",
                "payOff: 'هذي الصفحة معاينة أسعار، وما تسجّل أي طلب.',", name='pay ar')
    app = patch(app, "title: 'JAM | Velvet abayas and two-piece sets',", "title: 'JAM | Price preview',", name='title en')
    app = patch(app, "title: 'JAM | عبايات مخمل وأطقم من قطعتين',", "title: 'JAM | معاينة أسعار',", name='title ar')

    # ---- index.html
    html = patch(html, '<meta name="description" content="JAM: new velvet abayas at 647 SAR and two-piece sets from 379 SAR. Free size. Delivery across Saudi Arabia, returns within 30 days.">',
                 '<meta name="robots" content="noindex, nofollow">', name='meta')
    html = patch(html, '<title>JAM | Velvet abayas and two-piece sets</title>', '<title>JAM | Price preview</title>', name='title')
    html = re.sub(r'\n  <meta property="og:[a-z]+" content="[^"]*">', '', html)
    html = patch(html, 'href="fonts/', 'href="../fonts/', count=2, name='fonts')
    html = patch(html, 'href="css/style.css', 'href="../css/style.css', name='css')
    html = patch(html, 'src="js/lang.js', 'src="../js/lang.js', name='lang')
    html = re.sub(r'src="js/data\.js\?v=\d+"', 'src="data.js?v=%s"' % VERSION, html)
    html = re.sub(r'src="js/app\.js\?v=\d+"', 'src="app.js?v=%s"' % VERSION, html)
    if 'src="js/' in html or 'og:' in html:
        sys.exit('index.html still points at the main scripts')

    OUT.mkdir(exist_ok=True)
    (OUT / 'data.js').write_text(data, encoding='utf-8')
    (OUT / 'app.js').write_text(app, encoding='utf-8')
    (OUT / 'index.html').write_text(html, encoding='utf-8')
    print('preview built:', len(PRICES), 'prices')

main()
