(function () {
  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('[data-copy]');
    if (btn) {
      var pre = btn.closest('.code').querySelector('pre');
      var text = pre ? pre.innerText.replace(/\n$/, '') : '';
      var done = function () {
        btn.textContent = 'コピーしました';
        btn.classList.add('done');
        setTimeout(function () { btn.textContent = 'コピー'; btn.classList.remove('done'); }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () {});
      }
      if (typeof window.gtag === 'function') window.gtag('event', 'code_copy', { page_path: location.pathname });
      return;
    }
    var a = e.target.closest && e.target.closest('[data-cta]');
    if (a && typeof window.gtag === 'function') window.gtag('event', 'cta_click', { cta_id: a.getAttribute('data-cta') });
  });

  var toc = document.querySelector('.toc');
  if (toc && window.matchMedia && window.matchMedia('(max-width: 767px)').matches) toc.removeAttribute('open');

  var reads = [25, 50, 75, 100];
  var sent = {};
  var article = document.querySelector('.prose');
  if (article && typeof window.gtag === 'function') {
    var onScroll = function () {
      var r = article.getBoundingClientRect();
      var seen = Math.min(100, Math.max(0, ((window.innerHeight - r.top) / r.height) * 100));
      reads.forEach(function (p) {
        if (seen >= p && !sent[p]) {
          sent[p] = true;
          window.gtag('event', 'article_read', { percent: p, page_path: location.pathname });
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
  }
})();
