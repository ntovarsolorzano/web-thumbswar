(function () {
  var nav = document.getElementById('nav');
  var onScroll = function () { nav.classList.toggle('solid', window.scrollY > 30); };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  var burger = document.getElementById('burger');
  var links = document.getElementById('links');
  if (burger) {
    burger.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      burger.setAttribute('aria-expanded', open);
    });
    links.addEventListener('click', function (e) { if (e.target.tagName === 'A') links.classList.remove('open'); });
  }

  var els = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  } else { els.forEach(function (el) { el.classList.add('in'); }); }

  /* score bars fill when visible */
  var score = document.getElementById('score');
  if (score && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (en, ob) {
      if (!en[0].isIntersecting) return;
      score.querySelectorAll('.bar i').forEach(function (b) { b.style.width = b.dataset.w; });
      ob.disconnect();
    }, { threshold: 0.4 }).observe(score);
  } else if (score) {
    score.querySelectorAll('.bar i').forEach(function (b) { b.style.width = b.dataset.w; });
  }

  /* counters */
  document.querySelectorAll('[data-count]').forEach(function (el) {
    var to = +el.dataset.count, done = false;
    new IntersectionObserver(function (en, ob) {
      if (!en[0].isIntersecting || done) return; done = true; ob.disconnect();
      var t0 = performance.now();
      (function tick(t) {
        var p = Math.min(1, (t - t0) / 1100);
        el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      })(t0);
    }).observe(el);
  });

  /* waitlist: opens the visitor's own mail app, nothing is stored on this site */
  var f = document.getElementById('wait');
  if (f) f.addEventListener('submit', function (e) {
    e.preventDefault();
    var addr = f.querySelector('input').value.trim();
    var msg = document.getElementById('wnote');
    if (!/^\S+@\S+\.\S+$/.test(addr)) { msg.textContent = 'Please enter a valid email address.'; return; }
    window.location.href = 'mailto:thumbs-duel-official@outlook.com?subject=' +
      encodeURIComponent('Notify me when Thumb Duel launches') +
      '&body=' + encodeURIComponent('Please let me know when Thumb Duel is available. My email: ' + addr);
    msg.textContent = 'Your email app should open. Just press Send.';
  });
})();
