document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  const fadeEls = document.querySelectorAll('.fade-in');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1
      }
    );

    fadeEls.forEach(el => observer.observe(el));
  } else {
    fadeEls.forEach(el => el.classList.add('visible'));
  }

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const successMessage = document.getElementById('formSuccessMessage');

    contactForm.addEventListener('submit', event => {
      event.preventDefault();

      const formData = new FormData(contactForm);
      const values = Object.fromEntries(formData.entries());

      const errors = {};

      if (!values.name || values.name.trim().length < 2) {
        errors.name = 'Please enter your full name.';
      }

      if (!values.phone || values.phone.trim().length < 8) {
        errors.phone = 'Please enter a valid phone number.';
      }

      if (!values.businessType || values.businessType.trim().length < 2) {
        errors.businessType = 'Please mention your business type.';
      }

      if (!values.requirement || values.requirement.trim().length < 10) {
        errors.requirement = 'Please add a short description of your requirement.';
      }

      const fields = ['name', 'phone', 'businessType', 'requirement'];
      fields.forEach(field => {
        const errorEl = document.querySelector(`[data-error-for="${field}"]`);
        const inputEl = document.getElementById(field);
        if (errorEl) {
          if (errors[field]) {
            errorEl.textContent = errors[field];
          } else {
            errorEl.textContent = '';
          }
        }
        if (inputEl) {
          if (errors[field]) {
            inputEl.classList.add('field-invalid');
          } else {
            inputEl.classList.remove('field-invalid');
          }
        }
      });

      if (Object.keys(errors).length > 0) {
        if (successMessage) {
          successMessage.textContent = '';
        }
        return;
      }

      const message = `New consultation request:%0A%0AName: ${encodeURIComponent(
        values.name
      )}%0APhone: ${encodeURIComponent(values.phone)}%0ABusiness Type: ${encodeURIComponent(
        values.businessType
      )}%0ARequirement: ${encodeURIComponent(values.requirement)}`;

      const whatsappUrl = `https://wa.me/919876543210?text=${message}`;

      window.open(whatsappUrl, '_blank');

      contactForm.reset();
      const errorEls = document.querySelectorAll('.field-error');
      errorEls.forEach(el => (el.textContent = ''));
      if (successMessage) {
        successMessage.textContent = 'Thank you. Your details are ready to be shared on WhatsApp.';
      }
    });
  }
});


