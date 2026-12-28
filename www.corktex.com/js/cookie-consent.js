(function () {
  'use strict';

  var STORAGE_KEY = 'cktx_cookie_consent';
  var GA_ID = 'G-S2S5Z4883G';

  var lang = (document.documentElement.lang || 'es').substring(0, 2);

  var t = {
    es: {
      bannerText: 'Utilizamos cookies propias y de terceros para analizar el uso del sitio y mejorar tu experiencia. Puedes aceptar todas o solo las esenciales.',
      policyLink: 'Politica de cookies',
      acceptAll: 'Aceptar todas',
      essential: 'Solo esenciales',
      mapPlaceholder: 'El mapa no se muestra porque requiere cookies de terceros.',
      mapButton: 'Aceptar cookies y ver mapa',
      footerLink: 'Configurar cookies',
      policyHref: '../es/cookies.html'
    },
    en: {
      bannerText: 'We use our own and third-party cookies to analyse site usage and improve your experience. You can accept all or only essential cookies.',
      policyLink: 'Cookie policy',
      acceptAll: 'Accept all',
      essential: 'Essential only',
      mapPlaceholder: 'The map is not displayed because it requires third-party cookies.',
      mapButton: 'Accept cookies and view map',
      footerLink: 'Cookie settings',
      policyHref: '../en/cookies.html'
    }
  };

  var i18n = t[lang] || t.es;

  function getConsent() {
    try {
      var data = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return data && data.consent ? data.consent : null;
    } catch (e) {
      return null;
    }
  }

  function setConsent(value) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ consent: value }));
  }

  function loadGA() {
    if (document.getElementById('cktx-ga-script')) return;
    var s = document.createElement('script');
    s.id = 'cktx-ga-script';
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag('js', new Date());
    gtag('config', GA_ID);
  }

  function injectMap(container) {
    var src = container.getAttribute('data-map-src');
    if (!src) return;
    container.innerHTML = '';
    var iframe = document.createElement('iframe');
    iframe.width = '600';
    iframe.height = '450';
    iframe.style.border = '0';
    iframe.src = src;
    iframe.allowFullscreen = true;
    container.appendChild(iframe);
  }

  function showMapPlaceholder(container) {
    container.innerHTML = '';
    var placeholder = document.createElement('div');
    placeholder.className = 'cktx-map-placeholder';

    var text = document.createElement('p');
    text.textContent = i18n.mapPlaceholder;
    placeholder.appendChild(text);

    var btn = document.createElement('button');
    btn.className = 'cktx-map-placeholder-btn';
    btn.textContent = i18n.mapButton;
    btn.addEventListener('click', function () {
      setConsent('all');
      loadGA();
      injectMap(container);
    });
    placeholder.appendChild(btn);

    container.appendChild(placeholder);
  }

  function handleMaps(consent) {
    var container = document.getElementById('cktx-map-container');
    if (!container) return;
    if (consent === 'all') {
      injectMap(container);
    } else {
      showMapPlaceholder(container);
    }
  }

  function createBanner() {
    var banner = document.createElement('div');
    banner.className = 'cktx-cookie-banner';
    banner.id = 'cktx-cookie-banner';

    banner.innerHTML =
      '<div class="cktx-cookie-banner-inner">' +
        '<div class="cktx-cookie-banner-text">' +
          '<p>' + i18n.bannerText + ' ' +
          '<a href="' + i18n.policyHref + '">' + i18n.policyLink + '</a></p>' +
        '</div>' +
        '<div class="cktx-cookie-banner-buttons">' +
          '<button class="cktx-cookie-btn cktx-cookie-btn-accept" id="cktx-cookie-accept">' + i18n.acceptAll + '</button>' +
          '<button class="cktx-cookie-btn cktx-cookie-btn-essential" id="cktx-cookie-essential">' + i18n.essential + '</button>' +
        '</div>' +
      '</div>';

    document.body.appendChild(banner);

    // Trigger slide-up after append
    requestAnimationFrame(function () {
      banner.classList.add('--visible');
    });

    document.getElementById('cktx-cookie-accept').addEventListener('click', function () {
      setConsent('all');
      banner.classList.remove('--visible');
      loadGA();
      handleMaps('all');
    });

    document.getElementById('cktx-cookie-essential').addEventListener('click', function () {
      setConsent('essential');
      banner.classList.remove('--visible');
      handleMaps('essential');
    });
  }

  function bindFooterLink() {
    var link = document.getElementById('cktx-cookie-settings');
    if (!link) return;
    link.addEventListener('click', function (e) {
      e.preventDefault();
      localStorage.removeItem(STORAGE_KEY);
      // Remove existing banner if any
      var existing = document.getElementById('cktx-cookie-banner');
      if (existing) existing.remove();
      createBanner();
    });
  }

  // Init
  function init() {
    bindFooterLink();

    var consent = getConsent();

    if (!consent) {
      createBanner();
      handleMaps(null);
      return;
    }

    if (consent === 'all') {
      loadGA();
    }
    handleMaps(consent);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
