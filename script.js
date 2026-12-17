document.getElementById('ano').textContent = new Date().getFullYear();

/* Acordeões suaves (Grade + FAQ) */
document.querySelectorAll('.accordion-trigger, .faq-trigger').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const isOpen = item.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', String(isOpen));
    const sign = btn.querySelector('.accordion-sign');
    if (sign) sign.textContent = isOpen ? '−' : '+';
  });
});

/* Header: sombra ao rolar */
const header = document.querySelector('header');
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const currentScroll = window.scrollY;
  if (currentScroll > 10) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
  lastScroll = currentScroll;
}, { passive: true });

/* Foco visível só via teclado */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') document.body.classList.add('keyboard-nav');
});
document.addEventListener('mousedown', () => {
  document.body.classList.remove('keyboard-nav');
});

/* Smooth reveal no scroll (opcional, leve) */
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.syllabus-item, .faq-item, .offer-box').forEach((el) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(16px)';
  el.style.transition = 'opacity 500ms ease, transform 500ms ease';
  observer.observe(el);
});
