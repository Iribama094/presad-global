// Initialize Lucide icons
lucide.createIcons();

// ====== PAGE TRANSITION ======
const pageOverlay = document.getElementById('pageOverlay');

window.addEventListener('load', () => {
  setTimeout(() => { pageOverlay.classList.remove('visible'); }, 150);
});

function navigateTo(url) {
  pageOverlay.classList.add('visible');
  setTimeout(() => { window.location.href = url; }, 450);
}

document.querySelectorAll('a[data-navigate]').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const href = link.getAttribute('href');
    if (href && !href.startsWith('#') && !href.startsWith('http') && !href.startsWith('mailto') && !href.startsWith('tel')) {
      navigateTo(href);
    }
  });
});

// ====== CUSTOM CURSOR ======
const cursorDot = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');
let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

if (cursorDot && cursorRing) {
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX; mouseY = e.clientY;
    cursorDot.style.left = mouseX - 3 + 'px';
    cursorDot.style.top = mouseY - 3 + 'px';
  });
  function animateCursor() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    cursorRing.style.left = ringX - 18 + 'px';
    cursorRing.style.top = ringY - 18 + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();
  document.querySelectorAll('a, button, .service-card, .project-card, input, textarea, select').forEach(el => {
    el.addEventListener('mouseenter', () => cursorRing.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursorRing.classList.remove('hover'));
  });
}

// ====== FULL SCREEN MENU ======
function openMenu() {
  document.getElementById('fullMenu').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeMenu() {
  document.getElementById('fullMenu').classList.remove('open');
  document.body.style.overflow = '';
}
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

// ====== SCROLL REVEAL ======
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('active'); });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .gold-line').forEach(el => revealObserver.observe(el));

// ====== COUNTER ANIMATION ======
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const counter = entry.target;
      const target = parseInt(counter.getAttribute('data-target'));
      const startTime = performance.now();
      function updateCounter(now) {
        const progress = Math.min((now - startTime) / 2000, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        counter.textContent = Math.round(target * eased) + '+';
        if (progress < 1) requestAnimationFrame(updateCounter);
      }
      requestAnimationFrame(updateCounter);
      counterObserver.unobserve(counter);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));

// ====== HEADER SCROLL ======
const header = document.getElementById('mainHeader');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  if (header) header.classList.toggle('header-scrolled', scrollY > 80);
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    backToTop.style.opacity = scrollY > 500 ? '1' : '0';
    backToTop.style.pointerEvents = scrollY > 500 ? 'all' : 'none';
  }
});

// ====== FORM HANDLING ======
function handleSubmit(e) {
  e.preventDefault();
  const msgEl = document.getElementById('formMessage');
  if (msgEl) {
    msgEl.textContent = 'Thank you! Your inquiry has been received. Our team will reach out within 24 hours.';
    msgEl.classList.remove('hidden');
    e.target.reset();
    setTimeout(() => msgEl.classList.add('hidden'), 5000);
  }
}

// ====== PROJECT FILTER ======
(function initProjectFilter() {
  const btns = document.querySelectorAll('[data-filter]');
  const cards = document.querySelectorAll('[data-category]');
  if (!btns.length) return;
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('filter-active'));
      btn.classList.add('filter-active');
      const filter = btn.getAttribute('data-filter');
      cards.forEach(card => {
        card.style.display = (filter === 'all' || card.getAttribute('data-category') === filter) ? '' : 'none';
      });
    });
  });
})();

// ====== IMAGE LOAD HANDLER ======
document.querySelectorAll('img').forEach(img => {
  if (img.complete && img.naturalWidth > 0) {
    img.classList.add('loaded');
  } else {
    img.addEventListener('load', () => img.classList.add('loaded'));
    img.addEventListener('error', () => { img.style.opacity = '0.1'; img.classList.add('loaded'); });
  }
});

setTimeout(() => lucide.createIcons(), 200);
