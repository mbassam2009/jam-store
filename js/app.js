(function () {
  'use strict';
  var J = window.JAM;
  var app = document.getElementById('app');
  var nf = new Intl.NumberFormat('ar-SA');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function sar(n) { return nf.format(n) + ' ر.س'; }
  // The price, with the crossed-out price after it.
  function priceHtml(p) { return '<span class="price"><b>' + sar(J.price(p)) + '</b> <s>' + sar(J.compareAt(p)) + '</s></span>'; }
  // The line beside the price: the set's own offer, or what the shopper saves.
  function saveText(p) { return J.SETS[p.set].offer || 'وفّري ' + sar(J.compareAt(p) - J.price(p)); }
  function setName(p) { return 'طقم ' + J.SETS[p.set].ar; }
  function alt(p) { return setName(p) + ' ' + p.color; }
  function href(p) { return '#/p/' + p.set + '/' + p.key; }
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var WHATSAPP = 'https://wa.me/966504227762';
  var PAY_METHODS = 'مدى، فيزا، ماستركارد و <span class="nw" dir="ltr">Apple Pay</span>';

  /* ---------- shop API (orders, stock, payment check) ---------- */
  var configured = !!J.API;
  var paymentsOn = false; // turns true once the shop API says it can verify payments
  // Test keys: checkout is only for someone who opened the site with ?test=1 in this tab.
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
    if (!paymentsOn) { bar.hidden = false; bar.textContent = 'نسخة معاينة. الدفع غير مفعّل بعد.'; return; }
    bar.hidden = !testMode;
    if (testMode) bar.textContent = 'وضع تجريبي. الدفع ببطاقات اختبار فقط، وما ينخصم أي مبلغ.';
  }

  /* ---------- cart (kept in this browser only) ---------- */
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem('jam-cart') || '[]').filter(function (s) { var p = J.bySku(s); return p && p.stock > 0; }); } catch (e) { cart = []; }
  function saveCart() { try { localStorage.setItem('jam-cart', JSON.stringify(cart)); } catch (e) { /* storage unavailable: cart lives for this visit */ } }
  function totals() {
    var sub = cart.reduce(function (sum, sku) { return sum + J.price(J.bySku(sku)); }, 0);
    var ship = sub === 0 || sub >= J.SHIPPING.freeFrom ? 0 : J.SHIPPING.fee;
    return { sub: sub, ship: ship, total: sub + ship, left: Math.max(0, J.SHIPPING.freeFrom - sub) };
  }
  function updateCount() {
    var el = document.getElementById('cartCount');
    el.textContent = '(' + nf.format(cart.length) + ')';
    el.dataset.full = cart.length > 0;
  }

  function sumsHtml() {
    var t = totals();
    return '<div class="sums">' +
      '<div><span>المجموع</span><span>' + sar(t.sub) + '</span></div>' +
      '<div><span>الشحن (' + J.SHIPPING.carrier + ')</span><span>' + (t.ship ? sar(t.ship) : 'مجاني') + '</span></div>' +
      '<div class="sums__total"><span>الإجمالي</span><span>' + sar(t.total) + '</span></div></div>';
  }
  function linesHtml(removable) {
    return cart.map(function (sku) {
      var p = J.bySku(sku);
      return '<div class="line"><a class="line__img" href="' + href(p) + '"' + (removable ? ' data-close' : '') + '><img src="' + p.photo + '" alt="' + alt(p) + '" loading="lazy" width="675" height="900"></a>' +
        '<div class="line__text"><div class="line__name">' + setName(p) + '</div><div class="line__color">' + p.color + '، فري سايز</div>' +
        (removable ? '<button class="line__rm" type="button" data-rm="' + sku + '">حذف</button>' : '') + '</div>' +
        '<div class="line__price">' + sar(J.price(p)) + '</div></div>';
    }).join('');
  }
  // How far the cart is from free shipping. The bar fills as the total grows.
  function meterHtml() {
    var t = totals();
    if (t.left <= 0) return '<div class="meter meter--done"><p>التوصيل مجاني لطلبك.</p><div class="meter__bar"><i style="width:100%"></i></div></div>';
    var pct = Math.min(100, Math.round(t.sub / J.SHIPPING.freeFrom * 100));
    return '<div class="meter"><p>باقي ' + sar(t.left) + ' والتوصيل مجاني.</p><div class="meter__bar"><i style="width:' + pct + '%"></i></div></div>';
  }
  function renderCart() {
    var body = document.getElementById('cartBody');
    if (!cart.length) {
      body.innerHTML = '<div class="empty"><p>سلتك فاضية.</p><a class="btn" href="#/shop" data-close>تسوّقي الأطقم</a></div>';
      return;
    }
    body.innerHTML = meterHtml() + '<div class="lines">' + linesHtml(true) + '</div>' + sumsHtml() +
      '<a class="btn btn--wide" href="#/checkout" data-close>إتمام الطلب</a>' +
      '<p class="cart__note">استرجاع أو استبدال خلال ٣٠ يوم. الدفع ب' + PAY_METHODS + '.</p>';
  }

  var lastFocus = null;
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
  // One look in a grid: photo, name, color, price. With a mouse, pointing at it shows the two pieces laid flat.
  function cardHtml(p) {
    return '<a class="card' + (p.stock ? '' : ' card--out') + '" href="' + href(p) + '">' +
      '<span class="card__img"><img src="' + p.photo + '" alt="' + alt(p) + '" loading="lazy" width="675" height="900">' +
      (finePointer && p.flat ? '<span class="card__flat"><img src="' + p.flat + '" alt="" loading="lazy" width="675" height="900"></span>' : '') +
      (p.stock ? '' : '<span class="tag">نفد</span>') + '</span>' +
      '<span class="card__meta"><span class="card__name">' + setName(p) + '</span><span class="card__color">' + p.color + '</span>' +
      (p.stock ? priceHtml(p) : '<span class="price price--out">نفد هذا اللون</span>') + '</span></a>';
  }
  function setHeadHtml(k, tag) {
    var s = J.SETS[k], first = J.inSet(k)[0];
    return '<' + tag + ' class="sethead__name">طقم ' + s.ar + ' <span class="latin" lang="en" dir="ltr">' + s.en + '</span></' + tag + '>' +
      '<p class="sethead__line">' + s.line + '</p>' +
      '<p class="sethead__price">' + priceHtml(first) + '<span class="offer">' + saveText(first) + '</span></p>';
  }

  /* ---------- home ---------- */
  // The rail: every color of a set side by side as tall slices. The one under the pointer opens to the full photo.
  function railHtml(k) {
    var list = J.inSet(k);
    return '<div class="rail" data-rail="' + k + '">' + list.map(function (p, i) {
      return '<a class="slice' + (i === 0 ? ' is-open' : '') + (p.stock ? '' : ' slice--out') + '" href="' + href(p) + '" style="--c:' + p.hex + '">' +
        '<span class="slice__img"><img src="' + p.photo + '" alt="' + alt(p) + '" loading="lazy" width="675" height="900"></span>' +
        '<span class="slice__cap"><i class="dot" aria-hidden="true"></i><span class="slice__name">' + p.color + '</span>' +
        '<span class="slice__price">' + (p.stock ? sar(J.price(p)) : 'نفد') + '</span></span></a>';
    }).join('') + '</div>';
  }
  function homeHtml() {
    var lead = J.SET_ORDER[0], leadSet = J.SETS[lead], looks = J.inSet(lead), first = looks[0];
    var hero = looks.map(function (p) {
      return '<a class="hero__look' + (p.stock ? '' : ' hero__look--out') + '" href="' + href(p) + '">' +
        '<img src="' + p.photo + '" alt="' + alt(p) + '" width="900" height="1200" fetchpriority="high">' +
        '<span class="hero__color">' + p.color + (p.stock ? '' : '، نفد') + '</span></a>';
    }).join('');
    var rails = J.SET_ORDER.slice(1).map(function (k) {
      var n = J.inSet(k).length;
      return '<section class="setrow" id="set-' + k + '">' +
        '<div class="sethead">' + setHeadHtml(k, 'h2') +
        '<a class="textlink" href="#/set/' + k + '">كل ألوان ' + J.SETS[k].ar + ' (' + nf.format(n) + ')</a></div>' +
        railHtml(k) + '</section>';
    }).join('');
    return '<section class="hero">' +
      '<div class="hero__looks">' + hero + '</div>' +
      '<div class="hero__text">' +
      '<div><h1 class="hero__title">طقم ' + leadSet.ar + ' <span class="latin" lang="en" dir="ltr">' + leadSet.en + '</span></h1>' +
      '<p class="hero__line">' + leadSet.line + '. القطعتين في طقم واحد.</p></div>' +
      '<div class="hero__buy"><p class="hero__price">' + priceHtml(first) + '<span class="offer">' + saveText(first) + '</span></p>' +
      '<a class="btn" href="#/set/' + lead + '">تسوّقي ' + leadSet.ar + '</a></div>' +
      '</div></section>' +
      '<div class="lede"><h2>قميص أو بلوزة مع بنطلون واسع، بأربع قصّات.</h2>' +
      '<p>كل طقم قطعتين بنفس القماش واللون. الأطقم من ' + sar(J.fromPrice()) + '.</p></div>' +
      rails +
      '<section class="service" aria-label="خدمة JAM"><dl>' +
      '<div><dt>التوصيل</dt><dd>' + J.SHIPPING.carrier + ' ' + sar(J.SHIPPING.fee) + '، ومجاني للطلبات من ' + sar(J.SHIPPING.freeFrom) + '.</dd></div>' +
      '<div><dt>الاسترجاع</dt><dd><a href="#/returns">استرجاع أو استبدال خلال ٣٠ يوم</a> من الاستلام.</dd></div>' +
      '<div><dt>المقاس</dt><dd>فري سايز لكل الأطقم.</dd></div>' +
      '<div><dt>عندك سؤال؟</dt><dd><a href="' + WHATSAPP + '" target="_blank" rel="noopener">كلمينا واتساب</a> قبل الطلب.</dd></div>' +
      '</dl></section>';
  }
  function initRails() {
    Array.prototype.forEach.call(document.querySelectorAll('.rail'), function (rail) {
      function open(slice) {
        if (!slice || slice.classList.contains('is-open')) return;
        var was = rail.querySelector('.slice.is-open');
        if (was) was.classList.remove('is-open');
        slice.classList.add('is-open');
      }
      if (finePointer) rail.addEventListener('pointerover', function (e) { open(e.target.closest('.slice')); });
      rail.addEventListener('focusin', function (e) { open(e.target.closest('.slice')); });
    });
  }

  /* ---------- shop: all the sets, or one set ---------- */
  function shopHtml(k) {
    if (k) {
      return '<section class="shop"><p class="crumb"><a href="#/">الرئيسية</a> / <a href="#/shop">كل الأطقم</a></p>' +
        '<header class="sethead sethead--page">' + setHeadHtml(k, 'h1') + '</header>' +
        '<div class="grid">' + J.inSet(k).map(cardHtml).join('') + '</div></section>';
    }
    return '<section class="shop"><p class="crumb"><a href="#/">الرئيسية</a></p>' +
      '<header class="sethead sethead--page"><h1 class="sethead__name">كل الأطقم</h1>' +
      '<p class="sethead__line">كل طقم من قطعتين. فري سايز.</p></header>' +
      J.SET_ORDER.map(function (s) {
        return '<div class="shop__group"><div class="shop__grouphead"><h2><a href="#/set/' + s + '">طقم ' + J.SETS[s].ar + '</a></h2><p>' + J.SETS[s].line + '</p></div>' +
          '<div class="grid">' + J.inSet(s).map(cardHtml).join('') + '</div></div>';
      }).join('') + '</section>';
  }

  /* ---------- product page ---------- */
  function productHtml(p) {
    var s = J.SETS[p.set];
    var inCart = cart.indexOf(p.sku) !== -1;
    var labels = s.shots || [];
    var photos = [{ src: p.photo, alt: alt(p) }];
    if (p.flat) photos.push({ src: p.flat, alt: setName(p) + ' ' + p.color + '، القطعتين', flat: true });
    p.more.forEach(function (src, i) { photos.push({ src: src, alt: setName(p) + ' ' + p.color + '، ' + (labels[i + 1] || 'صورة إضافية') }); });
    var gallery = photos.map(function (ph, i) {
      return '<figure class="shot' + (ph.flat ? ' shot--flat' : '') + '"><img src="' + ph.src + '" alt="' + ph.alt + '" width="900" height="1200"' + (i ? ' loading="lazy"' : ' fetchpriority="high"') + '></figure>';
    }).join('');
    var colors = J.inSet(p.set).map(function (q) {
      return '<a class="swatch' + (q.stock ? '' : ' swatch--out') + '" href="' + href(q) + '"' + (q.sku === p.sku ? ' aria-current="true"' : '') +
        ' style="--c:' + q.hex + '" title="' + q.color + (q.stock ? '' : '، نفد') + '"><span class="sr">' + q.color + (q.stock ? '' : '، نفد') + '</span></a>';
    }).join('');
    var addLabel = inCart ? 'في السلة، عرض السلة' : 'أضيفي للسلة';
    var buy = p.stock
      ? '<button class="btn btn--wide" id="addBtn" type="button" data-add="' + p.sku + '">' + addLabel + '</button>'
      : '<button class="btn btn--wide" id="addBtn" type="button" disabled>نفد هذا اللون</button><p class="buy__out">اختاري لون ثاني من نفس الطقم.</p>';
    var more = J.SET_ORDER.filter(function (k) { return k !== p.set; }).map(function (k) { return cardHtml(J.inSet(k)[0]); }).join('');
    return '<section class="pdp">' +
      '<div class="pdp__in">' +
      '<div class="pdp__media"><div class="gallery gallery--' + photos.length + '" id="gallery">' + gallery + '</div>' +
      (photos.length > 1 ? '<p class="gallery__count" id="galCount" aria-hidden="true">' + nf.format(1) + ' / ' + nf.format(photos.length) + '</p>' : '') + '</div>' +
      '<div class="pdp__info">' +
      '<p class="crumb"><a href="#/">الرئيسية</a> / <a href="#/set/' + p.set + '">طقم ' + s.ar + '</a></p>' +
      '<h1 class="pdp__title">طقم ' + s.ar + ' <span class="latin" lang="en" dir="ltr">' + s.en + '</span></h1>' +
      '<p class="pdp__line">' + s.line + '</p>' +
      '<p class="pdp__price">' + priceHtml(p) + '<span class="offer">' + saveText(p) + '</span></p>' +
      '<div class="pick"><p class="pick__label">اللون: <b>' + p.color + '</b></p><div class="pick__list">' + colors + '</div></div>' +
      '<div class="pick"><p class="pick__label">المقاس: <b>فري سايز</b></p></div>' +
      '<div class="buy">' + buy + '</div>' +
      '<ul class="assure">' +
      '<li>السعر يشمل القطعتين: ' + s.pieces + '.</li>' +
      '<li>توصيل ' + J.SHIPPING.carrier + ' ' + sar(J.SHIPPING.fee) + '، ومجاني للطلبات من ' + sar(J.SHIPPING.freeFrom) + '.</li>' +
      '<li><a href="#/returns">استرجاع أو استبدال خلال ٣٠ يوم</a>.</li>' +
      '</ul>' +
      '<div class="facts">' +
      '<details open><summary>تفاصيل الطقم</summary><dl>' +
      '<div><dt>القطع</dt><dd>' + s.line + '</dd></div>' +
      '<div><dt>اللون</dt><dd>' + p.color + '</dd></div>' +
      '<div><dt>المقاس</dt><dd>فري سايز، مقاس واحد</dd></div></dl></details>' +
      '<details><summary>المقاس والقياسات</summary><p>الطقم فري سايز. لو تبين القياسات قبل الطلب، <a href="' + WHATSAPP + '" target="_blank" rel="noopener">كلمينا واتساب</a>.</p></details>' +
      '<details><summary>التوصيل والاسترجاع</summary><p>التوصيل مع ' + J.SHIPPING.carrier + ' بـ ' + sar(J.SHIPPING.fee) + '، ومجاني للطلبات من ' + sar(J.SHIPPING.freeFrom) + '. تقدرين ترجّعين الطقم أو تبدّلينه خلال ٣٠ يوم من استلامه. <a href="#/returns">التفاصيل</a></p></details>' +
      '<details><summary>الدفع</summary><p>' + PAY_METHODS + '.</p></details>' +
      '</div>' +
      '</div></div>' +
      '<div class="more"><h2 class="more__title">أطقم ثانية</h2><div class="grid grid--4">' + more + '</div></div>' +
      (p.stock ? '<div class="buybar" id="buyBar" hidden><div class="buybar__text"><span>' + setName(p) + '، ' + p.color + '</span>' + priceHtml(p) + '</div>' +
        '<button class="btn" type="button" data-add="' + p.sku + '">' + addLabel + '</button></div>' : '') +
      '</section>';
  }
  var buyWatch = null;
  function initProduct() {
    // phone: the photos swipe sideways, and the counter under them follows
    var gal = document.getElementById('gallery'), count = document.getElementById('galCount');
    if (gal && count) {
      var n = gal.children.length, tick = 0;
      gal.addEventListener('scroll', function () {
        if (tick) return;
        tick = requestAnimationFrame(function () {
          tick = 0;
          var i = Math.round(Math.abs(gal.scrollLeft) / Math.max(1, gal.clientWidth));
          count.textContent = nf.format(Math.min(n, i + 1)) + ' / ' + nf.format(n);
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
    return '<ol class="steps"><li' + (at === 1 ? ' aria-current="step"' : '') + '>التوصيل</li><li' + (at === 2 ? ' aria-current="step"' : '') + '>الدفع</li></ol>';
  }
  function summaryHtml() {
    return '<aside class="summary" aria-label="ملخص الطلب"><h2>طلبك</h2><div class="lines">' + linesHtml(false) + '</div>' + sumsHtml() +
      '<p class="summary__note">استرجاع أو استبدال خلال ٣٠ يوم من الاستلام.</p></aside>';
  }
  function checkoutHtml() {
    if (!cart.length) {
      return '<section class="co co--result"><h1>إتمام الطلب</h1><div class="empty"><div id="emptyNotice" class="notice" role="status" hidden></div><p>سلتك فاضية. اختاري طقمك أول.</p><a class="btn" href="#/shop">تسوّقي الأطقم</a></div></section>';
    }
    if (paymentsOn && orderOpen()) return payHtml();
    var t = totals();
    return '<section class="co"><div class="co__head"><h1>إتمام الطلب</h1>' + stepsHtml(1) + '</div>' +
      '<form class="form" id="coForm" novalidate>' +
      '<h2>بيانات التوصيل</h2>' +
      field('name', 'الاسم الكامل', 'autocomplete="name" required') +
      field('phone', 'رقم الجوال', 'type="tel" inputmode="numeric" autocomplete="tel" placeholder="05XXXXXXXX" dir="ltr" required') +
      '<div class="form__row">' + field('city', 'المدينة', 'autocomplete="address-level2" required') + field('district', 'الحي', 'required') + '</div>' +
      field('address', 'العنوان (الشارع ورقم المبنى)', 'autocomplete="street-address" required') +
      '<h2>الشحن</h2>' +
      '<div class="ship"><strong>' + J.SHIPPING.carrier + '</strong><span>مجاني للطلبات من ' + sar(J.SHIPPING.freeFrom) + '</span><b>' + (t.ship ? sar(t.ship) : 'مجاني') + '</b></div>' +
      '<button class="btn btn--wide" type="submit">كمّلي للدفع، ' + sar(t.total) + '</button>' +
      '<p class="form__note">الدفع في الخطوة الجاية ب' + PAY_METHODS + '.</p>' +
      '<div id="coNotice" hidden class="notice" role="status"></div>' +
      '</form>' + summaryHtml() + '</section>';
  }
  function field(id, label, attrs) {
    return '<div class="field" data-field="' + id + '"><label for="f-' + id + '">' + label + '</label><input id="f-' + id + '" name="' + id + '" value="' + esc(customer[id]) + '" ' + attrs + '><p class="field__err" id="e-' + id + '"></p></div>';
  }
  function payHtml() {
    return '<section class="co"><div class="co__head"><h1>الدفع</h1>' + stepsHtml(2) + '</div>' +
      '<div class="pay">' +
      '<h2>طلب رقم ' + order.number + '</h2>' +
      '<p class="pay__to">التوصيل إلى: ' + esc(customer.name) + '، ' + esc(customer.city) + '، ' + esc(customer.district) + '، ' + esc(customer.address) + '. ' +
      '<button class="link" type="button" data-edit>تعديل البيانات</button></p>' +
      '<p class="pay__hold">حجزنا لك القطع ٢٠ دقيقة لين تكملين الدفع.</p>' +
      '<div id="payForm"><div class="mysr-form"></div></div>' +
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
        description: 'طلب JAM رقم ' + order.number,
        publishable_api_key: payKey,
        callback_url: location.origin + location.pathname,
        methods: ['applepay', 'creditcard'],
        supported_networks: ['mada', 'visa', 'mastercard'],
        apple_pay: {
          country: 'SA',
          label: 'JAM',
          validate_merchant_url: 'https://api.moyasar.com/v1/applepay/initiate'
        },
        language: 'ar',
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
      if (n) { n.hidden = false; n.textContent = 'ما قدرنا نفتح نموذج الدفع. تأكدي من الاتصال وحدّثي الصفحة.'; }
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
      face.setAttribute('locale', 'ar-AB');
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
  function itemsLine(items) {
    return (items || []).map(function (i) { return esc(i.name) + '، ' + esc(i.color); }).join(' / ');
  }
  function showResult(html, title) {
    app.innerHTML = html;
    current = 'result';
    document.body.dataset.view = 'result';
    document.title = title + ' | JAM';
    toTop();
  }
  var shopLink = '<a class="btn" href="#/">رجوع للمتجر</a>';
  var helpLink = '<a class="btn btn--ghost" href="' + WHATSAPP + '" target="_blank" rel="noopener">كلمينا واتساب</a>';
  function confirmPayment(paymentId, tries) {
    showResult(resultHtml('نتأكد من الدفع', ['لحظة، لا تقفلين الصفحة.'], ''), 'نتأكد من الدفع');
    api('/confirm', { payment_id: paymentId }).then(function (r) {
      var d = r.data || {}, num = d.number ? String(d.number) : '';
      if (d.status === 'paid') {
        cart = []; saveCart(); updateCount();
        order = null; store('jam-order', null);
        (d.items || []).forEach(function (i) { var p = J.bySku(i.sku); if (p) p.stock = 0; });
        showResult(resultHtml('تم الطلب', [
          'رقم طلبك <strong>' + num + '</strong>. احتفظي فيه.',
          itemsLine(d.items),
          'المدفوع: ' + sar(d.total / 100) + '.',
          'نجهّز طلبك ونشحنه مع ' + J.SHIPPING.carrier + '. أي سؤال، كلمينا واتساب ومعك رقم الطلب.'
        ], shopLink + helpLink), 'تم الطلب');
      } else if (d.status === 'oversold') {
        showResult(resultHtml('القطعة انباعت قبل وصول دفعتك', [
          'دفعتك وصلت بعد ما انتهى وقت الحجز، والقطعة أخذتها عميلة ثانية.',
          'بنرجّع لك المبلغ كامل (' + sar(d.total / 100) + '). رقم طلبك <strong>' + num + '</strong>.'
        ], helpLink + shopLink), 'القطعة انباعت');
      } else if (d.status === 'waiting' && tries < 5) {
        setTimeout(function () { confirmPayment(paymentId, tries + 1); }, 3000);
      } else if (d.status === 'failed' || d.status === 'waiting') {
        showResult(resultHtml('ما تمت عملية الدفع', [
          d.message ? 'رد البنك: ' + esc(d.message) + '.' : 'البنك ما قبل العملية.',
          'ما انخصم منك شي. ' + (d.order_open ? 'القطع لسا محجوزة لك، جربي ببطاقة ثانية.' : 'انتهى وقت الحجز، ارجعي للسلة واطلبي من جديد.')
        ], (d.order_open ? '<a class="btn" href="#/checkout">جربي مرة ثانية</a>' : shopLink) + helpLink), 'ما تمت عملية الدفع');
      } else {
        showResult(resultHtml('ما قدرنا نتأكد من الدفع', [
          'لا تدفعين مرة ثانية. كلمينا واتساب' + (num ? ' ومعك رقم الطلب <strong>' + num + '</strong>' : '') + ' ونتأكد لك.'
        ], helpLink + shopLink), 'ما قدرنا نتأكد من الدفع');
      }
    }).catch(function () {
      showResult(resultHtml('ما قدرنا نتأكد من الدفع', [
        'الاتصال انقطع. لا تدفعين مرة ثانية.',
        'حدّثي الصفحة، وإذا تكرر كلمينا واتساب.'
      ], '<button class="btn" type="button" data-reload>تحديث الصفحة</button>' + helpLink), 'ما قدرنا نتأكد من الدفع');
    });
  }
  function submitOrder(form) {
    var btn = form.querySelector('button[type="submit"]'), label = btn.textContent;
    var notice = document.getElementById('coNotice');
    function say(msg) { notice.hidden = false; notice.textContent = msg; btn.disabled = false; btn.textContent = label; }
    ['name', 'phone', 'city', 'district', 'address'].forEach(function (k) { customer[k] = form.elements[k].value.trim(); });
    customer.phone = customer.phone.replace(/\s/g, '');
    store('jam-customer', customer);
    btn.disabled = true; btn.textContent = 'لحظة…'; notice.hidden = true;
    api('/orders', { items: cart, customer: customer }).then(function (r) {
      var d = r.data || {};
      if (r.ok && d.id) {
        order = { id: d.id, number: d.number, total: d.total, expires_at: d.expires_at, skus: cart.slice() };
        store('jam-order', order);
        route();
      } else if (d.error === 'sold_out') {
        var names = (d.skus || []).map(function (sku) {
          var p = J.bySku(sku); if (!p) return '';
          p.stock = 0; return setName(p) + ' ' + p.color;
        }).filter(Boolean);
        cart = cart.filter(function (sku) { return (d.skus || []).indexOf(sku) === -1; });
        saveCart(); updateCount(); route();
        var n = document.getElementById('coNotice') || document.getElementById('emptyNotice');
        if (n) { n.hidden = false; n.textContent = 'انباع قبل شوي: ' + names.join('، ') + '. شلناه من سلتك.'; }
      } else if (d.error === 'too_many') {
        say('عندك أكثر من طلب مفتوح. كمّلي دفع واحد منها أو جربي بعد ٢٠ دقيقة.');
      } else {
        say('ما قدرنا نفتح الطلب. راجعي البيانات وجربي مرة ثانية.');
      }
    }).catch(function () { say('الاتصال انقطع. جربي مرة ثانية.'); });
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
      name: function (v) { return v.trim().length >= 3 ? '' : 'اكتبي اسمك الكامل.'; },
      phone: function (v) { return /^05\d{8}$/.test(v.replace(/\s/g, '')) ? '' : 'رقم الجوال يبدأ بـ 05 ويتكوّن من 10 أرقام.'; },
      city: function (v) { return v.trim() ? '' : 'اكتبي المدينة.'; },
      district: function (v) { return v.trim() ? '' : 'اكتبي الحي.'; },
      address: function (v) { return v.trim().length >= 5 ? '' : 'اكتبي الشارع ورقم المبنى.'; }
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
    return '<section class="co co--result"><h1>التوصيل والاسترجاع</h1><div class="result">' +
      '<h2>التوصيل</h2>' +
      '<p>نوصّل داخل السعودية مع ' + J.SHIPPING.carrier + '. رسوم التوصيل ' + sar(J.SHIPPING.fee) + '، ومجاني للطلبات من ' + sar(J.SHIPPING.freeFrom) + '.</p>' +
      '<h2>الاسترجاع والاستبدال</h2>' +
      '<p>تقدرين ترجّعين طلبك أو تبدّلينه خلال ٣٠ يوم من استلامه.</p>' +
      '<p>للترجيع أو التبديل كلمينا واتساب ومعك رقم الطلب، ونرتّب معك الباقي.</p>' +
      '<p>في الاسترجاع، المبلغ يرجع على نفس البطاقة اللي دفعتي فيها. مدة وصوله تعتمد على بنكك.</p>' +
      '<div class="result__actions">' + helpLink + shopLink + '</div></div></section>';
  }

  /* ---------- router ---------- */
  var current = '', introDone = false;
  // A new page starts at its top at once.
  function toTop() { try { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); } catch (e) { window.scrollTo(0, 0); } }
  // The page on show, written like the address hash ("#/p/amalfi/pink"). On the live site it mirrors the address bar.
  // Inside someone else's frame (a preview) the address is left alone and the pages change in place.
  var path = location.hash || '#/';
  var framed = false;
  try { framed = window.top !== window.self; } catch (e) { framed = true; }
  function go(to) {
    path = to || '#/';
    if (!document.getElementById('cart').hidden) closeCart();
    if (!framed) { try { if (location.hash !== path) location.hash = path; } catch (e) { /* the page still changes below */ } }
    navigate();
  }
  // stay: draw the same page again in place (stock changed, payments came on) without moving the shopper.
  function route(stay) {
    var parts = path.replace(/^#\/?/, '').split('/').filter(Boolean);
    var view = parts[0] || 'home';
    var keepY = stay === true ? window.scrollY : null;
    if (buyWatch) { buyWatch.disconnect(); buyWatch = null; }

    if (view === 'p') {
      var p = J.bySku(parts[1] + '-' + parts[2]);
      if (!p) { go('#/shop'); return; }
      app.innerHTML = productHtml(p);
      initProduct();
      document.title = 'طقم ' + J.SETS[p.set].ar + ' ' + p.color + ' | JAM';
    } else if (view === 'set' || view === 'shop') {
      var k = view === 'set' && J.SETS[parts[1]] ? parts[1] : null;
      app.innerHTML = shopHtml(k);
      document.title = (k ? 'طقم ' + J.SETS[k].ar : 'كل الأطقم') + ' | JAM';
      view = 'shop';
    } else if (view === 'returns') {
      app.innerHTML = returnsHtml();
      document.title = 'التوصيل والاسترجاع | JAM';
    } else if (view === 'checkout') {
      app.innerHTML = checkoutHtml();
      document.title = 'إتمام الطلب | JAM';
      if (document.getElementById('payForm')) mountPayment();
    } else {
      view = 'home';
      // the opening photos come in once, the first time the home page is shown
      app.classList.toggle('intro', !introDone && !reduceMotion); introDone = true;
      app.innerHTML = homeHtml();
      initRails();
      document.title = 'JAM | أطقم نسائية من قطعتين';
    }
    Array.prototype.forEach.call(document.querySelectorAll('.top__nav a'), function (a) {
      var to = a.getAttribute('href');
      var on = to === '#/shop' ? path === '#/shop' : (parts[0] === 'set' || parts[0] === 'p') && to === '#/set/' + parts[1];
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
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
    var t = e.target.closest('[data-add],[data-rm],[data-close],[data-edit],[data-reload]');
    if (!t) return;
    if (t.hasAttribute('data-reload')) { location.reload(); return; }
    // Back to the delivery form. Sending it again opens a fresh order and drops this hold.
    if (t.hasAttribute('data-edit')) { order = null; store('jam-order', null); route(); return; }
    if (t.dataset.add) {
      addToCart(t.dataset.add);
      Array.prototype.forEach.call(document.querySelectorAll('[data-add="' + t.dataset.add + '"]'), function (b) { b.textContent = 'في السلة، عرض السلة'; });
      return;
    }
    if (t.dataset.rm) { removeFromCart(t.dataset.rm); return; }
    if (t.hasAttribute('data-close')) { closeCart(); return; }
  });
  document.addEventListener('submit', function (e) {
    if (e.target.id !== 'coForm') return;
    e.preventDefault();
    if (!validate(e.target)) return;
    if (paymentsOn) { submitOrder(e.target); return; }
    var n = document.getElementById('coNotice');
    n.hidden = false;
    n.textContent = 'الدفع الإلكتروني غير متاح الحين، وما تسجّل أي طلب. جربي بعد شوي أو كلمينا واتساب.';
    n.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
  });
  document.getElementById('cartBtn').addEventListener('click', openCart);
  document.getElementById('cartClose').addEventListener('click', closeCart);
  document.getElementById('scrim').addEventListener('click', closeCart);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !document.getElementById('cart').hidden) closeCart(); });
  // back and forward buttons, or an address typed by hand
  window.addEventListener('hashchange', function () {
    if (framed || (location.hash || '#/') === path) return;
    path = location.hash || '#/';
    if (!document.getElementById('cart').hidden) closeCart();
    navigate();
  });

  updateCount();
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
