/* Which language the visitor reads. English unless they chose Arabic before, or came in through ?lang=ar.
   Runs in the head so the page is laid out in the right direction from its first paint. */
(function () {
  var lang = 'en';
  try {
    var asked = new URLSearchParams(location.search).get('lang');
    if (asked === 'ar' || asked === 'en') localStorage.setItem('jam-lang', asked);
    var saved = localStorage.getItem('jam-lang');
    if (saved === 'ar' || saved === 'en') lang = saved;
  } catch (e) {
    if (/[?&]lang=ar(&|$)/.test(location.search)) lang = 'ar';
  }
  window.JAM_LANG = lang;
  var root = document.documentElement;
  root.lang = lang;
  root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  // The page ships with English words. For Arabic, keep them out of sight until app.js has swapped them.
  if (lang === 'ar') {
    root.classList.add('swap');
    setTimeout(function () { root.classList.remove('swap'); }, 2000);
  }
})();
