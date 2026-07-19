// Fox Landscape & Construction — shared behavior

// Mobile nav toggle
const toggle = document.querySelector('.nav__toggle');
const menu = document.querySelector('.mobile-menu');
if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });
}

// Header shadow on scroll
const header = document.querySelector('.site-header');
if (header) {
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

// Reveal-on-scroll animations
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && revealEls.length) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'));
}

// Quote form: friendly fallback until a form service is wired up.
// See README.md — replace FORM_ENDPOINT with your Formspree/Basin endpoint.
const form = document.querySelector('.quote-form form');
if (form && form.dataset.endpoint === '') {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.querySelector('[name="first-name"]');
    const phone = '208-570-0115';
    alert(
      (name && name.value ? name.value + ', thanks' : 'Thanks') +
      ' for reaching out! This demo form isn\'t connected yet — call Tom at ' + phone + ' for a free on-site bid.'
    );
  });
}
