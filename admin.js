/* ===================================================
   PORTFOLIO ADMIN PORTAL JAVASCRIPT
   Authentication, CRUD operations & State Management
   =================================================== */

// Default Portfolio Data Structure
const defaultPortfolioData = {
  profile: {
    name: "Saliya Jayampathi",
    roleSubtitle: "Data Science & AI",
    typedItems: "Data Science Undergraduate, Machine Learning Enthusiast, IoT & Robotics Explorer, Deep Learning Developer",
    heroLead: "Data Science undergraduate at Sabaragamuwa University of Sri Lanka. Dedicated to transforming data into intelligence through Machine Learning, IoT sensor networks, and autonomous robotics.",
    aboutIntro: "I am an undergraduate student in the Department of Data Science, Faculty of Computing, Sabaragamuwa University of Sri Lanka. My passion revolves around Artificial Intelligence, Machine Learning, Deep Learning, Internet of Things (IoT), and Robotics.\n\nI specialize in processing complex data, building predictive models, and connecting embedded hardware with intelligent cloud services to create end-to-end autonomous solutions.",
    imagePath: "assets/profile.png"
  },

  timeline: [
    {
      id: "t1",
      date: "2023 - Present",
      title: "BSc. (Hons) in Data Science",
      institution: "Sabaragamuwa University of Sri Lanka (Faculty of Computing)",
      desc: "Specializing in Machine Learning, Statistical Analysis, Data Engineering, and IoT Systems."
    },
    {
      id: "t2",
      date: "2024 - Present",
      title: "AI & Machine Learning Research Projects",
      institution: "Applied Data Science & Deep Learning",
      desc: "Building predictive health algorithms, computer vision classifiers, and NLP transformers using Python, PyTorch, and TensorFlow."
    },
    {
      id: "t3",
      date: "2024 - Present",
      title: "IoT & Robotics Developer",
      institution: "Embedded Systems & Smart Devices",
      desc: "Designing smart environment monitoring networks and autonomous robotics using ESP32, Arduino, Raspberry Pi, and PID controllers."
    },
    {
      id: "t4",
      date: "2025 - Present",
      title: "Specialized AI & Data Certifications",
      institution: "Global E-Learning & Tech Institutes",
      desc: "Certifications in Deep Learning, Computer Vision, SQL Data Science, and Machine Learning pipelines."
    }
  ],

  skills: [
    { id: "s1", category: "Programming Languages", name: "Python", icon: "devicon-python-plain colored" },
    { id: "s2", category: "Programming Languages", name: "C++", icon: "devicon-cplusplus-plain colored" },
    { id: "s3", category: "Programming Languages", name: "R", icon: "devicon-r-plain colored" },
    { id: "s4", category: "Programming Languages", name: "JavaScript", icon: "devicon-javascript-plain colored" },
    { id: "s5", category: "Programming Languages", name: "HTML5 & CSS3", icon: "devicon-html5-plain colored" },
    { id: "s6", category: "AI & ML Frameworks", name: "TensorFlow", icon: "devicon-tensorflow-original colored" },
    { id: "s7", category: "AI & ML Frameworks", name: "PyTorch", icon: "devicon-pytorch-original colored" },
    { id: "s8", category: "AI & ML Frameworks", name: "Scikit-Learn", icon: "devicon-pandas-original colored" },
    { id: "s9", category: "AI & ML Frameworks", name: "OpenCV", icon: "devicon-opencv-plain colored" },
    { id: "s10", category: "Data Science & Analytics", name: "Pandas", icon: "devicon-pandas-original colored" },
    { id: "s11", category: "Data Science & Analytics", name: "NumPy", icon: "devicon-numpy-original colored" },
    { id: "s12", category: "Data Science & Analytics", name: "MySQL / SQL", icon: "devicon-mysql-plain colored" },
    { id: "s13", category: "IoT & Hardware", name: "Arduino", icon: "devicon-arduino-plain colored" },
    { id: "s14", category: "IoT & Hardware", name: "Raspberry Pi", icon: "devicon-raspberrypi-line colored" },
    { id: "s15", category: "IoT & Hardware", name: "ESP32", icon: "bi bi-microchip" }
  ],

  certifications: [
    {
      id: "c1",
      tag: "Machine Learning",
      title: "Deep Learning & Neural Networks",
      issuer: "Coursera / DeepLearning.AI",
      desc: "Mastered foundational concepts of deep neural networks, hyperparameter tuning, regularization, and optimization algorithms."
    },
    {
      id: "c2",
      tag: "Data Science",
      title: "Python for Data Science & AI",
      issuer: "IBM / Cognitive Class",
      desc: "Comprehensive training in Python syntax, NumPy array manipulation, Pandas dataframes, and data visualization libraries."
    },
    {
      id: "c3",
      tag: "IoT & Embedded",
      title: "Internet of Things & Microcontrollers",
      issuer: "University Workshop & Online Academy",
      desc: "Designing embedded sensor circuits, microcontrollers programming with ESP32/Arduino, and cloud data logging."
    },
    {
      id: "c4",
      tag: "Data Engineering",
      title: "SQL Databases & Data Warehousing",
      issuer: "Database Specialization Course",
      desc: "Relational database design, relational algebra, SQL querying, indexing, data cleaning, and dataset transformation."
    }
  ],

  projects: [
    {
      id: "p1",
      category: "ml",
      categoryLabel: "Machine Learning",
      title: "Disease Risk Prediction Model",
      desc: "A Machine Learning system trained on health metrics datasets to predict patient risk profiles using ensemble Random Forests & XGBoost classifiers.",
      tech: ["Python", "Scikit-learn", "Pandas", "Flask"],
      githubUrl: "https://github.com",
      liveUrl: "#projects"
    },
    {
      id: "p2",
      category: "iot",
      categoryLabel: "IoT",
      title: "Smart Environmental Monitor",
      desc: "Real-time room temperature, humidity, and gas detection system powered by ESP32 microcontrollers streaming live telemetry to Firebase.",
      tech: ["ESP32", "C++", "Firebase", "MQTT"],
      githubUrl: "https://github.com",
      liveUrl: "#projects"
    },
    {
      id: "p3",
      category: "robotics",
      categoryLabel: "Robotics",
      title: "Autonomous PID Line Follower",
      desc: "A micro-robotic vehicle engineered with high-precision IR sensor arrays and tuned Proportional-Integral-Derivative (PID) algorithm for smooth navigation.",
      tech: ["Arduino", "C++", "PID Algorithm", "Robotics"],
      githubUrl: "https://github.com",
      liveUrl: "#projects"
    },
    {
      id: "p4",
      category: "data",
      categoryLabel: "Data Science",
      title: "Sri Lanka Agricultural Analytics",
      desc: "Statistical analytics dashboard investigating crop yield fluctuations against rainfall, soil nutrient levels, and seasonal climate shifts.",
      tech: ["Python", "Pandas", "Matplotlib", "Power BI"],
      githubUrl: "https://github.com",
      liveUrl: "#projects"
    },
    {
      id: "p5",
      category: "ml",
      categoryLabel: "Computer Vision",
      title: "Real-Time Object Detection",
      desc: "Computer vision application utilizing YOLO deep learning network to identify and track objects in live video stream feeds with bounding boxes.",
      tech: ["OpenCV", "YOLO", "PyTorch", "Python"],
      githubUrl: "https://github.com",
      liveUrl: "#projects"
    },
    {
      id: "p6",
      category: "iot",
      categoryLabel: "IoT & AI",
      title: "Smart Irrigation Controller",
      desc: "Automated water management system using soil moisture sensors and predictive weather forecasting data to reduce agricultural water waste.",
      tech: ["Raspberry Pi", "Python", "IoT Sensors", "ML"],
      githubUrl: "https://github.com",
      liveUrl: "#projects"
    }
  ],

  contact: {
    email: "saliyabandara800@gmail.com",
    location: "Sabaragamuwa, Sri Lanka",
    university: "Sabaragamuwa University of Sri Lanka",
    linkedIn: "https://linkedin.com",
    gitHub: "https://github.com",
    kaggle: "https://kaggle.com",
    huggingFace: "https://huggingface.co"
  }
};

document.addEventListener('DOMContentLoaded', () => {

  // ===================================================
  // 1. DATA STATE MANAGEMENT
  // ===================================================
  function getPortfolioData() {
    const dataStr = localStorage.getItem('saliya_portfolio_data');
    if (dataStr) {
      try {
        return JSON.parse(dataStr);
      } catch (e) {
        console.error("Error parsing portfolio data", e);
      }
    }
    // Initialize default if absent
    localStorage.setItem('saliya_portfolio_data', JSON.stringify(defaultPortfolioData));
    return defaultPortfolioData;
  }

  function savePortfolioData(data) {
    localStorage.setItem('saliya_portfolio_data', JSON.stringify(data));
    showToast('Changes saved successfully!');
  }

  // Toast Notification
  function showToast(msg) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toastMsg');
    if (toast && toastMsg) {
      toastMsg.textContent = msg;
      toast.classList.remove('hidden');
      setTimeout(() => {
        toast.classList.add('hidden');
      }, 3000);
    }
  }

  // ===================================================
  // 2. AUTHENTICATION & LOGIN
  // ===================================================
  const loginSection = document.getElementById('loginSection');
  const dashboardSection = document.getElementById('dashboardSection');
  const loginForm = document.getElementById('loginForm');
  const loginError = document.getElementById('loginError');
  const togglePasswordBtn = document.getElementById('togglePasswordBtn');
  const adminPassword = document.getElementById('adminPassword');
  const pwdEyeIcon = document.getElementById('pwdEyeIcon');
  const logoutBtn = document.getElementById('logoutBtn');
  const changePassBtn = document.getElementById('changePassBtn');

  // Stored password check
  function getAdminPassword() {
    return localStorage.getItem('saliya_admin_password') || 'saliya2026#pass';
  }

  function checkAuth() {
    const isAuth = sessionStorage.getItem('saliya_admin_auth') === 'true';
    if (isAuth) {
      if (loginSection) loginSection.classList.add('hidden');
      if (dashboardSection) dashboardSection.classList.remove('hidden');
      loadAllAdminForms();
    } else {
      if (loginSection) loginSection.classList.remove('hidden');
      if (dashboardSection) dashboardSection.classList.add('hidden');
    }
  }

  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const user = document.getElementById('adminUsername').value.trim();
      const pass = document.getElementById('adminPassword').value.trim();

      const validPass = getAdminPassword();
      if ((user === 'admin' || user === 'saliya') && pass === validPass) {
        sessionStorage.setItem('saliya_admin_auth', 'true');
        if (loginError) loginError.classList.remove('active');
        checkAuth();
      } else {
        if (loginError) loginError.classList.add('active');
      }
    });
  }

  if (togglePasswordBtn && adminPassword) {
    togglePasswordBtn.addEventListener('click', () => {
      const type = adminPassword.getAttribute('type') === 'password' ? 'text' : 'password';
      adminPassword.setAttribute('type', type);
      if (pwdEyeIcon) {
        pwdEyeIcon.className = type === 'password' ? 'bi bi-eye-slash-fill' : 'bi bi-eye-fill';
      }
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      sessionStorage.removeItem('saliya_admin_auth');
      checkAuth();
    });
  }

  if (changePassBtn) {
    changePassBtn.addEventListener('click', () => {
      openModal('Change Password', `
        <form id="changePassForm" class="admin-form">
          <div class="form-group">
            <label>Current Password</label>
            <input type="password" id="currPass" required>
          </div>
          <div class="form-group">
            <label>New Password</label>
            <input type="password" id="newPass" required>
          </div>
          <button type="submit" class="btn btn-primary" style="width: 100%;">Update Password</button>
        </form>
      `);

      document.getElementById('changePassForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const curr = document.getElementById('currPass').value.trim();
        const next = document.getElementById('newPass').value.trim();

        if (curr === getAdminPassword()) {
          localStorage.setItem('saliya_admin_password', next);
          closeModal();
          showToast('Password updated successfully!');
        } else {
          alert('Current password does not match!');
        }
      });
    });
  }

  // Initial Auth Check
  checkAuth();

  // ===================================================
  // 3. TAB NAVIGATION
  // ===================================================
  const navTabs = document.querySelectorAll('.nav-tab');
  const tabPanels = document.querySelectorAll('.tab-panel');

  navTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      navTabs.forEach(t => t.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));

      tab.classList.add('active');
      const targetId = tab.getAttribute('data-tab');
      const targetPanel = document.getElementById(targetId);
      if (targetPanel) targetPanel.classList.add('active');
    });
  });

  // ===================================================
  // 4. LOAD & SAVE FORMS
  // ===================================================

  function loadAllAdminForms() {
    const data = getPortfolioData();

    // 1. Profile Form
    if (data.profile) {
      document.getElementById('profName').value = data.profile.name || '';
      document.getElementById('profRole').value = data.profile.roleSubtitle || '';
      document.getElementById('profTypedItems').value = data.profile.typedItems || '';
      document.getElementById('profLead').value = data.profile.heroLead || '';
      document.getElementById('profAboutIntro').value = data.profile.aboutIntro || '';
      document.getElementById('profImage').value = data.profile.imagePath || '';
    }

    // 2. Timeline Table
    renderTimelineTable(data.timeline || []);

    // 3. Skills Table
    renderSkillsTable(data.skills || []);

    // 4. Certifications Table
    renderCertsTable(data.certifications || []);

    // 5. Projects Admin Grid
    renderProjectsAdminGrid(data.projects || []);

    // 6. Contact Form
    if (data.contact) {
      document.getElementById('contactEmail').value = data.contact.email || '';
      document.getElementById('contactLocation').value = data.contact.location || '';
      document.getElementById('contactUni').value = data.contact.university || '';
      document.getElementById('socialLinkedIn').value = data.contact.linkedIn || '';
      document.getElementById('socialGitHub').value = data.contact.gitHub || '';
      document.getElementById('socialKaggle').value = data.contact.kaggle || '';
      document.getElementById('socialHuggingFace').value = data.contact.huggingFace || '';
    }
  }

  // Profile Form Save
  const profileForm = document.getElementById('profileForm');
  if (profileForm) {
    profileForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = getPortfolioData();
      data.profile = {
        name: document.getElementById('profName').value.trim(),
        roleSubtitle: document.getElementById('profRole').value.trim(),
        typedItems: document.getElementById('profTypedItems').value.trim(),
        heroLead: document.getElementById('profLead').value.trim(),
        aboutIntro: document.getElementById('profAboutIntro').value.trim(),
        imagePath: document.getElementById('profImage').value.trim()
      };
      savePortfolioData(data);
    });
  }

  // Contact Form Save
  const contactFormAdmin = document.getElementById('contactFormAdmin');
  if (contactFormAdmin) {
    contactFormAdmin.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = getPortfolioData();
      data.contact = {
        email: document.getElementById('contactEmail').value.trim(),
        location: document.getElementById('contactLocation').value.trim(),
        university: document.getElementById('contactUni').value.trim(),
        linkedIn: document.getElementById('socialLinkedIn').value.trim(),
        gitHub: document.getElementById('socialGitHub').value.trim(),
        kaggle: document.getElementById('socialKaggle').value.trim(),
        huggingFace: document.getElementById('socialHuggingFace').value.trim()
      };
      savePortfolioData(data);
    });
  }

  // ===================================================
  // 5. TIMELINE MANAGEMENT (CRUD)
  // ===================================================
  function renderTimelineTable(items) {
    const tbody = document.getElementById('timelineTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';

    items.forEach((item, index) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><strong>${item.date}</strong></td>
        <td>${item.title}</td>
        <td>${item.institution}</td>
        <td>${item.desc}</td>
        <td class="action-btns-cell">
          <button class="btn btn-outline-sm edit-t-btn" data-index="${index}"><i class="bi bi-pencil-fill"></i></button>
          <button class="btn btn-danger-sm del-t-btn" data-index="${index}"><i class="bi bi-trash-fill"></i></button>
        </td>
      `;
      tbody.appendChild(tr);
    });

    // Event listeners
    document.querySelectorAll('.edit-t-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = btn.getAttribute('data-index');
        openTimelineModal(items[idx], idx);
      });
    });

    document.querySelectorAll('.del-t-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = btn.getAttribute('data-index');
        if (confirm("Are you sure you want to delete this timeline item?")) {
          const data = getPortfolioData();
          data.timeline.splice(idx, 1);
          savePortfolioData(data);
          renderTimelineTable(data.timeline);
        }
      });
    });
  }

  const addTimelineBtn = document.getElementById('addTimelineBtn');
  if (addTimelineBtn) {
    addTimelineBtn.addEventListener('click', () => {
      openTimelineModal(null, -1);
    });
  }

  function openTimelineModal(item, index) {
    const isEdit = index >= 0;
    openModal(isEdit ? 'Edit Timeline Entry' : 'Add New Timeline Entry', `
      <form id="timelineModalForm" class="admin-form">
        <div class="form-group">
          <label>Years / Period</label>
          <input type="text" id="tDate" value="${item ? item.date : ''}" placeholder="2024 - Present" required>
        </div>
        <div class="form-group">
          <label>Degree / Role Title</label>
          <input type="text" id="tTitle" value="${item ? item.title : ''}" placeholder="BSc. Data Science" required>
        </div>
        <div class="form-group">
          <label>Institution / Organization</label>
          <input type="text" id="tInst" value="${item ? item.institution : ''}" placeholder="Sabaragamuwa University of Sri Lanka" required>
        </div>
        <div class="form-group">
          <label>Description</label>
          <textarea id="tDesc" rows="3" required>${item ? item.desc : ''}</textarea>
        </div>
        <button type="submit" class="btn btn-primary" style="width: 100%;">${isEdit ? 'Save Changes' : 'Add Entry'}</button>
      </form>
    `);

    document.getElementById('timelineModalForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const data = getPortfolioData();
      const newItem = {
        id: isEdit ? item.id : 't_' + Date.now(),
        date: document.getElementById('tDate').value.trim(),
        title: document.getElementById('tTitle').value.trim(),
        institution: document.getElementById('tInst').value.trim(),
        desc: document.getElementById('tDesc').value.trim()
      };

      if (isEdit) {
        data.timeline[index] = newItem;
      } else {
        data.timeline.push(newItem);
      }

      savePortfolioData(data);
      renderTimelineTable(data.timeline);
      closeModal();
    });
  }

  // ===================================================
  // 6. SKILLS MANAGEMENT (CRUD)
  // ===================================================
  function renderSkillsTable(skills) {
    const tbody = document.getElementById('skillsTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';

    skills.forEach((skill, index) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><span class="cert-tag">${skill.category}</span></td>
        <td><strong>${skill.name}</strong></td>
        <td><code>${skill.icon}</code></td>
        <td class="action-btns-cell">
          <button class="btn btn-danger-sm del-s-btn" data-index="${index}"><i class="bi bi-trash-fill"></i></button>
        </td>
      `;
      tbody.appendChild(tr);
    });

    document.querySelectorAll('.del-s-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = btn.getAttribute('data-index');
        const data = getPortfolioData();
        data.skills.splice(idx, 1);
        savePortfolioData(data);
        renderSkillsTable(data.skills);
      });
    });
  }

  const addSkillBtn = document.getElementById('addSkillBtn');
  if (addSkillBtn) {
    addSkillBtn.addEventListener('click', () => {
      openModal('Add New Skill', `
        <form id="skillModalForm" class="admin-form">
          <div class="form-group">
            <label>Category</label>
            <select id="sCat" required>
              <option value="Programming Languages">Programming Languages</option>
              <option value="AI & ML Frameworks">AI & ML Frameworks</option>
              <option value="Data Science & Analytics">Data Science & Analytics</option>
              <option value="IoT & Hardware">IoT & Hardware</option>
              <option value="Tools & Platforms">Tools & Platforms</option>
            </select>
          </div>
          <div class="form-group">
            <label>Skill Name</label>
            <input type="text" id="sName" placeholder="e.g. PyTorch" required>
          </div>
          <div class="form-group">
            <label>Icon CSS Class (Devicon / Bootstrap Icon)</label>
            <input type="text" id="sIcon" placeholder="devicon-pytorch-original colored" required>
          </div>
          <button type="submit" class="btn btn-primary" style="width: 100%;">Add Skill</button>
        </form>
      `);

      document.getElementById('skillModalForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const data = getPortfolioData();
        data.skills.push({
          id: 's_' + Date.now(),
          category: document.getElementById('sCat').value,
          name: document.getElementById('sName').value.trim(),
          icon: document.getElementById('sIcon').value.trim()
        });
        savePortfolioData(data);
        renderSkillsTable(data.skills);
        closeModal();
      });
    });
  }

  // ===================================================
  // 7. CERTIFICATIONS MANAGEMENT (CRUD)
  // ===================================================
  function renderCertsTable(certs) {
    const tbody = document.getElementById('certsTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';

    certs.forEach((cert, index) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><span class="cert-tag">${cert.tag}</span></td>
        <td><strong>${cert.title}</strong></td>
        <td>${cert.issuer}</td>
        <td>${cert.desc}</td>
        <td class="action-btns-cell">
          <button class="btn btn-danger-sm del-c-btn" data-index="${index}"><i class="bi bi-trash-fill"></i></button>
        </td>
      `;
      tbody.appendChild(tr);
    });

    document.querySelectorAll('.del-c-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = btn.getAttribute('data-index');
        const data = getPortfolioData();
        data.certifications.splice(idx, 1);
        savePortfolioData(data);
        renderCertsTable(data.certifications);
      });
    });
  }

  const addCertBtn = document.getElementById('addCertBtn');
  if (addCertBtn) {
    addCertBtn.addEventListener('click', () => {
      openModal('Add New Certificate', `
        <form id="certModalForm" class="admin-form">
          <div class="form-group">
            <label>Tag / Category</label>
            <input type="text" id="cTag" placeholder="Machine Learning / Data Science" required>
          </div>
          <div class="form-group">
            <label>Certificate Title</label>
            <input type="text" id="cTitle" placeholder="Deep Learning Specialization" required>
          </div>
          <div class="form-group">
            <label>Issuer</label>
            <input type="text" id="cIssuer" placeholder="Coursera / IBM" required>
          </div>
          <div class="form-group">
            <label>Description</label>
            <textarea id="cDesc" rows="3" required></textarea>
          </div>
          <button type="submit" class="btn btn-primary" style="width: 100%;">Add Certificate</button>
        </form>
      `);

      document.getElementById('certModalForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const data = getPortfolioData();
        data.certifications.push({
          id: 'c_' + Date.now(),
          tag: document.getElementById('cTag').value.trim(),
          title: document.getElementById('cTitle').value.trim(),
          issuer: document.getElementById('cIssuer').value.trim(),
          desc: document.getElementById('cDesc').value.trim()
        });
        savePortfolioData(data);
        renderCertsTable(data.certifications);
        closeModal();
      });
    });
  }

  // ===================================================
  // 8. PROJECTS MANAGEMENT (CRUD)
  // ===================================================
  function renderProjectsAdminGrid(projects) {
    const grid = document.getElementById('projectsAdminGrid');
    if (!grid) return;
    grid.innerHTML = '';

    projects.forEach((proj, index) => {
      const card = document.createElement('div');
      card.className = 'project-admin-card';
      card.innerHTML = `
        <span class="cert-tag">${proj.categoryLabel || proj.category}</span>
        <h4>${proj.title}</h4>
        <p>${proj.desc}</p>
        <div class="project-admin-actions">
          <button class="btn btn-outline-sm edit-p-btn" data-index="${index}"><i class="bi bi-pencil-fill"></i> Edit</button>
          <button class="btn btn-danger-sm del-p-btn" data-index="${index}"><i class="bi bi-trash-fill"></i> Delete</button>
        </div>
      `;
      grid.appendChild(card);
    });

    document.querySelectorAll('.edit-p-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = btn.getAttribute('data-index');
        openProjectModal(projects[idx], idx);
      });
    });

    document.querySelectorAll('.del-p-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = btn.getAttribute('data-index');
        if (confirm("Delete this project?")) {
          const data = getPortfolioData();
          data.projects.splice(idx, 1);
          savePortfolioData(data);
          renderProjectsAdminGrid(data.projects);
        }
      });
    });
  }

  const addProjectBtn = document.getElementById('addProjectBtn');
  if (addProjectBtn) {
    addProjectBtn.addEventListener('click', () => {
      openProjectModal(null, -1);
    });
  }

  function openProjectModal(proj, index) {
    const isEdit = index >= 0;
    openModal(isEdit ? 'Edit Project' : 'Add New Project', `
      <form id="projectModalForm" class="admin-form">
        <div class="form-group">
          <label>Filter Category</label>
          <select id="pCat" required>
            <option value="ml" ${proj && proj.category === 'ml' ? 'selected' : ''}>Machine Learning (ml)</option>
            <option value="iot" ${proj && proj.category === 'iot' ? 'selected' : ''}>IoT & Hardware (iot)</option>
            <option value="robotics" ${proj && proj.category === 'robotics' ? 'selected' : ''}>Robotics (robotics)</option>
            <option value="data" ${proj && proj.category === 'data' ? 'selected' : ''}>Data Science (data)</option>
          </select>
        </div>
        <div class="form-group">
          <label>Category Label (Displayed Tag)</label>
          <input type="text" id="pCatLabel" value="${proj ? (proj.categoryLabel || '') : ''}" placeholder="Machine Learning" required>
        </div>
        <div class="form-group">
          <label>Project Title</label>
          <input type="text" id="pTitle" value="${proj ? proj.title : ''}" placeholder="Disease Risk Prediction Model" required>
        </div>
        <div class="form-group">
          <label>Description</label>
          <textarea id="pDesc" rows="3" required>${proj ? proj.desc : ''}</textarea>
        </div>
        <div class="form-group">
          <label>Tech Pills (Comma Separated)</label>
          <input type="text" id="pTech" value="${proj && proj.tech ? proj.tech.join(', ') : ''}" placeholder="Python, TensorFlow, Scikit-learn" required>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>GitHub Repository URL</label>
            <input type="url" id="pGithub" value="${proj ? proj.githubUrl : 'https://github.com'}" required>
          </div>
          <div class="form-group">
            <label>Live Demo URL</label>
            <input type="text" id="pLive" value="${proj ? proj.liveUrl : '#projects'}" required>
          </div>
        </div>
        <button type="submit" class="btn btn-primary" style="width: 100%;">${isEdit ? 'Save Changes' : 'Add Project'}</button>
      </form>
    `);

    document.getElementById('projectModalForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const data = getPortfolioData();
      const techArr = document.getElementById('pTech').value.split(',').map(s => s.trim()).filter(Boolean);

      const newProj = {
        id: isEdit ? proj.id : 'p_' + Date.now(),
        category: document.getElementById('pCat').value,
        categoryLabel: document.getElementById('pCatLabel').value.trim(),
        title: document.getElementById('pTitle').value.trim(),
        desc: document.getElementById('pDesc').value.trim(),
        tech: techArr,
        githubUrl: document.getElementById('pGithub').value.trim(),
        liveUrl: document.getElementById('pLive').value.trim()
      };

      if (isEdit) {
        data.projects[index] = newProj;
      } else {
        data.projects.push(newProj);
      }

      savePortfolioData(data);
      renderProjectsAdminGrid(data.projects);
      closeModal();
    });
  }

  // ===================================================
  // 9. BACKUP & RESTORE
  // ===================================================
  const exportDataBtn = document.getElementById('exportDataBtn');
  const importDataBtn = document.getElementById('importDataBtn');
  const importFileInput = document.getElementById('importFileInput');
  const resetDataBtn = document.getElementById('resetDataBtn');

  if (exportDataBtn) {
    exportDataBtn.addEventListener('click', () => {
      const data = getPortfolioData();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'saliya_portfolio_backup.json';
      a.click();
      URL.revokeObjectURL(url);
      showToast('Backup JSON downloaded successfully!');
    });
  }

  if (importDataBtn && importFileInput) {
    importDataBtn.addEventListener('click', () => importFileInput.click());
    importFileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (evt) => {
        try {
          const imported = JSON.parse(evt.target.result);
          savePortfolioData(imported);
          loadAllAdminForms();
          showToast('Backup restored successfully!');
        } catch (err) {
          alert('Invalid backup JSON file format!');
        }
      };
      reader.readAsText(file);
    });
  }

  if (resetDataBtn) {
    resetDataBtn.addEventListener('click', () => {
      if (confirm("Reset all portfolio content back to initial defaults?")) {
        localStorage.setItem('saliya_portfolio_data', JSON.stringify(defaultPortfolioData));
        loadAllAdminForms();
        showToast('Data reset to default successfully!');
      }
    });
  }

  // ===================================================
  // 10. MODAL UTILITIES
  // ===================================================
  const modalOverlay = document.getElementById('modalOverlay');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const closeModalBtn = document.getElementById('closeModalBtn');

  function openModal(title, contentHtml) {
    if (modalTitle) modalTitle.textContent = title;
    if (modalBody) modalBody.innerHTML = contentHtml;
    if (modalOverlay) modalOverlay.classList.remove('hidden');
  }

  function closeModal() {
    if (modalOverlay) modalOverlay.classList.add('hidden');
  }

  if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

});
