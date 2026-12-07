/* Markify X — small helpers for About, Case Studies, Blog and Contact pages */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function onView(el, fn) {
    if (!('IntersectionObserver' in window)) { fn(); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { fn(); io.disconnect(); } }); }, { threshold: .35 });
    io.observe(el);
  }
  // count-up numbers: <b data-to="13" data-dec="0" data-suffix="K">13</b>
  document.querySelectorAll('[data-to]').forEach(function (el) {
    var to = parseFloat(el.getAttribute('data-to')), dec = +(el.getAttribute('data-dec') || 0), suf = el.getAttribute('data-suffix') || '', pre = el.getAttribute('data-prefix') || '';
    if (reduce) return;
    el.textContent = pre + (0).toFixed(dec) + suf;
    onView(el, function () {
      var t0 = null;
      function step(t) { if (!t0) t0 = t; var p = Math.min((t - t0) / 1400, 1), v = to * (1 - Math.pow(1 - p, 3)); el.textContent = pre + v.toFixed(dec) + suf; if (p < 1) requestAnimationFrame(step); }
      requestAnimationFrame(step);
    });
  });
  // draw charts when visible
  document.querySelectorAll('.chart').forEach(function (c) { onView(c, function () { c.classList.add('go'); }); });
  // contact page: "what do you need" toggles fill a hidden field
  document.querySelectorAll('.ct-need').forEach(function (fs) {
    var hidden = fs.querySelector('input[type=hidden]');
    fs.querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () {
        b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
        if (hidden) hidden.value = [].map.call(fs.querySelectorAll('button[aria-pressed="true"]'), function (x) { return x.textContent; }).join(', ');
      });
    });
  });
})();

/* real results: bars, filters, screenshot lightbox */
(function () {
  function onView(el, fn) {
    if (!('IntersectionObserver' in window)) { fn(); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { fn(); io.disconnect(); } }); }, { threshold: .2 });
    io.observe(el);
  }
  document.querySelectorAll('.rs-bar i[data-w]').forEach(function (i) { i.style.setProperty('--w', i.getAttribute('data-w')); });
  document.querySelectorAll('.rs-progress,.rs-panel').forEach(function (el) { onView(el, function () { el.classList.add('go'); }); });
  document.querySelectorAll('.rs-filter').forEach(function (bar) {
    var cards = document.querySelectorAll('.rs-cases .rs-case');
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var f = b.getAttribute('data-filter');
      bar.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      cards.forEach(function (c) {
        var show = f === 'all' || (' ' + c.getAttribute('data-cats') + ' ').indexOf(' ' + f + ' ') > -1;
        c.hidden = !show; if (show) c.classList.add('in');
      });
    });
  });
  var zooms = document.querySelectorAll('[data-zoom]');
  if (zooms.length) {
    var lb = document.createElement('div');
    lb.className = 'rs-lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Screenshot');
    lb.innerHTML = '<button type="button" aria-label="Close">&times;</button><img alt=""><p></p>';
    document.body.appendChild(lb);
    var img = lb.querySelector('img'), cap = lb.querySelector('p'), close = lb.querySelector('button'), last = null;
    function hide() { lb.classList.remove('on'); document.body.style.overflow = ''; if (last) last.focus(); }
    zooms.forEach(function (z) {
      z.addEventListener('click', function () {
        last = z; img.src = z.getAttribute('data-zoom'); img.alt = (z.querySelector('img') || {}).alt || '';
        cap.textContent = z.getAttribute('data-cap') || '';
        lb.classList.add('on'); document.body.style.overflow = 'hidden'; close.focus();
      });
    });
    close.addEventListener('click', hide);
    lb.addEventListener('click', function (e) { if (e.target === lb) hide(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && lb.classList.contains('on')) hide(); });
  }
})();
