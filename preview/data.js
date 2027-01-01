/* JAM store data. Stock is 1 or 0 and is never shown to shoppers.
   Every name a shopper reads is here twice: en (the default language) and ar. */
window.JAM = (function () {
  // Photos are stored in this repo under img/.
  // img/velvet/<key>-model.webp, <key>.webp, <key>-back.webp  the velvet abayas: worn, on the hanger, and the back where there is one.
  //   The hanger photos are the studio set with the JAM lettering on the wall. A new design can have the hanger photo only.
  // img/studio/<id>.webp  the two-piece sets on a plain studio backdrop (the on-model photos the site shows).
  // img/sets/<set>-<color>-hanger.webp, -mannequin.webp  the new two-piece sets: both pieces on hangers in front of the JAM lettering, and on the mannequin where there is one.
  // img/<id>.webp         the photos copied from the Salla store (.github/workflows/photos.yml): street shots and flat lays.
  var IMG = '../img/';
  var EXT = '.webp';

  // Orders, stock and payments run through the shop function (supabase/functions/shop). Payments are by Moyasar.
  // The function hands the site Moyasar's publishable key and says whether it is live. No payment keys live in this repo.
  // While the keys are test keys, checkout only opens for a visitor who came in through https://sa-jam.com/?test=1.
  var API = ''; // the preview takes no orders

  // Price of a two-piece set, and the crossed-out price beside it.
  var PRICE = 379;
  var COMPARE_AT = 499;
  // Price of a velvet abaya. New pieces carry no crossed-out price.
  var ABAYA_PRICE = 647;
  // Price of the velvet two-piece set. It is new, so it carries no crossed-out price either.
  var VELVET_SET_PRICE = 429;
  // Price of a chamois two-piece set. New as well.
  var CHAMOIS_SET_PRICE = 399;
  var SHIPPING = { carrier: { en: 'Aramex', ar: 'أرامكس' }, fee: 29, freeFrom: 700 };

  // A group is what a shopper browses by: the velvet abayas, or one cut of the two-piece sets.
  // kind: 'abaya' (every row is its own design) or 'set' (every row is a color of the same two pieces).
  // top: the first piece of a set. pieces: what the price covers.
  var SETS = {
    velvet: {
      kind: 'abaya', isNew: true, price: ABAYA_PRICE,
      en: { name: 'Velvet abayas', one: 'Velvet abaya', line: 'New velvet abayas with lace, crystal and embroidered trims.' },
      ar: { name: 'عبايات مخمل', one: 'عباية مخمل', line: 'عبايات مخمل جديدة بالدانتيل والكريستال والتطريز.' }
    },
    lyon: {
      kind: 'set', isNew: true, price: VELVET_SET_PRICE, compareAt: 0,
      en: { name: 'Lyon', top: 'Long-sleeve velvet shirt with knot buttons', pieces: 'the shirt and the pants',
            line: 'Long-sleeve velvet shirt with knot buttons and matching wide-leg velvet pants' },
      ar: { name: 'ليون', top: 'قميص مخمل بأكمام طويلة وأزرار صينية', pieces: 'القميص والبنطلون',
            line: 'قميص مخمل بأكمام طويلة وأزرار صينية مع بنطلون مخمل واسع' }
    },
    verona: {
      kind: 'set', isNew: true, price: VELVET_SET_PRICE, compareAt: 0,
      en: { name: 'Verona', top: 'Oversized pleated shirt with covered buttons', pieces: 'the shirt and the pants',
            line: 'Oversized pleated shirt with covered buttons and matching wide-leg pleated pants' },
      ar: { name: 'فيرونا', top: 'قميص واسع مكسّر بأزرار مغطاة', pieces: 'القميص والبنطلون',
            line: 'قميص واسع مكسّر بأزرار مغطاة مع بنطلون واسع مكسّر' }
    },
    sintra: {
      kind: 'set', isNew: true, price: VELVET_SET_PRICE, compareAt: 0,
      en: { name: 'Sintra', top: 'Oversized shirt in a black branch pattern', pieces: 'the shirt and the pants',
            line: 'Oversized shirt in a black branch pattern and matching wide-leg pants' },
      ar: { name: 'سينترا', top: 'قميص واسع أسود بنقشة أغصان', pieces: 'القميص والبنطلون',
            line: 'قميص واسع أسود بنقشة أغصان مع بنطلون واسع من نفس القماش' }
    },
    kyoto: {
      kind: 'set', isNew: true, price: CHAMOIS_SET_PRICE, compareAt: 0,
      en: { name: 'Kyoto', top: 'Long-sleeve chamois shirt with knot buttons', pieces: 'the shirt and the pants',
            line: 'Long-sleeve chamois shirt with knot buttons and matching wide-leg chamois pants' },
      ar: { name: 'كيوتو', top: 'قميص شامواه بأكمام طويلة وأزرار صينية', pieces: 'القميص والبنطلون',
            line: 'قميص شامواه بأكمام طويلة وأزرار صينية مع بنطلون شامواه واسع' }
    },
    siena: {
      kind: 'set', isNew: true, price: CHAMOIS_SET_PRICE, compareAt: 0,
      en: { name: 'Siena', top: 'Oversized chamois shirt with covered buttons', pieces: 'the shirt and the pants',
            line: 'Oversized chamois shirt with covered buttons and matching wide-leg chamois pants' },
      ar: { name: 'سيينا', top: 'قميص شامواه واسع بأزرار مغطاة', pieces: 'القميص والبنطلون',
            line: 'قميص شامواه واسع بأزرار مغطاة مع بنطلون شامواه واسع' }
    },
    amalfi: {
      kind: 'set',
      en: { name: 'Amalfi', top: 'Collared short-sleeve shirt', pieces: 'the shirt and the pants' },
      ar: { name: 'أمالفي', top: 'قميص بياقة وأكمام قصيرة', pieces: 'القميص والبنطلون' }
    },
    capri: {
      kind: 'set',
      en: { name: 'Capri', top: 'V-neck short-sleeve blouse', pieces: 'the blouse and the pants' },
      ar: { name: 'كابري', top: 'بلوزة بياقة V وأكمام قصيرة', pieces: 'البلوزة والبنطلون' }
    },
    suzhou: {
      kind: 'set',
      en: { name: 'Suzhou', top: 'Long-sleeve blouse with knot buttons', pieces: 'the blouse and the pants' },
      ar: { name: 'سوجو', top: 'بلوزة بأكمام طويلة وأزرار صينية', pieces: 'البلوزة والبنطلون' }
    },
    riviera: {
      kind: 'set',
      en: { name: 'Riviera', top: 'Relaxed short-sleeve shirt', pieces: 'the shirt and the pants' },
      ar: { name: 'ريفييرا', top: 'قميص بأكمام قصيرة وقصّة مريحة', pieces: 'القميص والبنطلون' }
    }
  };
  var PANTS = { en: ' and wide-leg pants', ar: ' مع بنطلون واسع' };
  Object.keys(SETS).forEach(function (k) {
    var s = SETS[k];
    if (s.kind !== 'set' || s.en.line) return;
    s.en.line = s.en.top + PANTS.en;
    s.ar.line = s.ar.top + PANTS.ar;
  });
  // The order the groups appear in everywhere: the menu, the home page, the shop page.
  var SET_ORDER = ['velvet', 'lyon', 'verona', 'sintra', 'kyoto', 'siena', 'amalfi', 'capri', 'suzhou', 'riviera'];

  // The velvet abayas. One row per design.
  // [style number, key, English name, Arabic name, dot color, English line, Arabic line, stock, has a photo of the back, model photo width / height, hanger photo only]
  var ABAYAS = [
    ['8183', 'marigold',         'Marigold',         'أصفر بتطريز ذهبي',     '#D9A521', 'Marigold yellow velvet with gold embroidered trim.',                      'مخمل أصفر بتطريز ذهبي على الأطراف والأكمام.', 1, false],
    ['8179', 'midnight-lace',    'Midnight Lace',    'كحلي بدانتيل',         '#1C2440', 'Midnight blue velvet with embroidered lace along the front and cuffs.',   'مخمل كحلي بدانتيل مطرّز على الأطراف والأكمام.', 1, false],
    ['8172', 'garnet-lace',      'Garnet Lace',      'عنابي بدانتيل',        '#7D1F2A', 'Garnet red velvet with a lapel collar and matching lace along the lapel, front and cuffs.', 'مخمل عنابي بياقة مفتوحة ودانتيل من نفس اللون على الياقة والأطراف والأكمام.', 1, false, 2 / 3],
    ['8173', 'silver-dot',       'Silver Dot',       'أسود منقّط بالفضي',    '#1D1A1A', 'Shiny black velvet covered in silver dots, with a lapel collar.',         'مخمل أسود لامع منقّط بالفضي بياقة مفتوحة.', 1, false, 2 / 3],
    ['8181', 'copper-fringe',    'Copper Fringe',    'نحاسي بشراشيب',        '#A9562A', 'Copper velvet with braided trim and tasseled cuffs.',                     'مخمل نحاسي بحواف مضفورة وشراشيب على الأكمام.', 1, false],
    ['8177', 'onyx-crystal',     'Onyx Crystal',     'أسود بكريستال أبيض',   '#0F0F12', 'Black velvet with small white crystals all around the top half.',         'مخمل أسود بكريستال أبيض صغير على النصف العلوي كاملاً.', 1, true, 2 / 3],
    ['8182', 'cocoa-lace',       'Cocoa Lace',       'بني بدانتيل ذهبي',     '#5C4033', 'Cocoa brown velvet with gold lace along the front and cuffs.',            'مخمل بني بدانتيل ذهبي على الأطراف والأكمام.', 1, false],
    ['8171', 'botanical',        'Botanical',        'غامق بنقشة نباتية',    '#241A2B', 'Very dark velvet with a quiet botanical pattern in deep purple and green.', 'مخمل غامق جداً بنقشة نباتية هادئة بالبنفسجي والأخضر الغامق.', 1, false],
    ['8174', 'bordeaux-crystal', 'Bordeaux Crystal', 'بوردو بكريستال أحمر',  '#5E1620', 'Bordeaux velvet with small red crystals all around the top half.',        'مخمل بوردو بكريستال أحمر صغير على النصف العلوي كاملاً.', 1, true],
    ['8176', 'silver-loop',      'Silver Loop',      'أسود بحواف فضية',      '#131112', 'Matte black velvet with a pale gray looped cord trim and dark beads along the front and around the sleeves.', 'مخمل أسود مطفي بحبل رمادي فاتح ملفوف مع خرز غامق على الأطراف وحول الأكمام.', 1, false, 2 / 3],
    ['8180', 'graphite-chevron', 'Graphite Chevron', 'رمادي ببطانة منقوشة',  '#4A4748', 'Dark graphite gray velvet with black braided trim, a black and white zigzag lining and turned-back cuffs to match.', 'مخمل رمادي غامق بحواف سوداء مضفورة وبطانة بنقشة متعرجة بالأبيض والأسود وأكمام مقلوبة من نفس البطانة.', 1, false, 2 / 3],
    // Added 30 Dec 2026. No style number and no worn photo yet: the hanger photo is the only one.
    ['',     'mauve-lace',       'Mauve Lace',       'موف بدانتيل',          '#8C6F80', 'Mauve velvet with antique gold lace along the front, neck and cuffs, and a light olive lining.', 'مخمل موف بدانتيل ذهبي عتيق على الأطراف والرقبة والأكمام وبطانة زيتية فاتحة.', 1, false, 2 / 3],
    ['',     'gold-chevron',     'Gold Chevron',     'أسود بحواف ذهبية',     '#141212', 'Shiny black velvet with gold braided trim, a zigzag lining in yellow, peach and sage, and turned-back cuffs to match.', 'مخمل أسود لامع بحواف ذهبية مضفورة وبطانة بنقشة متعرجة بالأصفر والخوخي والأخضر وأكمام مقلوبة من نفس البطانة.', 1, false, 2 / 3],
    ['',     'sage-lace',        'Sage Lace',        'أخضر فاتح بدانتيل',    '#9DB488', 'Light green velvet with slate blue lace along the front, neck and cuffs, and a blue-gray lining.', 'مخمل أخضر فاتح بدانتيل أزرق رمادي على الأطراف والرقبة والأكمام وبطانة زرقاء رمادية.', 1, false, 2 / 3],
    ['',     'eclipse-lace',     'Eclipse Lace',     'كحلي غامق بدانتيل',    '#14172A', 'Near-black navy velvet with dark circle lace along the front, neck and cuffs.', 'مخمل كحلي غامق قريب من الأسود بدانتيل دوائر غامق على الأطراف والرقبة والأكمام.', 1, false, 2 / 3]
  ];

  // The two-piece sets. One row per color.
  // [sallaId, set, key, English color, Arabic color, dot color, on-model photo, flat photo, stock, third photo]
  // A photo written with a folder (sets/...) is a file under img/ as named: -model is the set worn, -hanger is both pieces on hangers, -mannequin is the set on a mannequin.
  var ROWS = [
    [0,          'lyon',    'chestnut',   'Chestnut',    'كستنائي',      '#4B2A26', 'sets/lyon-chestnut-model', 'sets/lyon-chestnut-hanger', 1, 'sets/lyon-chestnut-mannequin'],
    [0,          'lyon',    'smoke',      'Smoke gray',  'رمادي دخاني',  '#3A3A30', 'sets/lyon-smoke-model', 'sets/lyon-smoke-hanger', 1],
    [0,          'lyon',    'aubergine',  'Aubergine',   'باذنجاني',     '#3A2338', 'sets/lyon-aubergine-model', 'sets/lyon-aubergine-hanger', 1],

    [0,          'verona',  'charcoal',   'Charcoal',    'رمادي غامق',   '#3B3B3D', 'sets/verona-charcoal-model', 'sets/verona-charcoal-hanger', 1],
    [0,          'verona',  'plum',       'Dark plum',   'باذنجاني غامق', '#33262F', 'sets/verona-plum-model', 'sets/verona-plum-hanger', 1],

    [0,          'sintra',  'black',      'Black',       'أسود',         '#121413', 'sets/sintra-black-model', 'sets/sintra-black-hanger', 1],

    [0,          'kyoto',   'teal',       'Teal gray',   'رمادي مخضر',   '#3F4F50', 'sets/kyoto-teal-model', 'sets/kyoto-teal-hanger', 1],

    [0,          'siena',   'taupe',      'Taupe',       'رمادي بيج',    '#A2957F', 'sets/siena-taupe-model', 'sets/siena-taupe-hanger', 1],

    [621341529,  'amalfi',  'pink',       'Pink',        'وردي',         '#E88DB4', 'd11874d1-84f4-42a4-9dd8-678c914a0441', 'f9e4cb59-cbd0-457a-9d37-ef668efe31a1', 1],
    [1120560981, 'amalfi',  'sage',       'Sage green',  'أخضر ميرمية',  '#9CAF94', '970225a8-97ef-41ec-8564-5bbf990f7456', 'ceb051d7-9be4-483c-beb2-a746969d4797', 1],
    [1039846783, 'amalfi',  'terracotta', 'Terracotta',  'تيراكوتا',     '#C4532F', 'd3fa837a-0d42-458c-8e00-a65e74581eab', 'e8d0d069-2df4-494c-b8e3-3a20b68b53e3', 1],
    [400561152,  'amalfi',  'navy',       'Navy',        'كحلي',         '#1E2A4A', '499641e3-395b-418a-a3cf-0ee82f123359', 'df9ab61c-1a01-498a-93ba-8f733e370841', 1],
    [448295020,  'amalfi',  'sand',       'Beige',       'بيج',          '#C9B08A', 'd56450f8-3ca4-498d-b79b-86cc929f529d', '6faeea2f-d95f-4cf2-a017-e680c796acc1', 0],
    [939763477,  'amalfi',  'mint',       'Mint',        'نعناعي',       '#A9D6C5', '0455110c-8dd8-4c58-a28d-69b5f74f284a', 'f2d1273b-222a-4be2-b15b-5a9c4b8eadaa', 0],

    [403896564,  'capri',   'denim',      'Denim blue',  'أزرق جينز',    '#4F74B5', '838ed41d-3280-4da2-b68b-cb5e6715f276', '27987367-c9dc-45b5-9a5d-287ad1e52468', 1],
    [1064096227, 'capri',   'navy',       'Navy',        'كحلي',         '#1F2B4D', 'a25c93e2-9beb-4318-a990-e7a6a0b69bf7', 'e7cc24cc-538d-4731-bd34-b92c8dc77986', 1],
    [748415387,  'capri',   'brown',      'Brown',       'بني',          '#5A4033', 'b3a3647a-4048-4e35-8d72-9fbf529e7b08', '68b4a42c-79c9-4db0-bc75-8e733ef7b3ef', 1],
    [48888203,   'capri',   'rust',       'Rust',        'قرميدي',       '#B2362B', 'd3ec5ddc-6874-4f3a-a8ee-73c9cb757e42', '194a2e81-5ba2-4013-b7a0-b639fbd84f56', 1],
    [391310010,  'capri',   'olive',      'Olive',       'زيتي',         '#8B8F6A', 'ba871974-d2ca-4b0c-8b34-76f2b260f362', '05e178a2-722b-4d68-9122-6eb55aa33135', 1],
    [1279101945, 'capri',   'plum',       'Plum',        'باذنجاني',     '#5A2A3C', '495fa327-c304-4ab9-a974-399e59e9ff89', 'ec21a3ad-8dde-4490-8929-daf07fd9730a', 0],

    [883167651,  'suzhou',  'black',      'Black',       'أسود',         '#1A1A1A', 'e9bb704a-8dd0-403e-8dde-3b39656ab163', 'aa8c4e86-3c9e-4d6b-9a9c-c287219fb4ee', 1],
    [743230808,  'suzhou',  'wine',       'Wine',        'عنابي',        '#7A1E2E', 'b7ac4b3f-dbb3-4906-9896-2cc414f7157d', 'ef27b3a3-e2b5-475d-93cc-9886e2f2402d', 1],
    [776215370,  'suzhou',  'sage',       'Sage green',  'أخضر ميرمية',  '#8E9B80', '748cce1f-f87d-419d-8701-3f327097a985', '24cb3fd6-557c-4e20-bd39-39e5f7b86177', 1],
    [710256502,  'suzhou',  'mocha',      'Mocha',       'بني موكا',     '#8A6A58', '4359007a-6c2c-44a4-a658-889249376a3d', '0e3d9a04-ec5a-417a-a7a6-aacbd308ae98', 1],
    [1827768676, 'suzhou',  'beige',      'Beige',       'بيج',          '#D9C3A0', '10e782b1-c5e1-4f94-9d00-c60614b953e5', 'a0bbd2a4-8a95-499e-aa07-498623534ea0', 1],
    [1584876155, 'suzhou',  'navy',       'Navy',        'كحلي',         '#23305A', '9ab76d33-b053-4f48-99b5-428d29c32cfa', 'a9b276f9-f358-4356-831a-1a47f6ed5696', 0],

    [1301983691, 'riviera', 'coral',      'Coral',       'مرجاني',       '#E86A55', 'df3d6e49-84aa-4b51-9682-5f1b3ffa4a48', 'f2baccba-13fc-42a9-b363-e08d68f8dbb5', 1],
    [539487750,  'riviera', 'beige',      'Beige',       'بيج',          '#C9BFAE', '459862ca-04a9-4da8-85b6-a071d708ae2b', '39dff510-100f-4630-8c82-cf16852b4f3f', 1],
    [1799638471, 'riviera', 'yellow',     'Yellow',      'أصفر',         '#F2C319', '62588b9f-75b1-46ac-8de8-18b61466f561', '4235f0b4-b6ce-4eda-a95a-b702e1d6e58b', 1],
    [703708049,  'riviera', 'rust',       'Rust',        'قرميدي',       '#A8452F', 'addb6366-f276-4420-a8f9-88c8b93b47f1', '39fd1b64-8501-4a67-a093-b32a3f70e6f8', 1],
    [1608282197, 'riviera', 'black',      'Black',       'أسود',         '#161616', '1a26ac2a-c7a4-41ab-b83e-6ce0e495d9ba', null, 1]
  ];

  // A product, whatever its kind:
  //   name / sub   the two lines under its photo (abaya: design, "Velvet abaya". set: "Amalfi set", color)
  //   photo        the photo in grids and in the cart. hover: the second photo shown under a mouse pointer.
  //   shots        the photos on its own page, each with its shape (ar = width / height) and what it shows.
  var PRODUCTS = [];
  ABAYAS.forEach(function (r) {
    var base = IMG + 'velvet/' + r[1];
    var shots = [{ src: base + EXT, ar: 2 / 3, what: 'front' }];
    if (!r[10]) shots.unshift({ src: base + '-model' + EXT, ar: r[9] || 9 / 16, what: 'worn' });
    if (r[8]) shots.push({ src: base + '-back' + EXT, ar: 2 / 3, what: 'back' });
    PRODUCTS.push({
      set: 'velvet', key: r[1], sku: 'velvet-' + r[1], kind: 'abaya', isNew: true, style: r[0], hex: r[4], stock: r[7],
      en: { name: r[2], sub: SETS.velvet.en.one, line: r[5] },
      ar: { name: r[3], sub: SETS.velvet.ar.one, line: r[6] },
      photo: shots[0].src, hover: shots[1] ? shots[1].src : null, shots: shots
    });
  });
  ROWS.forEach(function (r) {
    var s = SETS[r[1]];
    var named = r[6].indexOf('/') !== -1;
    var what = function (id, plain) { return !named ? plain : (/-model$/.test(id) ? 'worn' : /-mannequin$/.test(id) ? 'mannequin' : 'front'); };
    var shots = [{ src: IMG + (named ? '' : 'studio/') + r[6] + EXT, ar: 3 / 4, what: what(r[6], 'worn') }];
    if (r[7]) shots.push({ src: IMG + r[7] + EXT, ar: 3 / 4, what: what(r[7], 'flat') });
    if (r[9]) shots.push({ src: IMG + r[9] + EXT, ar: 3 / 4, what: what(r[9], 'flat') });
    PRODUCTS.push({
      set: r[1], key: r[2], sku: r[1] + '-' + r[2], kind: 'set', isNew: !!s.isNew, id: r[0], hex: r[5], stock: r[8],
      en: { name: s.en.name + ' set', sub: r[3], line: s.en.line },
      ar: { name: 'طقم ' + s.ar.name, sub: r[4], line: s.ar.line },
      photo: shots[0].src, hover: r[7] ? shots[1].src : null, shots: shots
    });
  });

  // Proposed prices, one per piece. A piece not listed keeps the price of its group.
  var PREVIEW_PRICES = {
      "velvet-marigold": 390,
      "velvet-midnight-lace": 420,
      "velvet-garnet-lace": 370,
      "velvet-silver-dot": 310,
      "velvet-sage-lace": 390,
      "lyon-chestnut": 390,
      "lyon-smoke": 390,
      "lyon-aubergine": 390,
      "verona-charcoal": 390,
      "velvet-copper-fringe": 420,
      "velvet-onyx-crystal": 290,
      "velvet-mauve-lace": 380,
      "velvet-botanical": 420,
      "velvet-gold-chevron": 360,
      "verona-plum": 390,
      "sintra-black": 390,
      "kyoto-teal": 390,
      "siena-taupe": 390,
      "velvet-cocoa-lace": 420,
      "velvet-silver-loop": 340,
      "velvet-bordeaux-crystal": 290,
      "velvet-graphite-chevron": 390,
      "velvet-eclipse-lace": 420
  };

  return {
    API: API,
    PRICE: PRICE, COMPARE_AT: COMPARE_AT, SHIPPING: SHIPPING,
    SETS: SETS, SET_ORDER: SET_ORDER, PRODUCTS: PRODUCTS,
    price: function (p) { return PREVIEW_PRICES[p.sku] || SETS[p.set].price || PRICE; },
    // the lowest price among the pieces of a group that are in stock
    from: function (set) {
      var list = PRODUCTS.filter(function (p) { return p.set === set && p.stock > 0; });
      return Math.min.apply(null, list.map(function (p) { return PREVIEW_PRICES[p.sku] || SETS[p.set].price || PRICE; }));
    },
    // the crossed-out price, or 0 where there is none
    compareAt: function (p) { var s = SETS[p.set]; return s.kind !== 'set' ? 0 : (s.compareAt != null ? s.compareAt : COMPARE_AT); },
    bySku: function (sku) { return PRODUCTS.find(function (p) { return p.sku === sku; }); },
    // a group's products, the ones in stock first
    inSet: function (set) {
      return PRODUCTS.filter(function (p) { return p.set === set; })
        .sort(function (a, b) { return b.stock - a.stock; });
    },
    // the groups of one kind, in menu order
    groups: function (kind) { return SET_ORDER.filter(function (k) { return SETS[k].kind === kind; }); }
  };
})();
