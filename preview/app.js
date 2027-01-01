(function () {
  'use strict';
  var J = window.JAM;
  var app = document.getElementById('app');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var WHATSAPP = 'https://wa.me/966559197476';

  /* ---------- language ---------- */
  // English is the default. Arabic is the same pages, translated and laid out right to left.
  var lang = window.JAM_LANG === 'ar' ? 'ar' : 'en';
  // ?lang= has done its job (js/lang.js saved the choice). Take it off the address so a later switch is not undone by a reload.
  try {
    var here = new URL(location.href);
    if (here.searchParams.has('lang')) { here.searchParams.delete('lang'); history.replaceState(null, '', here.pathname + here.search + here.hash); }
  } catch (e) { /* the address stays as it was */ }
  var T = {
    en: {
      title: 'JAM | Price preview',
      other: 'العربية', otherLabel: 'عرض الموقع بالعربية',
      skip: 'Skip to content',
      previewOff: 'Price preview. These prices are a proposal, and ordering is off on this page.',
      fromPrice: 'From {p}.',
      previewTest: 'Test mode. Test cards only, and nothing is charged.',
      promiseShip: 'Free delivery from {n}', promiseReturns: 'Returns within 30 days',
      navLabel: 'Shop', navAbayas: 'Abayas', navSets: 'Two-piece sets', navAll: 'Shop all',
      isNew: 'New', soldOut: 'Sold out',
      bag: 'Bag', close: 'Close', home: 'Home',
      cur: '{n} SAR', save: 'Save {n}', free: 'Free', freeSize: 'Free size',
      payMethods: 'mada, Visa, Mastercard and <span class="nw">Apple Pay</span>',
      bagEmpty: 'Your bag is empty.', shopNow: 'Shop now',
      subtotal: 'Subtotal', delivery: 'Delivery ({c})', total: 'Total', remove: 'Remove',
      meterDone: 'Your order ships free.', meterLeft: '{n} away from free delivery.',
      checkout: 'Checkout', bagNote: 'Return or exchange within 30 days. Pay by {m}.',
      lineupLabel: 'The collection, worn. Choose a look to open it.', goLeft: 'Scroll left', goRight: 'Scroll right',
      heroEyebrow: 'New collection', heroLine: '{n} new designs in velvet. Free size. From {p}.', heroCta: 'Shop the abayas',
      newIn: 'New in', viewAbayas: 'View all {n} abayas',
      setsTitle: 'Two-piece sets', setsLine: 'A shirt or blouse with matching wide-leg pants. From {p} a set.',
      setName: '{s} set', colors: '{n} colors', oneColor: '1 color', viewColors: 'View the colors',
      svcShipH: 'Delivery', svcShip: '{c}, {fee}. Free on orders from {free}.',
      svcReturnsH: 'Returns', svcReturns: '<a href="#/returns">Return or exchange within 30 days</a> of delivery.',
      svcSizeH: 'Size', svcSize: 'Every piece is free size.',
      svcAskH: 'Questions?', svcAsk: '<a href="{w}" target="_blank" rel="noopener">Message us on WhatsApp</a> before you order.',
      shopTitle: 'Shop all', shopLine: 'Velvet abayas and two-piece sets. Free size.',
      color: 'Color', size: 'Size', add: 'Add to bag', inBag: 'In your bag. View bag',
      outColor: 'This color is sold out', outColorHint: 'Pick another color of the same set.',
      outAbayaHint: 'Have a look at the other abayas.',
      assurePieces: 'The price covers both pieces: {p}.',
      assureShip: '{c} delivery is {fee}, and free on orders from {free}.',
      assureReturns: '<a href="#/returns">Return or exchange within 30 days</a>.',
      factsSet: 'Set details', factsAbaya: 'Details',
      fPieces: 'Pieces', fPiece: 'Piece', fDesign: 'Design', fStyle: 'Style no.', fColor: 'Color', fSize: 'Size', oneSize: 'Free size, one size',
      factsSize: 'Size and measurements',
      factsSizeText: 'This piece is free size. For measurements before you order, <a href="{w}" target="_blank" rel="noopener">message us on WhatsApp</a>.',
      factsShip: 'Delivery and returns',
      factsShipText: 'Delivery with {c} is {fee}, and free on orders from {free}. You can return or exchange your order within 30 days of receiving it. <a href="#/returns">Details</a>',
      factsPay: 'Payment', more: 'You may also like',
      shotWorn: 'worn', shotMannequin: 'on the mannequin', shotFront: 'on the hanger', shotBack: 'the back', shotFlat: 'both pieces laid flat',
      stepShip: 'Delivery', stepPay: 'Payment', yourOrder: 'Your order', summaryNote: 'Return or exchange within 30 days of delivery.',
      coEmpty: 'Your bag is empty. Pick something first.',
      formH: 'Delivery details', fName: 'Full name', fPhone: 'Mobile number', fCity: 'City', fDistrict: 'District', fAddress: 'Address (street and building number)',
      shipH: 'Delivery', shipFree: 'Free on orders from {free}', toPay: 'Continue to payment, {n}', formNote: 'You pay in the next step by {m}.',
      payTitle: 'Payment', orderNo: 'Order {n}', payTo: 'Delivering to:', edit: 'Edit details',
      payHold: 'Your pieces are held for 20 minutes while you pay.', payLoading: 'Loading the payment form…',
      payFormFail: 'We could not open the payment form. Check your connection and refresh the page.',
      payDesc: 'JAM order {n}',
      checkingH: 'Checking your payment', checking: 'One moment. Please keep this page open.',
      paidH: 'Order placed', paidNo: 'Your order number is <strong>{n}</strong>. Keep it.', paidSum: 'Paid: {n}.',
      paidNext: 'We will prepare your order and ship it with {c}. Any question, message us on WhatsApp with your order number.',
      oversoldH: 'The piece sold before your payment arrived',
      oversold1: 'Your payment came in after the hold ran out, and another customer had taken the piece.',
      oversold2: 'We will refund you in full ({n}). Your order number is <strong>{o}</strong>.',
      failedH: 'The payment did not go through', failedBank: 'The bank replied: {m}.', failedPlain: 'The bank declined the payment.',
      failedOpen: 'Nothing was charged. Your pieces are still held, so you can try another card.',
      failedClosed: 'Nothing was charged. The hold has ended, so go back to your bag and order again.',
      tryAgain: 'Try again',
      unsureH: 'We could not confirm the payment',
      unsure: 'Please do not pay again. Message us on WhatsApp and we will check it for you.',
      unsureNo: 'Please do not pay again. Message us on WhatsApp with your order number <strong>{n}</strong> and we will check it for you.',
      offline1: 'The connection dropped. Please do not pay again.', offline2: 'Refresh the page. If it happens again, message us on WhatsApp.',
      refresh: 'Refresh the page', backToShop: 'Back to the shop', whatsapp: 'Message us on WhatsApp',
      wait: 'One moment…',
      errSold: 'Just sold: {names}. We took it out of your bag.',
      errMany: 'You have more than one open order. Finish paying for one of them, or try again in 20 minutes.',
      errOrder: 'We could not open the order. Check your details and try again.', errOffline: 'The connection dropped. Try again.',
      payOff: 'This page is a price preview, so no order was placed.',
      vName: 'Enter your full name.', vPhone: 'The mobile number starts with 05 and has 10 digits.', vCity: 'Enter the city.',
      vDistrict: 'Enter the district.', vAddress: 'Enter the street and building number.',
      returnsTitle: 'Delivery and returns', retShipH: 'Delivery',
      retShip: 'We deliver within Saudi Arabia with {c}. Delivery is {fee}, and free on orders from {free}.',
      retH: 'Returns and exchanges', ret1: 'You can return or exchange your order within 30 days of receiving it.',
      ret2: 'To return or exchange, message us on WhatsApp with your order number and we will arrange the rest.',
      ret3: 'For a return, the money goes back to the card you paid with. How long it takes depends on your bank.',
      footLine: 'Velvet abayas and two-piece sets. Free size.', footShop: 'Shop', footHelp: 'Help', footPay: 'Payment',
      footWhatsapp: 'WhatsApp', footPayLine: '{m}. Payments by Moyasar.', footDoc: 'Freelance document'
    },
    ar: {
      title: 'JAM | معاينة أسعار',
      other: 'English', otherLabel: 'View the site in English',
      skip: 'تخطّي إلى المحتوى',
      previewOff: 'معاينة أسعار. هذي الأسعار مقترحة، والطلب غير مفعّل في هذي الصفحة.',
      fromPrice: 'من {p}.',
      previewTest: 'وضع تجريبي. الدفع ببطاقات اختبار فقط، وما ينخصم أي مبلغ.',
      promiseShip: 'توصيل مجاني من {n}', promiseReturns: 'استرجاع خلال ٣٠ يوم',
      navLabel: 'التسوّق', navAbayas: 'العبايات', navSets: 'الأطقم', navAll: 'كل المنتجات',
      isNew: 'جديد', soldOut: 'نفد',
      bag: 'السلة', close: 'إغلاق', home: 'الرئيسية',
      cur: '{n} ر.س', save: 'وفّري {n}', free: 'مجاني', freeSize: 'فري سايز',
      payMethods: 'مدى، فيزا، ماستركارد و <span class="nw" dir="ltr">Apple Pay</span>',
      bagEmpty: 'سلتك فاضية.', shopNow: 'تسوّقي الآن',
      subtotal: 'المجموع', delivery: 'الشحن ({c})', total: 'الإجمالي', remove: 'حذف',
      meterDone: 'التوصيل مجاني لطلبك.', meterLeft: 'باقي {n} والتوصيل مجاني.',
      checkout: 'إتمام الطلب', bagNote: 'استرجاع أو استبدال خلال ٣٠ يوم. الدفع ب{m}.',
      lineupLabel: 'التشكيلة على العارضات. اختاري إطلالة لفتحها.', goLeft: 'تمرير لليسار', goRight: 'تمرير لليمين',
      heroEyebrow: 'تشكيلة جديدة', heroLine: '{n} تصميم جديد من المخمل. فري سايز. من {p}.', heroCta: 'تسوّقي العبايات',
      newIn: 'وصل حديثاً', viewAbayas: 'كل العبايات ({n})',
      setsTitle: 'أطقم من قطعتين', setsLine: 'قميص أو بلوزة مع بنطلون واسع بنفس القماش واللون. من {p} للطقم.',
      setName: 'طقم {s}', colors: '{n} ألوان', oneColor: 'لون واحد', viewColors: 'شوفي الألوان',
      svcShipH: 'التوصيل', svcShip: '{c} {fee}، ومجاني للطلبات من {free}.',
      svcReturnsH: 'الاسترجاع', svcReturns: '<a href="#/returns">استرجاع أو استبدال خلال ٣٠ يوم</a> من الاستلام.',
      svcSizeH: 'المقاس', svcSize: 'كل القطع فري سايز.',
      svcAskH: 'عندك سؤال؟', svcAsk: '<a href="{w}" target="_blank" rel="noopener">كلمينا واتساب</a> قبل الطلب.',
      shopTitle: 'كل المنتجات', shopLine: 'عبايات مخمل وأطقم من قطعتين. فري سايز.',
      color: 'اللون', size: 'المقاس', add: 'أضيفي للسلة', inBag: 'في السلة، عرض السلة',
      outColor: 'نفد هذا اللون', outColorHint: 'اختاري لون ثاني من نفس الطقم.',
      outAbayaHint: 'شوفي باقي العبايات.',
      assurePieces: 'السعر يشمل القطعتين: {p}.',
      assureShip: 'توصيل {c} {fee}، ومجاني للطلبات من {free}.',
      assureReturns: '<a href="#/returns">استرجاع أو استبدال خلال ٣٠ يوم</a>.',
      factsSet: 'تفاصيل الطقم', factsAbaya: 'التفاصيل',
      fPieces: 'القطع', fPiece: 'القطعة', fDesign: 'التصميم', fStyle: 'رقم الموديل', fColor: 'اللون', fSize: 'المقاس', oneSize: 'فري سايز، مقاس واحد',
      factsSize: 'المقاس والقياسات',
      factsSizeText: 'القطعة فري سايز. لو تبين القياسات قبل الطلب، <a href="{w}" target="_blank" rel="noopener">كلمينا واتساب</a>.',
      factsShip: 'التوصيل والاسترجاع',
      factsShipText: 'التوصيل مع {c} بـ {fee}، ومجاني للطلبات من {free}. تقدرين ترجّعين طلبك أو تبدّلينه خلال ٣٠ يوم من استلامه. <a href="#/returns">التفاصيل</a>',
      factsPay: 'الدفع', more: 'ممكن يعجبك',
      shotWorn: 'صورة اللبس', shotMannequin: 'على المانيكان', shotFront: 'على العلّاقة', shotBack: 'من الخلف', shotFlat: 'القطعتين',
      stepShip: 'التوصيل', stepPay: 'الدفع', yourOrder: 'طلبك', summaryNote: 'استرجاع أو استبدال خلال ٣٠ يوم من الاستلام.',
      coEmpty: 'سلتك فاضية. اختاري قطعتك أول.',
      formH: 'بيانات التوصيل', fName: 'الاسم الكامل', fPhone: 'رقم الجوال', fCity: 'المدينة', fDistrict: 'الحي', fAddress: 'العنوان (الشارع ورقم المبنى)',
      shipH: 'الشحن', shipFree: 'مجاني للطلبات من {free}', toPay: 'كمّلي للدفع، {n}', formNote: 'الدفع في الخطوة الجاية ب{m}.',
      payTitle: 'الدفع', orderNo: 'طلب رقم {n}', payTo: 'التوصيل إلى:', edit: 'تعديل البيانات',
      payHold: 'حجزنا لك القطع ٢٠ دقيقة لين تكملين الدفع.', payLoading: 'نجهّز نموذج الدفع…',
      payFormFail: 'ما قدرنا نفتح نموذج الدفع. تأكدي من الاتصال وحدّثي الصفحة.',
      payDesc: 'طلب JAM رقم {n}',
      checkingH: 'نتأكد من الدفع', checking: 'لحظة، لا تقفلين الصفحة.',
      paidH: 'تم الطلب', paidNo: 'رقم طلبك <strong>{n}</strong>. احتفظي فيه.', paidSum: 'المدفوع: {n}.',
      paidNext: 'نجهّز طلبك ونشحنه مع {c}. أي سؤال، كلمينا واتساب ومعك رقم الطلب.',
      oversoldH: 'القطعة انباعت قبل وصول دفعتك',
      oversold1: 'دفعتك وصلت بعد ما انتهى وقت الحجز، والقطعة أخذتها عميلة ثانية.',
      oversold2: 'بنرجّع لك المبلغ كامل ({n}). رقم طلبك <strong>{o}</strong>.',
      failedH: 'ما تمت عملية الدفع', failedBank: 'رد البنك: {m}.', failedPlain: 'البنك ما قبل العملية.',
      failedOpen: 'ما انخصم منك شي. القطع لسا محجوزة لك، جربي ببطاقة ثانية.',
      failedClosed: 'ما انخصم منك شي. انتهى وقت الحجز، ارجعي للسلة واطلبي من جديد.',
      tryAgain: 'جربي مرة ثانية',
      unsureH: 'ما قدرنا نتأكد من الدفع',
      unsure: 'لا تدفعين مرة ثانية. كلمينا واتساب ونتأكد لك.',
      unsureNo: 'لا تدفعين مرة ثانية. كلمينا واتساب ومعك رقم الطلب <strong>{n}</strong> ونتأكد لك.',
      offline1: 'الاتصال انقطع. لا تدفعين مرة ثانية.', offline2: 'حدّثي الصفحة، وإذا تكرر كلمينا واتساب.',
      refresh: 'تحديث الصفحة', backToShop: 'رجوع للمتجر', whatsapp: 'كلمينا واتساب',
      wait: 'لحظة…',
      errSold: 'انباع قبل شوي: {names}. شلناه من سلتك.',
      errMany: 'عندك أكثر من طلب مفتوح. كمّلي دفع واحد منها أو جربي بعد ٢٠ دقيقة.',
      errOrder: 'ما قدرنا نفتح الطلب. راجعي البيانات وجربي مرة ثانية.', errOffline: 'الاتصال انقطع. جربي مرة ثانية.',
      payOff: 'هذي الصفحة معاينة أسعار، وما تسجّل أي طلب.',
      vName: 'اكتبي اسمك الكامل.', vPhone: 'رقم الجوال يبدأ بـ 05 ويتكوّن من 10 أرقام.', vCity: 'اكتبي المدينة.',
      vDistrict: 'اكتبي الحي.', vAddress: 'اكتبي الشارع ورقم المبنى.',
      returnsTitle: 'التوصيل والاسترجاع', retShipH: 'التوصيل',
      retShip: 'نوصّل داخل السعودية مع {c}. رسوم التوصيل {fee}، ومجاني للطلبات من {free}.',
      retH: 'الاسترجاع والاستبدال', ret1: 'تقدرين ترجّعين طلبك أو تبدّلينه خلال ٣٠ يوم من استلامه.',
      ret2: 'للترجيع أو التبديل كلمينا واتساب ومعك رقم الطلب، ونرتّب معك الباقي.',
      ret3: 'في الاسترجاع، المبلغ يرجع على نفس البطاقة اللي دفعتي فيها. مدة وصوله تعتمد على بنكك.',
      footLine: 'عبايات مخمل وأطقم من قطعتين. فري سايز.', footShop: 'تسوّقي', footHelp: 'المساعدة', footPay: 'الدفع',
      footWhatsapp: 'واتساب', footPayLine: '{m}. الدفع عبر ميسّر.', footDoc: 'وثيقة العمل الحر'
    }
  };
  function t(key, vars) {
    var s = T[lang][key];
    if (s == null) s = T.en[key];
    if (s == null) return key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(vars[k]); });
    return s;
  }
  // the text of a product or a group in the language on show
  function L(o) { return o[lang] || o.en; }
  var nf = new Intl.NumberFormat('en-US');
  function setFormats() { nf = new Intl.NumberFormat(lang === 'ar' ? 'ar-SA' : 'en-US'); }
  setFormats();
  function num(n) { return nf.format(n); }
  function sar(n) { return t('cur', { n: num(n) }); }
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function carrier() { return L(J.SHIPPING.carrier); }
  function shipVars() { return { c: carrier(), fee: sar(J.SHIPPING.fee), free: sar(J.SHIPPING.freeFrom), w: WHATSAPP }; }

  /* ---------- what a product is called ---------- */
  function isSet(p) { return p.kind === 'set'; }
  // The price. Two-piece sets carry a crossed-out price after it, new pieces do not.
  function priceHtml(p) {
    var was = J.compareAt(p);
    return '<span class="price"><b>' + sar(J.price(p)) + '</b>' + (was ? ' <s>' + sar(was) + '</s>' : '') + '</span>';
  }
  function offerHtml(p) {
    var was = J.compareAt(p);
    return was ? '<span class="offer">' + t('save', { n: sar(was - J.price(p)) }) + '</span>' : '';
  }
  // "Amalfi set, Pink" or "Garnet Lace, Velvet abaya"
  function fullName(p) { return L(p).name + (lang === 'ar' ? '، ' : ', ') + L(p).sub; }
  function href(p) { return '#/p/' + p.set + '/' + p.key; }
  function groupHref(k) { return J.SETS[k].kind === 'abaya' ? '#/abayas' : '#/set/' + k; }
  function groupTitle(k) { var s = J.SETS[k]; return s.kind === 'abaya' ? L(s).name : t('setName', { s: L(s).name }); }
  function newTag() { return '<span class="new">' + t('isNew') + '</span>'; }

  /* ---------- shop API (orders, stock, payment check) ---------- */
  var configured = !!J.API;
  var paymentsOn = false; // turns true once the shop API says it can verify payments
  // The shop API says which Moyasar key to use and whether it is live. In test mode checkout is only for ?test=1 visitors.
  var payKey = '';
  var testMode = true;
  var tester = false;
  try {
    if (new URLSearchParams(location.search).get('test') === '1') sessionStorage.setItem('jam-test', '1');
    tester = sessionStorage.getItem('jam-test') === '1';
  } catch (e) { tester = /[?&]test=1/.test(location.search); }
  function mayPay() { return !testMode || tester; }
  function api(path, body) {
    var opts = body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {};
    return fetch(J.API + path, opts).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) { return { ok: res.ok, status: res.status, data: data }; });
    });
  }
  function store(key, value) {
    try {
      if (value === null) sessionStorage.removeItem(key); else sessionStorage.setItem(key, JSON.stringify(value));
    } catch (e) { /* storage unavailable: state lives for this page only */ }
  }
  function stored(key) { try { return JSON.parse(sessionStorage.getItem(key) || 'null'); } catch (e) { return null; } }
  // The order being paid for, and the delivery details the shopper typed.
  var order = stored('jam-order');
  var customer = stored('jam-customer') || {};
  function orderOpen() {
    return !!order && new Date(order.expires_at).getTime() - Date.now() > 60000 &&
      order.skus.slice().sort().join() === cart.slice().sort().join();
  }
  // The bar at the very top: only shown while the shop cannot take real payments.
  function setPreviewBar() {
    var bar = document.getElementById('previewBar');
    if (!paymentsOn) { bar.hidden = false; bar.textContent = t('previewOff'); return; }
    bar.hidden = !testMode;
    if (testMode) bar.textContent = t('previewTest');
  }

  /* ---------- cart (kept in this browser only) ---------- */
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem('jam-cart-preview') || '[]').filter(function (s) { var p = J.bySku(s); return p && p.stock > 0; }); } catch (e) { cart = []; }
  function saveCart() { try { localStorage.setItem('jam-cart-preview', JSON.stringify(cart)); } catch (e) { /* storage unavailable: cart lives for this visit */ } }
  function totals() {
    var sub = cart.reduce(function (sum, sku) { return sum + J.price(J.bySku(sku)); }, 0);
    var ship = sub === 0 || sub >= J.SHIPPING.freeFrom ? 0 : J.SHIPPING.fee;
    return { sub: sub, ship: ship, total: sub + ship, left: Math.max(0, J.SHIPPING.freeFrom - sub) };
  }
  function updateCount() {
    var el = document.getElementById('cartCount');
    el.textContent = '(' + num(cart.length) + ')';
    el.dataset.full = cart.length > 0;
  }

  function sumsHtml() {
    var tt = totals();
    return '<div class="sums">' +
      '<div><span>' + t('subtotal') + '</span><span>' + sar(tt.sub) + '</span></div>' +
      '<div><span>' + t('delivery', { c: carrier() }) + '</span><span>' + (tt.ship ? sar(tt.ship) : t('free')) + '</span></div>' +
      '<div class="sums__total"><span>' + t('total') + '</span><span>' + sar(tt.total) + '</span></div></div>';
  }
  function linesHtml(removable) {
    return cart.map(function (sku) {
      var p = J.bySku(sku);
      return '<div class="line"><a class="line__img" href="' + href(p) + '"' + (removable ? ' data-close' : '') + '><img src="' + p.photo + '" alt="' + esc(fullName(p)) + '" loading="lazy"></a>' +
        '<div class="line__text"><div class="line__name">' + L(p).name + '</div><div class="line__color">' + L(p).sub + (lang === 'ar' ? '، ' : ', ') + t('freeSize') + '</div>' +
        (removable ? '<button class="line__rm" type="button" data-rm="' + sku + '">' + t('remove') + '</button>' : '') + '</div>' +
        '<div class="line__price">' + sar(J.price(p)) + '</div></div>';
    }).join('');
  }
  // How far the cart is from free shipping. The bar fills as the total grows.
  function meterHtml() {
    var tt = totals();
    if (tt.left <= 0) return '<div class="meter meter--done"><p>' + t('meterDone') + '</p><div class="meter__bar"><i style="width:100%"></i></div></div>';
    var pct = Math.min(100, Math.round(tt.sub / J.SHIPPING.freeFrom * 100));
    return '<div class="meter"><p>' + t('meterLeft', { n: sar(tt.left) }) + '</p><div class="meter__bar"><i style="width:' + pct + '%"></i></div></div>';
  }
  function renderCart() {
    var body = document.getElementById('cartBody');
    if (!cart.length) {
      body.innerHTML = '<div class="empty"><p>' + t('bagEmpty') + '</p><a class="btn" href="#/shop" data-close>' + t('shopNow') + '</a></div>';
      return;
    }
    body.innerHTML = meterHtml() + '<div class="lines">' + linesHtml(true) + '</div>' + sumsHtml() +
      '<a class="btn btn--wide" href="#/checkout" data-close>' + t('checkout') + '</a>' +
      '<p class="cart__note">' + t('bagNote', { m: t('payMethods') }) + '</p>';
  }

  var lastFocus = null;
  function cartIsOpen() { return !document.getElementById('cart').hidden; }
  function openCart() {
    lastFocus = document.activeElement;
    renderCart();
    document.getElementById('cart').hidden = false;
    document.getElementById('scrim').hidden = false;
    document.body.style.overflow = 'hidden';
    document.getElementById('cartClose').focus();
  }
  function closeCart() {
    document.getElementById('cart').hidden = true;
    document.getElementById('scrim').hidden = true;
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function addToCart(sku) {
    if (cart.indexOf(sku) === -1) { cart.push(sku); saveCart(); updateCount(); }
    openCart();
  }
  function removeFromCart(sku) {
    cart = cart.filter(function (s) { return s !== sku; });
    saveCart(); updateCount(); renderCart();
    if (path === '#/checkout') route(true);
  }

  /* ---------- shared pieces ---------- */
  // One product in a grid: photo, its two names, price. With a mouse, pointing at it shows the second photo.
  function cardHtml(p) {
    var second = finePointer && p.hover
      ? '<span class="card__alt' + (p.shots[1] && p.shots[1].what === 'flat' ? ' card__alt--flat' : '') + '"><img src="' + p.hover + '" alt="" loading="lazy"></span>' : '';
    var tag = !p.stock ? '<span class="tag">' + t('soldOut') + '</span>' : (p.isNew ? '<span class="tag tag--new">' + t('isNew') + '</span>' : '');
    return '<a class="card card--' + p.kind + (p.stock ? '' : ' card--out') + '" href="' + href(p) + '">' +
      '<span class="card__img"><img src="' + p.photo + '" alt="' + esc(fullName(p)) + '" loading="lazy">' + second + tag + '</span>' +
      '<span class="card__meta"><span class="card__name">' + L(p).name + '</span><span class="card__sub">' + L(p).sub + '</span>' +
      (p.stock ? priceHtml(p) : '<span class="price price--out">' + t('soldOut') + '</span>') + '</span></a>';
  }
  function gridHtml(list, kind, extra) { return '<div class="grid grid--' + kind + (extra ? ' ' + extra : '') + '">' + list.map(cardHtml).join('') + '</div>'; }
  // The links at the top of every listing page: where the shopper is, and where else she can go.
  function chipsHtml(on) {
    var items = [['#/shop', t('navAll')], ['#/abayas', t('navAbayas')]].concat(J.groups('set').map(function (k) { return ['#/set/' + k, L(J.SETS[k]).name]; }));
    return '<nav class="chips" aria-label="' + t('navLabel') + '">' + items.map(function (i) {
      return '<a href="' + i[0] + '"' + (i[0] === on ? ' aria-current="page"' : '') + '>' + i[1] + '</a>';
    }).join('') + '</nav>';
  }
  function pageHead(title, line, isNew) {
    return '<header class="pagehead">' + (isNew ? '<p class="eyebrow">' + t('isNew') + '</p>' : '') +
      '<h1>' + title + '</h1>' + (line ? '<p>' + line + '</p>' : '') + '</header>';
  }

  /* ---------- home ---------- */
  var LINEUP = [
    [1, 1411, [['velvet', 'marigold', 0, 23.67], ['velvet', 'midnight-lace', 23.67, 18.43], ['velvet', 'garnet-lace', 42.1, 17.93], ['velvet', 'silver-dot', 60.03, 19.06], ['velvet', 'sage-lace', 79.09, 20.91]]],
    [2, 1688, [['lyon', 'chestnut', 0, 28.08], ['lyon', 'smoke', 28.08, 20.97], ['lyon', 'aubergine', 49.05, 17.89], ['verona', 'charcoal', 66.94, 33.06]]],
    [3, 1587, [['velvet', 'copper-fringe', 0, 21.24], ['velvet', 'onyx-crystal', 21.24, 18.9], ['velvet', 'mauve-lace', 40.14, 18.08], ['velvet', 'botanical', 58.22, 18.84], ['velvet', 'gold-chevron', 77.06, 22.94]]],
    [4, 1629, [['verona', 'plum', 0, 33.52], ['sintra', 'black', 33.52, 22.4], ['kyoto', 'teal', 55.92, 21.37], ['siena', 'taupe', 77.29, 22.71]]],
    [5, 1536, [['velvet', 'cocoa-lace', 0, 22.27], ['velvet', 'silver-loop', 22.27, 18.81], ['velvet', 'bordeaux-crystal', 41.08, 17.77], ['velvet', 'graphite-chevron', 58.85, 20.06], ['velvet', 'eclipse-lace', 78.91, 21.09]]]
  ];
  function homeHtml() {
    var velvet = J.SETS.velvet, abayas = J.inSet('velvet');
    // The opening lineup: five photos side by side, each model is a link to what she wears.
    // [file, width at 1000 high, [[set, key, left %, width %], ...]]
    var caption = function (p) { return p.kind === 'abaya' ? L(p).name : L(J.SETS[p.set]).name + ' ' + L(p).sub; };
    var lineup = LINEUP.map(function (seg, i) {
      var spots = seg[2].map(function (m) {
        var p = J.bySku(m[0] + '-' + m[1]);
        if (!p) return '';
        return '<a class="lineup__spot" href="' + href(p) + '" style="left:' + m[2] + '%;width:' + m[3] + '%" aria-label="' + esc(fullName(p)) + '">' +
          '<span class="lineup__cap">' + caption(p) + '</span></a>';
      }).join('');
      return '<div class="lineup__seg" style="--w:' + seg[1] + '"><img src="../img/lineup/' + seg[0] + '.webp" width="' + seg[1] + '" height="1000" alt=""' +
        (i === 0 ? ' fetchpriority="high"' : i > 1 ? ' loading="lazy"' : '') + '>' + spots + '</div>';
    }).join('');
    var tiles = J.groups('set').map(function (k) {
      var list = J.inSet(k), first = list[0], inStock = list.filter(function (p) { return p.stock; });
      return '<a class="tile" href="#/set/' + k + '">' +
        '<span class="tile__img"><img src="' + first.photo + '" alt="' + esc(groupTitle(k)) + '" loading="lazy"></span>' +
        '<span class="tile__name">' + groupTitle(k) + (J.SETS[k].isNew ? ' ' + newTag() : '') + '</span>' +
        '<span class="tile__line">' + L(J.SETS[k]).line + '</span>' +
        '<span class="tile__dots" aria-hidden="true">' + inStock.map(function (p) { return '<i class="dot" style="--c:' + p.hex + '"></i>'; }).join('') + '</span>' +
        '<span class="tile__foot"><span>' + (inStock.length === 1 ? t('oneColor') : t('colors', { n: num(inStock.length) })) + '</span>' + priceHtml(first) + '</span></a>';
    }).join('');
    var v = shipVars();
    return '<section class="hero hero--lineup">' +
      '<div class="lineup" id="lineup" role="group" aria-label="' + esc(t('lineupLabel')) + '"><div class="lineup__track">' + lineup + '</div></div>' +
      '<button class="lineup__nav lineup__nav--l" type="button" data-lineup="-1" aria-label="' + esc(t('goLeft')) + '"><span aria-hidden="true">&#8592;</span></button>' +
      '<button class="lineup__nav lineup__nav--r" type="button" data-lineup="1" aria-label="' + esc(t('goRight')) + '"><span aria-hidden="true">&#8594;</span></button>' +
      '<div class="hero__text"><p class="eyebrow">' + t('heroEyebrow') + '</p>' +
      '<h1 class="hero__title">' + L(velvet).name + '</h1>' +
      '<p class="hero__line">' + t('heroLine', { n: num(abayas.length), p: sar(J.from('velvet')) }) + '</p>' +
      '<a class="btn" href="#/abayas">' + t('heroCta') + '</a></div></section>' +

      '<section class="block"><header class="block__head"><p class="eyebrow">' + t('newIn') + '</p><h2>' + L(velvet).name + '</h2></header>' +
      gridHtml(abayas.slice(0, 8), 'abaya') +
      '<p class="block__more"><a class="btn btn--ghost" href="#/abayas">' + t('viewAbayas', { n: num(abayas.length) }) + '</a></p></section>' +

      '<section class="block"><header class="block__head"><h2>' + t('setsTitle') + '</h2>' +
      '<p>' + t('setsLine', { p: sar(J.PRICE) }) + '</p></header>' +
      '<div class="tiles">' + tiles + '</div></section>' +

      '<section class="service" aria-label="JAM"><dl>' +
      '<div><dt>' + t('svcShipH') + '</dt><dd>' + t('svcShip', v) + '</dd></div>' +
      '<div><dt>' + t('svcReturnsH') + '</dt><dd>' + t('svcReturns') + '</dd></div>' +
      '<div><dt>' + t('svcSizeH') + '</dt><dd>' + t('svcSize') + '</dd></div>' +
      '<div><dt>' + t('svcAskH') + '</dt><dd>' + t('svcAsk', v) + '</dd></div>' +
      '</dl></section>';
  }

  /* ---------- listing pages: everything, the abayas, the sets, one set ---------- */
  function groupSectionHtml(k) {
    var s = J.SETS[k];
    return '<section class="group"><header class="group__head"><h2><a href="' + groupHref(k) + '">' + groupTitle(k) + '</a>' + (s.isNew ? ' ' + newTag() : '') + '</h2>' +
      '<p>' + L(s).line + '</p></header>' + gridHtml(J.inSet(k), s.kind) + '</section>';
  }
  function shopHtml(view, k) {
    var crumb = '<p class="crumb"><a href="#/">' + t('home') + '</a>' + (view === 'shop' ? '' : ' / <a href="#/shop">' + t('navAll') + '</a>') + '</p>';
    var body, on;
    if (view === 'abayas') {
      var v = J.SETS.velvet;
      on = '#/abayas';
      body = pageHead(L(v).name, L(v).line + ' ' + t('freeSize') + '. ' + t('fromPrice', { p: sar(J.from('velvet')) }), true) + chipsHtml(on) + gridHtml(J.inSet('velvet'), 'abaya');
    } else if (view === 'set') {
      var s = J.SETS[k], first = J.inSet(k)[0];
      on = '#/set/' + k;
      body = pageHead(groupTitle(k), L(s).line + '. ' + t('freeSize') + '.', false) +
        '<p class="pagehead__price">' + priceHtml(first) + offerHtml(first) + '</p>' + chipsHtml(on) + gridHtml(J.inSet(k), 'set');
    } else if (view === 'sets') {
      body = pageHead(t('setsTitle'), t('setsLine', { p: sar(J.PRICE) }), false) + chipsHtml('') + J.groups('set').map(groupSectionHtml).join('');
    } else {
      on = '#/shop';
      body = pageHead(t('shopTitle'), t('shopLine'), false) + chipsHtml(on) + J.SET_ORDER.map(groupSectionHtml).join('');
    }
    return '<section class="shop">' + crumb + body + '</section>';
  }

  /* ---------- product page ---------- */
  function shotLabel(what) { return t({ worn: 'shotWorn', mannequin: 'shotMannequin', front: 'shotFront', back: 'shotBack', flat: 'shotFlat' }[what] || 'shotWorn'); }
  // The photos, two to a row. Each takes a share of the row equal to its shape, so a row's photos come out the same height.
  function galleryHtml(p) {
    var rows = [], i;
    for (i = 0; i < p.shots.length; i += 2) rows.push(p.shots.slice(i, i + 2));
    var n = 0;
    return rows.map(function (row) {
      var cells = row.map(function (sh) {
        var first = n++ === 0;
        return '<figure class="shot' + (sh.what === 'flat' ? ' shot--flat' : '') + '" style="--ar:' + sh.ar.toFixed(4) + '">' +
          '<img src="' + sh.src + '" alt="' + esc(fullName(p) + (lang === 'ar' ? '، ' : ', ') + shotLabel(sh.what)) + '"' + (first ? ' fetchpriority="high"' : ' loading="lazy"') + '></figure>';
      }).join('');
      // A photo alone in its row keeps the size of the ones above it. The back of an abaya sits under its front.
      if (row.length === 1) {
        var gap = '<span class="shot shot--gap" style="--ar:' + (p.shots.length > 1 ? p.shots[0].ar : row[0].ar).toFixed(4) + '" aria-hidden="true"></span>';
        cells = p.shots.length > 1 ? gap + cells : cells + gap;
      }
      return '<div class="gallery__row">' + cells + '</div>';
    }).join('');
  }
  function moreHtml(p) {
    var list;
    if (isSet(p)) {
      // three other sets and an abaya, so the row stays at four
      list = J.groups('set').filter(function (k) { return k !== p.set; }).slice(0, 3).map(function (k) { return J.inSet(k)[0]; });
      list.push(J.inSet('velvet')[0]);
    } else {
      // the next abayas after this one, so every page shows a different four
      var all = J.PRODUCTS.filter(function (q) { return q.kind === 'abaya'; });
      var at = all.indexOf(p), rest = all.slice(at + 1).concat(all.slice(0, at));
      list = rest.filter(function (q) { return q.stock; }).slice(0, 4);
      if (list.length < 4) list = rest.slice(0, 4);
    }
    var kind = list.every(function (q) { return q.kind === 'abaya'; }) ? 'abaya' : 'set';
    return '<div class="more"><h2 class="more__title">' + t('more') + '</h2>' + gridHtml(list, kind, 'grid--4') + '</div>';
  }
  function productHtml(p) {
    var s = J.SETS[p.set], set = isSet(p), v = shipVars();
    var inCart = cart.indexOf(p.sku) !== -1;
    var addLabel = inCart ? t('inBag') : t('add');
    var colors = '';
    if (set) {
      colors = '<div class="pick"><p class="pick__label">' + t('color') + ': <b>' + L(p).sub + '</b></p><div class="pick__list">' + J.inSet(p.set).map(function (q) {
        var label = esc(L(q).sub + (q.stock ? '' : (lang === 'ar' ? '، ' : ', ') + t('soldOut')));
        return '<a class="swatch' + (q.stock ? '' : ' swatch--out') + '" href="' + href(q) + '"' + (q.sku === p.sku ? ' aria-current="true"' : '') +
          ' style="--c:' + q.hex + '" title="' + label + '"><span class="sr">' + label + '</span></a>';
      }).join('') + '</div></div>';
    }
    var buy = p.stock
      ? '<button class="btn btn--wide" id="addBtn" type="button" data-add="' + p.sku + '">' + addLabel + '</button>'
      : '<button class="btn btn--wide" id="addBtn" type="button" disabled>' + (set ? t('outColor') : t('soldOut')) + '</button>' +
        '<p class="buy__out">' + (set ? t('outColorHint') : '<a href="#/abayas">' + t('outAbayaHint') + '</a>') + '</p>';
    var facts = set
      ? '<div><dt>' + t('fPieces') + '</dt><dd>' + L(s).line + '</dd></div>' +
        '<div><dt>' + t('fColor') + '</dt><dd>' + L(p).sub + '</dd></div>'
      : '<div><dt>' + t('fPiece') + '</dt><dd>' + L(p).sub + '</dd></div>' +
        (p.style ? '<div><dt>' + t('fStyle') + '</dt><dd><span dir="ltr">' + p.style + '</span></dd></div>' : '');
    return '<section class="pdp">' +
      '<div class="pdp__in">' +
      '<div class="pdp__media"><div class="gallery gallery--' + p.kind + '" id="gallery">' + galleryHtml(p) + '</div>' +
      (p.shots.length > 1 ? '<p class="gallery__count" id="galCount" aria-hidden="true">' + num(1) + ' / ' + num(p.shots.length) + '</p>' : '') + '</div>' +
      '<div class="pdp__info">' +
      '<p class="crumb"><a href="#/">' + t('home') + '</a> / <a href="' + groupHref(p.set) + '">' + groupTitle(p.set) + '</a></p>' +
      (p.isNew ? '<p class="eyebrow pdp__new">' + t('isNew') + '</p>' : '') +
      '<h1 class="pdp__title">' + L(p).name + '</h1>' +
      '<p class="pdp__line">' + L(p).line + '</p>' +
      '<p class="pdp__price">' + priceHtml(p) + offerHtml(p) + '</p>' +
      colors +
      '<div class="pick"><p class="pick__label">' + t('size') + ': <b>' + t('freeSize') + '</b></p></div>' +
      '<div class="buy">' + buy + '</div>' +
      '<ul class="assure">' +
      (set ? '<li>' + t('assurePieces', { p: L(s).pieces }) + '</li>' : '') +
      '<li>' + t('assureShip', v) + '</li>' +
      '<li>' + t('assureReturns') + '</li>' +
      '</ul>' +
      '<div class="facts">' +
      '<details open><summary>' + t(set ? 'factsSet' : 'factsAbaya') + '</summary><dl>' + facts +
      '<div><dt>' + t('fSize') + '</dt><dd>' + t('oneSize') + '</dd></div></dl></details>' +
      '<details><summary>' + t('factsSize') + '</summary><p>' + t('factsSizeText', v) + '</p></details>' +
      '<details><summary>' + t('factsShip') + '</summary><p>' + t('factsShipText', v) + '</p></details>' +
      '<details><summary>' + t('factsPay') + '</summary><p>' + t('payMethods') + '.</p></details>' +
      '</div>' +
      '</div></div>' +
      moreHtml(p) +
      (p.stock ? '<div class="buybar" id="buyBar" hidden><div class="buybar__text"><span>' + fullName(p) + '</span>' + priceHtml(p) + '</div>' +
        '<button class="btn" type="button" data-add="' + p.sku + '">' + addLabel + '</button></div>' : '') +
      '</section>';
  }
  var buyWatch = null;
  function initProduct() {
    // phone: the photos swipe sideways, and the counter under them follows
    var gal = document.getElementById('gallery'), count = document.getElementById('galCount');
    if (gal && count) {
      var shots = gal.querySelectorAll('figure.shot'), tick = 0;
      gal.addEventListener('scroll', function () {
        if (tick) return;
        tick = requestAnimationFrame(function () {
          tick = 0;
          var box = gal.getBoundingClientRect(), rtl = document.documentElement.dir === 'rtl', best = 0, gap = Infinity;
          Array.prototype.forEach.call(shots, function (el, i) {
            var r = el.getBoundingClientRect();
            var d = Math.abs(rtl ? box.right - r.right : r.left - box.left);
            if (d < gap) { gap = d; best = i; }
          });
          count.textContent = num(best + 1) + ' / ' + num(shots.length);
        });
      }, { passive: true });
    }
    // phone: while the add button is off screen, a bar with the same button stays at the bottom
    var btn = document.getElementById('addBtn'), bar = document.getElementById('buyBar');
    if (buyWatch) { buyWatch.disconnect(); buyWatch = null; }
    if (btn && bar && 'IntersectionObserver' in window) {
      buyWatch = new IntersectionObserver(function (entries) {
        bar.hidden = entries[0].isIntersecting;
      });
      buyWatch.observe(btn);
    }
  }

  /* ---------- checkout ---------- */
  function stepsHtml(at) {
    return '<ol class="steps"><li' + (at === 1 ? ' aria-current="step"' : '') + '>' + t('stepShip') + '</li><li' + (at === 2 ? ' aria-current="step"' : '') + '>' + t('stepPay') + '</li></ol>';
  }
  function summaryHtml() {
    return '<aside class="summary" aria-label="' + t('yourOrder') + '"><h2>' + t('yourOrder') + '</h2><div class="lines">' + linesHtml(false) + '</div>' + sumsHtml() +
      '<p class="summary__note">' + t('summaryNote') + '</p></aside>';
  }
  function checkoutHtml() {
    if (!cart.length) {
      return '<section class="co co--result"><h1>' + t('checkout') + '</h1><div class="empty"><div id="emptyNotice" class="notice" role="status" hidden></div><p>' + t('coEmpty') + '</p><a class="btn" href="#/shop">' + t('shopNow') + '</a></div></section>';
    }
    if (paymentsOn && orderOpen()) return payHtml();
    var tt = totals();
    return '<section class="co"><div class="co__head"><h1>' + t('checkout') + '</h1>' + stepsHtml(1) + '</div>' +
      '<form class="form" id="coForm" novalidate>' +
      '<h2>' + t('formH') + '</h2>' +
      field('name', t('fName'), 'autocomplete="name" required') +
      field('phone', t('fPhone'), 'type="tel" inputmode="numeric" autocomplete="tel" placeholder="05XXXXXXXX" dir="ltr" required') +
      '<div class="form__row">' + field('city', t('fCity'), 'autocomplete="address-level2" required') + field('district', t('fDistrict'), 'required') + '</div>' +
      field('address', t('fAddress'), 'autocomplete="street-address" required') +
      '<h2>' + t('shipH') + '</h2>' +
      '<div class="ship"><strong>' + carrier() + '</strong><span>' + t('shipFree', shipVars()) + '</span><b>' + (tt.ship ? sar(tt.ship) : t('free')) + '</b></div>' +
      '<button class="btn btn--wide" type="submit">' + t('toPay', { n: sar(tt.total) }) + '</button>' +
      '<p class="form__note">' + t('formNote', { m: t('payMethods') }) + '</p>' +
      '<div id="coNotice" hidden class="notice" role="status"></div>' +
      '</form>' + summaryHtml() + '</section>';
  }
  function field(id, label, attrs) {
    return '<div class="field" data-field="' + id + '"><label for="f-' + id + '">' + label + '</label><input id="f-' + id + '" name="' + id + '" value="' + esc(customer[id]) + '" ' + attrs + '><p class="field__err" id="e-' + id + '"></p></div>';
  }
  function payHtml() {
    var sep = lang === 'ar' ? '، ' : ', ';
    return '<section class="co"><div class="co__head"><h1>' + t('payTitle') + '</h1>' + stepsHtml(2) + '</div>' +
      '<div class="pay">' +
      '<h2>' + t('orderNo', { n: order.number }) + '</h2>' +
      '<p class="pay__to">' + t('payTo') + ' ' + esc(customer.name) + sep + esc(customer.city) + sep + esc(customer.district) + sep + esc(customer.address) + '. ' +
      '<button class="link" type="button" data-edit>' + t('edit') + '</button></p>' +
      '<p class="pay__hold">' + t('payHold') + '</p>' +
      '<div id="payForm"><div class="mysr-form" data-loading="' + esc(t('payLoading')) + '"></div></div>' +
      '<div id="payNotice" class="notice" role="status" hidden></div>' +
      '</div>' + summaryHtml() + '</section>';
  }
  var moyasarAssets = null;
  function loadMoyasar() {
    if (moyasarAssets) return moyasarAssets;
    moyasarAssets = new Promise(function (resolve, reject) {
      var css = document.createElement('link');
      css.rel = 'stylesheet'; css.href = 'https://cdn.moyasar.com/mpf/1.15.0/moyasar.css';
      document.head.appendChild(css);
      function loadForm() {
        var js = document.createElement('script');
        js.src = 'https://cdn.moyasar.com/mpf/1.15.0/moyasar.js';
        js.onload = resolve;
        js.onerror = function () { moyasarAssets = null; reject(new Error('moyasar')); };
        document.head.appendChild(js);
      }
      // Apple's Apple Pay JS SDK comes first. It lets Chrome, Edge and Firefox (also on Windows) show Apple Pay
      // as a code to scan with an iPhone. If it fails to load, card payments still work.
      var apple = document.createElement('script');
      apple.src = 'https://applepay.cdn-apple.com/jsapi/1.latest/apple-pay-sdk.js';
      apple.crossOrigin = 'anonymous';
      apple.onload = loadForm;
      apple.onerror = loadForm;
      document.head.appendChild(apple);
    });
    return moyasarAssets;
  }
  function mountPayment() {
    var forOrder = order.id;
    loadMoyasar().then(function () {
      if (!order || order.id !== forOrder || !document.getElementById('payForm')) return;
      window.Moyasar.init({
        // Moyasar renames the element it mounts on, so it gets its own inner div and a class selector.
        element: '.mysr-form',
        amount: order.total,
        currency: 'SAR',
        description: t('payDesc', { n: order.number }),
        publishable_api_key: payKey,
        callback_url: location.origin + location.pathname,
        methods: ['applepay', 'creditcard'],
        supported_networks: ['mada', 'visa', 'mastercard'],
        apple_pay: {
          country: 'SA',
          label: 'JAM',
          validate_merchant_url: 'https://api.moyasar.com/v1/applepay/initiate'
        },
        language: lang,
        fixed_width: false,
        metadata: { order_id: order.id, order_number: String(order.number) },
        // Tell the shop which payment belongs to this order before the bank page opens.
        on_completed: function (payment) {
          return api('/orders/' + forOrder + '/payment', { payment_id: payment.id }).catch(function () {});
        }
      });
      dressApplePay();
    }).catch(function () {
      var n = document.getElementById('payNotice');
      if (n) { n.hidden = false; n.textContent = t('payFormFail'); }
    });
  }
  // Moyasar draws its Apple Pay button with Safari's -apple-pay-button style, which other browsers ignore,
  // leaving an empty bar. There, put Apple's own <apple-pay-button> (from Apple's JS SDK) inside it as the face.
  // Clicks pass through to Moyasar's button, which runs the payment.
  function dressApplePay() {
    var native = window.CSS && CSS.supports && CSS.supports('-webkit-appearance', '-apple-pay-button');
    if (native) return;
    var tries = 0;
    (function look() {
      var b = document.querySelector('#payForm .mysr-form-applePayButton');
      if (!b) { if (++tries < 40) setTimeout(look, 150); return; }
      if (b.querySelector('apple-pay-button')) return;
      b.classList.add('ap-dressed');
      var face = document.createElement('apple-pay-button');
      face.setAttribute('buttonstyle', 'black');
      face.setAttribute('type', 'plain');
      face.setAttribute('locale', lang === 'ar' ? 'ar-AB' : 'en-US');
      face.setAttribute('aria-hidden', 'true');
      b.setAttribute('aria-label', 'Apple Pay');
      b.appendChild(face);
    })();
  }
  function resultHtml(title, lines, actions) {
    return '<section class="co co--result"><h1>' + title + '</h1><div class="result">' +
      lines.map(function (l) { return '<p>' + l + '</p>'; }).join('') +
      '<div class="result__actions">' + actions + '</div></div></section>';
  }
  // What was bought, in the shopper's language. The shop API sends Arabic names, used only for a piece this page does not know.
  function itemsLine(items) {
    return (items || []).map(function (i) {
      var p = J.bySku(i.sku);
      return p ? fullName(p) : esc(i.name) + '، ' + esc(i.color);
    }).join(' / ');
  }
  function showResult(html, title) {
    app.innerHTML = html;
    current = 'result';
    document.body.dataset.view = 'result';
    document.title = title + ' | JAM';
    toTop();
  }
  function shopLink() { return '<a class="btn" href="#/">' + t('backToShop') + '</a>'; }
  function helpLink() { return '<a class="btn btn--ghost" href="' + WHATSAPP + '" target="_blank" rel="noopener">' + t('whatsapp') + '</a>'; }
  function confirmPayment(paymentId, tries) {
    showResult(resultHtml(t('checkingH'), [t('checking')], ''), t('checkingH'));
    api('/confirm', { payment_id: paymentId }).then(function (r) {
      var d = r.data || {}, no = d.number ? String(d.number) : '';
      if (d.status === 'paid') {
        cart = []; saveCart(); updateCount();
        order = null; store('jam-order', null);
        (d.items || []).forEach(function (i) { var p = J.bySku(i.sku); if (p) p.stock = 0; });
        showResult(resultHtml(t('paidH'), [
          t('paidNo', { n: no }),
          itemsLine(d.items),
          t('paidSum', { n: sar(d.total / 100) }),
          t('paidNext', { c: carrier() })
        ], shopLink() + helpLink()), t('paidH'));
      } else if (d.status === 'oversold') {
        showResult(resultHtml(t('oversoldH'), [
          t('oversold1'),
          t('oversold2', { n: sar(d.total / 100), o: no })
        ], helpLink() + shopLink()), t('oversoldH'));
      } else if (d.status === 'waiting' && tries < 5) {
        setTimeout(function () { confirmPayment(paymentId, tries + 1); }, 3000);
      } else if (d.status === 'failed' || d.status === 'waiting') {
        showResult(resultHtml(t('failedH'), [
          d.message ? t('failedBank', { m: esc(d.message) }) : t('failedPlain'),
          d.order_open ? t('failedOpen') : t('failedClosed')
        ], (d.order_open ? '<a class="btn" href="#/checkout">' + t('tryAgain') + '</a>' : shopLink()) + helpLink()), t('failedH'));
      } else {
        showResult(resultHtml(t('unsureH'), [no ? t('unsureNo', { n: no }) : t('unsure')], helpLink() + shopLink()), t('unsureH'));
      }
    }).catch(function () {
      showResult(resultHtml(t('unsureH'), [t('offline1'), t('offline2')],
        '<button class="btn" type="button" data-reload>' + t('refresh') + '</button>' + helpLink()), t('unsureH'));
    });
  }
  function submitOrder(form) {
    var btn = form.querySelector('button[type="submit"]'), label = btn.textContent;
    var notice = document.getElementById('coNotice');
    function say(msg) { notice.hidden = false; notice.textContent = msg; btn.disabled = false; btn.textContent = label; }
    ['name', 'phone', 'city', 'district', 'address'].forEach(function (k) { customer[k] = form.elements[k].value.trim(); });
    customer.phone = customer.phone.replace(/\s/g, '');
    store('jam-customer', customer);
    btn.disabled = true; btn.textContent = t('wait'); notice.hidden = true;
    api('/orders', { items: cart, customer: customer }).then(function (r) {
      var d = r.data || {};
      if (r.ok && d.id) {
        order = { id: d.id, number: d.number, total: d.total, expires_at: d.expires_at, skus: cart.slice() };
        store('jam-order', order);
        route();
      } else if (d.error === 'sold_out') {
        var names = (d.skus || []).map(function (sku) {
          var p = J.bySku(sku); if (!p) return '';
          p.stock = 0; return fullName(p);
        }).filter(Boolean);
        cart = cart.filter(function (sku) { return (d.skus || []).indexOf(sku) === -1; });
        saveCart(); updateCount(); route();
        var n = document.getElementById('coNotice') || document.getElementById('emptyNotice');
        if (n) { n.hidden = false; n.textContent = t('errSold', { names: names.join(lang === 'ar' ? '، ' : '; ') }); }
      } else if (d.error === 'too_many') {
        say(t('errMany'));
      } else {
        say(t('errOrder'));
      }
    }).catch(function () { say(t('errOffline')); });
  }
  function loadStock() {
    if (!configured) return;
    api('/stock').then(function (r) {
      if (!r.ok || !r.data.stock) return;
      payKey = r.data.pay_key || '';
      testMode = r.data.mode !== 'live';
      var on = !!r.data.payments && !!payKey && mayPay();
      var turnedOn = !paymentsOn && on;
      paymentsOn = on;
      setPreviewBar();
      // Reloaded in the middle of paying: bring the payment step back.
      if (turnedOn && current === 'checkout' && orderOpen() && !document.getElementById('payForm')) route(true);
      var changed = false;
      J.PRODUCTS.forEach(function (p) {
        if (!(p.sku in r.data.stock)) return;
        var v = r.data.stock[p.sku] ? 1 : 0;
        // A piece held by this shopper's own open order still counts as theirs.
        if (!v && order && order.skus.indexOf(p.sku) !== -1 && new Date(order.expires_at) > new Date()) v = 1;
        if (p.stock !== v) { p.stock = v; changed = true; }
      });
      var kept = cart.filter(function (sku) { var p = J.bySku(sku); return p && p.stock > 0; });
      if (kept.length !== cart.length) { cart = kept; saveCart(); updateCount(); changed = true; }
      // Stock moved since the page was built: draw the page again where the shopper is, without jumping to the top.
      if (changed && current !== 'result' && !document.getElementById('payForm')) route(true);
    }).catch(function () { /* keep the stock that shipped with the page */ });
  }
  function validate(form) {
    var ok = true, first = null;
    var rules = {
      name: function (v) { return v.trim().length >= 3 ? '' : t('vName'); },
      phone: function (v) { return /^05\d{8}$/.test(v.replace(/\s/g, '')) ? '' : t('vPhone'); },
      city: function (v) { return v.trim() ? '' : t('vCity'); },
      district: function (v) { return v.trim() ? '' : t('vDistrict'); },
      address: function (v) { return v.trim().length >= 5 ? '' : t('vAddress'); }
    };
    Object.keys(rules).forEach(function (k) {
      var input = form.elements[k], msg = rules[k](input.value);
      document.getElementById('e-' + k).textContent = msg;
      input.closest('.field').classList.toggle('field--bad', !!msg);
      input.setAttribute('aria-invalid', !!msg);
      if (msg) { ok = false; first = first || input; }
    });
    if (first) first.focus();
    return ok;
  }

  /* ---------- delivery and returns ---------- */
  function returnsHtml() {
    return '<section class="co co--result"><h1>' + t('returnsTitle') + '</h1><div class="result">' +
      '<h2>' + t('retShipH') + '</h2>' +
      '<p>' + t('retShip', shipVars()) + '</p>' +
      '<h2>' + t('retH') + '</h2>' +
      '<p>' + t('ret1') + '</p>' +
      '<p>' + t('ret2') + '</p>' +
      '<p>' + t('ret3') + '</p>' +
      '<div class="result__actions">' + helpLink() + shopLink() + '</div></div></section>';
  }

  /* ---------- the parts of the page around the views: top line, menu, foot ---------- */
  function renderShell() {
    var set = function (id, html) { var el = document.getElementById(id); if (el) el.innerHTML = html; };
    document.querySelector('.skip').textContent = t('skip');
    set('promise', '<span>' + t('promiseShip', { n: sar(J.SHIPPING.freeFrom) }) + '</span><a href="#/returns">' + t('promiseReturns') + '</a>');
    var nav = document.getElementById('nav');
    nav.setAttribute('aria-label', t('navLabel'));
    nav.innerHTML = '<a href="#/abayas">' + t('navAbayas') + ' ' + newTag() + '</a><a href="#/sets">' + t('navSets') + '</a><a href="#/shop">' + t('navAll') + '</a>';
    var lb = document.getElementById('langBtn');
    lb.textContent = t('other');
    lb.setAttribute('aria-label', t('otherLabel'));
    lb.lang = lang === 'ar' ? 'en' : 'ar';
    set('cartLabel', t('bag'));
    set('cartTitle', t('bag'));
    set('cartClose', t('close'));
    set('footLine', t('footLine'));
    set('footShop', '<h2>' + t('footShop') + '</h2><a href="#/abayas">' + L(J.SETS.velvet).name + '</a>' +
      J.groups('set').map(function (k) { return '<a href="#/set/' + k + '">' + groupTitle(k) + '</a>'; }).join(''));
    set('footHelp', '<h2>' + t('footHelp') + '</h2><a href="#/returns">' + t('returnsTitle') + '</a>' +
      '<a href="' + WHATSAPP + '" target="_blank" rel="noopener">' + t('footWhatsapp') + ' <span class="nw" dir="ltr">+966 55 919 7476</span></a>');
    set('footPay', '<h2>' + t('footPay') + '</h2><p>' + t('footPayLine', { m: t('payMethods') }) + '</p>' +
      '<p>' + t('footDoc') + ' <span class="nw" dir="ltr">FL-805880192</span></p>');
    updateCount();
    setPreviewBar();
    document.documentElement.classList.remove('swap');
  }
  function setLang(to) {
    lang = to === 'ar' ? 'ar' : 'en';
    try { localStorage.setItem('jam-lang', lang); } catch (e) { /* the choice lasts for this visit */ }
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    setFormats();
    renderShell();
    if (cartIsOpen()) renderCart();
    // a payment result on screen stays as it is; every other page is drawn again in the new language
    if (current !== 'result') route(true);
  }

  /* ---------- router ---------- */
  var current = '';
  // A new page starts at its top at once.
  function toTop() { try { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); } catch (e) { window.scrollTo(0, 0); } }
  // The page on show, written like the address hash ("#/p/amalfi/pink"). On the live site it mirrors the address bar.
  // Inside someone else's frame (a preview) the address is left alone and the pages change in place.
  var path = location.hash || '#/';
  var framed = false;
  try { framed = window.top !== window.self; } catch (e) { framed = true; }
  function go(to) {
    path = to || '#/';
    if (cartIsOpen()) closeCart();
    if (!framed) { try { if (location.hash !== path) location.hash = path; } catch (e) { /* the page still changes below */ } }
    navigate();
  }
  // stay: draw the same page again in place (stock changed, payments came on, language changed) without moving the shopper.
  function route(stay) {
    var parts = path.replace(/^#\/?/, '').split('/').filter(Boolean);
    var view = parts[0] || 'home';
    var keepY = stay === true ? window.scrollY : null;
    var section = '';
    if (buyWatch) { buyWatch.disconnect(); buyWatch = null; }

    if (view === 'p') {
      var p = J.bySku(parts[1] + '-' + parts[2]);
      // an address from before the velvet abayas replaced the Versailles sets
      if (!p) { go(parts[1] === 'versailles' ? '#/abayas' : '#/shop'); return; }
      app.innerHTML = productHtml(p);
      initProduct();
      document.title = fullName(p) + ' | JAM';
      section = p.kind === 'abaya' ? '#/abayas' : '#/sets';
    } else if (view === 'abayas' || (view === 'set' && (parts[1] === 'velvet' || parts[1] === 'versailles'))) {
      app.innerHTML = shopHtml('abayas');
      document.title = L(J.SETS.velvet).name + ' | JAM';
      view = 'shop'; section = '#/abayas';
    } else if (view === 'set' && J.SETS[parts[1]]) {
      app.innerHTML = shopHtml('set', parts[1]);
      document.title = groupTitle(parts[1]) + ' | JAM';
      view = 'shop'; section = '#/sets';
    } else if (view === 'sets') {
      app.innerHTML = shopHtml('sets');
      document.title = t('setsTitle') + ' | JAM';
      view = 'shop'; section = '#/sets';
    } else if (view === 'shop' || view === 'set') {
      app.innerHTML = shopHtml('shop');
      document.title = t('shopTitle') + ' | JAM';
      view = 'shop'; section = '#/shop';
    } else if (view === 'returns') {
      app.innerHTML = returnsHtml();
      document.title = t('returnsTitle') + ' | JAM';
    } else if (view === 'checkout') {
      app.innerHTML = checkoutHtml();
      document.title = t('checkout') + ' | JAM';
      if (document.getElementById('payForm')) mountPayment();
    } else {
      view = 'home';
      app.innerHTML = homeHtml();
      document.title = t('title');
    }
    Array.prototype.forEach.call(document.querySelectorAll('#nav a'), function (a) {
      if (a.getAttribute('href') === section) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    document.body.dataset.view = view;
    current = view;
    if (keepY === null) toTop(); else window.scrollTo(0, keepY);
  }
  // Moving between pages: a short cross-fade where the browser can do it.
  function navigate() {
    if (!document.startViewTransition || reduceMotion) { route(); return; }
    try {
      var vt = document.startViewTransition(function () { route(); });
      vt.ready.catch(function () { /* the page still changed, only the fade was skipped */ });
      vt.finished.catch(function () {});
    } catch (e) { route(); }
  }

  /* ---------- events ---------- */
  document.addEventListener('click', function (e) {
    // links inside the shop change the page here, so they also work where the address bar is out of reach
    var nav = e.target.closest('a[href^="#/"]');
    if (nav && !e.defaultPrevented && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.button) {
      e.preventDefault();
      go(nav.getAttribute('href'));
      return;
    }
    var arrow = e.target.closest('[data-lineup]'), strip = document.getElementById('lineup');
    if (arrow && strip) { strip.scrollBy({ left: +arrow.dataset.lineup * strip.clientWidth * .75, behavior: reduceMotion ? 'auto' : 'smooth' }); return; }
    var el = e.target.closest('[data-add],[data-rm],[data-close],[data-edit],[data-reload]');
    if (!el) return;
    if (el.hasAttribute('data-reload')) { location.reload(); return; }
    // Back to the delivery form. Sending it again opens a fresh order and drops this hold.
    if (el.hasAttribute('data-edit')) { order = null; store('jam-order', null); route(); return; }
    if (el.dataset.add) {
      addToCart(el.dataset.add);
      Array.prototype.forEach.call(document.querySelectorAll('[data-add="' + el.dataset.add + '"]'), function (b) { b.textContent = t('inBag'); });
      return;
    }
    if (el.dataset.rm) { removeFromCart(el.dataset.rm); return; }
    if (el.hasAttribute('data-close')) { closeCart(); return; }
  });
  document.addEventListener('submit', function (e) {
    if (e.target.id !== 'coForm') return;
    e.preventDefault();
    if (!validate(e.target)) return;
    if (paymentsOn) { submitOrder(e.target); return; }
    var n = document.getElementById('coNotice');
    n.hidden = false;
    n.textContent = t('payOff');
    n.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
  });
  // a field's error goes away as soon as the shopper starts fixing it
  document.addEventListener('input', function (e) {
    var bad = e.target.closest && e.target.closest('.field--bad');
    if (!bad) return;
    bad.classList.remove('field--bad');
    e.target.removeAttribute('aria-invalid');
    bad.querySelector('.field__err').textContent = '';
  });
  document.getElementById('langBtn').addEventListener('click', function () { setLang(lang === 'ar' ? 'en' : 'ar'); });
  document.getElementById('cartBtn').addEventListener('click', openCart);
  document.getElementById('cartClose').addEventListener('click', closeCart);
  document.getElementById('scrim').addEventListener('click', closeCart);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && cartIsOpen()) closeCart(); });
  // back and forward buttons, or an address typed by hand
  window.addEventListener('hashchange', function () {
    if (framed || (location.hash || '#/') === path) return;
    path = location.hash || '#/';
    if (cartIsOpen()) closeCart();
    navigate();
  });

  renderShell();
  // Coming back from the bank page: Moyasar adds ?id=<payment> to the address.
  var returned = new URLSearchParams(location.search).get('id');
  if (returned && configured) {
    paymentsOn = true; setPreviewBar();
    history.replaceState(null, '', location.pathname);
    confirmPayment(returned, 0);
  } else {
    route();
  }
  loadStock();
})();
