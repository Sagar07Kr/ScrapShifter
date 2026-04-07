/* ============================================================
   TapMitra — Interactive JavaScript
   ============================================================ */

'use strict';

// ── Utility: debounce ──────────────────────────────────────
function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

// ════════════════════════════════════
// 1. NAVIGATION — Scroll + Mobile
// ════════════════════════════════════
(function initNav() {
  const nav       = document.getElementById('mainNav');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  // Scroll class
  const handleNavScroll = debounce(() => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }, 10);

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  // Mobile toggle
  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  // Close on link click (mobile)
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  // Active section highlight
  const sections = document.querySelectorAll('section[id]');
  const navAnchs = navLinks.querySelectorAll('a[href^="#"]');

  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const activeId = entry.target.getAttribute('id');
        navAnchs.forEach(a => {
          a.style.color = a.getAttribute('href') === `#${activeId}`
            ? 'var(--orange-light)'
            : '';
        });
      }
    });
  }, { threshold: 0.4, rootMargin: '-80px 0px 0px 0px' });

  sections.forEach(s => sectionObserver.observe(s));
})();

// ════════════════════════════════════
// 2. SCROLL-TO-TOP BUTTON
// ════════════════════════════════════
(function initScrollTop() {
  const btn = document.getElementById('scrollTopBtn');

  window.addEventListener('scroll', debounce(() => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, 50), { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

// ════════════════════════════════════
// 3. ANIMATE ON SCROLL (Intersection Observer)
// ════════════════════════════════════
(function initScrollAnimations() {
  const elements = document.querySelectorAll('.animate-on-scroll');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px'
  });

  elements.forEach(el => observer.observe(el));
})();

// ════════════════════════════════════
// 4. CONTACT FORM — Validation & Submit
// ════════════════════════════════════
(function initContactForm() {
  const form   = document.getElementById('contactForm');
  const submit = document.getElementById('formSubmit');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name    = document.getElementById('contactName');
    const email   = document.getElementById('contactEmail');
    const message = document.getElementById('contactMessage');

    let valid = true;

    [name, email, message].forEach(field => {
      field.style.borderColor = '';
      field.style.boxShadow   = '';
    });

    if (!name.value.trim()) {
      name.style.borderColor = '#ef4444';
      name.style.boxShadow   = '0 0 0 3px rgba(239,68,68,0.15)';
      name.focus();
      valid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value.trim())) {
      email.style.borderColor = '#ef4444';
      email.style.boxShadow   = '0 0 0 3px rgba(239,68,68,0.15)';
      if (valid) email.focus();
      valid = false;
    }

    if (!message.value.trim()) {
      message.style.borderColor = '#ef4444';
      message.style.boxShadow   = '0 0 0 3px rgba(239,68,68,0.15)';
      if (valid) message.focus();
      valid = false;
    }

    if (!valid) return;

    // Simulate submission
    const originalText = submit.innerHTML;
    submit.innerHTML    = '⏳ Sending...';
    submit.disabled     = true;
    submit.style.background = '#555';

    setTimeout(() => {
      submit.innerHTML    = '✅ Message Sent!';
      submit.style.background = '#22c55e';

      setTimeout(() => {
        form.reset();
        submit.innerHTML    = originalText;
        submit.disabled     = false;
        submit.style.background = '';
      }, 3000);
    }, 1500);
  });
})();

// ════════════════════════════════════
// 5. VARIANT CARD — Feature highlight on hover
// ════════════════════════════════════
(function initVariantCards() {
  const cards = document.querySelectorAll('.variant-card');
  cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      cards.forEach(c => {
        if (c !== card) {
          c.style.opacity = '0.6';
          c.style.transform = 'scale(0.98)';
        }
      });
    });
    card.addEventListener('mouseleave', () => {
      cards.forEach(c => {
        c.style.opacity = '';
        c.style.transform = '';
      });
    });
  });
})();

// ════════════════════════════════════
// 6. STEP CARDS — Staggered entry animation
// ════════════════════════════════════
(function initStepCards() {
  const steps = document.querySelectorAll('.step-card');
  steps.forEach((step, i) => {
    step.style.opacity     = '0';
    step.style.transform   = 'translateY(30px)';
    step.style.transition  = `opacity 0.6s ease ${i * 0.12}s, transform 0.6s ease ${i * 0.12}s`;
  });

  const stepsSection = document.getElementById('howitworks');
  if (!stepsSection) return;

  const obs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      steps.forEach(step => {
        step.style.opacity   = '1';
        step.style.transform = 'translateY(0)';
      });
      obs.disconnect();
    }
  }, { threshold: 0.2 });

  obs.observe(stepsSection);
})();

// ════════════════════════════════════
// 7. HERO STATS — Animated count-up
// ════════════════════════════════════
(function initCountUp() {
  const stats = [
    { el: null, target: 2,   suffix: '-in-1', prefix: '',    selector: '.hero-stat:nth-child(1) .hero-stat-value' },
    { el: null, target: 100, suffix: '%',     prefix: '',    selector: '.hero-stat:nth-child(2) .hero-stat-value' },
    { el: null, target: 6,   suffix: '+',     prefix: '',    selector: '.hero-stat:nth-child(3) .hero-stat-value' },
  ];

  stats.forEach(s => { s.el = document.querySelector(s.selector); });

  let animated = false;

  function countUp(el, target, suffix, prefix, duration = 1200) {
    if (!el) return;
    const start     = performance.now();
    const startVal  = 0;

    function update(time) {
      const elapsed  = time - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased    = 1 - Math.pow(1 - progress, 3);
      const value    = Math.floor(startVal + (target - startVal) * eased);
      el.textContent = prefix + value + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  const heroSection = document.getElementById('hero');
  const obs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !animated) {
      animated = true;
      setTimeout(() => {
        stats.forEach(s => countUp(s.el, s.target, s.suffix, s.prefix));
      }, 600);
    }
  }, { threshold: 0.5 });

  if (heroSection) obs.observe(heroSection);
})();

// ════════════════════════════════════
// 8. COMPARISON TABLE — Row hover highlight
// ════════════════════════════════════
(function initComparisonTable() {
  const rows = document.querySelectorAll('.comparison-table tbody tr');
  rows.forEach(row => {
    row.addEventListener('mouseenter', () => {
      row.style.background = 'rgba(255,107,43,0.05)';
      row.style.transition = 'background 0.2s';
    });
    row.addEventListener('mouseleave', () => {
      row.style.background = '';
    });
  });
})();

// ════════════════════════════════════
// 9. FEATURE CARDS — Icon pulse on hover
// ════════════════════════════════════
(function initFeatureCards() {
  const cards = document.querySelectorAll('.feature-card');
  cards.forEach(card => {
    const icon = card.querySelector('.feature-icon-wrap');
    card.addEventListener('mouseenter', () => {
      if (icon) {
        icon.style.animation = 'none';
        void icon.offsetWidth; // reflowing
        icon.style.animation = 'float 2s ease-in-out infinite';
      }
    });
    card.addEventListener('mouseleave', () => {
      if (icon) icon.style.animation = '';
    });
  });
})();

// ════════════════════════════════════
// 10. SMOOTH APPEAR — Hero on load
// ════════════════════════════════════
(function initHeroLoad() {
  const heroContent = document.querySelector('.hero-content');
  const heroVisual  = document.querySelector('.hero-visual');
  if (heroContent) heroContent.style.animationDelay = '0.1s';
  if (heroVisual)  heroVisual.style.animationDelay  = '0.3s';
})();

// ════════════════════════════════════
// 11. PARALLAX — Subtle hero bg shift
// ════════════════════════════════════
(function initParallax() {
  const heroBg = document.querySelector('.hero-bg');
  if (!heroBg || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (scrolled < window.innerHeight) {
      heroBg.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
  }, { passive: true });
})();

// ════════════════════════════════════
// 12. CONSOLE BRAND MESSAGE
// ════════════════════════════════════
console.log(
  '%c🛡️ TapMitra — Your Companion in Cold',
  'color: #ff6b2b; font-size: 18px; font-weight: bold; font-family: sans-serif;'
);
console.log(
  '%cFrom Cold Nights to Safe Shelter — Built with ❤️ and ♻️',
  'color: #9999aa; font-size: 13px;'
);
