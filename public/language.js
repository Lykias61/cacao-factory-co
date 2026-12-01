(() => {
  const url = new URL(location.href);
  let saved;
  try { saved = localStorage.getItem('cacao-language'); } catch {}
  const language = url.searchParams.get('lang') || saved || 'tr';
  window.siteEnglish = language === 'en';
  document.documentElement.lang = window.siteEnglish ? 'en' : 'tr';
  try { localStorage.setItem('cacao-language', document.documentElement.lang); } catch {}
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-language]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.language === document.documentElement.lang));
      button.onclick = () => {
        if (button.dataset.language === document.documentElement.lang) return;
        const next = new URL(location.href);
        next.searchParams.set('lang', button.dataset.language);
        location.assign(next.href);
      };
    });
  });
})();
