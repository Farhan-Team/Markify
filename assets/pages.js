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
