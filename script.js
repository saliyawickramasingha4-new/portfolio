/* ===================================================
   SALIYA JAYAMPATHI — PORTFOLIO JAVASCRIPT
   Interactive Behaviors, Dynamic Hydration & Animations
   =================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ===================================================
  // 0. DYNAMIC CONTENT HYDRATION (FROM ADMIN PORTAL)
  // ===================================================
  function hydratePortfolioFromData() {
    const dataStr = localStorage.getItem('saliya_portfolio_data');
    if (!dataStr) return;

    try {
      const data = JSON.parse(dataStr);

      // A. Profile & Hero
      if (data.profile) {
        const p = data.profile;
        // Site Name
        document.querySelectorAll('.sitename').forEach(el => el.textContent = p.name || 'Saliya Jayampathi');
        document.querySelectorAll('.highlight-name').forEach(el => el.textContent = p.name || 'Saliya Jayampathi');
        document.querySelectorAll('.role-tag').forEach(el => el.textContent = p.roleSubtitle || 'Data Science & AI');

        // Typed Items attribute
        const typedEl = document.getElementById('typedElement');
        if (typedEl && p.typedItems) {
          typedEl.setAttribute('data-typed-items', p.typedItems);
        }

        // Hero Lead & About Intro
        const heroLead = document.querySelector('.hero-lead');
        if (heroLead && p.heroLead) heroLead.innerHTML = p.heroLead;

        const aboutIntroBox = document.querySelector('.about-intro p');
        if (aboutIntroBox && p.aboutIntro) {
          const paragraphs = p.aboutIntro.split('\n\n');
          const introContainer = document.querySelector('.about-intro');
          if (introContainer) {
            let html = `<h3>Hi, I'm Saliya — Data Science Undergraduate</h3>`;
            paragraphs.forEach(para => {
              if (para.trim()) html += `<p>${para.trim()}</p>`;
            });
            introContainer.innerHTML = html;
          }
        }

        // Profile Image
        if (p.imagePath) {
          document.querySelectorAll('.profile-img img, .hero-main-image, .profile-about-img').forEach(img => {
            img.src = p.imagePath;
          });
        }
      }

      // B. Timeline
      if (data.timeline && data.timeline.length > 0) {
        const timelineContainer = document.querySelector('.education-timeline .timeline');
        if (timelineContainer) {
          timelineContainer.innerHTML = data.timeline.map(item => `
            <div class="timeline-item">
              <div class="timeline-marker"></div>
              <div class="timeline-content">
                <span class="timeline-date">${item.date}</span>
                <h4>${item.title}</h4>
                <p class="institution">${item.institution}</p>
                <p class="timeline-desc">${item.desc}</p>
              </div>
            </div>
          `).join('');
        }
      }

      // C. Certifications
      if (data.certifications && data.certifications.length > 0) {
        const certsGrid = document.querySelector('.certifications-grid');
        if (certsGrid) {
          certsGrid.innerHTML = data.certifications.map(c => `
            <div class="cert-card">
              <div class="cert-icon-wrapper">
                <i class="bi bi-patch-check-fill"></i>
              </div>
              <div class="cert-info">
                <span class="cert-tag">${c.tag}</span>
                <h3>${c.title}</h3>
                <p class="cert-issuer">${c.issuer}</p>
                <p class="cert-desc">${c.desc}</p>
              </div>
            </div>
          `).join('');
        }
      }

      // D. Projects
      if (data.projects && data.projects.length > 0) {
        const projectsGrid = document.getElementById('projectsGrid');
        if (projectsGrid) {
          const categoryGradientMap = {
            ml: 'ml-gradient',
            iot: 'iot-gradient',
            robotics: 'robotics-gradient',
            data: 'data-gradient'
          };

          const categoryIconMap = {
            ml: 'bi-heart-pulse-fill',
            iot: 'bi-house-gear-fill',
            robotics: 'bi-robot',
            data: 'bi-graph-up'
          };

          projectsGrid.innerHTML = data.projects.map(proj => {
            const gradClass = categoryGradientMap[proj.category] || 'ml-gradient';
            const iconClass = categoryIconMap[proj.category] || 'bi-code-square';
            const techPills = proj.tech ? proj.tech.map(t => `<span>${t}</span>`).join('') : '';

            return `
              <div class="project-card" data-category="${proj.category}">
                <div class="project-img-wrapper">
                  <div class="project-img-box ${gradClass}">
                    <i class="bi ${iconClass}"></i>
                  </div>
                  <div class="project-hover-overlay">
                    <a href="${proj.githubUrl || 'https://github.com'}" target="_blank" rel="noopener" class="icon-link" aria-label="GitHub Repository"><i class="bi bi-github"></i></a>
                    <a href="${proj.liveUrl || '#projects'}" class="icon-link" aria-label="Project Details"><i class="bi bi-box-arrow-up-right"></i></a>
                  </div>
                </div>
                <div class="project-body">
                  <div class="project-category-tag ${proj.category}-tag">${proj.categoryLabel || proj.category}</div>
                  <h3 class="project-title">${proj.title}</h3>
                  <p class="project-desc">${proj.desc}</p>
                  <div class="project-tech-pills">
                    ${techPills}
                  </div>
                </div>
              </div>
            `;
          }).join('');
        }
      }

      // E. Contact Details
      if (data.contact) {
        const c = data.contact;
        const infoCards = document.querySelectorAll('.contact-cards-list .info-card');
        if (infoCards.length >= 3) {
          const emailLink = infoCards[0].querySelector('a');
          if (emailLink && c.email) {
            emailLink.href = `mailto:${c.email}`;
            emailLink.textContent = c.email;
          }
          const locPara = infoCards[1].querySelector('p');
          if (locPara && c.location) locPara.textContent = c.location;
          const uniPara = infoCards[2].querySelector('p');
          if (uniPara && c.university) uniPara.textContent = c.university;
        }

        // Social Links updates
        document.querySelectorAll('a[aria-label="LinkedIn"]').forEach(a => a.href = c.linkedIn || 'https://linkedin.com');
        document.querySelectorAll('a[aria-label="GitHub"]').forEach(a => a.href = c.gitHub || 'https://github.com');
        document.querySelectorAll('a[aria-label="Kaggle"]').forEach(a => a.href = c.kaggle || 'https://kaggle.com');
        document.querySelectorAll('a[aria-label="HuggingFace"]').forEach(a => a.href = c.huggingFace || 'https://huggingface.co');
      }

    } catch (e) {
      console.error("Error hydrating portfolio data", e);
    }
  }

  // Execute hydration
  hydratePortfolioFromData();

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
