(() => {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const toast = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.dataset.show = 'true';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.dataset.show = 'false';
    }, 1700);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try {
        const ok = document.execCommand('copy');
        document.body.removeChild(ta);
        return ok;
      } catch {
        document.body.removeChild(ta);
        return false;
      }
    }
  }

  function setupCopyButtons() {
    document.querySelectorAll('[data-copy-btn]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const key = btn.getAttribute('data-copy-btn');
        const el = document.querySelector(`[data-copy="${CSS.escape(key)}"]`);
        const text = el ? el.textContent.trim() : '';
        if (!text) return;
        const ok = await copyText(text);
        showToast(ok ? 'Copied!' : 'Copy failed');
      });
    });
  }

  function setupNav() {
    const toggle = document.querySelector('.nav-toggle');
    const list = document.querySelector('[data-nav-list]');
    if (!toggle || !list) return;

    function setOpen(open) {
      toggle.setAttribute('aria-expanded', String(open));
      list.dataset.open = open ? 'true' : 'false';
    }

    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      setOpen(!isOpen);
    });

    list.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('click', (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;
      const clickedInside = target.closest('.topbar') || target === toggle;
      if (!clickedInside) setOpen(false);
    });
  }

  function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        const href = a.getAttribute('href');
        if (!href || href.length < 2) return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  function setupSocialLinks() {
    const linkedin = document.querySelector('[data-social="linkedin"]');
    const github = document.querySelector('[data-social="github"]');

    // Set real profile links (keeps HTML as source of truth, but fixes override).
    if (linkedin) linkedin.href = 'https://www.linkedin.com/in/gottumukkala-pavani-4a6149283/';
    if (github) github.href = 'https://github.com/2200031605';
  }


  setupCopyButtons();
  setupNav();
  setupSmoothScroll();
  setupSocialLinks();
})();

