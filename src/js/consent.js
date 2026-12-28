// Loads Google Analytics only after the visitor accepts it, and remembers the choice.
(function () {
  const GA_ID = 'G-ESYE8E56BS';
  const KEY = 'sa-analytics-consent';
  const banner = document.getElementById('consent-banner');
  const settingsBtn = document.getElementById('cookie-settings');
  let loaded = false;

  function readChoice() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function saveChoice(choice) {
    try { localStorage.setItem(KEY, choice); } catch (e) { /* asked again next visit */ }
  }

  function startAnalytics() {
    window['ga-disable-' + GA_ID] = false;
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(script);
  }

  // Also clears cookies that Analytics set before this banner existed.
  function stopAnalytics() {
    window['ga-disable-' + GA_ID] = true;
    const parts = location.hostname.split('.');
    document.cookie.split('; ').forEach((cookie) => {
      const name = cookie.split('=')[0];
      if (name !== '_ga' && !name.startsWith('_ga_')) return;
      const expired = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
      document.cookie = expired;
      for (let i = 0; i < parts.length - 1; i++) {
        document.cookie = expired + '; domain=.' + parts.slice(i).join('.');
      }
    });
  }

  if (readChoice() === 'yes') startAnalytics();
  else stopAnalytics();

  if (!banner) return;
  if (!readChoice()) banner.hidden = false;

  banner.querySelectorAll('[data-consent]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const choice = btn.dataset.consent;
      saveChoice(choice);
      if (choice === 'yes') startAnalytics();
      else stopAnalytics();
      banner.hidden = true;
    });
  });

  if (settingsBtn) {
    settingsBtn.addEventListener('click', () => {
      banner.hidden = false;
      banner.focus();
    });
  }
})();
