/**
 * ==========================================================================
 * MAZIN MUHAMMED KHALID - PORTFOLIO INTERACTIVITY & LOGIC
 * High-performance, modular scripts for theme switching, terminal CLI,
 * animations, project case studies, and responsive interactions.
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMobileNav();
  initNavbarScroll();
  initTyped();
  initHeroSwitcher();
  initTerminal();
  initParticles();
  initTilt();
  initScrollReveal();
  initProjectFilters();
  initSkillTabs();
  initCaseStudyModal();
  initContactForm();
  initCopyButtons();
  initScrollTop();
});

/* ==========================================================================
   1. THEME SWITCHING (DARK / LIGHT) WITH LOCALSTORAGE PERSISTENCE
   ========================================================================== */
function initTheme() {
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const htmlEl = document.documentElement;

  // Retrieve saved preference or system preference (default dark)
  const savedTheme = localStorage.getItem('mazin-portfolio-theme') || 'dark';
  htmlEl.setAttribute('data-theme', savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = htmlEl.getAttribute('data-theme');
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';
      htmlEl.setAttribute('data-theme', newTheme);
      localStorage.setItem('mazin-portfolio-theme', newTheme);

      // Re-trigger particles color adjust if needed
      updateParticlesColor(newTheme);
    });
  }
}

/* ==========================================================================
   2. MOBILE NAVIGATION DRAWER
   ========================================================================== */
function initMobileNav() {
  const mobileToggleBtn = document.getElementById('mobile-toggle-btn');
  const navLinks = document.getElementById('nav-links');

  if (mobileToggleBtn && navLinks) {
    mobileToggleBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      const icon = mobileToggleBtn.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
      }
    });

    // Close when clicking nav links
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = mobileToggleBtn.querySelector('i');
        if (icon) {
          icon.classList.add('fa-bars');
          icon.classList.remove('fa-times');
        }
      });
    });
  }
}

/* ==========================================================================
   3. NAVBAR SCROLL SPY & COMPACT TRANSITION
   ========================================================================== */
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Header compact mode on scroll
    if (navbar) {
      if (scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }

    // ScrollSpy active link highlight
    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 140;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   4. TYPED.JS CONFIGURATION
   ========================================================================== */
function initTyped() {
  if (typeof Typed !== 'undefined' && document.querySelector('.typed-text')) {
    new Typed('.typed-text', {
      strings: [
        'Computer Science Student',
        'AI & ML Developer',
        'Full-Stack Developer',
        'National Athlete',
        'Software Architect'
      ],
      typeSpeed: 60,
      backSpeed: 40,
      backDelay: 1800,
      startDelay: 400,
      loop: true,
      showCursor: true,
      cursorChar: '_'
    });
  }
}

/* ==========================================================================
   5. HERO VISUAL SWITCHER (PHOTO SHOWCASE VS TERMINAL CLI)
   ========================================================================== */
function initHeroSwitcher() {
  const switchBtns = document.querySelectorAll('.view-switch-btn');
  const photoView = document.getElementById('hero-photo-view');
  const terminalView = document.getElementById('hero-terminal-view');

  if (switchBtns.length && photoView && terminalView) {
    switchBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        switchBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const target = btn.getAttribute('data-target');
        if (target === 'terminal') {
          photoView.style.display = 'none';
          terminalView.style.display = 'flex';
          const termInput = document.getElementById('terminal-input');
          if (termInput) {
            setTimeout(() => termInput.focus(), 60);
          }
        } else {
          terminalView.style.display = 'none';
          photoView.style.display = '';
        }
      });
    });

    // Window controls for terminal
    const closeBtn = terminalView.querySelector('.terminal-btn-dot.close');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        const photoBtn = document.querySelector('.view-switch-btn[data-target="photo"]');
        if (photoBtn) photoBtn.click();
      });
    }

    const minBtn = terminalView.querySelector('.terminal-btn-dot.minimize');
    if (minBtn) {
      minBtn.addEventListener('click', () => {
        const history = document.getElementById('terminal-history');
        if (history) history.innerHTML = '';
      });
    }

    const maxBtn = terminalView.querySelector('.terminal-btn-dot.maximize');
    if (maxBtn) {
      maxBtn.addEventListener('click', () => {
        terminalView.classList.toggle('maximized');
      });
    }
  }
}

/* ==========================================================================
   6. INTERACTIVE AI DEVELOPER TERMINAL CLI
   ========================================================================== */
function initTerminal() {
  const terminalWindow = document.getElementById('hero-terminal-view') || document.getElementById('terminal-window');
  const terminalBody = document.getElementById('terminal-body');
  const terminalHistory = document.getElementById('terminal-history');
  const terminalInput = document.getElementById('terminal-input');

  if (!terminalWindow || !terminalInput || !terminalHistory) return;

  // Command history buffer for ArrowUp/ArrowDown navigation
  const cmdHistory = [];
  let historyIdx = -1;

  // Click anywhere in terminal window to focus input (and handle clickable directives)
  terminalWindow.addEventListener('click', (e) => {
    const clickable = e.target.closest('.term-clickable');
    if (clickable) {
      const cmd = clickable.getAttribute('data-cmd');
      if (cmd) {
        terminalInput.value = '';
        handleTerminalCommand(cmd);
        terminalInput.focus();
        return;
      }
    }
    if (e.target.tagName !== 'A' && !e.target.classList.contains('terminal-btn-dot')) {
      terminalInput.focus();
    }
  });

  // Handle keyboard inputs
  terminalInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const command = terminalInput.value.trim();
      terminalInput.value = '';
      historyIdx = -1;
      if (command) {
        cmdHistory.unshift(command);
        handleTerminalCommand(command);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length && historyIdx < cmdHistory.length - 1) {
        historyIdx++;
        terminalInput.value = cmdHistory[historyIdx];
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx > 0) {
        historyIdx--;
        terminalInput.value = cmdHistory[historyIdx];
      } else if (historyIdx === 0) {
        historyIdx = -1;
        terminalInput.value = '';
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const current = terminalInput.value.toLowerCase().trim();
      if (current) {
        const available = [
          'help', 'about', 'skills', 'projects', 'achievements',
          'football', 'education', 'contact', 'socials', 'theme',
          'clear', 'date', 'whoami', 'ls', 'exit', 'github', 'linkedin'
        ];
        const match = available.find(c => c.startsWith(current));
        if (match) {
          terminalInput.value = match;
        }
      }
    }
  });

  function handleTerminalCommand(cmd) {
    // Append user input line to history
    const userLine = document.createElement('div');
    userLine.className = 'terminal-line';
    userLine.innerHTML = `<span class="terminal-prompt">mazin@dev:~$</span> <span class="terminal-user-cmd">${escapeHtml(cmd)}</span>`;
    terminalHistory.appendChild(userLine);

    const parsed = cmd.toLowerCase().trim();
    let response = '';

    // Handle interactive terminal commands
    if (parsed === 'exit' || parsed === 'quit' || parsed === 'close') {
      const photoBtn = document.querySelector('.view-switch-btn[data-target="photo"]');
      if (photoBtn) photoBtn.click();
      return;
    }

    if (parsed === 'clear' || parsed === 'cls') {
      terminalHistory.innerHTML = '';
      return;
    }

    if (parsed === 'theme') {
      const html = document.documentElement;
      const nextTheme = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      html.setAttribute('data-theme', nextTheme);
      localStorage.setItem('mazin-portfolio-theme', nextTheme);
      response = `Theme toggled to <span style="color: #34d399; font-weight: 700;">${nextTheme.toUpperCase()}</span> mode.`;
    } else if (parsed === 'help') {
      response = `
<div style="color: #60a5fa; font-weight: 700; margin-bottom: 6px;">⚡ AVAILABLE COMMANDS (Click or type to run):</div>
  • <span class="term-clickable" data-cmd="about">about</span>        - Background, training & university
  • <span class="term-clickable" data-cmd="skills">skills</span>       - Languages, backend, web & databases
  • <span class="term-clickable" data-cmd="projects">projects</span>     - Personal AI Finance Advisor, Trading AI Agent
  • <span class="term-clickable" data-cmd="achievements">achievements</span> - National level football tournament career
  • <span class="term-clickable" data-cmd="education">education</span>    - ADYPU & NIAT academic timeline
  • <span class="term-clickable" data-cmd="contact">contact</span>      - Direct contact, phone, email & location
  • <span class="term-clickable" data-cmd="socials">socials</span>      - GitHub & LinkedIn online profile links
  • <span class="term-clickable" data-cmd="theme">theme</span>        - Toggle between dark & light modes
  • <span class="term-clickable" data-cmd="clear">clear</span>        - Flush terminal screen buffer
  • <span class="term-clickable" data-cmd="exit">exit</span>         - Switch back to portrait view
      `;
    } else if (parsed === 'about' || parsed === 'bio') {
      response = `
<span style="color: #60a5fa; font-weight: 700;">MAZIN MUHAMMED KHALID</span>
Computer Science Student & Technology Developer based in Pune, India.
Pursuing Bachelor's degree at Ajeenkya D Y Patil University & advanced training at NxtWave Institute of Advanced Technologies (NIAT). Dedicated to clean code, responsive user interfaces, and applied AI/ML architectures.
      `;
    } else if (parsed === 'skills' || parsed === 'skill') {
      response = `
<div style="color: #60a5fa; font-weight: 700;">TECHNICAL INVENTORY:</div>
  [Languages]   : Python, C++, JavaScript (ES6+)
  [Frontend]    : HTML5, Modern CSS3, Responsive Design
  [Backend/APIs]: Node.js, Express, RESTful APIs
  [Databases]   : SQL, Relational Schema Modeling
      `;
    } else if (parsed === 'projects' || parsed === 'project' || parsed === 'proj') {
      response = `
<div style="color: #60a5fa; font-weight: 700;">FEATURED PROJECTS:</div>
  1. <span style="color: #34d399; font-weight: 600;">Personal AI Finance Advisor</span>
     AI-driven financial management platform for smart budgeting, spending analysis, and predictions.
  2. <span style="color: #34d399; font-weight: 600;">Trading AI Agent</span>
     Intelligent market trend analysis bot with automated insights and ML time-series signals.
<span style="color: #94a3b8; font-size: 0.82rem;">(Explore interactive case studies in the Projects section!)</span>
      `;
    } else if (parsed === 'achievements' || parsed === 'football' || parsed === 'sports') {
      response = `
<span style="color: #f59e0b; font-weight: 700;">🏆 NATIONAL LEVEL FOOTBALL TOURNAMENT PLAYER</span>
Represented Ajeenkya D Y Patil University in national-level football competitions.
Demonstrated discipline, high-pressure execution, endurance, and elite teamwork.
      `;
    } else if (parsed === 'education' || parsed === 'edu') {
      response = `
<div style="color: #60a5fa; font-weight: 700;">ACADEMIC TIMELINE:</div>
  • <span style="color: #34d399;">Ajeenkya D Y Patil University, Pune</span>: Bachelor's Degree in Computer Science
  • <span style="color: #34d399;">NxtWave Institute of Advanced Technologies (NIAT)</span>: Advanced Technical Training in Software Development & AI
      `;
    } else if (parsed === 'contact') {
      response = `
<div style="color: #60a5fa; font-weight: 700;">DIRECT COMMUNICATION:</div>
  • Phone   : +91 9892573217
  • Email   : <a href="mailto:mazinkhalid649@gmail.com" style="color: #60a5fa; text-decoration: underline;">mazinkhalid649@gmail.com</a>
  • Location: Pune, Maharashtra, India
  • Socials : Type <span class="term-clickable" data-cmd="socials">socials</span> for online profiles
      `;
    } else if (parsed === 'socials' || parsed === 'social') {
      response = `
<div style="color: #60a5fa; font-weight: 700;">ONLINE PROFILES:</div>
  • GitHub  : <a href="https://github.com/mazinkhalid649-collab" target="_blank" rel="noopener noreferrer" style="color: #34d399; text-decoration: underline;">github.com/mazinkhalid649-collab</a>
  • LinkedIn: <a href="https://www.linkedin.com/in/mazin-khalid-254861231/" target="_blank" rel="noopener noreferrer" style="color: #34d399; text-decoration: underline;">linkedin.com/in/mazin-khalid-254861231</a>
      `;
    } else if (parsed === 'github') {
      window.open('https://github.com/mazinkhalid649-collab', '_blank');
      response = `Opening GitHub profile: <a href="https://github.com/mazinkhalid649-collab" target="_blank" style="color: #34d399;">github.com/mazinkhalid649-collab</a>`;
    } else if (parsed === 'linkedin') {
      window.open('https://www.linkedin.com/in/mazin-khalid-254861231/', '_blank');
      response = `Opening LinkedIn profile: <a href="https://www.linkedin.com/in/mazin-khalid-254861231/" target="_blank" style="color: #34d399;">linkedin.com/in/mazin-khalid</a>`;
    } else if (parsed === 'whoami') {
      response = `<span style="color: #34d399;">guest@developer-workspace</span> (Visitor on Mazin's Portfolio)`;
    } else if (parsed === 'ls' || parsed === 'dir') {
      response = `
<span style="color: #34d399;">about.md</span>   <span style="color: #60a5fa;">skills.json</span>   <span style="color: #f59e0b;">projects/</span>   <span style="color: #34d399;">achievements.txt</span>   <span style="color: #a78bfa;">education.log</span>   <span style="color: #34d399;">contact.sh</span>
      `;
    } else if (parsed.startsWith('cat ')) {
      const file = parsed.replace('cat ', '').trim();
      if (file.includes('about')) handleTerminalCommand('about');
      else if (file.includes('skill')) handleTerminalCommand('skills');
      else if (file.includes('project')) handleTerminalCommand('projects');
      else if (file.includes('achieve') || file.includes('football')) handleTerminalCommand('achievements');
      else if (file.includes('edu')) handleTerminalCommand('education');
      else if (file.includes('contact')) handleTerminalCommand('contact');
      else {
        response = `cat: ${escapeHtml(file)}: No such file or directory`;
      }
      if (!response) return;
    } else if (parsed === 'date' || parsed === 'time') {
      response = `Current System Time: ${new Date().toLocaleString()}`;
    } else if (parsed === 'sudo' || parsed.startsWith('sudo ')) {
      response = `<span style="color: #ef4444;">Permission denied:</span> User 'guest' is not in the sudoers file. This incident will be reported to Mazin 😄`;
    } else {
      response = `Command not recognized: '<span style="color: #ef4444;">${escapeHtml(cmd)}</span>'. Type '<span class="term-clickable" data-cmd="help">help</span>' for available commands.`;
    }

    const outputLine = document.createElement('div');
    outputLine.className = 'terminal-output';
    outputLine.innerHTML = response;
    terminalHistory.appendChild(outputLine);

    // Auto-scroll to latest output
    terminalBody.scrollTop = terminalBody.scrollHeight;
  }

  function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
}

/* ==========================================================================
   7. PARTICLES BACKGROUND (ELECTRIC BLUE / EMERALD NODES)
   ========================================================================== */
function initParticles() {
  if (typeof particlesJS !== 'undefined' && document.getElementById('particles-js')) {
    particlesJS('particles-js', {
      particles: {
        number: { value: 45, density: { enable: true, value_area: 900 } },
        color: { value: '#3b82f6' },
        shape: { type: 'circle' },
        opacity: { value: 0.25, random: true },
        size: { value: 2.2, random: true },
        line_linked: {
          enable: true,
          distance: 140,
          color: '#3b82f6',
          opacity: 0.14,
          width: 1
        },
        move: {
          enable: true,
          speed: 1.4,
          direction: 'none',
          random: true,
          straight: false,
          out_mode: 'out',
          bounce: false
        }
      },
      interactivity: {
        detect_on: 'canvas',
        events: {
          onhover: { enable: true, mode: 'grab' },
          onclick: { enable: true, mode: 'push' },
          resize: true
        },
        modes: {
          grab: { distance: 140, line_linked: { opacity: 0.3 } },
          push: { particles_nb: 3 }
        }
      },
      retina_detect: true
    });
  }
}

function updateParticlesColor(theme) {
  // Can adapt particle colors if dynamic reloading desired
}

/* ==========================================================================
   8. 3D TILT EFFECT WITH VANILLATILT
   ========================================================================== */
function initTilt() {
  if (typeof VanillaTilt !== 'undefined') {
    VanillaTilt.init(document.querySelectorAll('.tilt-card, .project-card, .skill-card, .achievement-card, .hero-visual-card'), {
      max: 6,
      speed: 400,
      glare: true,
      'max-glare': 0.1,
      scale: 1.01
    });
  }
}

/* ==========================================================================
   9. SCROLLREVEAL ANIMATIONS
   ========================================================================== */
function initScrollReveal() {
  if (typeof ScrollReveal !== 'undefined') {
    const sr = ScrollReveal({
      origin: 'bottom',
      distance: '28px',
      duration: 850,
      delay: 100,
      reset: false
    });

    sr.reveal('.hero-content', { delay: 150, origin: 'left' });
    sr.reveal('.hero-visual', { delay: 250, origin: 'right' });
    sr.reveal('.section-header');
    sr.reveal('.about-visual', { delay: 150, origin: 'left' });
    sr.reveal('.about-content', { delay: 250, origin: 'right' });
    sr.reveal('.skills-category-tabs');
    sr.reveal('.skill-card', { interval: 80 });
    sr.reveal('.projects-filter-wrapper');
    sr.reveal('.project-card', { interval: 120 });
    sr.reveal('.achievement-card', { delay: 150 });
    sr.reveal('.timeline-item', { interval: 150 });
    sr.reveal('.contact-info-panel', { delay: 150, origin: 'left' });
    sr.reveal('.contact-form-panel', { delay: 250, origin: 'right' });
  }
}

/* ==========================================================================
   10. PROJECT FILTERING
   ========================================================================== */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.project-filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter || category.includes(filter)) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 30);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(12px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 250);
        }
      });
    });
  });
}

/* ==========================================================================
   11. SKILLS CATEGORY FILTER TABS
   ========================================================================== */
function initSkillTabs() {
  const tabBtns = document.querySelectorAll('.skill-tab-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.getAttribute('data-category');

      skillCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (category === 'all' || cardCategory === category) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 30);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });
}

/* ==========================================================================
   12. CASE STUDY MODAL
   ========================================================================== */
const caseStudiesData = {
  'finance-ai': {
    title: 'Personal AI Finance Advisor',
    image: 'assets/images/project-finance-ai.jpg',
    tags: ['Python', 'AI/ML', 'Node.js', 'Financial Modeling'],
    body: `
      <p>The <strong>Personal AI Finance Advisor</strong> is an intelligent, automated financial assistant designed to empower users with actionable, data-driven financial insights. It solves the friction of traditional manual budgeting spreadsheets by utilizing modern natural language processing and neural analytics.</p>
      
      <h4>Key Architectural Pillars:</h4>
      <ul>
        <li><strong>Automated Spending Categorization:</strong> Parses transactions and classifies expenditures into intuitive categories with adaptive learning.</li>
        <li><strong>Predictive Budgeting Engine:</strong> Forecasts upcoming monthly recurring expenditures and flags anomalies or subscription spikes before they occur.</li>
        <li><strong>AI Financial Advisory:</strong> Generates tailored optimization suggestions regarding savings targets, debt reduction, and risk-adjusted portfolio allocations.</li>
      </ul>
      
      <h4>Technical Stack:</h4>
      <p>Built with Python for core analytical pipelines and LLM inference, combined with Node.js and modern frontend interfaces for rapid, low-latency financial dashboards.</p>
    `,
    github: '#',
    demo: '#'
  },
  'trading-ai': {
    title: 'Trading AI Agent',
    image: 'assets/images/project-trading-ai.jpg',
    tags: ['Python', 'Machine Learning', 'Time-Series', 'Automated Signals'],
    body: `
      <p>The <strong>Trading AI Agent</strong> is an algorithmic market analysis system designed to monitor continuous price volatility, calculate quantitative indicators, and generate predictive trade signals with automated risk management protocols.</p>
      
      <h4>Core Capabilities:</h4>
      <ul>
        <li><strong>Real-Time Sentiment & Price Ingestion:</strong> Connects to market data feeds to analyze momentum, moving averages (EMA/SMA), and volume surges.</li>
        <li><strong>Machine Learning Signal Scoring:</strong> Evaluates probability metrics across multi-timeframe candle patterns to identify high-probability setups.</li>
        <li><strong>Risk & Execution Guardrails:</strong> Dynamically calculates stop-loss levels, reward-to-risk ratios, and portfolio exposure limits.</li>
      </ul>
      
      <h4>Technical Stack:</h4>
      <p>Engineered with Python, mathematical time-series libraries, machine learning architectures, and REST/WebSocket financial streams.</p>
    `,
    github: '#',
    demo: '#'
  }
};

function initCaseStudyModal() {
  const modal = document.getElementById('case-study-modal');
  const modalOverlay = document.getElementById('modal-overlay');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalImg = document.getElementById('modal-project-img');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body-content');
  const modalGithub = document.getElementById('modal-github-btn');
  const modalDemo = document.getElementById('modal-demo-btn');

  if (!modal) return;

  document.querySelectorAll('.open-case-study-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projectKey = btn.getAttribute('data-project');
      const data = caseStudiesData[projectKey];

      if (data) {
        modalTitle.textContent = data.title;
        modalImg.src = data.image;
        modalImg.alt = data.title;
        modalBody.innerHTML = data.body;

        if (modalGithub) modalGithub.href = data.github;
        if (modalDemo) modalDemo.href = data.demo;

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modalOverlay) modalOverlay.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
}

/* ==========================================================================
   13. CONTACT FORM & DRAFT PERSISTENCE
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const nameInput = document.getElementById('form-name');
  const emailInput = document.getElementById('form-email');
  const messageInput = document.getElementById('form-message');
  const toast = document.getElementById('contact-toast');

  if (!form) return;

  // Restore auto-saved draft
  const draft = JSON.parse(localStorage.getItem('mazin-contact-draft') || '{}');
  if (draft.name && nameInput) nameInput.value = draft.name;
  if (draft.email && emailInput) emailInput.value = draft.email;
  if (draft.message && messageInput) messageInput.value = draft.message;

  // Auto-save on typing
  const saveDraft = () => {
    const data = {
      name: nameInput ? nameInput.value : '',
      email: emailInput ? emailInput.value : '',
      message: messageInput ? messageInput.value : ''
    };
    localStorage.setItem('mazin-contact-draft', JSON.stringify(data));
  };

  [nameInput, emailInput, messageInput].forEach(inp => {
    if (inp) inp.addEventListener('input', saveDraft);
  });

  // Helper to show styled toast notifications
  const showToast = (title, message, isError = false) => {
    if (!toast) return;
    const titleEl = toast.querySelector('.toast-title');
    const msgEl = toast.querySelector('.toast-message');
    const iconEl = toast.querySelector('.toast-icon');

    if (titleEl) titleEl.textContent = title;
    if (msgEl) msgEl.textContent = message;
    if (iconEl) {
      iconEl.className = isError
        ? 'fas fa-exclamation-circle toast-icon'
        : 'fas fa-check-circle toast-icon';
    }

    if (isError) {
      toast.classList.add('toast-error');
    } else {
      toast.classList.remove('toast-error');
    }

    toast.classList.add('show');
    clearTimeout(toast.hideTimeout);
    toast.hideTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 5000);
  };

  // Handle submit with Web3Forms API
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    // Check if access_key is still the placeholder
    const accessKeyInput = form.querySelector('input[name="access_key"]');
    if (!accessKeyInput || accessKeyInput.value === 'YOUR_ACCESS_KEY_HERE' || !accessKeyInput.value.trim()) {
      showToast(
        'Access Key Required',
        'Please replace YOUR_ACCESS_KEY_HERE with your key from web3forms.com in index.html.',
        true
      );
      return;
    }

    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;

    try {
      const formData = new FormData(form);
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });

      const result = await response.json();

      if (response.status === 200 && result.success) {
        // Clear form & draft
        form.reset();
        localStorage.removeItem('mazin-contact-draft');

        showToast(
          'Message Sent Successfully!',
          "Thank you for reaching out. I'll get back to you promptly!",
          false
        );
      } else {
        showToast(
          'Submission Failed',
          result.message || 'Something went wrong. Please try again.',
          true
        );
      }
    } catch (error) {
      showToast(
        'Network Error',
        'Could not reach the server. Please check your internet connection.',
        true
      );
    } finally {
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
    }
  });
}

/* ==========================================================================
   14. COPY TO CLIPBOARD MICRO-INTERACTIONS
   ========================================================================== */
function initCopyButtons() {
  const copyButtons = document.querySelectorAll('.copy-btn');

  copyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.getAttribute('data-copy');
      if (textToCopy) {
        navigator.clipboard.writeText(textToCopy).then(() => {
          const originalHtml = btn.innerHTML;
          btn.innerHTML = '<i class="fas fa-check"></i> Copied!';
          btn.style.background = 'var(--accent)';
          btn.style.color = '#ffffff';

          setTimeout(() => {
            btn.innerHTML = originalHtml;
            btn.style.background = '';
            btn.style.color = '';
          }, 2000);
        });
      }
    });
  });
}

/* ==========================================================================
   15. SCROLL TO TOP FLOATING BUTTON
   ========================================================================== */
function initScrollTop() {
  const scrollTopBtn = document.getElementById('scroll-top-btn');
  if (!scrollTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 350) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}
