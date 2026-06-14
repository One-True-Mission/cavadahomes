/* ============================================================
   CAVADA CUSTOM HOMES - script.js
   Modules: hamburger menu, active nav, gallery carousel, FAQ, renovation tabs, form validation
   ============================================================ */

/* ---------- Active nav ---------- */
(function () {
  var page = document.body.getAttribute('data-page');
  if (!page) return;
  document.querySelectorAll('[data-nav]').forEach(function (link) {
    if (link.getAttribute('data-nav') === page) link.classList.add('is-active');
  });
})();

/* ---------- Premium hamburger menu ---------- */
(function () {
  var burger = document.querySelector('.hamburger');
  var panel = document.querySelector('.nav-panel');
  var backdrop = document.querySelector('.nav-backdrop');
  if (!burger || !panel || !backdrop) return;

  function open() {
    burger.classList.add('is-open');
    panel.classList.add('is-open');
    backdrop.classList.add('is-open');
    document.body.classList.add('nav-open');
    burger.setAttribute('aria-expanded', 'true');
  }
  function close() {
    burger.classList.remove('is-open');
    panel.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    document.body.classList.remove('nav-open');
    burger.setAttribute('aria-expanded', 'false');
  }
  function toggle() {
    panel.classList.contains('is-open') ? close() : open();
  }

  burger.addEventListener('click', toggle);
  backdrop.addEventListener('click', close);
  panel.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', close); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  window.addEventListener('resize', function () { if (window.innerWidth > 900) close(); });
})();

/* ---------- Gallery carousel (5-state peek pattern) ---------- */
(function () {
  var track = document.querySelector('.car-track');
  if (!track) return;
  var slides = Array.prototype.slice.call(track.querySelectorAll('.car-slide'));
  var dotsWrap = document.querySelector('.car-dots');
  var prevBtn = document.querySelector('.car-prev');
  var nextBtn = document.querySelector('.car-next');
  var total = slides.length;
  if (total === 0) return;
  var current = 0;
  var timer = null;

  var dots = [];
  if (dotsWrap) {
    slides.forEach(function (_, i) {
      var d = document.createElement('button');
      d.className = 'car-dot';
      d.setAttribute('aria-label', 'Go to slide ' + (i + 1));
      d.addEventListener('click', function () { goTo(i); });
      dotsWrap.appendChild(d);
      dots.push(d);
    });
  }

  function render() {
    slides.forEach(function (slide, idx) {
      var rel = (idx - current + total) % total;
      slide.classList.remove('is-far-left', 'is-prev', 'is-active', 'is-next', 'is-far-right');
      if (rel === 0) slide.classList.add('is-active');
      else if (rel === 1) slide.classList.add('is-next');
      else if (rel === total - 1) slide.classList.add('is-prev');
      else if (rel <= Math.floor(total / 2)) slide.classList.add('is-far-right');
      else slide.classList.add('is-far-left');
    });
    dots.forEach(function (d, i) { d.classList.toggle('is-active', i === current); });
  }
  function goTo(idx) { current = (idx + total) % total; render(); restart(); }
  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }
  function start() { timer = setInterval(function () { current = (current + 1) % total; render(); }, 2000); }
  function stop() { if (timer) { clearInterval(timer); timer = null; } }
  function restart() { stop(); start(); }

  if (nextBtn) nextBtn.addEventListener('click', next);
  if (prevBtn) prevBtn.addEventListener('click', prev);
  slides.forEach(function (slide, idx) {
    slide.addEventListener('click', function () {
      if (slide.classList.contains('is-next')) next();
      else if (slide.classList.contains('is-prev')) prev();
    });
  });

  var vp = document.querySelector('.car-viewport');
  if (vp) {
    vp.addEventListener('mouseenter', stop);
    vp.addEventListener('mouseleave', start);
    vp.addEventListener('touchstart', stop, { passive: true });
    vp.addEventListener('touchend', start, { passive: true });
    var sx = 0;
    vp.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    vp.addEventListener('touchend', function (e) {
      var dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 45) { dx < 0 ? next() : prev(); }
    }, { passive: true });
  }

  document.addEventListener('keydown', function (e) {
    if (document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
  });

  render();
  start();
})();

/* ---------- FAQ accordion ---------- */
(function () {
  var items = document.querySelectorAll('.faq-item');
  if (!items.length) return;
  items.forEach(function (item) {
    var q = item.querySelector('.faq-q');
    var a = item.querySelector('.faq-a');
    q.addEventListener('click', function () {
      var isOpen = item.classList.contains('is-open');
      items.forEach(function (it) {
        it.classList.remove('is-open');
        it.querySelector('.faq-a').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('is-open');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });
})();

/* ---------- Renovation tabs ---------- */
(function () {
  var tabs = document.querySelectorAll('.reno-tab');
  if (!tabs.length) return;
  var panels = document.querySelectorAll('.reno-panel');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var key = tab.getAttribute('data-reno');
      tabs.forEach(function (t) { t.classList.toggle('is-active', t === tab); });
      panels.forEach(function (p) {
        p.classList.toggle('is-active', p.getAttribute('data-reno') === key);
      });
    });
  });
})();

/* ---------- Form validation ---------- */
(function () {
  var form = document.querySelector('.book-form');
  if (!form) return;
  form.addEventListener('submit', function (e) {
    var valid = true;
    form.querySelectorAll('[required]').forEach(function (field) {
      var wrap = field.closest('.field');
      var ok = field.value.trim() !== '';
      if (field.type === 'email') ok = ok && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());
      if (wrap) wrap.classList.toggle('error', !ok);
      if (!ok) valid = false;
    });
    if (!valid) e.preventDefault();
  });
  form.querySelectorAll('[required]').forEach(function (field) {
    field.addEventListener('input', function () {
      var wrap = field.closest('.field');
      if (wrap && wrap.classList.contains('error')) wrap.classList.remove('error');
    });
  });
})();