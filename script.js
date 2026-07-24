/* ===================================================
   SALIYA JAYAMPATHI — PORTFOLIO JAVASCRIPT
   Interactive Behaviors & Animations
   =================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ===================================================
  // 1. DARK / LIGHT THEME TOGGLE
  // ===================================================
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('themeIcon');
  const htmlElement = document.documentElement;
  const bodyElement = document.body;

  // Retrieve saved theme or default to 'dark'
  const savedTheme = localStorage.getItem('saliya_portfolio_theme') || 'dark';

  function applyTheme(theme) {
    if (theme === 'light') {
      htmlElement.setAttribute('data-theme', 'light');
      bodyElement.classList.remove('dark-mode');
      bodyElement.classList.add('light-mode');
      if (themeIcon) themeIcon.textContent = '☀️';
    } else {
      htmlElement.setAttribute('data-theme', 'dark');
      bodyElement.classList.remove('light-mode');
      bodyElement.classList.add('dark-mode');
      if (themeIcon) themeIcon.textContent = '🌙';
    }
  }

  // Initial application
  applyTheme(savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = htmlElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(newTheme);
      localStorage.setItem('saliya_portfolio_theme', newTheme);
    });
  }

  // ===================================================
  // 2. MOBILE NAVIGATION DRAWER
  // ===================================================
  const mobileNavToggle = document.getElementById('mobileNavToggle');
  const headerSidebar = document.getElementById('header');
  const navOverlay = document.getElementById('navOverlay');
  const toggleIcon = document.getElementById('toggleIcon');

  function toggleMobileMenu() {
    if (!headerSidebar) return;
    const isActive = headerSidebar.classList.toggle('active');
    if (navOverlay) navOverlay.classList.toggle('active', isActive);
    
    if (toggleIcon) {
      if (isActive) {
        toggleIcon.classList.remove('bi-list');
        toggleIcon.classList.add('bi-x');
      } else {
        toggleIcon.classList.remove('bi-x');
        toggleIcon.classList.add('bi-list');
      }
    }
  }

  if (mobileNavToggle) {
    mobileNavToggle.addEventListener('click', toggleMobileMenu);
  }

  if (navOverlay) {
    navOverlay.addEventListener('click', toggleMobileMenu);
  }

  // Close mobile drawer when clicking a nav link
  const navLinks = document.querySelectorAll('.navmenu .nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 991 && headerSidebar && headerSidebar.classList.contains('active')) {
        toggleMobileMenu();
      }
    });
  });

  // ===================================================
  // 3. TYPED TEXT ANIMATION IN HERO
  // ===================================================
  const typedElement = document.getElementById('typedElement');
  if (typedElement) {
    const rawItems = typedElement.getAttribute('data-typed-items');
    if (rawItems) {
      const items = rawItems.split(',').map(s => s.trim());
      let itemIdx = 0;
      let charIdx = 0;
      let isDeleting = false;
      let typingSpeed = 100;

      function typeLoop() {
        const currentString = items[itemIdx];

        if (isDeleting) {
          typedElement.textContent = currentString.substring(0, charIdx - 1);
          charIdx--;
          typingSpeed = 50;
        } else {
          typedElement.textContent = currentString.substring(0, charIdx + 1);
          charIdx++;
          typingSpeed = 100;
        }

        if (!isDeleting && charIdx === currentString.length) {
          // Finished typing string, pause before deleting
          typingSpeed = 2000;
          isDeleting = true;
        } else if (isDeleting && charIdx === 0) {
          // Finished deleting, move to next item
          isDeleting = false;
          itemIdx = (itemIdx + 1) % items.length;
          typingSpeed = 500;
        }

        setTimeout(typeLoop, typingSpeed);
      }

      typeLoop();
    }
  }

  // ===================================================
  // 4. SCROLLSPY & ACTIVE NAVIGATION LINK
  // ===================================================
  const sections = document.querySelectorAll('section[id]');

  function updateActiveNavOnScroll() {
    const scrollY = window.scrollY;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 150;
      const sectionId = current.getAttribute('id');
      const targetNavLink = document.querySelector(`.navmenu a[href="#${sectionId}"]`);

      if (targetNavLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navLinks.forEach(link => link.classList.remove('active'));
          targetNavLink.classList.add('active');
        }
      }
    });
  }

  window.addEventListener('scroll', updateActiveNavOnScroll);

  // ===================================================
  // 5. PROJECT CATEGORY FILTERING
  // ===================================================
  function initProjectFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        projectCards.forEach(card => {
          const cardCategory = card.getAttribute('data-category');

          if (filterValue === 'all' || filterValue === cardCategory) {
            card.style.display = 'flex';
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'scale(1)';
            }, 50);
          } else {
            card.style.opacity = '0';
            card.style.transform = 'scale(0.9)';
            setTimeout(() => {
              card.style.display = 'none';
            }, 300);
          }
        });
      });
    });
  }

  initProjectFilters();

  // ===================================================
  // 6. CONTACT FORM SUBMISSION SIMULATION
  // ===================================================
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');
  const submitBtn = document.getElementById('submitBtn');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span>Sending...</span> <i class="bi bi-hourglass-split"></i>`;
      }

      setTimeout(() => {
        if (formFeedback) formFeedback.classList.add('active');
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = `<span>Send Message</span> <i class="bi bi-send-fill"></i>`;
        }
        contactForm.reset();

        setTimeout(() => {
          if (formFeedback) formFeedback.classList.remove('active');
        }, 5000);
      }, 1200);
    });
  }

  // ===================================================
  // 7. BACK TO TOP BUTTON
  // ===================================================
  const backToTopBtn = document.getElementById('backToTop');

  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        backToTopBtn.classList.add('active');
      } else {
        backToTopBtn.classList.remove('active');
      }
    });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

});
