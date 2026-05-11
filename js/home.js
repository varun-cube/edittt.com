(function () {
  // Homepage portfolio filter
  var homeFilterBtns = document.querySelectorAll('.home-filter-btn');
  var homeItems = document.querySelectorAll('#portfolio [data-category]');
  homeFilterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter');
      homeFilterBtns.forEach(function (b) {
        b.classList.remove('active', 'text-primary', 'border-primary');
        b.classList.add('text-on-surface-variant', 'border-transparent');
      });
      btn.classList.add('active', 'text-primary', 'border-primary');
      btn.classList.remove('text-on-surface-variant', 'border-transparent');
      homeItems.forEach(function (item) {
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

  // Hero video — fade in over poster when playback begins
  var video = document.getElementById('hero-reel');
  var poster = document.getElementById('hero-poster');
  if (video && poster) {
    video.addEventListener('canplay', function () {
      video.style.opacity = '1';
      poster.style.opacity = '0';
    }, { once: true });
  }

  // Testimonials carousel
  var track = document.getElementById('testimonials-track');
  if (!track) return;
  var total = track.children.length;
  var dots = document.querySelectorAll('.testimonial-dot');
  var prevBtn = document.getElementById('testimonial-prev');
  var nextBtn = document.getElementById('testimonial-next');
  var current = 0;
  var timer;

  function goTo(idx) {
    current = ((idx % total) + total) % total;
    track.style.transform = 'translateX(-' + (current * 100) + '%)';
    dots.forEach(function (d, i) {
      d.style.opacity = i === current ? '1' : '0.3';
    });
    clearInterval(timer);
    timer = setInterval(function () { goTo(current + 1); }, 5500);
  }

  if (prevBtn) prevBtn.addEventListener('click', function () { goTo(current - 1); });
  if (nextBtn) nextBtn.addEventListener('click', function () { goTo(current + 1); });
  dots.forEach(function (d, i) { d.addEventListener('click', function () { goTo(i); }); });

  // Touch / swipe
  var swipeStart = 0;
  var wrapper = track.parentElement;
  wrapper.addEventListener('touchstart', function (e) { swipeStart = e.touches[0].clientX; }, { passive: true });
  wrapper.addEventListener('touchend', function (e) {
    var dx = swipeStart - e.changedTouches[0].clientX;
    if (Math.abs(dx) > 50) goTo(current + (dx > 0 ? 1 : -1));
  });

  goTo(0);
})();
