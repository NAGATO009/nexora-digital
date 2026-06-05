/* ============================================
   NEXORA DIGITAL — MAIN SCRIPT
   ============================================ */

/* ── Preloader ─────────────────────────────── */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('preloader').classList.add('loaded');
    initAnimations();
  }, 1800);
});

/* ── GSAP + ScrollTrigger setup ─────────────── */
function initAnimations() {
  gsap.registerPlugin(ScrollTrigger);

  // Animate every element with data-animate attribute
  document.querySelectorAll('[data-animate]').forEach(el => {
    const type  = el.dataset.animate;
    const delay = parseFloat(el.dataset.delay || 0);
    const from  = { opacity: 0, duration: 0.9, delay, ease: 'power3.out' };

    if (type === 'fade-up')    { from.y = 50; }
    if (type === 'fade-down')  { from.y = -50; }
    if (type === 'fade-left')  { from.x = -60; }
    if (type === 'fade-right') { from.x = 60; }

    gsap.from(el, {
      ...from,
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none none',
      },
    });
  });
}

/* ── Particles.js ───────────────────────────── */
particlesJS('particles-js', {
  particles: {
    number: { value: 60, density: { enable: true, value_area: 900 } },
    color: { value: ['#7C3AED', '#06B6D4', '#EC4899'] },
    shape: { type: 'circle' },
    opacity: { value: 0.35, random: true, anim: { enable: true, speed: 0.6, opacity_min: 0.1 } },
    size:    { value: 2.5,  random: true },
    line_linked: { enable: true, distance: 150, color: '#7C3AED', opacity: 0.12, width: 1 },
    move: { enable: true, speed: 0.8, direction: 'none', random: true, out_mode: 'out' },
  },
  interactivity: {
    detect_on: 'canvas',
    events: {
      onhover: { enable: true, mode: 'grab' },
      onclick:  { enable: true, mode: 'push' },
    },
    modes: {
      grab: { distance: 160, line_linked: { opacity: 0.4 } },
      push: { particles_nb: 3 },
    },
  },
  retina_detect: true,
});

/* ── Custom Cursor ──────────────────────────── */
const dot  = document.getElementById('cursorDot');
const ring = document.getElementById('cursorRing');
let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  dot.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`;
});

(function animateRing() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  ring.style.transform = `translate(${ringX - 18}px, ${ringY - 18}px)`;
  requestAnimationFrame(animateRing);
})();

document.querySelectorAll('a, button, .service-card, .portfolio-card, .pricing-card, .faq-question').forEach(el => {
  el.addEventListener('mouseenter', () => ring.classList.add('hover'));
  el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
});

/* ── Scroll Progress Bar ────────────────────── */
const progressBar = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
  const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
  progressBar.style.width = scrolled + '%';
}, { passive: true });

/* ── Navbar ─────────────────────────────────── */
const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('navMenu');
const navLinks  = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('active');
  document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
});

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
    document.body.style.overflow = '';
  });
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(l => l.classList.remove('active'));
      const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.4 });
sections.forEach(s => observer.observe(s));

/* ── Animated Counters ──────────────────────── */
const counters = document.querySelectorAll('.counter');
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el     = entry.target;
    const target = +el.dataset.target;
    const step   = target / 60;
    let current  = 0;
    const timer  = setInterval(() => {
      current += step;
      if (current >= target) { el.textContent = target; clearInterval(timer); }
      else { el.textContent = Math.floor(current); }
    }, 25);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.5 });
counters.forEach(c => counterObserver.observe(c));

/* ── Portfolio Filter ───────────────────────── */
const filterBtns   = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;

    portfolioItems.forEach(item => {
      const show = filter === 'all' || item.dataset.category === filter;
      if (show) {
        item.classList.remove('hidden');
        gsap.fromTo(item, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' });
      } else {
        gsap.to(item, { opacity: 0, y: 20, duration: 0.3, onComplete: () => item.classList.add('hidden') });
      }
    });
  });
});

/* ── Testimonials Slider ────────────────────── */
const track    = document.getElementById('testimonialsTrack');
const dotsWrap = document.getElementById('testDots');
const cards    = track.querySelectorAll('.testimonial-card');
let current    = 0;
let autoSlide;

// Build dots
cards.forEach((_, i) => {
  const d = document.createElement('div');
  d.className = 'test-dot' + (i === 0 ? ' active' : '');
  d.addEventListener('click', () => goTo(i));
  dotsWrap.appendChild(d);
});

function goTo(idx) {
  current = (idx + cards.length) % cards.length;
  track.style.transform = `translateX(-${current * 100}%)`;
  dotsWrap.querySelectorAll('.test-dot').forEach((d, i) => d.classList.toggle('active', i === current));
}

document.getElementById('testPrev').addEventListener('click', () => { goTo(current - 1); resetAuto(); });
document.getElementById('testNext').addEventListener('click', () => { goTo(current + 1); resetAuto(); });

function resetAuto() { clearInterval(autoSlide); autoSlide = setInterval(() => goTo(current + 1), 5000); }
autoSlide = setInterval(() => goTo(current + 1), 5000);

// Touch/swipe support
let touchStartX = 0;
track.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
track.addEventListener('touchend',   e => {
  const diff = touchStartX - e.changedTouches[0].screenX;
  if (Math.abs(diff) > 50) { goTo(diff > 0 ? current + 1 : current - 1); resetAuto(); }
});

/* ── FAQ Accordion ──────────────────────────── */
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item     = btn.parentElement;
    const answer   = item.querySelector('.faq-answer');
    const isActive = item.classList.contains('active');

    // Close all
    document.querySelectorAll('.faq-item').forEach(i => {
      i.classList.remove('active');
      i.querySelector('.faq-answer').style.maxHeight = null;
      i.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
    });

    // Open clicked (if was closed)
    if (!isActive) {
      item.classList.add('active');
      answer.style.maxHeight = answer.scrollHeight + 'px';
      btn.setAttribute('aria-expanded', 'true');
    }
  });
});

/* ── Contact Form ───────────────────────────── */
const form = document.getElementById('contactForm');
form.addEventListener('submit', e => {
  e.preventDefault();
  const btn  = document.getElementById('submitBtn');
  const orig = btn.innerHTML;

  btn.innerHTML = '<span>Sending...</span><i class="fas fa-spinner fa-spin"></i>';
  btn.disabled  = true;

  setTimeout(() => {
    btn.innerHTML = '<span>Message Sent!</span><i class="fas fa-check-circle"></i>';
    btn.style.background = 'linear-gradient(135deg,#10B981,#06B6D4)';
    form.reset();
    setTimeout(() => {
      btn.innerHTML = orig;
      btn.style.background = '';
      btn.disabled  = false;
    }, 4000);
  }, 1800);
});

/* ── Smooth Scroll for anchor links ─────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });
});

/* ── Service card tilt effect ───────────────── */
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 8;
    const y = ((e.clientY - rect.top)  / rect.height - 0.5) * -8;
    card.style.transform = `translateY(-8px) rotateX(${y}deg) rotateY(${x}deg)`;
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});

/* ── Pricing card tilt ──────────────────────── */
document.querySelectorAll('.pricing-card:not(.popular)').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 6;
    const y = ((e.clientY - rect.top)  / rect.height - 0.5) * -6;
    card.style.transform = `translateY(-8px) rotateX(${y}deg) rotateY(${x}deg)`;
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});

/* ── Gradient text shimmer on hover ─────────── */
document.querySelectorAll('.btn-primary').forEach(btn => {
  btn.addEventListener('mouseenter', () => {
    gsap.to(btn, { scale: 1.04, duration: 0.2 });
  });
  btn.addEventListener('mouseleave', () => {
    gsap.to(btn, { scale: 1, duration: 0.25 });
  });
});

/* ── GSAP hero entrance (runs immediately) ──── */
gsap.from('.hero-badge',    { opacity: 0, y: 30, duration: 0.9, delay: 1.9, ease: 'power3.out' });
gsap.from('.hero-title',    { opacity: 0, y: 40, duration: 1.0, delay: 2.1, ease: 'power3.out' });
gsap.from('.hero-subtitle', { opacity: 0, y: 30, duration: 0.9, delay: 2.3, ease: 'power3.out' });
gsap.from('.hero-buttons',  { opacity: 0, y: 30, duration: 0.9, delay: 2.5, ease: 'power3.out' });
gsap.from('.hero-stats',    { opacity: 0, y: 30, duration: 0.9, delay: 2.7, ease: 'power3.out' });
gsap.from('.hero-visual',   { opacity: 0, x: 60, duration: 1.1, delay: 2.2, ease: 'power3.out' });
gsap.from('.floating-card', { opacity: 0, scale: 0.8, duration: 0.7, delay: el => 2.5 + el * 0.15, stagger: 0.15, ease: 'back.out(1.5)' });

/* ── Navbar entrance ────────────────────────── */
gsap.from('.navbar', { opacity: 0, y: -30, duration: 0.8, delay: 1.9, ease: 'power2.out' });
