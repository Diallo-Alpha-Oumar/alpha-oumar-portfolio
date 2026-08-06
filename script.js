/* =========================================================
   PORTFOLIO — Alpha Oumar Diallo
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ===== Loader ===== */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    loader.classList.add('hidden');
  });

  /* ===== Navbar solide au scroll ===== */
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');

  /* ===== Lien actif dans la navbar selon la section visible ===== */
  const sections = document.querySelectorAll('section[id]');
  const navLinkItems = document.querySelectorAll('.nav-link');

  function updateActiveLink() {
    let current = '';
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
    navLinkItems.forEach((link) => {
      link.classList.remove('active-link');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active-link');
      }
    });
  }

  const onScroll = () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
      backToTop.classList.add('show');
    } else {
      navbar.classList.remove('scrolled');
      backToTop.classList.remove('show');
    }
    updateActiveLink();
  };
  window.addEventListener('scroll', onScroll);
  onScroll();

  /* ===== Menu déroulant "Voir CV" ===== */
  const cvDropdown = document.getElementById('cvDropdown');
  const cvDropdownToggle = document.getElementById('cvDropdownToggle');

  cvDropdownToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    cvDropdown.classList.toggle('open');
  });

  document.addEventListener('click', (e) => {
    if (!cvDropdown.contains(e.target)) {
      cvDropdown.classList.remove('open');
    }
  });

  /* ===== Menu burger responsive ===== */
  const burger = document.getElementById('burger');
  const navLinks = document.getElementById('navLinks');

  burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  document.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      burger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  /* ===== Smooth scroll sur tous les liens internes ===== */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ===== Effet Typewriter sur le hero ===== */
  const typewriterEl = document.getElementById('typewriter');
  const phrases = [
    'Développeur Fullstack',
    'Créateur d\'expériences web',
    'Bâtisseur de solutions numériques'
  ];
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeEffect() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      charIndex--;
    } else {
      charIndex++;
    }

    typewriterEl.textContent = currentPhrase.substring(0, charIndex);

    let speed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === currentPhrase.length) {
      speed = 1800;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      speed = 400;
    }

    setTimeout(typeEffect, speed);
  }
  typeEffect();

  /* ===== Fade-in en cascade au scroll (Intersection Observer) ===== */
  const fadeGroups = new Map();
  document.querySelectorAll('.fade-in').forEach((el) => {
    const parent = el.parentElement;
    if (!fadeGroups.has(parent)) fadeGroups.set(parent, []);
    fadeGroups.get(parent).push(el);
  });
  fadeGroups.forEach((els) => {
    els.forEach((el, i) => {
      el.style.setProperty('--d', `${Math.min(i * 0.08, 0.4)}s`);
    });
  });

  const fadeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          fadeObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll('.fade-in').forEach((el) => fadeObserver.observe(el));

  /* ===== Barres de compétences animées au scroll ===== */
  const skillFills = document.querySelectorAll('.skill-fill');

  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const fill = entry.target;
          const percent = fill.getAttribute('data-percent');
          fill.style.width = `${percent}%`;
          skillObserver.unobserve(fill);
        }
      });
    },
    { threshold: 0.4 }
  );

  skillFills.forEach((fill) => skillObserver.observe(fill));

  /* ===== Compteurs animés (stats "À propos") ===== */
  const counters = document.querySelectorAll('.about-stat-number[data-count]');

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count'), 10);
    if (prefersReducedMotion) {
      el.textContent = `${target}+`;
      return;
    }
    const duration = 1200;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${Math.round(eased * target)}${progress >= 1 ? '+' : ''}`;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.6 }
  );
  counters.forEach((el) => counterObserver.observe(el));

  /* ===== Formulaire de contact ===== */
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const formSubmit = document.getElementById('formSubmit');

  const fields = {
    name: {
      el: document.getElementById('name'),
      validate: (v) => v.trim().length >= 2
    },
    email: {
      el: document.getElementById('email'),
      validate: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
    },
    message: {
      el: document.getElementById('message'),
      validate: (v) => v.trim().length >= 10
    }
  };

  Object.entries(fields).forEach(([name, field]) => {
    field.el.addEventListener('input', () => {
      const group = field.el.closest('.form-group');
      if (field.validate(field.el.value)) {
        group.classList.remove('error');
      }
    });
  });

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;
    Object.entries(fields).forEach(([name, field]) => {
      const group = field.el.closest('.form-group');
      if (!field.validate(field.el.value)) {
        group.classList.add('error');
        isValid = false;
      } else {
        group.classList.remove('error');
      }
    });

    if (!isValid) {
      formStatus.textContent = 'Merci de corriger les champs indiqués ci-dessus.';
      formStatus.classList.add('error');
      return;
    }

    formStatus.classList.remove('error');
    formSubmit.classList.add('is-loading');
    formSubmit.querySelector('.btn-label').textContent = 'Envoi en cours…';

    const name = fields.name.el.value.trim();
    const email = fields.email.el.value.trim();
    const message = fields.message.el.value.trim();

    const subject = encodeURIComponent(`Message de ${name} via le portfolio`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);

    setTimeout(() => {
      window.location.href = `mailto:aalphaoumar91@gmail.com?subject=${subject}&body=${body}`;
      formStatus.textContent = 'Merci ! Votre client mail va s\'ouvrir pour envoyer le message.';
      formSubmit.classList.remove('is-loading');
      formSubmit.querySelector('.btn-label').textContent = 'Envoyer le message';
      contactForm.reset();
    }, 600);
  });

  /* ===== Spotlight souris sur le hero ===== */
  const hero = document.getElementById('home');
  if (hero && !prefersReducedMotion) {
    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      hero.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      hero.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  }

  /* ===== Boutons magnétiques ===== */
  if (!prefersReducedMotion) {
    document.querySelectorAll('.btn-primary').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.12}px, ${y * 0.3 - 3}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* ===== Fond animé "particles" en hero ===== */
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let animationId;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createParticles() {
    const count = Math.min(70, Math.floor((canvas.width * canvas.height) / 20000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 1.8 + 0.6,
      speedX: (Math.random() - 0.5) * 0.3,
      speedY: (Math.random() - 0.5) * 0.3
    }));
  }

  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, i) => {
      p.x += p.speedX;
      p.y += p.speedY;

      if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
      if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(100, 255, 218, 0.55)';
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dist = Math.hypot(p.x - q.x, p.y - q.y);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(100, 255, 218, ${0.1 * (1 - dist / 120)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    });

    // On limite l'animation à la hauteur de la section hero.
    if (window.scrollY < window.innerHeight) {
      animationId = requestAnimationFrame(drawParticles);
    } else {
      canvas.style.opacity = 0;
    }
  }

  window.addEventListener('scroll', () => {
    if (window.scrollY < window.innerHeight && canvas.style.opacity === '0') {
      canvas.style.opacity = 1;
      cancelAnimationFrame(animationId);
      drawParticles();
    }
  });

  window.addEventListener('resize', () => {
    resizeCanvas();
    createParticles();
  });

  if (!prefersReducedMotion) {
    resizeCanvas();
    createParticles();
    drawParticles();
  } else {
    canvas.style.display = 'none';
  }

});
