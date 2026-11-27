(() => {
  const TAG = {
    LEGGED_ROBOT: 'Legged Robot',
    RL: 'Reinforcement Learning',
    SIM2REAL: 'Sim-to-Real',
    SIM2SIM: 'Sim2Sim',
    DEPLOYMENT: 'Deployment',
    MOTION_CONTROL: 'Motion Control',
    EMBEDDED: 'Embedded',
    STM32: 'STM32H723',
    RTOS: 'RTOS',
    ROBOMASTER: 'RoboMaster',
    ROBOCON: 'ROBOCON',
    PPO: 'PPO',
    ISAAC_GYM: 'Isaac Gym',
    MUJOCO: 'MuJoCo',
    MJLAB: 'mjlab',
    WARP: 'MuJoCo-Warp',
    TEACHER_STUDENT: 'Teacher-Student',
    PERCEPTION: 'Perception',
    EVALUATION: 'Evaluation',
    CURRICULUM: 'Curriculum',
    VMC: 'VMC',
    FEEDFORWARD: 'Feedforward',
    DH: 'D-H Modeling',
    SINGULARITY: 'Singularity Avoidance',
    MECANUM: 'Mecanum Chassis',
    TORCHSCRIPT: 'TorchScript',
    OPEN_SOURCE: 'Open Source',
  };

  const GH = 'https://github.com/heartpain-kong';

  const PROJECTS = [
    {
      video: 'assets/video/infantry.mp4',
      poster: 'assets/img/poster-infantry.jpg',
      titleKey: 'projects.item0.title',
      descKey: 'projects.item0.desc',
      tags: [TAG.ROBOMASTER, TAG.EMBEDDED, TAG.STM32, TAG.MOTION_CONTROL, TAG.RTOS],
      links: [
        { href: `${GH}/TSRobotSystem`, labelKey: 'projects.links.code', icon: 'fab fa-github' },
        { href: 'projects.html#infantry', labelKey: 'projects.links.detail', icon: 'fas fa-play' },
      ],
    },
    {
      img: 'assets/img/poster-sim2real.jpg',
      titleKey: 'projects.item1.title',
      descKey: 'projects.item1.desc',
      tags: [TAG.RL, TAG.SIM2REAL, TAG.PPO, TAG.TORCHSCRIPT, TAG.DEPLOYMENT],
      links: [
        { href: `${GH}/HIMLoco_LGDog-`, label: 'HIMLoco_LGDog-', icon: 'fab fa-github' },
        { href: `${GH}/LGRobotSystem`, label: 'LGRobotSystem', icon: 'fab fa-github' },
        { href: 'projects.html#sim2real', labelKey: 'projects.links.detail', icon: 'fas fa-play' },
      ],
    },
    {
      img: 'assets/img/poster-stairs.jpg',
      titleKey: 'projects.item3.title',
      descKey: 'projects.item3.desc',
      tags: [TAG.SIM2SIM, TAG.EVALUATION, TAG.LEGGED_ROBOT],
      links: [
        { href: `${GH}/HIMLoco_LGDog-`, label: 'HIMLoco_LGDog-', icon: 'fab fa-github' },
        { href: 'projects.html#stairs', labelKey: 'projects.links.detail', icon: 'fas fa-play' },
      ],
    },
    {
      img: 'assets/img/poster-terrain.jpg',
      titleKey: 'projects.item2.title',
      descKey: 'projects.item2.desc',
      tags: [TAG.RL, TAG.MUJOCO, TAG.EVALUATION, TAG.CURRICULUM],
      links: [
        { href: `${GH}/mjlab_MGDP`, label: 'mjlab_MGDP', icon: 'fab fa-github' },
        { href: 'projects.html#terrain', labelKey: 'projects.links.detail', icon: 'fas fa-play' },
      ],
    },
    {
      titleKey: 'projects.item4.title',
      descKey: 'projects.item4.desc',
      tags: [TAG.MJLAB, TAG.WARP, TAG.TEACHER_STUDENT, TAG.PERCEPTION],
      links: [
        { href: `${GH}/mjlab_MGDP`, label: 'mjlab_MGDP', icon: 'fab fa-github' },
        { href: 'projects.html#mgdp', labelKey: 'projects.links.detail', icon: 'fas fa-play' },
      ],
    },
    {
      titleKey: 'projects.item5.title',
      descKey: 'projects.item5.desc',
      tags: [TAG.ROBOCON, TAG.VMC, TAG.FEEDFORWARD, TAG.MOTION_CONTROL],
      links: [
        { href: `${GH}/LGRobotSystem`, labelKey: 'projects.links.code', icon: 'fab fa-github' },
      ],
    },
    {
      img: 'assets/img/poster-arm.jpg',
      titleKey: 'projects.item6.title',
      descKey: 'projects.item6.desc',
      tags: [TAG.DH, TAG.FEEDFORWARD, TAG.SINGULARITY, TAG.MECANUM],
      links: [
        { href: 'projects.html#arm', labelKey: 'projects.links.detail', icon: 'fas fa-play' },
      ],
    },
  ];

  const DOCUMENTS = [
    {
      titleKey: 'documents.item0.title',
      descKey: 'documents.item0.desc',
      links: [
        { href: 'blog/himloco-sim2real-notes.html', labelKey: 'projects.links.read', icon: 'fas fa-book-open' },
      ],
    },
    {
      titleKey: 'documents.item1.title',
      descKey: 'documents.item1.desc',
      links: [
        { href: `${GH}/LocoWiki`, labelKey: 'projects.links.code', icon: 'fab fa-github' },
        { href: 'https://locowiki.github.io/', labelKey: 'projects.links.website', icon: 'fas fa-globe' },
      ],
    },
    {
      titleKey: 'documents.item2.title',
      descKey: 'documents.item2.desc',
      links: [
        { href: 'blog/index.html', labelKey: 'projects.links.blog', icon: 'fas fa-pen-nib' },
      ],
    },
  ];

  const TIMELINE_EVENTS = [
    'timeline.event0',
    'timeline.event1',
    'timeline.event2',
    'timeline.event3',
    'timeline.event4',
  ];

  const TECH_STACK = [
    {
      category: 'skills.embedded',
      items: [
        { name: 'STM32 / H7', icon: 'fas fa-microchip' },
        { name: 'C/C++', icon: 'fas fa-code' },
        { name: 'RTOS', icon: 'fas fa-cogs' },
        { name: 'USB-CAN / CAN / 485', icon: 'fas fa-exchange-alt' },
      ],
    },
    {
      category: 'skills.robotics',
      items: [
        { name: 'PPO / HIMLoco', icon: 'fas fa-brain' },
        { name: 'Isaac Gym', icon: 'fas fa-dumbbell' },
        { name: 'MuJoCo / mjlab', icon: 'fas fa-cube' },
        { name: 'VMC / 力前馈', icon: 'fas fa-sliders' },
      ],
    },
    {
      category: 'skills.perception',
      items: [
        { name: 'ROS 2', icon: 'fas fa-robot' },
        { name: 'URDF / MJCF', icon: 'fas fa-sitemap' },
        { name: 'MATLAB / D-H', icon: 'fas fa-drafting-compass' },
        { name: 'IMU / SysID', icon: 'fas fa-wave-square' },
      ],
    },
    {
      category: 'skills.software',
      items: [
        { name: 'Python', icon: 'fab fa-python' },
        { name: 'Git', icon: 'fab fa-git-alt' },
        { name: 'CMake', icon: 'fas fa-gears' },
        { name: 'Linux', icon: 'fab fa-linux' },
      ],
    },
  ];

  const CONTACT_LINKS = [
    { icon: 'fas fa-envelope', key: 'contact.email', link: 'mailto:heartpain0816@163.com' },
    { icon: 'fab fa-github', key: 'contact.github', link: GH },
    { icon: 'fas fa-video', key: 'contact.videos', link: 'projects.html' },
    { icon: 'fas fa-pen-nib', key: 'contact.blog', link: 'blog/index.html' },
  ];

  function qs(selector, root = document) {
    return root.querySelector(selector);
  }

  function qsa(selector, root = document) {
    return Array.from(root.querySelectorAll(selector));
  }

  function clear(el) {
    if (!el) return;
    el.innerHTML = '';
  }

  function t(key) {
    return window.i18n?.get ? window.i18n.get(key) : key;
  }

  function linkTarget(href) {
    return /^https?:/i.test(href) ? ' target="_blank" rel="noopener noreferrer"' : '';
  }

  function renderProjectActions(links) {
    if (!Array.isArray(links) || links.length === 0) return '';

    const items = links
      .filter((link) => link.href)
      .map((link) => {
        const label = link.labelKey ? t(link.labelKey) : link.label;
        const icon = link.icon || 'fas fa-arrow-up-right-from-square';

        return `
          <a href="${link.href}"${linkTarget(link.href)} class="project-action" aria-label="${label}">
            <i class="${icon}"></i>
            <span>${label}</span>
          </a>
        `;
      })
      .join('');

    return items ? `<div class="project-actions">${items}</div>` : '';
  }

  function initThemeToggle() {
    const toggleBtn = qs('.theme-toggle');
    const htmlEl = document.documentElement;
    if (!toggleBtn) return;

    const savedTheme = localStorage.getItem('theme') || htmlEl.getAttribute('data-theme') || 'dark';
    htmlEl.setAttribute('data-theme', savedTheme);

    toggleBtn.addEventListener('click', () => {
      const currentTheme = htmlEl.getAttribute('data-theme');
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';

      htmlEl.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
    });
  }

  function initLangToggle() {
    const toggleBtn = qs('.lang-toggle');
    if (!toggleBtn) return;

    toggleBtn.addEventListener('click', () => {
      const current = window.i18n.currentLang();
      const next = current === 'en' ? 'zh' : 'en';
      window.i18n.changeLang(next);
    });
  }

  function initProjects() {
    const grid = qs('.projects-grid');
    if (!grid) return;
    clear(grid);

    PROJECTS.forEach((project) => {
      const tagsHtml = Array.isArray(project.tags)
        ? `<div class="project-tags">${project.tags.map((tag) => `<span class="project-tag">${tag}</span>`).join('')}</div>`
        : '';
      const actionsHtml = renderProjectActions(project.links);
      const hasThumbnail = Boolean(project.img || project.video);

      let thumbnailHtml = '';
      if (project.video) {
        thumbnailHtml = `
        <div class="project-thumbnail-wrapper">
          <video src="${project.video}" poster="${project.poster || ''}" controls preload="metadata" playsinline class="project-video"></video>
        </div>
      `;
      } else if (project.img) {
        thumbnailHtml = `
        <div class="project-thumbnail-wrapper">
          <img src="${project.img}" alt="${t('projects.imgAlt')}" class="project-thumbnail project-thumbnail--cover">
        </div>
      `;
      }

      const metaHtml = hasThumbnail
        ? `${tagsHtml}${actionsHtml}`
        : `<div class="project-meta-row">${tagsHtml}${actionsHtml}</div>`;

      const card = document.createElement('div');
      card.className = hasThumbnail ? 'card project-card' : 'card project-card project-card--text-only';
      card.innerHTML = `
        ${thumbnailHtml}
        <div class="project-info">
          <h3>${t(project.titleKey)}</h3>
          <p>${t(project.descKey)}</p>
          ${metaHtml}
        </div>
      `;
      grid.appendChild(card);
    });
  }

  function initDocuments() {
    const grid = qs('.documents-grid');
    if (!grid) return;
    clear(grid);

    DOCUMENTS.forEach((doc) => {
      const actionsHtml = renderProjectActions(doc.links);

      const card = document.createElement('div');
      card.className = 'card project-card project-card--text-only';
      card.innerHTML = `
        <div class="project-info">
          <h3>${t(doc.titleKey)}</h3>
          <p>${t(doc.descKey)}</p>
          <div class="project-meta-row">
            ${actionsHtml}
          </div>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  function initTimeline() {
    const container = qs('.timeline-container');
    if (!container) return;
    clear(container);

    TIMELINE_EVENTS.forEach((key) => {
      const item = document.createElement('div');
      item.className = 'timeline-item';
      item.innerHTML = `
        <div class="timeline-dot"></div>
        <span class="timeline-date">${t(`${key}.date`)}</span>
        <div class="timeline-content">
          <h3>${t(`${key}.title`)}</h3>
          <p>${t(`${key}.desc`)}</p>
        </div>
      `;
      container.appendChild(item);
    });
  }

  function initTechStack() {
    const container = qs('.skills-wrapper');
    if (!container) return;
    clear(container);

    TECH_STACK.forEach((group) => {
      const itemsHtml = group.items
        .map((s) => `<div class="skill-badge"><i class="${s.icon}"></i> ${s.name}</div>`)
        .join('');

      const col = document.createElement('div');
      col.className = 'skill-category';
      col.innerHTML = `<h3>${t(group.category)}</h3><div class="skill-list">${itemsHtml}</div>`;
      container.appendChild(col);
    });
  }

  function initContactLinks() {
    const container = qs('.intro-contact-links');
    if (!container) return;
    clear(container);

    CONTACT_LINKS.forEach((contact) => {
      const label = t(contact.key);
      const item = document.createElement('a');
      item.className = 'intro-contact-link';
      item.href = contact.link;
      if (/^https?:/i.test(contact.link)) {
        item.target = '_blank';
        item.rel = 'noopener noreferrer';
      }
      item.title = label;
      item.setAttribute('aria-label', label);
      item.innerHTML = `<span>${label}</span><i class="${contact.icon}"></i>`;
      container.appendChild(item);
    });
  }

  function initSmoothScroll() {
    qsa('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (!href || href === '#') return;
        e.preventDefault();

        let target;
        try {
          target = qs(href);
        } catch {
          return;
        }

        if (target) {
          window.scrollTo({
            top: target.offsetTop - 80,
            behavior: 'smooth',
          });
        }
      });
    });
  }

  function initRevealMotion() {
    const targets = [
      ...qsa('.projects-grid .card'),
      ...qsa('.documents-grid .card'),
      ...qsa('.timeline-container .timeline-item'),
      ...qsa('.skills-wrapper .skill-category'),
    ];

    if (!targets.length) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    targets.forEach((el, index) => {
      el.classList.add('reveal');
      el.style.setProperty('--reveal-delay', `${(index % 6) * 60}ms`);
    });

    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -8% 0px',
      },
    );

    targets.forEach((el) => observer.observe(el));
  }

  document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initLangToggle();
    initSmoothScroll();
  });

  window.addEventListener('i18nLoaded', () => {
    initProjects();
    initDocuments();
    initTimeline();
    initTechStack();
    initContactLinks();
    initRevealMotion();
  });
})();
