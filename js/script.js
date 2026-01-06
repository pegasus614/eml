document.addEventListener("DOMContentLoaded", () => {
  // HAMBURGER MENU
  const menuToggle = document.getElementById('menuToggle');
  const menuLinks = document.getElementById('menuLinks');

  if (menuToggle && menuLinks) {
    menuToggle.addEventListener('click', () => {
      menuLinks.classList.toggle('active');
      menuToggle.classList.toggle('active');
    });

    menuLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menuLinks.classList.remove('active');
        menuToggle.classList.remove('active');
      });
    });
  }

  // SMOOTH SCROLL
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        menuLinks?.classList.remove('active');
        menuToggle?.classList.remove('active');
      }
    });
  });

  // FADE-IN
  const faders = document.querySelectorAll('.animate, .fade');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        entry.target.querySelectorAll && entry.target.querySelectorAll('.fade').forEach(n => n.classList.add('visible'));
      }
    });
  }, { threshold: 0.15 });
  faders.forEach(el => observer.observe(el));

  // LIGHTBOX
  const galleryImgs = document.querySelectorAll('.gallery__img');
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbClose = document.getElementById('lbClose');

  galleryImgs.forEach(img => {
    img.addEventListener('click', () => {
      lbImg.src = img.src;
      lightbox.classList.add('active');
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });

  lbClose.addEventListener('click', () => {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
  });

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.remove('active');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      lightbox.classList.remove('active');
    }
  });

  // NEWSLETTER
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterMsg = document.getElementById('newsletterMsg');
  newsletterForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('newsletterEmail').value;
    newsletterMsg.textContent = `Thanks — ${email} subscribed (demo).`;
    newsletterMsg.style.color = '#cfc';
    newsletterForm.reset();
  });
});
