(function () {
  var WA = 'https://wa.me/919081626519';

  // ── Cinematic page-transition overlay ──────────────────────────────────────
  var overlay = document.createElement('div');
  overlay.style.cssText = [
    'position:fixed', 'inset:0', 'z-index:999999',
    'background:#16130b', 'pointer-events:none',
    'transition:opacity 0.45s ease', 'opacity:1'
  ].join(';');
  document.body.appendChild(overlay);

  requestAnimationFrame(function () {
    requestAnimationFrame(function () { overlay.style.opacity = '0'; });
  });

  document.addEventListener('click', function (e) {
    // ── Pre-filled WhatsApp messages ──────────────────────────────────────────
    var waEl = e.target.closest('[data-wa-msg]');
    if (waEl) {
      e.preventDefault();
      window.open(WA + '?text=' + encodeURIComponent(waEl.getAttribute('data-wa-msg')), '_blank', 'noopener,noreferrer');
      return;
    }

    // ── Internal page transitions ─────────────────────────────────────────────
    var link = e.target.closest('a[href]');
    if (!link) return;
    var href = link.getAttribute('href');
    if (!href || /^(https?:|mailto:|tel:|#|javascript:)/i.test(href)) return;
    e.preventDefault();
    overlay.style.opacity = '1';
    overlay.style.pointerEvents = 'all';
    var dest = href;
    setTimeout(function () { window.location.href = dest; }, 450);
  });

  // ── Contact form → WhatsApp message ────────────────────────────────────────
  var form = document.querySelector('form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name   = (form.querySelector('input[type=text]')  ? form.querySelector('input[type=text]').value  : '').trim();
      var date   = (form.querySelector('input[type=date]')  ? form.querySelector('input[type=date]').value  : '').trim();
      var sels   = form.querySelectorAll('select');
      var type   = sels[0] ? sels[0].value : '';
      var budget = sels[1] ? sels[1].value : '';
      var vision = (form.querySelector('textarea') ? form.querySelector('textarea').value : '').trim();

      var lines = ["Hi TEJU! I'd like to enquire about your cinematography services.", ''];
      if (name)   lines.push('Name: '       + name);
      if (date)   lines.push('Event Date: ' + date);
      if (type)   lines.push('Event Type: ' + type);
      if (budget) lines.push('Budget: '     + budget);
      if (vision) lines.push('Vision: '     + vision);

      window.open(WA + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener,noreferrer');
    });
  }
})();
