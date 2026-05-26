(function () {
  const STORAGE_LANG = 'cs-lang';
  const STORAGE_THEME = 'cs-theme';

  function getNested(obj, path) {
    return path.split('.').reduce((o, k) => (o && o[k] !== undefined ? o[k] : null), obj);
  }

  function getLang() {
    const saved = localStorage.getItem(STORAGE_LANG);
    if (saved && window.__I18N__?.[saved]) return saved;
    const browser = (navigator.language || 'en').slice(0, 2);
    return window.__I18N__?.[browser] ? browser : 'en';
  }

  function getTheme() {
    const saved = localStorage.getItem(STORAGE_THEME);
    if (saved === 'light' || saved === 'dark') return saved;
    return 'dark';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_THEME, theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === 'light' ? '#f9f7f3' : '#080809';
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      const isDark = theme === 'dark';
      btn.setAttribute('aria-pressed', String(isDark));
      btn.querySelector('.icon-sun')?.classList.toggle('hidden', isDark);
      btn.querySelector('.icon-moon')?.classList.toggle('hidden', !isDark);
      const label = getNested(window.__I18N__?.[getLang()], isDark ? 'theme.light' : 'theme.dark');
      if (label) btn.setAttribute('aria-label', label);
    });
  }

  function applyTranslations(lang) {
    const dict = window.__I18N__?.[lang];
    if (!dict) return;

    document.documentElement.lang = lang;
    localStorage.setItem(STORAGE_LANG, lang);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = getNested(dict, key);
      if (val == null) return;
      if (el.hasAttribute('data-i18n-html')) {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      const val = getNested(dict, key);
      if (val != null) el.placeholder = val;
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const key = el.getAttribute('data-i18n-alt');
      const val = getNested(dict, key);
      if (val != null) el.alt = val;
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      const val = getNested(dict, key);
      if (val != null) el.setAttribute('aria-label', val);
    });

    document.title = dict.meta?.title || document.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc && dict.meta?.description) desc.content = dict.meta.description;

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      const code = btn.getAttribute('data-lang-btn');
      const active = code === lang;
      btn.classList.toggle('bg-gold', active);
      btn.classList.toggle('text-obsidian', active);
      btn.classList.toggle('text-champagne', !active);
      btn.setAttribute('aria-current', active ? 'true' : 'false');
    });

    rebuildServiceSelect(dict);
    rebuildFaq(dict);
    rebuildTestimonials(dict);
    window.dispatchEvent(new CustomEvent('languagechange', { detail: { lang } }));
  }

  function rebuildServiceSelect(dict) {
    const select = document.getElementById('booking-service');
    if (!select || !dict.services?.items) return;
    const current = select.value;
    const empty = select.querySelector('option[value=""]');
    if (empty && dict.booking?.selectService) empty.textContent = dict.booking.selectService;
    select.querySelectorAll('option:not([value=""])').forEach((o) => o.remove());
    Object.keys(dict.services.items).forEach((id) => {
      const opt = document.createElement('option');
      opt.value = id;
      opt.textContent = dict.services.items[id].title;
      select.appendChild(opt);
    });
    if (current) select.value = current;
  }

  function rebuildFaq(dict) {
    const container = document.getElementById('faq-list');
    if (!container || !dict.faq?.items) return;
    container.innerHTML = dict.faq.items
      .map(
        (item) => `
      <details class="group rounded-md border border-gold-subtle bg-obsidian transition open:border-gold/40">
        <summary class="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-medium text-champagne transition hover:text-gold [&::-webkit-details-marker]:hidden">
          <span>${item.q}</span>
          <svg class="h-5 w-5 shrink-0 text-gold transition group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
          </svg>
        </summary>
        <div class="border-t border-gold-subtle px-6 pb-5 pt-4 text-sm leading-relaxed text-muted">
          <p>${item.a}</p>
        </div>
      </details>`
      )
      .join('');
  }

  function rebuildTestimonials(dict) {
    const cards = document.querySelectorAll('[data-testimonial-card]');
    if (!dict.testimonials?.items) return;
    cards.forEach((card, i) => {
      const t = dict.testimonials.items[i];
      if (!t) return;
      const q = card.querySelector('[data-t-quote]');
      const a = card.querySelector('[data-t-author]');
      const r = card.querySelector('[data-t-role]');
      if (q) q.textContent = `"${t.quote}"`;
      if (a) a.textContent = t.author;
      if (r) r.textContent = t.role;
    });
  }

  function initThemeToggle() {
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyTheme(getTheme() === 'dark' ? 'light' : 'dark');
      });
    });
  }

  function initLangButtons() {
    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyTranslations(btn.getAttribute('data-lang-btn'));
      });
    });
  }

  window.CSApp = { applyTranslations, applyTheme, getLang, getTheme };

  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(getTheme());
    applyTranslations(getLang());
    initThemeToggle();
    initLangButtons();
  });
})();
