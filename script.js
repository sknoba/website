/**
 * THE SKNOBA — Official Website Scripts
 * Pure Vanilla JavaScript (ES6+), modularized and dependency-free.
 * Works directly from index.html via file:// or any static web server.
 */

'use strict';

(() => {
  /* ========================================================================
     CONSTANTS & VERIFIED FALLBACK DATA
     ======================================================================== */
  const GITHUB_ORG = 'the-sknoba';
  const GITHUB_REPOS_API = `https://api.github.com/orgs/${GITHUB_ORG}/repos?sort=updated`;
  const THEME_STORAGE_KEY = 'sknoba-theme';

  /**
   * Verified fallback repository used ONLY when the GitHub API is unreachable.
   * No statistics or dates are fabricated here.
   */
  const VERIFIED_FALLBACK_REPOS = [
    {
      name: 'zhanangbhoomi',
      description: 'Official Website.',
      language: 'HTML',
      html_url: 'https://github.com/the-sknoba/zhanangbhoomi',
      stargazers_count: null,
      forks_count: null,
      updated_at: null,
      isFallback: true
    }
  ];

  const LANGUAGE_CLASS_MAP = {
    HTML: 'lang-html',
    CSS: 'lang-css',
    JavaScript: 'lang-javascript',
    TypeScript: 'lang-typescript',
    Python: 'lang-python',
    Rust: 'lang-rust',
    Go: 'lang-go'
  };

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ========================================================================
     1. THEME MANAGEMENT (DARK-FIRST WITH LIGHT MODE TOGGLE)
     ======================================================================== */
  function initTheme() {
    const toggleBtn = document.getElementById('theme-toggle');
    const root = document.documentElement;
    const themeMeta = document.querySelector('meta[name="theme-color"]');

    const applyTheme = (theme) => {
      root.setAttribute('data-theme', theme);
      const isLight = theme === 'light';

      if (themeMeta) {
        themeMeta.setAttribute('content', isLight ? '#f8fafc' : '#05070b');
      }

      if (toggleBtn) {
        toggleBtn.setAttribute('aria-pressed', String(isLight));
        toggleBtn.setAttribute(
          'aria-label',
          isLight ? 'Switch to dark theme' : 'Switch to light theme'
        );
      }
    };

    let savedTheme = 'dark';
    try {
      const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (stored === 'light' || stored === 'dark') {
        savedTheme = stored;
      }
    } catch {
      // Storage may be restricted in certain private or file:// contexts
    }

    applyTheme(savedTheme);

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
        const next = current === 'light' ? 'dark' : 'light';
        applyTheme(next);

        try {
          window.localStorage.setItem(THEME_STORAGE_KEY, next);
        } catch {
          // Ignore storage write errors gracefully
        }
      });
    }
  }

  /* ========================================================================
     2. NAVIGATION, STICKY HEADER, SMOOTH SCROLL & BACK-TO-TOP
     ======================================================================== */
  function initNavigation() {
    const header = document.getElementById('site-header');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = Array.from(document.querySelectorAll('.nav-link'));
    const backToTopBtn = document.getElementById('back-to-top');
    const sections = Array.from(document.querySelectorAll('main section[id]'));

    const setMenuState = (open) => {
      if (!navToggle || !navMenu) return;
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute(
        'aria-label',
        open ? 'Close navigation menu' : 'Open navigation menu'
      );
      navMenu.classList.toggle('is-open', open);
    };

    if (navToggle && navMenu) {
      navToggle.addEventListener('click', () => {
        const isOpen = navMenu.classList.contains('is-open');
        setMenuState(!isOpen);
      });

      // Close mobile menu when clicking outside
      document.addEventListener('click', (event) => {
        if (
          navMenu.classList.contains('is-open') &&
          !navMenu.contains(event.target) &&
          !navToggle.contains(event.target)
        ) {
          setMenuState(false);
        }
      });

      // Close mobile menu on Escape key
      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && navMenu.classList.contains('is-open')) {
          setMenuState(false);
          navToggle.focus();
        }
      });
    }

    // Smooth scrolling for internal anchor links
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (event) => {
        const targetId = anchor.getAttribute('href');
        if (!targetId || targetId === '#') return;

        const targetEl = document.querySelector(targetId);
        if (!targetEl) return;

        event.preventDefault();
        setMenuState(false);

        targetEl.scrollIntoView({
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          block: 'start'
        });
      });
    });

    // Sticky navbar blur + back-to-top visibility + active nav link
    const updateOnScroll = () => {
      const scrollY = window.scrollY || window.pageYOffset;

      if (header) {
        header.classList.toggle('scrolled', scrollY > 24);
      }

      if (backToTopBtn) {
        backToTopBtn.classList.toggle('visible', scrollY > 420);
      }

      // Highlight currently active section in navigation
      const offset = scrollY + 140;
      let currentId = sections[0]?.id || 'home';

      for (const section of sections) {
        if (section.offsetTop <= offset) {
          currentId = section.id;
        }
      }

      navLinks.forEach((link) => {
        const isMatch = link.getAttribute('href') === `#${currentId}`;
        link.classList.toggle('active', isMatch);
      });
    };

    window.addEventListener('scroll', updateOnScroll, { passive: true });
    updateOnScroll();

    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion() ? 'auto' : 'smooth'
        });
      });
    }
  }

  /* ========================================================================
     3. SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
     ======================================================================== */
  function initScrollReveal() {
    const revealEls = document.querySelectorAll('.reveal');
    if (!revealEls.length) return;

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  /* ========================================================================
     4. SUBTLE CURSOR GLOW ON EXPERTISE CARDS
     ======================================================================== */
  function initCardGlow() {
    if (prefersReducedMotion()) return;

    const cards = document.querySelectorAll('.expertise-card');
    cards.forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      });
    });
  }

  /* ========================================================================
     5. ANIMATED COUNTERS (FOR VERIFIED GITHUB STATS ONLY)
     ======================================================================== */
  function animateCounter(element, targetValue) {
    if (!element || typeof targetValue !== 'number' || Number.isNaN(targetValue)) return;

    if (prefersReducedMotion() || targetValue === 0) {
      element.textContent = String(targetValue);
      return;
    }

    const duration = 850;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = String(Math.round(targetValue * eased));

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        element.textContent = String(targetValue);
      }
    };

    window.requestAnimationFrame(step);
  }

  /* ========================================================================
     6. DYNAMIC GITHUB REPOSITORIES & GRACEFUL FALLBACK
     ======================================================================== */
  function createSvgIcon(paths, size = 15) {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', String(size));
    svg.setAttribute('height', String(size));
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');

    paths.forEach((d) => {
      const path = document.createElementNS(svgNS, 'path');
      path.setAttribute('d', d);
      svg.appendChild(path);
    });

    return svg;
  }

  function formatUpdatedDate(isoDate) {
    if (!isoDate) return null;
    const date = new Date(isoDate);
    if (Number.isNaN(date.getTime())) return null;

    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  function buildProjectCard(repo) {
    const card = document.createElement('article');
    card.className = 'glass-card project-card';

    // Top section: folder icon + external repo link
    const topSection = document.createElement('div');

    const cardHeader = document.createElement('div');
    cardHeader.className = 'project-card-top';

    const folderIconWrap = document.createElement('span');
    folderIconWrap.className = 'project-folder-icon';
    folderIconWrap.appendChild(
      createSvgIcon([
        'M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z'
      ], 18)
    );

    const extLink = document.createElement('a');
    extLink.className = 'project-external-link';
    extLink.href = repo.html_url;
    extLink.target = '_blank';
    extLink.rel = 'noopener noreferrer';
    extLink.setAttribute('aria-label', `View ${repo.name} repository on GitHub`);

    const extText = document.createElement('span');
    extText.textContent = 'GitHub';
    extLink.appendChild(extText);
    extLink.appendChild(createSvgIcon(['M7 17L17 7', 'M7 7h10v10'], 13));

    cardHeader.appendChild(folderIconWrap);
    cardHeader.appendChild(extLink);

    // Title & Description
    const title = document.createElement('h3');
    title.className = 'project-name';

    const titleLink = document.createElement('a');
    titleLink.href = repo.html_url;
    titleLink.target = '_blank';
    titleLink.rel = 'noopener noreferrer';
    titleLink.textContent = repo.name;
    title.appendChild(titleLink);

    const desc = document.createElement('p');
    desc.className = 'project-desc';
    desc.textContent = repo.description || 'Open-source repository by THE SKNOBA.';

    topSection.appendChild(cardHeader);
    topSection.appendChild(title);
    topSection.appendChild(desc);

    // Metadata Footer
    const meta = document.createElement('div');
    meta.className = 'project-meta';

    if (repo.language) {
      const langWrap = document.createElement('span');
      langWrap.className = 'project-lang';

      const dot = document.createElement('span');
      dot.className = `lang-dot ${LANGUAGE_CLASS_MAP[repo.language] || ''}`.trim();
      dot.setAttribute('aria-hidden', 'true');

      const langName = document.createElement('span');
      langName.textContent = repo.language;

      langWrap.appendChild(dot);
      langWrap.appendChild(langName);
      meta.appendChild(langWrap);
    }

    if (typeof repo.stargazers_count === 'number') {
      const stars = document.createElement('span');
      stars.className = 'project-stat';
      stars.title = 'Stars';
      stars.appendChild(
        createSvgIcon([
          'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z'
        ], 14)
      );
      const starsCount = document.createElement('span');
      starsCount.textContent = String(repo.stargazers_count);
      stars.appendChild(starsCount);
      meta.appendChild(stars);
    }

    if (typeof repo.forks_count === 'number') {
      const forks = document.createElement('span');
      forks.className = 'project-stat';
      forks.title = 'Forks';
      forks.appendChild(
        createSvgIcon([
          'M6 3v12',
          'M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
          'M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
          'M18 9a9 9 0 0 1-9 9'
        ], 14)
      );
      const forksCount = document.createElement('span');
      forksCount.textContent = String(repo.forks_count);
      forks.appendChild(forksCount);
      meta.appendChild(forks);
    }

    const formattedDate = formatUpdatedDate(repo.updated_at);
    if (formattedDate) {
      const updated = document.createElement('span');
      updated.className = 'project-updated';
      updated.textContent = `Updated ${formattedDate}`;
      meta.appendChild(updated);
    } else if (repo.isFallback) {
      const verifiedTag = document.createElement('span');
      verifiedTag.className = 'project-updated';
      verifiedTag.textContent = 'Verified Public Repository';
      meta.appendChild(verifiedTag);
    }

    card.appendChild(topSection);
    card.appendChild(meta);

    return card;
  }

  function renderLoadingSkeletons(grid) {
    grid.innerHTML = '';
    for (let i = 0; i < 3; i += 1) {
      const skel = document.createElement('div');
      skel.className = 'project-skeleton glass-card';
      skel.setAttribute('aria-hidden', 'true');
      skel.innerHTML = `
        <div class="skeleton-line skeleton-badge"></div>
        <div class="skeleton-line skeleton-title"></div>
        <div class="skeleton-line skeleton-text"></div>
        <div class="skeleton-line skeleton-text short"></div>
        <div class="skeleton-footer">
          <div class="skeleton-line skeleton-chip"></div>
          <div class="skeleton-line skeleton-chip"></div>
        </div>
      `;
      grid.appendChild(skel);
    }
  }

  function renderEmptyState(grid) {
    grid.innerHTML = '';
    const emptyBox = document.createElement('div');
    emptyBox.className = 'glass-card projects-empty';

    const heading = document.createElement('h3');
    heading.textContent = 'No Public Repositories Found';

    const message = document.createElement('p');
    message.textContent =
      'No public repositories were returned right now. Visit THE SKNOBA organization on GitHub to view updates.';

    const link = document.createElement('a');
    link.href = `https://github.com/${GITHUB_ORG}/`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.className = 'btn btn-secondary';
    link.textContent = 'Visit GitHub Organization';

    emptyBox.appendChild(heading);
    emptyBox.appendChild(message);
    emptyBox.appendChild(link);
    grid.appendChild(emptyBox);
  }

  function initGitHubProjects() {
    const grid = document.getElementById('projects-grid');
    const statusBanner = document.getElementById('projects-status');
    const statsBar = document.getElementById('github-stats-bar');
    const statRepos = document.getElementById('stat-repos');
    const statStars = document.getElementById('stat-stars');
    const statForks = document.getElementById('stat-forks');

    if (!grid) return;

    const showStatus = (message, isWarning = false, includeRetry = false) => {
      if (!statusBanner) return;
      statusBanner.innerHTML = '';
      statusBanner.hidden = false;
      statusBanner.classList.toggle('is-warning', isWarning);

      const text = document.createElement('span');
      text.textContent = message;
      statusBanner.appendChild(text);

      if (includeRetry) {
        const retryBtn = document.createElement('button');
        retryBtn.type = 'button';
        retryBtn.className = 'status-retry';
        retryBtn.textContent = 'Retry Sync';
        retryBtn.addEventListener('click', loadRepositories);
        statusBanner.appendChild(retryBtn);
      }
    };

    const hideStatus = () => {
      if (!statusBanner) return;
      statusBanner.hidden = true;
      statusBanner.innerHTML = '';
    };

    async function loadRepositories() {
      renderLoadingSkeletons(grid);
      hideStatus();
      if (statsBar) statsBar.hidden = true;

      try {
        const response = await fetch(GITHUB_REPOS_API, {
          headers: {
            Accept: 'application/vnd.github+json'
          }
        });

        if (!response.ok) {
          throw new Error(`GitHub API responded with status ${response.status}`);
        }

        const repos = await response.json();

        if (!Array.isArray(repos)) {
          throw new Error('Unexpected GitHub API payload');
        }

        if (repos.length === 0) {
          renderEmptyState(grid);
          return;
        }

        // Compute verified statistics strictly from live API data
        const totalRepos = repos.length;
        const totalStars = repos.reduce(
          (sum, repo) => sum + (Number(repo.stargazers_count) || 0),
          0
        );
        const totalForks = repos.reduce(
          (sum, repo) => sum + (Number(repo.forks_count) || 0),
          0
        );

        if (statsBar) {
          statsBar.hidden = false;
          animateCounter(statRepos, totalRepos);
          animateCounter(statStars, totalStars);
          animateCounter(statForks, totalForks);
        }

        grid.innerHTML = '';
        repos.forEach((repo) => {
          grid.appendChild(buildProjectCard(repo));
        });
      } catch (error) {
        // Graceful fallback displaying ONLY verified repository information
        if (statsBar) {
          statsBar.hidden = true;
        }

        showStatus(
          'Live GitHub API data is currently unavailable. Displaying verified repository details.',
          true,
          true
        );

        grid.innerHTML = '';
        VERIFIED_FALLBACK_REPOS.forEach((repo) => {
          grid.appendChild(buildProjectCard(repo));
        });
      }
    }

    loadRepositories();
  }

  /* ========================================================================
     7. CONTACT COPY-TO-CLIPBOARD HELPER & DYNAMIC COPYRIGHT YEAR
     ======================================================================== */
  function initUtilities() {
    // Dynamic copyright year
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    // Copy email button
    const copyBtn = document.getElementById('copy-email-btn');
    if (copyBtn) {
      const labelEl = copyBtn.querySelector('.copy-label');
      const valueToCopy = copyBtn.getAttribute('data-copy') || 'contact@tsknoba.com';

      copyBtn.addEventListener('click', async () => {
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(valueToCopy);
          } else {
            const tempInput = document.createElement('input');
            tempInput.value = valueToCopy;
            document.body.appendChild(tempInput);
            tempInput.select();
            document.execCommand('copy');
            document.body.removeChild(tempInput);
          }

          copyBtn.classList.add('copied');
          if (labelEl) labelEl.textContent = 'Copied';

          window.setTimeout(() => {
            copyBtn.classList.remove('copied');
            if (labelEl) labelEl.textContent = 'Copy';
          }, 2200);
        } catch {
          if (labelEl) labelEl.textContent = 'contact@tsknoba.com';
        }
      });
    }
  }

  /* ========================================================================
     BOOTSTRAP APPLICATION
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initNavigation();
    initScrollReveal();
    initCardGlow();
    initGitHubProjects();
    initUtilities();
  });
})();
