/**
 * Tanvi Patel — Portfolio JavaScript
 * =================================
 * 
 * This file handles all interactive behavior for the portfolio:
 * - initNavigation()     : Sticky nav, mobile menu toggle, active link highlighting
 * - initTypingEffect()   : Typewriter animation cycling through developer roles
 * - initScrollReveal()   : IntersectionObserver-based fade-in animations on scroll
 * - initCounterAnimation(): Animated number counters in the hero stats section
 * - initParticles()      : Floating decorative dots in the hero background
 * - initDownloadModal()  : Resume download dialog (native <dialog> API)
 * - initSmoothScroll()   : Enhanced smooth scroll for anchor links
 *
 * All features respect prefers-reduced-motion for accessibility.
 */

// Initialize all modules once the DOM is fully loaded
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
   Handles:
   1. Scroll detection — adds .nav--scrolled class for glassmorphism backdrop
   2. Mobile hamburger toggle — opens/closes slide-in menu
   3. Auto-close menu on link click (mobile UX)
   4. Active link highlighting using IntersectionObserver on sections
   ============================================ */
function initNavigation() {
  // Cache DOM references for navigation elements
  const nav = document.getElementById('main-nav');
  const toggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('nav-menu');
  const links = menu.querySelectorAll('.nav__link');

  // Track scroll position to toggle glassmorphism nav background
  // Uses passive listener for scroll performance optimization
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
  // Uses IntersectionObserver with offset margins to detect which section
  // is currently in the viewport "sweet spot" (top 20-30% of screen)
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
   Creates a typewriter animation in the hero section that:
   1. Types out a role title character by character
   2. Pauses briefly when fully typed
   3. Deletes the text character by character
   4. Moves to the next role and repeats
   Typing speed varies slightly (60-100ms) for realism.
   Deletion is faster (30ms per character) for natural feel.
   CSS adds a blinking cursor via ::after pseudo-element.
   ============================================ */
function initTypingEffect() {
  const element = document.getElementById('typed-role');
  if (!element) return; // Guard: skip if element doesn't exist

  // Array of roles to cycle through in the typing animation
 const roles = [
  'Full Stack Software Engineer',
  'PHP & Laravel Developer',
  'Backend & REST API Developer',
  'Database Optimization Specialist',
  'Cloud & DevOps Enthusiast'
];

  // State tracking for the typing animation
  let roleIndex = 0;      // Current role being typed
  let charIndex = 0;      // Current character position
  let isDeleting = false;  // Whether we're in delete mode
  let isPaused = false;    // Whether we're pausing after full type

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
   Adds fade-in-from-bottom animations to elements as they
   enter the viewport. Uses IntersectionObserver for performance.
   
   How it works:
   1. Selects all major content elements (headers, cards, etc.)
   2. Adds .reveal class (sets opacity:0, translateY:1.5rem)
   3. Adds stagger delay classes (.reveal--delay-1 through --delay-4)
      to sibling elements for cascading effect
   4. IntersectionObserver adds .reveal--visible when element enters
      viewport, triggering the CSS transition
   5. Elements are unobserved after reveal (one-time animation)
   ============================================ */
function initScrollReveal() {
  // Select all elements that should animate on scroll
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
   Animates hero stat numbers from 0 to their target value.
   
   How it works:
   1. Finds elements with [data-count] attribute (e.g., data-count="5")
   2. IntersectionObserver triggers animation when 50% visible
   3. Uses requestAnimationFrame for smooth 60fps animation
   4. Ease-out cubic easing (1 - (1-t)^3) for natural deceleration
   5. Animation runs for 1500ms total
   6. Each counter only animates once (unobserved after trigger)
   ============================================ */
function initCounterAnimation() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return; // Guard: skip if no counters found

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));

  /**
   * Animate a single counter element from 0 to its data-count value.
   * @param {HTMLElement} el - Element with data-count attribute
   */
  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const duration = 1500; // Animation duration in milliseconds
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
   Creates floating decorative dots in the hero section.
   
   Features:
   - 40 particles with randomized size (2-6px), position, and animation
   - Uses indigo/violet/rose color palette matching the light theme
   - Low opacity (0.08-0.33) for subtle, non-distracting effect
   - Float animation with random translation and scale changes
   - Respects prefers-reduced-motion: skips entirely if user prefers
   - Keyframes are dynamically injected to avoid CSS file bloat
   ============================================ */
function initParticles() {
  const container = document.getElementById('hero-particles');
  if (!container) return; // Guard: skip if container doesn't exist

  // Accessibility: Don't create particles if user prefers reduced motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const particleCount = 40; // Number of floating dots to create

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

  // Dynamically inject float-particle keyframes into <head>
  // Only created once (checked by ID to prevent duplicates)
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

  /** Generate random offset value between -40 and 40 pixels */
  function rand() {
    return (Math.random() - 0.5) * 80;
  }
}

/* ============================================
   DOWNLOAD MODAL
   Controls the resume download dialog using native <dialog> API.
   
   Features:
   - 3 trigger buttons (nav CTA, hero button, contact CTA)
   - Uses dialog.showModal() for proper modal behavior (focus trapping, backdrop)
   - Close via: X button, backdrop click, or Escape key (native <dialog>)
   - Auto-closes after clicking a download option (300ms delay for UX)
   - Two download options: Detailed PDF and Compact PDF
   ============================================ */
function initDownloadModal() {
  const modal = document.getElementById('download-modal');
  if (!modal) return; // Guard: skip if modal element doesn't exist

  // Collect all buttons that should open the download modal
  // .filter(Boolean) removes null entries if any button ID doesn't exist
  const openButtons = [
    document.getElementById('nav-download-btn'),      // Navigation bar CTA
    document.getElementById('hero-download-btn'),      // Hero section button
    document.getElementById('contact-download-btn'),   // Contact section CTA
  ].filter(Boolean);

  const closeBtn = document.getElementById('modal-close-btn');
  const backdrop = modal.querySelector('[data-close-modal]');

  openButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      modal.showModal();
    });
  });

  // Close button (X) in the modal header
  closeBtn?.addEventListener('click', () => modal.close());
  // Backdrop click closes the modal (the invisible overlay behind the content)
  backdrop?.addEventListener('click', () => modal.close());

  // Note: Escape key closes the dialog natively — no JS needed for <dialog>

  // Close modal on download link click (after brief delay for UX)
  modal.querySelectorAll('.modal__option').forEach(option => {
    option.addEventListener('click', () => {
      setTimeout(() => modal.close(), 300);
    });
  });
}

/* ============================================
   SMOOTH SCROLL (Enhanced)
   Adds smooth scrolling behavior to all anchor links (href="#...").
   Skips links with href="#" (used for download modal buttons).
   Uses native scrollIntoView with smooth behavior.
   Note: CSS scroll-behavior:smooth handles most cases, but this
   provides explicit control and preventDefault for better UX.
   ============================================ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return; // Skip download buttons (they open the modal)

      // Find the target section and scroll to it smoothly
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
