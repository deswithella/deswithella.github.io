// Burger menu toggle for the site navigation (phone sizes).
(function () {
  document.querySelectorAll('.nav-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var nav = btn.closest('.nav');
      var open = nav.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
  });
})();

// Click tracking: anything with data-track sends a button_click event to Google Tag Manager.
(function () {
  window.dataLayer = window.dataLayer || [];
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-track]');
    if (!el) return;
    window.dataLayer.push({
      event: 'button_click',
      button_name: el.getAttribute('data-track'),
      button_text: (el.getAttribute('aria-label') || el.textContent || '').trim().slice(0, 60),
      page_path: window.location.pathname
    });
  });
})();
