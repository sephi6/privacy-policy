/**
 * Language detection for privacy policy app pages.
 * Shows a dismissible banner suggesting the user's browser language
 * when a matching policy page exists.
 */
(function () {
  'use strict';

  var LANG_MAP = {
    en: { path: 'privacy/en.html', name: 'English' },
    it: { path: 'privacy/it.html', name: 'Italiano' },
    es: { path: 'privacy/es.html', name: 'Español' },
    fr: { path: 'privacy/fr.html', name: 'Français' },
    de: { path: 'privacy/de.html', name: 'Deutsch' },
    zh: { path: 'privacy/zh.html', name: '中文（简体）' },
    ja: { path: 'privacy/ja.html', name: '日本語' },
    pt: { path: 'privacy/pt.html', name: 'Português' }
  };

  function detectCode() {
    var raw = (navigator.language || '').toLowerCase();
    if (raw.indexOf('zh') === 0) return 'zh';
    return raw.slice(0, 2);
  }

  function init() {
    var banner = document.getElementById('lang-banner');
    if (!banner) return;

    var code = detectCode();
    var target = LANG_MAP[code];
    if (!target) return;

    var link = document.getElementById('lang-banner-link');
    if (link) {
      link.href = target.path;
      link.textContent = target.name;
    }

    banner.classList.remove('hidden');

    var closeBtn = document.getElementById('lang-banner-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        banner.classList.add('hidden');
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}());
