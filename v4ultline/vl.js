/* Vaultline shared header: current page, balance, menu, section spy.
   The header markup is the same on every page; this file only wires it up. */
(function () {
  var d = document, root = d.documentElement;
  var file = (location.pathname.split('/').pop() || 'index.html').replace(/\.html?$/, '') || 'index';
  if (!/^(index|explore|profile|roadmap|marketplace|car|cars|spin)$/.test(file)) file = 'index';
  var nav = d.getElementById('vlnav'); if (!nav) return;

  /* current page */
  nav.querySelectorAll('[data-page]').forEach(function (a) {
    if (a.getAttribute('data-page') === file) a.setAttribute('aria-current', 'page');
  });

  /* links to this same page become in-page jumps (no reload) */
  nav.querySelectorAll('a[href]').forEach(function (a) {
    var h = a.getAttribute('href'), m = h.match(/^([a-z]+)\.html(#.*)?$/);
    if (m && m[1] === file) a.setAttribute('href', m[2] || '#top');
  });

  /* demo balance and project count, shared by every page */
  function readStore() { try { return JSON.parse(localStorage.getItem('vaultline-v10') || 'null') || {}; } catch (e) { return {}; } }
  function paint() {
    var s = readStore(), usdc = typeof s.usdc === 'number' ? s.usdc : 25000;
    var n = Array.isArray(s.projects) ? s.projects.length : 1;
    var b = d.getElementById('balHdr'); if (b && !window.VL_OWN_BALANCE) b.textContent = Math.round(usdc).toLocaleString('en-US');
    var c = d.getElementById('countHdr'); if (c) c.textContent = n;
    var t = d.getElementById('hdrProfile'); if (t) t.title = n + (n === 1 ? ' project' : ' projects');
    d.querySelectorAll('[data-bal]').forEach(function (e) { e.textContent = Math.round(usdc).toLocaleString('en-US'); });
  }
  paint();
  window.addEventListener('storage', function (e) { if (e.key === 'vaultline-v10') paint(); });
  window.VLNav = { paint: paint, store: readStore, offset: function () { return -(nav.getBoundingClientRect().height + 16); } };

  /* phone menu */
  var btn = d.getElementById('vnMenu'), sheet = d.getElementById('vnSheet');
  function setMenu(open) {
    if (!btn || !sheet) return;
    if (open) root.style.setProperty('--vn-top', Math.max(0, nav.querySelector('.vn-in').getBoundingClientRect().bottom) + 'px');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    sheet.classList.toggle('open', open); root.classList.toggle('vn-locked', open);
    if (window.lenis) { open ? window.lenis.stop() : window.lenis.start(); }
  }
  if (btn) btn.addEventListener('click', function () { setMenu(btn.getAttribute('aria-expanded') !== 'true'); });
  if (sheet) sheet.addEventListener('click', function (e) { if (e.target.closest('a') || e.target === sheet) setMenu(false); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  window.addEventListener('resize', function () { if (innerWidth > 900) setMenu(false); });

  /* shadow line once the page scrolls */
  var sc = false;
  function onScroll() { var s = scrollY > 8; if (s !== sc) { sc = s; nav.classList.toggle('scrolled', s); } }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* section row: mark the section in view and keep its link visible */
  /* page buttons that trigger something on the page */
  nav.querySelectorAll('[data-go]').forEach(function (b) { b.addEventListener('click', function () { var t = d.getElementById(b.getAttribute('data-go')); if (t && !t.disabled) t.click(); }); });
  var sub = [].slice.call(nav.querySelectorAll('.vn-left .vn-page')).filter(function (n) { return n.offsetParent !== null || getComputedStyle(n).display !== 'none'; })[0];
  if (sub && 'IntersectionObserver' in window) {
    var links = [].slice.call(sub.querySelectorAll('a[href^="#"]'));
    var secs = links.map(function (a) { return d.getElementById(a.getAttribute('href').slice(1)); }).filter(Boolean);
    var vis = new Map();
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { vis.set(e.target, e.isIntersecting); });
      var best = null, top = Infinity;
      secs.forEach(function (s) { if (!vis.get(s)) return; var t = Math.abs(s.getBoundingClientRect().top - 140); if (t < top) { top = t; best = s; } });
      links.forEach(function (a) {
        var on = best && a.getAttribute('href') === '#' + best.id;
        if (on) { a.setAttribute('aria-current', 'true');
          var want = a.offsetLeft - (sub.clientWidth - a.offsetWidth) / 2;
          if (sub.scrollWidth > sub.clientWidth && Math.abs(sub.scrollLeft - want) > 4) sub.scrollTo({ left: want, behavior: 'smooth' });
        } else a.removeAttribute('aria-current');
      });
    }, { rootMargin: '-120px 0px -45% 0px', threshold: [0, 0.01] });
    secs.forEach(function (s) { io.observe(s); });
  }
})();
