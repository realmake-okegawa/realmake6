(function () {
  window.dataLayer = window.dataLayer || [];
  // Keep local checks out of the live GA4 property.
  var preview = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(window.location.hostname) || window.location.protocol === 'file:';
  if (preview) window['ga-disable-G-PCG1M6JXX0'] = true;
  function gtag(){dataLayer.push(arguments);}
  window.gtag = window.gtag || gtag;
  gtag('js', new Date());
  gtag('config', 'G-PCG1M6JXX0');

  // 年末年始の案内（assets/js/holiday-notice.js）を全ページで読み込む。1月5日以降は読み込まない。
  var self = document.currentScript;
  if (self && Date.now() < Date.parse('2027-01-05T00:00:00+09:00')) {
    var holiday = document.createElement('script');
    holiday.src = self.src.replace(/site-analytics\.js.*$/, 'holiday-notice.js');
    document.head.appendChild(holiday);
  }

  document.addEventListener('click', function (event) {
    var link = event.target && event.target.closest ? event.target.closest('a') : null;
    if (!link) return;

    var href = link.getAttribute('href') || '';
    var label = (link.innerText || '').trim().slice(0, 40);
    var location = link.closest('[data-ga-location]');
    var linkLocation = location ? location.getAttribute('data-ga-location')
      : link.closest('.rm-fixed-bar, .sticky') ? 'fixed_bar'
      : link.closest('header') ? 'header'
      : link.closest('.rm-hero') ? 'home_hero'
      : link.closest('footer') ? 'footer' : 'content';
    var params = {link_url: href, link_text: label, link_location: linkLocation};

    var customEvent = link.getAttribute('data-ga-event');
    if (customEvent) {
      gtag('event', customEvent, params);
    }
    if (href.indexOf('tel:') === 0) {
      gtag('event', 'phone_click', params);
    } else if (href.indexOf('lin.ee') !== -1 || href.indexOf('line.me') !== -1) {
      gtag('event', 'line_click', params);
    } else if (href.indexOf('contact/') !== -1) {
      gtag('event', 'contact_form_click', params);
    } else if (href.indexOf('painting_simulator') !== -1) {
      gtag('event', 'simulator_click', params);
    } else if (href.indexOf('color-simulator/') !== -1) {
      gtag('event', 'color_simulator_click', params);
    } else if (href.indexOf('photo-estimate/') !== -1) {
      gtag('event', 'photo_estimate_click', params);
    }
  }, true);
})();
