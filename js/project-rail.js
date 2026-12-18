(function () {
  document.title = "Danica's desk";
  document.querySelectorAll('link[rel="icon"], link[rel="shortcut icon"], link[rel="apple-touch-icon"]').forEach(function (icon) {
    icon.remove();
  });
  var favicon = document.createElement('link');
  favicon.rel = 'icon';
  favicon.type = 'image/png';
  favicon.href = 'assets/danica-ribbon-knot.png';
  document.head.appendChild(favicon);

  var footerLinks = document.querySelector('.footer-links');
  if (footerLinks && !footerLinks.querySelector('a[href*="github.com"]')) {
    var githubLink = document.createElement('a');
    githubLink.href = 'https://github.com/danicahartawan';
    githubLink.className = 'footer-link text-subline';
    githubLink.textContent = 'GitHub';
    footerLinks.appendChild(githubLink);
  }

  var heroHeading = document.querySelector('.hero-intro-wrapper .heading-style-h5');
  if (heroHeading && !heroHeading.querySelector('.hero-closing-line')) {
    var closingText = Array.from(heroHeading.childNodes).reverse().find(function (node) {
      return node.nodeType === Node.TEXT_NODE && node.textContent.trim();
    });
    if (closingText) {
      var closingLine = document.createElement('span');
      closingLine.className = 'hero-closing-line';
      closingLine.textContent = closingText.textContent;
      closingText.replaceWith(closingLine);
    }
  }

  var navItems = document.querySelectorAll('.nav-links-row .nav-link-wrapper');
  if (navItems.length >= 4) {
    var homeLink = navItems[0].querySelector('a');
    var aboutLink = navItems[1].querySelector('a');
    var agentsLink = navItems[2].querySelector('a');

    homeLink.textContent = 'HOME';
    homeLink.setAttribute('href', '/');
    aboutLink.textContent = 'ABOUT';
    aboutLink.setAttribute('href', document.querySelector('.currently-list-wrapper') ? '#about' : 'index.html#about');

    function setMainNavState(active) {
      var aboutIsActive = active === 'about';
      homeLink.classList.toggle('text-color-alternate', aboutIsActive);
      homeLink.classList.toggle('w--current', !aboutIsActive);
      aboutLink.classList.toggle('text-color-alternate', !aboutIsActive);
      aboutLink.classList.toggle('w--current', aboutIsActive);
      agentsLink.classList.add('text-color-alternate');
      homeLink.removeAttribute('aria-current');
      aboutLink.removeAttribute('aria-current');
      (aboutIsActive ? aboutLink : homeLink).setAttribute('aria-current', 'page');
    }

    // Add quick scroll to about section
    aboutLink.addEventListener('click', function(e) {
      var aboutSection = document.getElementById('about');
      if (aboutSection) {
        e.preventDefault();
        setMainNavState('about');
        window.history.replaceState(null, '', '#about');
        aboutSection.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
    });

    agentsLink.textContent = 'AGENTS.TXT';
    agentsLink.setAttribute('href', 'AGENTS.txt');
    agentsLink.className = 'nav-link text-subline text-color-alternate is-agents';
    navItems[3].remove();

    setMainNavState(window.location.hash === '#about' ? 'about' : 'home');

    navItems.forEach(function (item) {
      var glyph = item.querySelector('.text-glyph');
      if (glyph) glyph.remove();
    });
  }

  function updateBerkeleyTime() {
    var clock = document.querySelector('.nav-clock-text');
    if (!clock) return;

    var parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Los_Angeles',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    }).formatToParts(new Date());
    var hour = parts.find(function (part) { return part.type === 'hour'; }).value;
    var minute = parts.find(function (part) { return part.type === 'minute'; }).value;
    var period = parts.find(function (part) { return part.type === 'dayPeriod'; }).value.toLowerCase();

    clock.innerHTML = 'BERKELEY CA, ' + hour + '<span class="blink">:</span>' + minute + period;
  }

  updateBerkeleyTime();
  window.setInterval(updateBerkeleyTime, 10000);

  var filterNav = document.querySelector('.navigation-links-wrapper');
  if (filterNav) {
    var projectFilter = filterNav.querySelector('[data-filter="work"]');
    var experimentFilter = filterNav.querySelector('[data-filter="play"]');

    projectFilter.replaceWith(projectFilter.cloneNode(true));
    experimentFilter.replaceWith(experimentFilter.cloneNode(true));
    projectFilter = filterNav.querySelector('[data-filter="work"]');
    experimentFilter = filterNav.querySelector('[data-filter="play"]');
    var buildFilter = experimentFilter.cloneNode(true);
    buildFilter.setAttribute('data-filter', 'build');
    experimentFilter.insertAdjacentElement('afterend', buildFilter);

    Array.from(filterNav.children).forEach(function (link) {
      if (link !== projectFilter && link !== experimentFilter && link !== buildFilter) link.remove();
    });

    if (projectFilter) projectFilter.textContent = 'PROJECTS';
    if (experimentFilter) experimentFilter.textContent = 'EXPERIMENTS';
    buildFilter.textContent = 'HOW I BUILT THIS';

    filterNav.setAttribute('role', 'tablist');
    filterNav.setAttribute('aria-label', 'Portfolio category');
    projectFilter.id = 'portfolio-tab-projects';
    projectFilter.setAttribute('role', 'tab');
    projectFilter.setAttribute('aria-controls', 'portfolio-project-panel');
    experimentFilter.id = 'portfolio-tab-experiments';
    experimentFilter.setAttribute('role', 'tab');
    experimentFilter.setAttribute('aria-controls', 'portfolio-experiment-panel');
    buildFilter.id = 'portfolio-tab-builds';
    buildFilter.setAttribute('role', 'tab');
    buildFilter.setAttribute('aria-controls', 'portfolio-build-panel');

    var tabIndicator = document.createElement('span');
    tabIndicator.className = 'filter-tab-indicator';
    tabIndicator.setAttribute('aria-hidden', 'true');
    tabIndicator.innerHTML = '<span class="filter-tab-dot"></span>';
    filterNav.appendChild(tabIndicator);
    var activeCategoryFilter = projectFilter;
    var categoryIsSwitching = false;

    function updateTabAccessibility(activeFilter) {
      [projectFilter, experimentFilter, buildFilter].forEach(function (filter) {
        var isActive = filter === activeFilter;
        filter.setAttribute('aria-selected', String(isActive));
        filter.setAttribute('tabindex', isActive ? '0' : '-1');
      });
    }

    function updatePanelAccessibility(category) {
      if (projectGrid) projectGrid.setAttribute('aria-hidden', String(category !== 'work'));
      if (experimentGrid) experimentGrid.setAttribute('aria-hidden', String(category !== 'play'));
      if (buildGrid) buildGrid.setAttribute('aria-hidden', String(category !== 'build'));
    }

    updateTabAccessibility(projectFilter);

    function moveTabIndicator(activeFilter, shouldBounce) {
      if (!activeFilter) return;
      var dotOffset = activeFilter.offsetLeft + (activeFilter.offsetWidth / 2) - 3;
      tabIndicator.style.transform = 'translate3d(' + dotOffset + 'px, 0, 0)';
      if (shouldBounce) {
        var dot = tabIndicator.firstElementChild;
        dot.classList.remove('is-bouncing');
        void dot.offsetWidth;
        dot.classList.add('is-bouncing');
      }
    }

    function showCategory(category, activeFilter) {
      if (categoryIsSwitching || activeFilter === activeCategoryFilter) return;

      var items = Array.from(document.querySelectorAll('.currently-list [data-category]'));
      var outgoing = items.filter(function (item) { return !item.classList.contains('is-hidden'); });
      var incoming = items.filter(function (item) {
        var categories = (item.getAttribute('data-category') || '').split(' ');
        return categories.indexOf(category) !== -1;
      });

      projectFilter.classList.toggle('text-color-alternate', activeFilter !== projectFilter);
      experimentFilter.classList.toggle('text-color-alternate', activeFilter !== experimentFilter);
      buildFilter.classList.toggle('text-color-alternate', activeFilter !== buildFilter);
      activeCategoryFilter = activeFilter;
      updateTabAccessibility(activeFilter);
      moveTabIndicator(activeFilter, true);

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        items.forEach(function (item) {
          var categories = (item.getAttribute('data-category') || '').split(' ');
          item.classList.toggle('is-hidden', categories.indexOf(category) === -1);
        });
        updatePanelAccessibility(category);
        window.dispatchEvent(new Event('resize'));
        return;
      }

      categoryIsSwitching = true;
      outgoing.forEach(function (item, index) {
        item.style.setProperty('--tile-delay', (index * 35) + 'ms');
        item.classList.add('is-switching-out');
      });

      window.setTimeout(function () {
        outgoing.forEach(function (item) {
          item.classList.add('is-hidden');
          item.classList.remove('is-switching-out');
          item.style.removeProperty('--tile-delay');
        });

        incoming.forEach(function (item, index) {
          item.style.setProperty('--tile-delay', (index * 45) + 'ms');
          item.classList.add('is-switching-in');
          item.classList.remove('is-hidden');
        });
        updatePanelAccessibility(category);

        window.requestAnimationFrame(function () {
          window.requestAnimationFrame(function () {
            incoming.forEach(function (item) { item.classList.remove('is-switching-in'); });
            window.setTimeout(function () {
              incoming.forEach(function (item) { item.style.removeProperty('--tile-delay'); });
              categoryIsSwitching = false;
            }, 720);
          });
        });
      }, 620);
    }

    document.addEventListener('click', function (event) {
      var filter = event.target.closest('[data-filter]');
      if (filter !== projectFilter && filter !== experimentFilter && filter !== buildFilter) return;
      event.preventDefault();
      showCategory(filter.getAttribute('data-filter'), filter);
    }, true);

    filterNav.addEventListener('keydown', function (event) {
      var filters = [projectFilter, experimentFilter, buildFilter];
      if (filters.indexOf(event.target) === -1) return;
      if (categoryIsSwitching) return;

      var nextFilter;
      var currentIndex = filters.indexOf(event.target);
      if (event.key === 'ArrowRight') {
        nextFilter = filters[(currentIndex + 1) % filters.length];
      } else if (event.key === 'ArrowLeft') {
        nextFilter = filters[(currentIndex - 1 + filters.length) % filters.length];
      } else if (event.key === 'Home') {
        nextFilter = projectFilter;
      } else if (event.key === 'End') {
        nextFilter = buildFilter;
      } else {
        return;
      }

      event.preventDefault();
      nextFilter.focus();
      showCategory(nextFilter.getAttribute('data-filter'), nextFilter);
    });

    window.addEventListener('resize', function () {
      moveTabIndicator(activeCategoryFilter, false);
    });
    window.requestAnimationFrame(function () {
      moveTabIndicator(projectFilter, false);
    });

    var viewIndex = document.querySelector('.subnav-view-link');
    if (viewIndex) viewIndex.remove();
  }

  var wrapper = document.querySelector('.currently-list-wrapper');
  var rail = document.querySelector('.currently-list');
  if (!wrapper || !rail) return;

  rail.hidden = false;
  rail.removeAttribute('aria-hidden');

  rail.querySelectorAll('.home-index-item[data-category], .portfolio-grid-column, .portfolio-grid-set').forEach(function (item) {
    item.remove();
  });

  var projectGrid = document.createElement('div');
  projectGrid.className = 'portfolio-grid-set portfolio-project-grid';
  projectGrid.id = 'portfolio-project-panel';
  projectGrid.setAttribute('role', 'tabpanel');
  projectGrid.setAttribute('aria-labelledby', 'portfolio-tab-projects');
  projectGrid.setAttribute('aria-hidden', 'false');
  rail.appendChild(projectGrid);

  var experimentGrid = document.createElement('div');
  experimentGrid.className = 'portfolio-grid-set portfolio-experiment-grid';
  experimentGrid.id = 'portfolio-experiment-panel';
  experimentGrid.setAttribute('role', 'tabpanel');
  experimentGrid.setAttribute('aria-labelledby', 'portfolio-tab-experiments');
  experimentGrid.setAttribute('aria-hidden', 'true');
  rail.appendChild(experimentGrid);

  var buildGrid = document.createElement('div');
  buildGrid.className = 'portfolio-grid-set portfolio-build-grid';
  buildGrid.id = 'portfolio-build-panel';
  buildGrid.setAttribute('role', 'tabpanel');
  buildGrid.setAttribute('aria-labelledby', 'portfolio-tab-builds');
  buildGrid.setAttribute('aria-hidden', 'true');
  rail.appendChild(buildGrid);

  function renderPortfolioGrid(grid, cards, category) {
    var columnCount = window.PortfolioLayout.getColumnCount(category, window.innerWidth);
    if (grid.getAttribute('data-column-count') === String(columnCount)) return;

    var focusedElement = grid.contains(document.activeElement) ? document.activeElement : null;
    grid.querySelectorAll(':scope > .portfolio-grid-column').forEach(function (column) {
      column.remove();
    });
    grid.setAttribute('data-column-count', String(columnCount));
    grid.style.setProperty('--portfolio-columns', columnCount);

    window.PortfolioLayout.distributeItems(cards, columnCount).forEach(function (columnCards, columnIndex) {
      var column = document.createElement('div');
      column.className = 'portfolio-grid-column portfolio-grid-column-' + (columnIndex + 1);
      if (category === 'play') column.setAttribute('aria-hidden', 'true');
      columnCards.forEach(function (card) { column.appendChild(card); });
      grid.appendChild(column);
    });

    if (focusedElement && grid.contains(focusedElement)) {
      focusedElement.focus({ preventScroll: true });
    }
  }

  var projectCards = [];
  var experimentCards = [];
  var buildCards = [];

  var projects = [
    {
      name: 'NVIDIA',
      description: 'Building local AI tools for the people who tell NVIDIA&rsquo;s stories.',
      media: 'assets/projects/nvidia-dgx-jupyter-window.mp4',
      poster: 'assets/projects/nvidia-dgx-jupyter-window-poster.jpg',
      width: 1920,
      height: 1080,
      scope: ['Public Relations'],
      layout: 'landscape'
    },
    {
      name: 'Blueberry',
      description: 'I&rsquo;m building Blueberry, a CAD tool that is actually useful for beginner designers and engineers.',
      media: 'assets/projects/cady-blueberry.mp4',
      poster: 'assets/projects/cady-blueberry-poster.jpg',
      width: 1920,
      height: 1080,
      scope: ['Beginner Designers + Engineers'],
      className: 'is-cady',
      layout: 'landscape'
    },
    {
      name: 'Moldable',
      description: "Moldable is a way to preserve grandma's recipe and adapt it abroad. Honor Award · SVSD.",
      links: [
        { label: 'moldable.kitchen', href: 'https://moldable.kitchen/' },
        { label: 'build vlog', href: 'https://youtu.be/CLfPRAAfsF8?si=2mQRQebrZyWqBuQX' }
      ],
      media: 'assets/projects/moldable.mp4',
      poster: 'assets/projects/moldable-poster.jpg',
      width: 1920,
      height: 1080,
      scope: ['My Grandma'],
      layout: 'landscape'
    },
    {
      name: 'Lucid',
      description: 'I spent three weeks building a research agent for people who don&rsquo;t write code, in production internally at Lucid Motors.',
      media: 'assets/projects/lucid.mp4',
      poster: 'assets/projects/lucid-poster.jpg',
      width: 1920,
      height: 1080,
      scope: ['Non-technical Researchers'],
      layout: 'landscape'
    },
    {
      name: 'Bean',
      description: 'Bean turns a notes app for laundries into artifacts.',
      links: [
        { label: 'demo site', href: 'https://danicahartawan.github.io/bean/new/' }
      ],
      media: 'assets/projects/bean-research-launcher.mp4',
      poster: 'assets/projects/bean-research-launcher-poster.jpg',
      width: 1280,
      height: 720,
      scope: ["My Dad's Coin Laundry"],
      layout: 'landscape'
    },
    {
      name: 'Luxo',
      description: 'I built a real-life Pixar lamp.',
      media: 'assets/projects/luxo.mp4',
      poster: 'assets/projects/luxo-poster.jpg',
      width: 800,
      height: 800,
      scope: ['Personal + Consumer AI'],
      layout: 'square'
    },
    {
      name: 'Toko and Nudge',
      description: 'Freshman year, I built Toko for 4+ startups to create visual technical documentation and triage customer support. Nudge is a product I&rsquo;ve sold that explores technical documentation as a cursor.',
      image: 'assets/projects/toko.png',
      width: 2380,
      height: 2380,
      scope: ['Startups'],
      layout: 'square'
    },
    {
      name: 'Yarn',
      description: 'I built Yarn with 40+ Berkeley Journalism students, exploring the intersection of local AI and physical + digital research notes.',
      media: 'assets/projects/yarn.mp4',
      poster: 'assets/projects/yarn-poster.jpg',
      width: 1920,
      height: 1080,
      scope: ['Journalists'],
      layout: 'landscape'
    }
  ];

  projects.forEach(function (project) {
    var card = document.createElement('article');
    card.className = 'home-index-item portfolio-project project-layout-' + project.layout + (project.className ? ' ' + project.className : '');
    card.setAttribute('data-category', 'work');
    card.setAttribute('aria-label', project.name + ': ' + project.description.replace(/&rsquo;/g, '’'));

    var media = project.media
      ? '<video autoplay loop muted playsinline preload="metadata" width="' + project.width + '" height="' + project.height + '" poster="' + project.poster + '" aria-label="' + project.name + ' project demo"><source src="' + project.media + '" type="video/mp4"></video>'
      : '<img src="' + project.image + '" loading="lazy" width="' + project.width + '" height="' + project.height + '" alt="' + project.name + ' project preview">';

    var projectLinks = project.links
      ? ' <span class="project-description-links">' + project.links.map(function (link) {
          return '<a class="project-description-link" href="' + link.href + '">' + link.label + '</a>';
        }).join(' ') + '</span>'
      : '';

    card.innerHTML = [
      '<div class="home-index-media" style="--media-aspect: ' + project.width + ' / ' + project.height + '"><div class="work-video">', media, '</div></div>',
      '<div class="work-index-caption">',
        '<div class="project-card-heading">',
          '<h2 class="project-card-title">', project.name, '</h2>',
          '<div class="project-card-category">', project.scope.join(' · '), '</div>',
        '</div>',
        '<div class="project-card-description">', project.description, projectLinks, '</div>',
      '</div>'
    ].join('');
    projectCards.push(card);
  });

  var experiments = [
    {
      caption: 'Architecture class project redesigning the Ferry Building as a continuation of Market Street.',
      image: 'assets/experiments/ferry-building-collage.jpg',
      width: 1536,
      height: 1024
    },
    {
      caption: 'A Parkinson’s phone case for my grandpa.',
      image: 'assets/experiments/parkinsons-phone-case.jpg',
      width: 1206,
      height: 1583
    },
    {
      caption: 'Rebuilding a 3D printer to learn how it works.',
      image: 'assets/experiments/rebuilt-3d-printer.jpg',
      width: 1206,
      height: 1543
    },
    {
      caption: 'Recently got into making my own journals',
      image: 'assets/experiments/journals.jpg',
      width: 1206,
      height: 1449
    },
    {
      caption: 'YouTube channel!',
      image: 'assets/experiments/youtube-poster.jpg',
      width: 1400,
      height: 765
    },
    {
      caption: 'Exploring building lots of software and hardware for normal people - freelance work',
      media: 'assets/experiments/freelance.mp4',
      poster: 'assets/experiments/freelance-poster.jpg',
      width: 1000,
      height: 602
    },
    { caption: 'Teaching my first class at Berkeley', image: 'assets/experiments/teaching.jpg', width: 1400, height: 1050 },
    { caption: 'My first mentor', image: 'assets/experiments/mentor.jpg', width: 1400, height: 1050 },
    { caption: 'Snowboarding', image: 'assets/experiments/snowboarding.jpg', width: 1400, height: 1050 },
    { caption: 'Pottery is my first love', image: 'assets/experiments/pottery.jpg', width: 1400, height: 1050 },
    { caption: 'Honors thesis otw', image: 'assets/experiments/thesis.jpg', width: 1050, height: 1400 }
  ];

  experiments.forEach(function (experiment) {
    var card = document.createElement('article');
    card.className = 'home-index-item portfolio-experiment is-hidden';
    card.setAttribute('data-category', 'play');
    card.setAttribute('aria-label', experiment.caption);

    var media = experiment.media
      ? '<video autoplay loop muted playsinline preload="metadata" width="' + experiment.width + '" height="' + experiment.height + '" poster="' + experiment.poster + '" aria-label="' + experiment.caption + '"><source src="' + experiment.media + '" type="video/mp4"></video>'
      : '<img src="' + experiment.image + '" loading="lazy" width="' + experiment.width + '" height="' + experiment.height + '" alt="' + experiment.caption + '">';

    card.innerHTML = [
      '<div class="currently-item-media">', media, '</div>',
      '<div class="currently-item-caption"><h2 class="experiment-card-title">', experiment.caption, '</h2></div>'
    ].join('');
    experimentCards.push(card);
  });

  var accessibleExperimentList = document.createElement('ol');
  accessibleExperimentList.className = 'portfolio-experiment-accessible-list';
  accessibleExperimentList.setAttribute('aria-label', 'Experiments');
  window.PortfolioLayout.getAccessibleLabels(experiments).forEach(function (label) {
    var listItem = document.createElement('li');
    listItem.textContent = label;
    accessibleExperimentList.appendChild(listItem);
  });
  experimentGrid.appendChild(accessibleExperimentList);

  var buildVlogs = [
    {
      title: 'How I built Moldable',
      description: 'Preserving my grandma’s recipes and adapting them abroad.',
      href: 'https://www.youtube.com/watch?v=CLfPRAAfsF8',
      image: 'assets/projects/moldable-build-vlog-thumbnail.png',
      width: 2030,
      height: 1108
    },
    {
      title: 'How to build a personal search engine that learns your taste with just 385 trainable parameters.',
      description: 'Build a personal search engine using Exa and a tiny model that trains on your laptop.',
      href: 'living-lists-case-study.html',
      label: 'BLOG',
      video: 'assets/build-stories/living-lists-demo.mp4',
      width: 1920,
      height: 1080
    }
  ];

  buildVlogs.forEach(function (vlog) {
    var card = document.createElement('article');
    card.className = 'home-index-item portfolio-project portfolio-build is-hidden';
    card.setAttribute('data-category', 'build');
    var media = vlog.video
      ? '<div class="work-video"><video src="' + vlog.video + '" muted loop playsinline autoplay preload="metadata" width="' + vlog.width + '" height="' + vlog.height + '"></video></div>'
      : vlog.image
        ? '<div class="work-video"><img src="' + vlog.image + '" loading="lazy" width="' + vlog.width + '" height="' + vlog.height + '" alt=""></div>'
        : '<div class="portfolio-build-search-art" role="img" aria-label="Search results appearing inside the current workspace"><span>search without leaving</span><i>⌕</i><b>current workspace</b></div>';
    var externalAttributes = vlog.href.indexOf('http') === 0 ? ' target="_blank" rel="noopener noreferrer"' : '';
    card.innerHTML = [
      '<a class="portfolio-build-link" href="', vlog.href, '"', externalAttributes, ' aria-label="', vlog.title, '">',
        '<div class="home-index-media" style="--media-aspect: ', vlog.width, ' / ', vlog.height, '">',
          media,
        '</div>',
        '<div class="work-index-caption">',
          '<div class="project-card-heading">',
            '<h2 class="project-card-title">', vlog.title, '</h2>',
            '<div class="project-card-category">', vlog.label || 'BUILD VLOG', ' ↗</div>',
          '</div>',
          '<div class="project-card-description">', vlog.description, '</div>',
        '</div>',
      '</a>'
    ].join('');
    buildCards.push(card);
  });

  renderPortfolioGrid(projectGrid, projectCards, 'work');
  renderPortfolioGrid(experimentGrid, experimentCards, 'play');
  renderPortfolioGrid(buildGrid, buildCards, 'build');

  window.addEventListener('resize', function () {
    renderPortfolioGrid(projectGrid, projectCards, 'work');
    renderPortfolioGrid(experimentGrid, experimentCards, 'play');
    renderPortfolioGrid(buildGrid, buildCards, 'build');
  });

  if (!document.getElementById('about')) {
    var aboutSection = document.createElement('section');
    aboutSection.id = 'about';
    aboutSection.className = 'section-about-hero danica-about-page home-about-section';
    aboutSection.innerHTML = [
      '<div class="padding-global">',
        '<div class="section-about-wrapper">',
          '<div class="about-photo image-tallest danica-about-visual" aria-hidden="true">',
            '<img src="assets/danica-about-photo.png" alt="Danica browsing objects in a design shop">',
          '</div>',
          '<div class="about-text-wrapper">',
            '<div class="max-width-large">',
              '<div class="text-size-regular danica-about-copy">',
                '<span>Danica Hartawan</span>, Chinese-Indonesian researcher and engineer at UC Berkeley.',
                '<br><br>',
                'I always thought I&rsquo;d become a behavior technician - and in a way, I did (fun fact: I&rsquo;m a licensed behavior technician for autism). I&rsquo;ve long been fascinated by how people think, learn, and make decisions, and that curiosity now shapes the systems I build. Definitely a lifelong learner, always looking for something to humble me!',
                '<br><br>',
                '<div class="danica-recently">',
                  '<div class="danica-recently-label">Recently</div>',
                  '<ul>',
                    '<li>Previously, a Technical Product Intern at NVIDIA working on AI for knowledge workers and the open model ecosystem.</li>',
                    '<li>Building Blueberry, a tool I very much needed, aiming to bring back creative freedom to engineers and designers through CAD.</li>',
                    '<li>Teaching my first class on Alzheimer&rsquo;s.</li>',
                    '<li>I study how humans learn through active manipulation of 3D environments to inform the training of world-action models that learn spatial and causal relationships through interaction.</li>',
                    '<li>Analog journaling and reading non-fiction books, making video journals obsessively, caring for my 14 tortoises, and making a mean coffee.</li>',
                  '</ul>',
                '</div>',
              '</div>',
            '</div>',
          '</div>',
        '</div>',
      '</div>'
    ].join('');

    var footer = document.querySelector('.section-footer');
    var insertionPoint = footer && footer.previousElementSibling && footer.previousElementSibling.classList.contains('spacer-xxhuge')
      ? footer.previousElementSibling
      : footer;
    if (insertionPoint) insertionPoint.parentNode.insertBefore(aboutSection, insertionPoint);
  }

})();
