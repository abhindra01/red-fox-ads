document.addEventListener('DOMContentLoaded', () => {
  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Cursor ambient glow on desktop
  const cursorGlow = document.querySelector('.cursor-glow');
  if (cursorGlow && window.matchMedia('(hover: hover)').matches) {
    window.addEventListener('pointermove', (e) => {
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
    });
  }

  // Sticky navbar
  const navbar = document.getElementById('navbar');
  const handleScroll = () => {
    if (window.scrollY > 24) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Mobile menu drawer
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  const closeDrawer = () => {
    menuToggle.classList.remove('open');
    mobileDrawer.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileDrawer.setAttribute('aria-hidden', 'true');
  };

  menuToggle?.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.toggle('open');
    menuToggle.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
  });

  document.querySelectorAll('.drawer-link, .drawer-cta').forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });

  // Scroll reveal + KPI counters
  const revealEls = document.querySelectorAll('.reveal');
  const kpiNumbers = document.querySelectorAll('.kpi-number');
  let countersStarted = false;

  const formatNumber = (val, decimals) => {
    if (decimals > 0) return val.toFixed(decimals);
    return Math.round(val).toLocaleString('en-IN');
  };

  const animateCounters = () => {
    if (countersStarted) return;
    countersStarted = true;

    kpiNumbers.forEach((el) => {
      const target = parseFloat(el.dataset.target || '0');
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      const duration = 1400;
      const startTime = performance.now();

      const update = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = target * eased;
        el.textContent = `${prefix}${formatNumber(value, decimals)}${suffix}`;
        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          el.textContent = `${prefix}${formatNumber(target, decimals)}${suffix}`;
        }
      };
      requestAnimationFrame(update);
    });
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            if (entry.target.classList.contains('kpi-strip')) {
              animateCounters();
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
    animateCounters();
  }

  // Portfolio category filter (comma-separated categories)
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      projectCards.forEach((card) => {
        const categories = (card.dataset.categories || '')
          .split(',')
          .map((c) => c.trim());
        const match = filter === 'all' || categories.includes(filter);
        card.classList.toggle('hidden', !match);
      });
    });
  });

  // Case study / Executive summary modal data (synced with meytria.in works)
  const caseStudies = {
    'red-fox-ads': {
      category: 'DIGITAL MARKETING • AUTOMATION • MEDIA & ADVERTISING',
      title: 'Red Fox Growth & Performance Suite',
      tagline: 'Performance Marketing, High-ROI Advertising & IT Solutions',
      serviceOption: 'Red Fox Growth & Performance Suite',
      metrics: [
        { value: '+220%', label: 'Qualified Lead Volume' },
        { value: 'Meta + Google', label: 'API Integration' },
        { value: 'Full-Funnel', label: 'Attribution Engine' }
      ],
      summary:
        'High-precision digital marketing infrastructure optimizing Meta Ads, Google Ads, programmatic bidding, and CRM automated lead routing for scaling enterprises.',
      deliverables: [
        'Automated Ad Campaign Manager',
        'Meta & Google API Integration',
        'Real-time Lead Scoring',
        'Full-funnel Attribution Engine'
      ],
      techStack: ['Meta Marketing API', 'Google Ads API', 'Node.js', 'React']
    },
    'trak-twin': {
      category: 'AI & MACHINE LEARNING • SAAS • TRAVEL & HOSPITALITY',
      title: 'TRAK TWIN',
      tagline: 'Find Your Travel Twin. Travel Better Together.',
      serviceOption: 'SaaS Product Development',
      metrics: [
        { value: '98.4%', label: 'AI Compatibility Accuracy' },
        { value: 'Real-Time', label: 'In-App Chat & Boards' },
        { value: 'Verified', label: 'User Identity Flow' }
      ],
      summary:
        'A flagship digital travel platform connecting solo travelers with compatible companions based on destinations, travel dates, interests, budgets, and travel preferences. Features verified user profiles and collaborative trip planning.',
      deliverables: [
        'AI-Based Partner Matching',
        'Compatibility Scoring Engine',
        'Verified User Identity',
        'In-App Real-time Chat',
        'Collaborative Trip Board'
      ],
      techStack: ['Next.js', 'React Native', 'Python AI', 'Supabase', 'Oracle Cloud']
    },
    'omnipulse-ai': {
      category: 'AI & MACHINE LEARNING • SAAS • RETAIL & E-COMMERCE',
      title: 'OmniPulse Conversational AI & Recommendation',
      tagline: 'Intelligent Recommendation & Conversational Automation',
      serviceOption: 'AI & Machine Learning',
      metrics: [
        { value: '3.4x', label: 'Conversion Rate Increase' },
        { value: 'Real-Time', label: 'Event Streaming' },
        { value: 'Autonomous', label: 'AI Support Assistant' }
      ],
      summary:
        'AI-driven personalization platform that processes real-time consumer intent to deliver dynamic product recommendations and autonomous customer assistance.',
      deliverables: [
        'Predictive Analytics Model',
        'Semantic Search & RecSys',
        'Autonomous AI Chatbot',
        'Real-time Event Streaming'
      ],
      techStack: ['PyTorch', 'Next.js', 'FastAPI', 'Redis', 'Oracle Cloud']
    },
    'enterprise-erp': {
      category: 'ENTERPRISE SOFTWARE • AUTOMATION • LOGISTICS',
      title: 'ApexCloud ERP & Operations Engine',
      tagline: 'Modernizing Enterprise Operations with Scalable Cloud Systems',
      serviceOption: 'Enterprise Software Development',
      metrics: [
        { value: '+45%', label: 'Operational Efficiency' },
        { value: 'Multi-Tenant', label: 'SaaS Architecture' },
        { value: 'REST API', label: 'Enterprise Integration' }
      ],
      summary:
        'End-to-end custom enterprise management system with multi-tenant architecture, automated workflow routing, custom inventory tracking, and deep ERP integration.',
      deliverables: [
        'Multi-tenant SaaS Architecture',
        'Automated Workflow Engine',
        'Custom Executive Dashboards',
        'Enterprise REST API Layer'
      ],
      techStack: ['TypeScript', 'Node.js', 'PostgreSQL', 'Docker', 'Vercel']
    },
    'finstream-pay': {
      category: 'WEB & MOBILE APPS • FINTECH',
      title: 'FinStream Mobile Banking & Settlements',
      tagline: 'Zero-Latency Financial Transactions & Digital Wallets',
      serviceOption: 'Mobile Application Development',
      metrics: [
        { value: '99.99%', label: 'Transaction Reliability' },
        { value: 'PCI-DSS', label: 'Compliant Gateway' },
        { value: 'Sub-Second', label: 'Transfer Settlements' }
      ],
      summary:
        'Cross-platform mobile application and backend banking core engineered for sub-second international transfers, biometric authorization, and regulatory compliance.',
      deliverables: [
        'Cross-platform Mobile App',
        'PCI-DSS Compliant Gateway',
        'Real-time Fraud Detection',
        'Automated Ledgering'
      ],
      techStack: ['React Native', 'TypeScript', 'Node.js', 'Supabase']
    },
    'autoflow-rpa': {
      category: 'AUTOMATION • ENTERPRISE • PROFESSIONAL SERVICES',
      title: 'AutoFlow Intelligent Process Automation',
      tagline: 'Eliminating Repetitive Tasks with Smart Workflows',
      serviceOption: 'Business Process Automation',
      metrics: [
        { value: '14,000+', label: 'Hours Saved Annually' },
        { value: 'OCR Sync', label: 'Document Parsing' },
        { value: 'Automated', label: 'Audit Reporting' }
      ],
      summary:
        'Intelligent robotic workflow automation platform connecting legacy CRMs, document parsers, automated financial report generation, and third-party APIs.',
      deliverables: [
        'Document OCR & Extraction',
        'Automated Multi-step Triggers',
        'CRM & ERP Data Sync',
        'Scheduled Audit Reports'
      ],
      techStack: ['Python', 'Node.js', 'REST APIs', 'Cloud Infrastructure']
    }
  };

  const modal = document.getElementById('caseModal');
  const modalClose = document.getElementById('modalClose');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalTagline = document.getElementById('modalTagline');
  const modalMetrics = document.getElementById('modalMetrics');
  const modalSummary = document.getElementById('modalSummary');
  const modalDeliverables = document.getElementById('modalDeliverables');
  const modalTech = document.getElementById('modalTech');
  const modalCta = document.getElementById('modalCta');
  const serviceSelect = document.getElementById('service');

  const prefillService = (serviceName) => {
    if (!serviceSelect || !serviceName) return;
    const match = Array.from(serviceSelect.options).find(
      (opt) => opt.value === serviceName
    );
    if (match) {
      serviceSelect.value = serviceName;
    }
  };

  document.querySelectorAll('[data-prefill]').forEach((el) => {
    el.addEventListener('click', () => {
      prefillService(el.dataset.prefill);
    });
  });

  const openCaseModal = (projectId) => {
    const data = caseStudies[projectId];
    if (!data || !modal) return;

    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalTagline.textContent = data.tagline;
    modalSummary.textContent = data.summary;

    modalMetrics.innerHTML = data.metrics
      .map(
        (m) => `
          <div class="modal-metric-box">
            <strong>${m.value}</strong>
            <span>${m.label}</span>
          </div>
        `
      )
      .join('');

    modalDeliverables.innerHTML = data.deliverables
      .map(
        (item) => `
          <li><span class="check-icon" aria-hidden="true">✓</span>${item}</li>
        `
      )
      .join('');

    modalTech.innerHTML = data.techStack
      .map((tech) => `<span class="tech-pill">${tech}</span>`)
      .join('');

    modalCta.dataset.serviceOption = data.serviceOption || '';

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeCaseModal = () => {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.project-card').forEach((card) => {
    const btn = card.querySelector('.case-link');
    btn?.addEventListener('click', () => {
      openCaseModal(card.dataset.project);
    });
  });

  modalClose?.addEventListener('click', closeCaseModal);
  modalCta?.addEventListener('click', () => {
    prefillService(modalCta.dataset.serviceOption);
    closeCaseModal();
  });

  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeCaseModal();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal?.classList.contains('open')) {
      closeCaseModal();
    }
  });

  // Budget pills selection
  const budgetPills = document.querySelectorAll('.budget-pill');
  const budgetInput = document.getElementById('budget');

  budgetPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      budgetPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      if (budgetInput) {
        budgetInput.value = pill.dataset.budget || '';
      }
    });
  });

  // Contact form submission
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name')?.value.trim();
    const email = document.getElementById('email')?.value.trim();
    const message = document.getElementById('message')?.value.trim();
    const service = serviceSelect?.value;
    const budget = budgetInput?.value;

    if (!name || !email || !message) {
      formFeedback.textContent = 'Please fill in your full name, work email, and project brief.';
      formFeedback.className = 'form-feedback error';
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      formFeedback.textContent = 'Please enter a valid work email address.';
      formFeedback.className = 'form-feedback error';
      return;
    }

    formFeedback.textContent = `Thank you, ${name}! Your brief for ${service} (${budget}) has been recorded. You can also reach us directly at meytriatechnowavepvtltd@gmail.com.`;
    formFeedback.className = 'form-feedback success';
    contactForm.reset();

    budgetPills.forEach((p, idx) => p.classList.toggle('active', idx === 0));
    if (budgetInput && budgetPills[0]) {
      budgetInput.value = budgetPills[0].dataset.budget || '';
    }
  });

  // =========================================================
  // 1. 3D Hero Perspective Particle Field (Z-Depth Tunnel)
  // =========================================================
  const initHeroBg3D = () => {
    const canvas = document.getElementById('heroBg3D');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    const depth = 900;
    const count = 90;
    const stars = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.parentElement?.clientHeight || 700;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const resetStar = (s, randomZ = false) => {
      s.x = (Math.random() - 0.5) * 1600;
      s.y = (Math.random() - 0.5) * 900;
      s.z = randomZ ? Math.random() * depth : depth;
      s.hue = Math.random() > 0.35 ? '255, 68, 34' : '255, 159, 69';
    };

    for (let i = 0; i < count; i++) {
      const s = {};
      resetStar(s, true);
      stars.push(s);
    }

    resize();
    window.addEventListener('resize', resize);

    let mx = 0;
    let my = 0;
    window.addEventListener('pointermove', (e) => {
      mx = ((e.clientX / window.innerWidth) - 0.5) * 60;
      my = ((e.clientY / window.innerHeight) - 0.5) * 40;
    });

    const renderBg = () => {
      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.5 - mx;
      const cy = height * 0.45 - my;
      const fov = 320;

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.z -= 1.65;
        if (s.z <= 10) resetStar(s, false);

        const scale = fov / s.z;
        const px = s.x * scale + cx;
        const py = s.y * scale + cy;

        if (px < -20 || px > width + 20 || py < -20 || py > height + 20) continue;

        const alpha = Math.min(0.75, (1 - s.z / depth) * 0.85);
        const radius = Math.max(0.8, 2.4 * scale);

        ctx.fillStyle = `rgba(${s.hue}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(renderBg);
    };

    renderBg();
  };

  // =========================================================
  // 2. Interactive 3D Fibonacci Sphere & Orbiting Rings
  // =========================================================
  const initFoxSphere3D = () => {
    const canvas = document.getElementById('foxCanvas3D');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let radius = 110;
    const numPoints = 96;
    const points = [];

    const buildSphere = () => {
      points.length = 0;
      radius = Math.min(width, height) * 0.39;
      for (let i = 0; i < numPoints; i++) {
        const phi = Math.acos(-1 + (2 * i) / numPoints);
        const theta = Math.sqrt(numPoints * Math.PI) * phi;
        points.push({
          bx: radius * Math.cos(theta) * Math.sin(phi),
          by: radius * Math.sin(theta) * Math.sin(phi),
          bz: radius * Math.cos(phi),
          accent: i % 5 === 0
        });
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.parentElement?.clientWidth || 360;
      height = canvas.parentElement?.clientHeight || 290;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildSphere();
    };

    resize();
    window.addEventListener('resize', resize);

    let angleX = 0.25;
    let angleY = 0;
    let velX = 0.0025;
    let velY = 0.0055;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    canvas.addEventListener('pointerdown', (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    });

    canvas.addEventListener('pointermove', (e) => {
      if (dragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        angleY += dx * 0.009;
        angleX -= dy * 0.009;
        velY = dx * 0.0018;
        velX = -dy * 0.0018;
      } else {
        const rect = canvas.getBoundingClientRect();
        const nx = (e.clientX - rect.left - width / 2) / width;
        const ny = (e.clientY - rect.top - height / 2) / height;
        velY = 0.004 + nx * 0.015;
        velX = 0.0015 - ny * 0.012;
      }
    });

    const endDrag = () => {
      dragging = false;
    };
    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);

    const project = (x, y, z, cosX, sinX, cosY, sinY, fov) => {
      const x1 = x * cosY - z * sinY;
      const z1 = z * cosY + x * sinY;
      const y2 = y * cosX - z1 * sinX;
      const z2 = z1 * cosX + y * sinX;
      const scale = fov / (fov + z2 + radius * 1.15);
      return {
        x: x1 * scale + width / 2,
        y: y2 * scale + height / 2,
        z: z2,
        scale
      };
    };

    const drawRing = (tiltX, tiltZ, ringRadius, color, cosX, sinX, cosY, sinY, fov) => {
      const segments = 48;
      ctx.beginPath();
      for (let i = 0; i <= segments; i++) {
        const a = (i / segments) * Math.PI * 2;
        const rx = Math.cos(a) * ringRadius;
        let ry = Math.sin(a) * ringRadius;
        let rz = 0;

        // Tilt ring locally in 3D
        const yT = ry * Math.cos(tiltX) - rz * Math.sin(tiltX);
        const zT = rz * Math.cos(tiltX) + ry * Math.sin(tiltX);
        const xT = rx * Math.cos(tiltZ) - yT * Math.sin(tiltZ);
        const yT2 = yT * Math.cos(tiltZ) + rx * Math.sin(tiltZ);

        const p = project(xT, yT2, zT, cosX, sinX, cosY, sinY, fov);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    };

    const renderSphere = () => {
      ctx.clearRect(0, 0, width, height);

      if (!dragging) {
        angleX += velX;
        angleY += velY;
        velX += (0.002 - velX) * 0.02;
        velY += (0.0055 - velY) * 0.02;
      }

      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const fov = 380;

      // 3D Orbital Rings
      drawRing(1.05, 0.35, radius * 1.16, 'rgba(255, 72, 34, 0.32)', cosX, sinX, cosY, sinY, fov);
      drawRing(-0.9, -0.55, radius * 1.24, 'rgba(255, 159, 69, 0.2)', cosX, sinX, cosY, sinY, fov);

      const projected = points.map((pt) => ({
        ...project(pt.bx, pt.by, pt.bz, cosX, sinX, cosY, sinY, fov),
        accent: pt.accent
      }));

      // 3D Connections
      ctx.lineWidth = 1;
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const p1 = projected[i];
          const p2 = projected[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 46) {
            const alpha = (1 - dist / 46) * 0.32 * ((p1.scale + p2.scale) * 0.5);
            ctx.strokeStyle = `rgba(255, 86, 48, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      // Depth-sorted 3D nodes
      projected.sort((a, b) => b.z - a.z);
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        const r = Math.max(1.4, (p.accent ? 3.8 : 2.6) * p.scale);
        const alpha = Math.min(1, Math.max(0.18, (p.z + radius) / (2 * radius)));
        const rgb = p.accent ? '255, 168, 76' : '255, 68, 34';

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 2.6);
        grad.addColorStop(0, `rgba(${rgb}, ${alpha})`);
        grad.addColorStop(1, `rgba(${rgb}, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r * 2.6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(255, 240, 230, ${alpha * 0.92})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r * 0.55, 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(renderSphere);
    };

    renderSphere();
  };

  // =========================================================
  // 3. Vanilla 3D Tilt + Dynamic Specular Glare Engine
  // =========================================================
  const initTilt3D = () => {
    if (!window.matchMedia('(hover: hover)').matches) return;

    const targets = document.querySelectorAll(
      '.fox-showcase-card, .suite-card, .live-ad-card, .service-card, .project-card, .process-step, .tech-card'
    );

    targets.forEach((card) => {
      card.classList.add('tilt-3d');
      const maxTilt = parseFloat(card.dataset.tiltMax || '7');

      let glare = card.querySelector('.tilt-glare');
      if (!glare) {
        glare = document.createElement('div');
        glare.className = 'tilt-glare';
        card.appendChild(glare);
      }

      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const cx = rect.width / 2;
        const cy = rect.height / 2;

        const rotateX = ((y - cy) / cy) * -maxTilt;
        const rotateY = ((x - cx) / cx) * maxTilt;

        card.style.transition = 'transform 0.1s ease-out';
        card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`;

        const gx = (x / rect.width) * 100;
        const gy = (y / rect.height) * 100;
        glare.style.opacity = '1';
        glare.style.background = `radial-gradient(circle at ${gx}% ${gy}%, rgba(255, 110, 54, 0.22) 0%, rgba(255, 59, 29, 0.06) 38%, transparent 68%)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transition = 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)';
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        glare.style.opacity = '0';
      });
    });
  };

  // =========================================================
  // 4. Live Ads Reel Controls & Fullscreen Theater Modal
  // =========================================================
  const initLiveAds = () => {
    const adCards = document.querySelectorAll('.live-ad-card');
    const videoModal = document.getElementById('videoModal');
    const videoModalClose = document.getElementById('videoModalClose');
    const videoModalPlayer = document.getElementById('videoModalPlayer');
    const videoModalTitle = document.getElementById('videoModalTitle');
    const videoModalMeta = document.getElementById('videoModalMeta');

    const muteAllGridVideos = (exceptVideo = null) => {
      adCards.forEach((card) => {
        const vid = card.querySelector('.live-ad-video');
        const soundBtn = card.querySelector('.ad-sound-btn');
        if (vid && vid !== exceptVideo) {
          vid.muted = true;
          if (soundBtn) {
            soundBtn.textContent = '🔇';
            soundBtn.classList.remove('active-sound');
          }
        }
      });
    };

    adCards.forEach((card) => {
      const video = card.querySelector('.live-ad-video');
      const playBtn = card.querySelector('.ad-play-btn');
      const soundBtn = card.querySelector('.ad-sound-btn');
      const expandBtn = card.querySelector('.ad-expand-btn');
      if (!video) return;

      playBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        if (video.paused) {
          video.play().catch(() => {});
          playBtn.textContent = '⏸';
        } else {
          video.pause();
          playBtn.textContent = '▶';
        }
      });

      soundBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        const willUnmute = video.muted;
        if (willUnmute) {
          muteAllGridVideos(video);
          video.muted = false;
          if (video.paused) {
            video.play().catch(() => {});
            if (playBtn) playBtn.textContent = '⏸';
          }
          soundBtn.textContent = '🔊';
          soundBtn.classList.add('active-sound');
        } else {
          video.muted = true;
          soundBtn.textContent = '🔇';
          soundBtn.classList.remove('active-sound');
        }
      });

      expandBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!videoModal || !videoModalPlayer) return;

        muteAllGridVideos();
        adCards.forEach((c) => c.querySelector('.live-ad-video')?.pause());

        videoModalTitle.textContent = expandBtn.dataset.title || 'Live Ad Campaign';
        videoModalMeta.textContent = expandBtn.dataset.meta || 'LIVE AD REEL';
        videoModalPlayer.src = expandBtn.dataset.video || video.currentSrc || '';
        videoModalPlayer.muted = false;
        videoModalPlayer.currentTime = 0;

        videoModal.classList.add('open');
        videoModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        videoModalPlayer.play().catch(() => {});
      });
    });

    const closeVideoModal = () => {
      if (!videoModal || !videoModalPlayer) return;
      videoModalPlayer.pause();
      videoModalPlayer.removeAttribute('src');
      videoModalPlayer.load();
      videoModal.classList.remove('open');
      videoModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';

      // Resume muted looping previews
      adCards.forEach((card) => {
        const vid = card.querySelector('.live-ad-video');
        const playBtn = card.querySelector('.ad-play-btn');
        if (vid) {
          vid.muted = true;
          vid.play().catch(() => {});
          if (playBtn) playBtn.textContent = '⏸';
        }
      });
    };

    videoModalClose?.addEventListener('click', closeVideoModal);
    videoModal?.addEventListener('click', (e) => {
      if (e.target === videoModal) closeVideoModal();
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && videoModal?.classList.contains('open')) {
        closeVideoModal();
      }
    });
  };

  initHeroBg3D();
  initFoxSphere3D();
  initTilt3D();
  initLiveAds();
});
