
document.addEventListener('DOMContentLoaded', () => {
  const nav = document.getElementById('main-nav');
  const toggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('nav-menu');
  const links = [...document.querySelectorAll('.nav__link')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const closeMenu = () => {
    menu?.classList.remove('nav__menu--open');
    toggle?.classList.remove('nav__toggle--active');
    toggle?.setAttribute('aria-expanded', 'false');
  };

  toggle?.addEventListener('click', () => {
    const open = menu?.classList.toggle('nav__menu--open');
    toggle.classList.toggle('nav__toggle--active', !!open);
    toggle.setAttribute('aria-expanded', String(!!open));
  });

  links.forEach(link => link.addEventListener('click', closeMenu));

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMenu();
  });

  const updateNav = () => nav?.classList.toggle(
    'nav--scrolled', scrollY > 50
  );

  addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(link => link.classList.toggle(
            'nav__link--active',
            link.getAttribute('href') === '#' + entry.target.id
          ));
        }
      });
    }, { rootMargin: '-20% 0px -65% 0px' });

    document.querySelectorAll('section[id]').forEach(section => {
      observer.observe(section);
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.getElementById(
        link.getAttribute('href').slice(1)
      );

      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: reduced ? 'auto' : 'smooth',
          block: 'start'
        });
      }
    });
  });

  const modal = document.getElementById('download-modal');

  [
    'nav-download-btn',
    'hero-download-btn',
    'contact-download-btn'
  ].forEach(id => {
    document.getElementById(id)?.addEventListener('click', e => {
      if (modal && typeof modal.showModal === 'function') {
        e.preventDefault();
        if (!modal.open) modal.showModal();
      }
    });
  });

  document.getElementById('modal-close-btn')
    ?.addEventListener('click', () => modal?.close());

  modal?.querySelectorAll('[data-close-modal]').forEach(el => {
    el.addEventListener('click', () => modal.close());
  });

  modal?.querySelectorAll('.modal__option').forEach(el => {
    el.addEventListener('click', () => {
      setTimeout(() => modal.close(), 300);
    });
  });

  const targets = document.querySelectorAll(
    '.section__header,.about__text,.about__visual,' +
    '.skill-card,.timeline__item,.project-card,' +
    '.edu-card,.education__certs,.contact-card,.contact__cta'
  );

  if (!reduced && 'IntersectionObserver' in window) {
    const reveal = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal--visible');
          reveal.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05 });

    targets.forEach(el => {
      el.classList.add('reveal');
      reveal.observe(el);
    });
  } else {
    targets.forEach(el => {
      el.classList.add('reveal--visible');
    });
  }
});
