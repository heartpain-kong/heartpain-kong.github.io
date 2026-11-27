(() => {
  let langData = null;
  let currentLang = localStorage.getItem('lang') || 'zh';

  function getNestedValue(obj, key) {
    if (!obj) return undefined;
    return key.split('.').reduce((acc, part) => acc?.[part], obj);
  }

  function getRootPath() {
    const scripts = document.getElementsByTagName('script');
    for (const script of scripts) {
      const src = script.getAttribute('src');
      if (src && src.includes('i18n.js')) {
        // 兼容带缓存参数的地址（如 assets/js/i18n.js?v=3）：
        // 先截断 i18n.js 及其后的参数，再去掉脚本目录，得到页面根路径
        return src.split('i18n.js')[0].replace(/assets\/js\/$/, '');
      }
    }
    return '';
  }

  const rootPath = getRootPath();

  function t(key) {
    return getNestedValue(langData, key) || key;
  }

  function applyTranslation(el, key, value) {
    if (!value || value === key) return;

    if (el instanceof HTMLImageElement) {
      el.setAttribute('alt', value);
      return;
    }

    el.innerHTML = value;
  }

  function updatePageLang() {
    document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      applyTranslation(el, key, t(key));
    });

    const toggleBtn = document.querySelector('.lang-toggle');
    if (toggleBtn) {
      toggleBtn.textContent = currentLang === 'en' ? '中文' : 'English';
    }
  }

  async function loadLang(lang) {
    const url = `${rootPath}lang/${lang}.json?t=${new Date().getTime()}`;

    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);

      langData = await res.json();

      updatePageLang();
      window.dispatchEvent(new Event('i18nLoaded'));
    } catch (err) {
      console.error('[i18n] Load failed:', err);
    }
  }

  window.i18n = {
    get: t,
    changeLang: (lang) => {
      if (currentLang === lang) return;
      currentLang = lang;
      localStorage.setItem('lang', lang);
      loadLang(lang);
    },
    currentLang: () => currentLang,
  };

  loadLang(currentLang);
})();
