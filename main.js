/**
 * Tanvi Patel — Portfolio JavaScript
 * Handles navigation, typing effect, scroll reveals, counters, particles, and download modal.
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initTypingEffect();
  initScrollReveal();
  initCounterAnimation();
  initParticles();
  initDownloadModal();
  initSmoothScroll();
});

/* ============================================
   NAVIGATION
   ============================================ */
function initNavigation() {
  const nav = document.getElementById('main-nav');
  const toggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('nav-menu');
  const links = menu.querySelectorAll('.nav__link');

  // Scroll state
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    if (currentScroll > 50) {
      nav.classList.add('nav--scrolled');
    } else {
      nav.classList.remove('nav--scrolled');
    }
    lastScroll = currentScroll;
  }, { passive: true });

  // Mobile toggle
  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('nav__menu--open');
    toggle.classList.toggle('nav__toggle--active');
    toggle.setAttribute('aria-expanded', isOpen);
  });

  // Close mobile menu on link click
  links.forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('nav__menu--open');
      toggle.classList.remove('nav__toggle--active');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Active link highlighting on scroll
  const sections = document.querySelectorAll('section[id]');
  const observerOptions = { rootMargin: '-20% 0px -70% 0px', threshold: 0 };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        links.forEach(link => {
          link.classList.toggle('nav__link--active',
            link.getAttribute('href') === `#${id}`
          );
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => sectionObserver.observe(section));
}

/* ============================================
   TYPING EFFECT
   ============================================ */
function initTypingEffect() {
  const element = document.getElementById('typed-role');
  if (!element) return;

  const roles = [
    'Full Stack Web Developer',
    'Laravel & Vue.js Expert',
    'API Architecture Specialist',
    'Database Performance Tuner',
    'DevOps Enthusiast'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let isPaused = false;

  function type() {
    const currentRole = roles[roleIndex];

    if (isPaused) {
      isPaused = false;
      isDeleting = true;
      setTimeout(type, 1500);
      return;
    }

    if (!isDeleting) {
      element.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;

      if (charIndex === currentRole.length) {
        isPaused = true;
        setTimeout(type, 50);
        return;
      }

      setTimeout(type, 60 + Math.random() * 40);
    } else {
      element.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(type, 400);
        return;
      }

      setTimeout(type, 30);
    }
  }

  // Start with a slight delay
  setTimeout(type, 1000);
}

/* ============================================
   SCROLL REVEAL
   ============================================ */
function initScrollReveal() {
  // Add reveal class to section elements
  const revealTargets = document.querySelectorAll(
    '.section__header, .about__text, .about__visual, ' +
    '.skill-card, .timeline__item, .project-card, ' +
    '.edu-card, .education__certs, .contact-card, .contact__cta'
  );

  revealTargets.forEach((el, index) => {
    el.classList.add('reveal');
    // Add stagger delay per group
    const siblings = el.parentElement.querySelectorAll(':scope > .reveal');
    const siblingIndex = Array.from(siblings).indexOf(el);
    if (siblingIndex > 0 && siblingIndex <= 4) {
      el.classList.add(`reveal--delay-${siblingIndex}`);
    }
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal--visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px'
  });

  document.querySelectorAll('.reveal').forEach(el => {
    revealObserver.observe(el);
  });
}

/* ============================================
   COUNTER ANIMATION
   ============================================ */
function initCounterAnimation() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const duration = 1500;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);

      el.textContent = current;

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }
}

/* ============================================
   PARTICLES (Hero Background)
   ============================================ */
function initParticles() {
  const container = document.getElementById('hero-particles');
  if (!container) return;

  // Respect reduced motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const particleCount = 40;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    const size = Math.random() * 4 + 2;
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const duration = Math.random() * 20 + 15;
    const delay = Math.random() * 10;
    const opacity = Math.random() * 0.25 + 0.08;

    // Light theme palette: soft indigo, violet, rose dots
    const hues = [240, 260, 280, 330];
    const hue = hues[Math.floor(Math.random() * hues.length)];

    Object.assign(particle.style, {
      position: 'absolute',
      width: `${size}px`,
      height: `${size}px`,
      borderRadius: '50%',
      background: `hsl(${hue}, 70%, 72%)`,
      left: `${x}%`,
      top: `${y}%`,
      opacity: opacity,
      animation: `float-particle ${duration}s ease-in-out ${delay}s infinite alternate`,
      pointerEvents: 'none',
    });

    container.appendChild(particle);
  }

  // Inject keyframes
  if (!document.getElementById('particle-keyframes')) {
    const style = document.createElement('style');
    style.id = 'particle-keyframes';
    style.textContent = `
      @keyframes float-particle {
        0% { transform: translate(0, 0) scale(1); }
        33% { transform: translate(${rand()}px, ${rand()}px) scale(${0.8 + Math.random() * 0.4}); }
        66% { transform: translate(${rand()}px, ${rand()}px) scale(${0.8 + Math.random() * 0.4}); }
        100% { transform: translate(${rand()}px, ${rand()}px) scale(1); }
      }
    `;
    document.head.appendChild(style);
  }

  function rand() {
    return (Math.random() - 0.5) * 80;
  }
}

/* ============================================
   DOWNLOAD MODAL
   ============================================ */
function initDownloadModal() {
  const modal = document.getElementById('download-modal');
  if (!modal) return;

  const openButtons = [
    document.getElementById('nav-download-btn'),
    document.getElementById('hero-download-btn'),
    document.getElementById('contact-download-btn'),
  ].filter(Boolean);

  const closeBtn = document.getElementById('modal-close-btn');
  const backdrop = modal.querySelector('[data-close-modal]');

  openButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      modal.showModal();
    });
  });

  closeBtn?.addEventListener('click', () => modal.close());
  backdrop?.addEventListener('click', () => modal.close());

  // Close on Escape is native for <dialog>

  // Close modal on download link click (after brief delay for UX)
  modal.querySelectorAll('.modal__option').forEach(option => {
    option.addEventListener('click', () => {
      setTimeout(() => modal.close(), 300);
    });
  });
}

/* ============================================
   SMOOTH SCROLL (Enhanced)
   ============================================ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return; // Skip download buttons

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}
