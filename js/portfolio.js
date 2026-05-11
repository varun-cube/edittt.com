(function () {
  // ---- FILTER ----
  var filterBtns = document.querySelectorAll('[data-filter]');
  var portfolioItems = document.querySelectorAll('[data-category]');

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter');

      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');

      portfolioItems.forEach(function (item) {
        var match = filter === 'all' || item.getAttribute('data-category') === filter;
        if (match) {
          item.style.display = '';
          requestAnimationFrame(function () {
            item.style.opacity = '1';
            item.style.transform = '';
          });
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.95)';
          setTimeout(function () { item.style.display = 'none'; }, 400);
        }
      });
    });
  });

  // ---- LIGHTBOX ----
  var lightbox = document.getElementById('video-lightbox');
  var iframe = document.getElementById('lightbox-iframe');
  var titleEl = document.getElementById('lightbox-title');
  var closeBtn = document.getElementById('lightbox-close');
  if (!lightbox) return;

  function openLightbox(item) {
    var id = item.getAttribute('data-video');
    var platform = item.getAttribute('data-platform') || 'youtube';
    var title = item.getAttribute('data-title') || '';
    var src = platform === 'vimeo'
      ? 'https://player.vimeo.com/video/' + id + '?autoplay=1&color=f2ca50'
      : 'https://www.youtube.com/embed/' + id + '?autoplay=1&rel=0&modestbranding=1';
    iframe.src = src;
    if (titleEl) titleEl.textContent = title;
    lightbox.classList.remove('opacity-0', 'pointer-events-none');
    lightbox.classList.add('opacity-100');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.add('opacity-0', 'pointer-events-none');
    lightbox.classList.remove('opacity-100');
    setTimeout(function () { iframe.src = ''; }, 300);
    document.body.style.overflow = '';
  }

  portfolioItems.forEach(function (item) {
    if (item.hasAttribute('data-video')) {
      item.addEventListener('click', function () { openLightbox(item); });
    }
  });

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLightbox(); });
})();
