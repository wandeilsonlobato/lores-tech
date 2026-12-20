/**
 * Cabeçalho: estado ao rolar, barra de progresso, seção atual,
 * link ativo e menu móvel acessível (foco preso, Esc, inert no fundo).
 */
export function initHeader() {
  const header = document.querySelector('[data-header]');
  const progress = document.querySelector('[data-progress]');
  const secNum = document.querySelector('[data-sec-num]');
  const secName = document.querySelector('[data-sec-name]');
  const navLinks = [...document.querySelectorAll('.site-nav a')];

  // --- rolagem: estado + progresso -------------------------------------
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      header.classList.toggle('is-scrolled', y > 24);
      progress.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
      ticking = false;
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll();

  // --- seção atual ------------------------------------------------------
  const sections = [...document.querySelectorAll('[data-section]')];
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        secNum.textContent = el.dataset.section;
        secName.textContent = el.dataset.name;
        navLinks.forEach((a) => {
          const match = a.getAttribute('href') === `#${el.id}`;
          if (match) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    },
    { rootMargin: '-45% 0px -54% 0px' }
  );
  sections.forEach((s) => io.observe(s));

  initMobileMenu();
}

function initMobileMenu() {
  const toggle = document.querySelector('[data-menu-toggle]');
  const label = document.querySelector('[data-menu-label]');
  const menu = document.querySelector('[data-menu]');
  const outside = [document.querySelector('main'), document.querySelector('footer')];
  let open = false;
  let hideTimer;

  const focusables = () => [toggle, ...menu.querySelectorAll('a, button')];

  const setOpen = (value, { returnFocus = true } = {}) => {
    if (value === open) return;
    open = value;
    clearTimeout(hideTimer);
    toggle.setAttribute('aria-expanded', String(open));
    label.textContent = open ? 'Fechar menu' : 'Abrir menu';
    document.body.style.overflow = open ? 'hidden' : '';
    outside.forEach((el) => el && (el.inert = open));

    if (open) {
      menu.hidden = false;
      requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.add('is-open')));
      menu.querySelector('a')?.focus({ preventScroll: true });
    } else {
      menu.classList.remove('is-open');
      hideTimer = setTimeout(() => (menu.hidden = true), 700);
      if (returnFocus) toggle.focus({ preventScroll: true });
    }
  };

  toggle.addEventListener('click', () => setOpen(!open));
  menu.addEventListener('click', (e) => {
    if (e.target.closest('a')) setOpen(false, { returnFocus: false });
  });
  document.addEventListener('keydown', (e) => {
    if (!open) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      setOpen(false);
    }
    if (e.key === 'Tab') {
      const list = focusables();
      const first = list[0];
      const last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
  window.matchMedia('(min-width: 1081px)').addEventListener('change', (e) => {
    if (e.matches) setOpen(false, { returnFocus: false });
  });
}
