// ===== Admission Form Validation =====
(() => {
  'use strict'
  const form = document.querySelector('#admissionForm');
  form.addEventListener('submit', event => {
    if (!form.checkValidity()) {
      event.preventDefault();
      event.stopPropagation();
    } else {
      event.preventDefault();
      alert('🎉 Form submitted successfully! We will contact you soon.');
      form.reset();
    }
    form.classList.add('was-validated');
  }, false);
})();
// Scroll animation
const fadeEls = document.querySelectorAll('.fade-in');
window.addEventListener('scroll', () => {
  fadeEls.forEach(el => {
    const rect = el.getBoundingClientRect().top;
    if (rect < window.innerHeight - 100) el.classList.add('show');
  });
});
