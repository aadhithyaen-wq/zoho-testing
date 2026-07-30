document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;

  // Theme toggle
  const themeToggle = document.querySelector('.theme-toggle');
  const savedTheme = localStorage.getItem('medicare-theme');
  if (savedTheme === 'dark') {
    body.classList.add('dark-theme');
  }

  themeToggle?.addEventListener('click', () => {
    body.classList.toggle('dark-theme');
    const isDark = body.classList.contains('dark-theme');
    localStorage.setItem('medicare-theme', isDark ? 'dark' : 'light');
  });

  // Mobile menu
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  navToggle?.addEventListener('click', () => {
    navLinks?.classList.toggle('active');
  });

  document.querySelectorAll('.nav-links a').forEach((link) => {
    link.addEventListener('click', () => navLinks?.classList.remove('active'));
  });

  // Hero slider
  const heroSlides = Array.from(document.querySelectorAll('.hero-slide'));
  const heroDots = Array.from(document.querySelectorAll('.dot'));
  let heroIndex = 0;

  function showHeroSlide(index) {
    if (!heroSlides.length) return;
    heroSlides.forEach((slide, idx) => {
      slide.classList.toggle('active', idx === index);
    });
    heroDots.forEach((dot, idx) => dot.classList.toggle('active', idx === index));
  }

  heroDots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      heroIndex = idx;
      showHeroSlide(heroIndex);
    });
  });

  const heroPrev = document.querySelector('[data-slide="prev"]');
  const heroNext = document.querySelector('[data-slide="next"]');
  heroPrev?.addEventListener('click', () => {
    heroIndex = (heroIndex - 1 + heroSlides.length) % heroSlides.length;
    showHeroSlide(heroIndex);
  });
  heroNext?.addEventListener('click', () => {
    heroIndex = (heroIndex + 1) % heroSlides.length;
    showHeroSlide(heroIndex);
  });

  if (heroSlides.length) {
    showHeroSlide(heroIndex);
    setInterval(() => {
      heroIndex = (heroIndex + 1) % heroSlides.length;
      showHeroSlide(heroIndex);
    }, 5000);
  }

  // FAQ accordion
  document.querySelectorAll('.faq-item').forEach((item) => {
    const button = item.querySelector('button');
    button?.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      document.querySelectorAll('.faq-item').forEach((entry) => entry.classList.remove('active'));
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // Testimonials slider
  const testimonials = Array.from(document.querySelectorAll('.testimonial-card'));
  const prevTestimonial = document.querySelector('[data-testimonial="prev"]');
  const nextTestimonial = document.querySelector('[data-testimonial="next"]');
  let testimonialIndex = 0;

  function showTestimonial(index) {
    if (!testimonials.length) return;
    testimonials.forEach((card, idx) => card.classList.toggle('active', idx === index));
  }

  prevTestimonial?.addEventListener('click', () => {
    testimonialIndex = (testimonialIndex - 1 + testimonials.length) % testimonials.length;
    showTestimonial(testimonialIndex);
  });
  nextTestimonial?.addEventListener('click', () => {
    testimonialIndex = (testimonialIndex + 1) % testimonials.length;
    showTestimonial(testimonialIndex);
  });

  if (testimonials.length) {
    showTestimonial(testimonialIndex);
    setInterval(() => {
      testimonialIndex = (testimonialIndex + 1) % testimonials.length;
      showTestimonial(testimonialIndex);
    }, 6000);
  }

  // Scroll to top button
  const scrollTopButton = document.querySelector('.scroll-top');
  const toggleScrollTop = () => {
    if (window.scrollY > 250) {
      scrollTopButton?.classList.add('show');
    } else {
      scrollTopButton?.classList.remove('show');
    }
  };
  window.addEventListener('scroll', toggleScrollTop);
  toggleScrollTop();

  scrollTopButton?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Form validation
  const forms = Array.from(document.querySelectorAll('form[data-validate]'));

  forms.forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const messageBox = form.querySelector('.form-message');
      const fields = form.querySelectorAll('input, select, textarea');
      let valid = true;

      fields.forEach((field) => {
        if (field.hasAttribute('required') && !field.value.trim()) {
          valid = false;
          field.style.borderColor = '#d9485f';
        } else {
          field.style.borderColor = '';
        }
      });

      const emailField = form.querySelector('input[type="email"]');
      if (emailField && emailField.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value)) {
        valid = false;
        emailField.style.borderColor = '#d9485f';
      }

      if (!valid) {
        if (messageBox) {
          messageBox.className = 'form-message error';
          messageBox.textContent = 'Please complete all required fields correctly.';
        }
        return;
      }

      if (messageBox) {
        messageBox.className = 'form-message success';
        messageBox.textContent = 'Thank you! Your request has been received.';
      }
      form.reset();
    });
  });
});
