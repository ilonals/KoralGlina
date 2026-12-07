document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close menu when clicking a link on mobile
    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Interactive B2B Inquiry Form Handler
  const b2bForm = document.getElementById('b2bForm');
  const formFeedback = document.getElementById('formFeedback');

  if (b2bForm && formFeedback) {
    b2bForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const company = document.getElementById('companyName').value.trim();
      const email = document.getElementById('email').value.trim();

      if (!company || !email) {
        formFeedback.style.color = '#B05849';
        formFeedback.textContent = 'Proszę wypełnić wymagane pola (nazwa firmy oraz e-mail).';
        return;
      }

      formFeedback.style.color = '#2E6F40';
      formFeedback.textContent = `Dziękujemy, ${company}! Katalog B2B oraz warunki dla Polski zostały wysłane na adres ${email}.`;
      b2bForm.reset();
    });
  }
});
