(function () {
  document.title = "Danica's desk";
  document.querySelectorAll('link[rel="icon"], link[rel="shortcut icon"], link[rel="apple-touch-icon"]').forEach(function (icon) {
    icon.remove();
  });
  var favicon = document.createElement('link');
  favicon.rel = 'icon';
  favicon.type = 'image/png';
  favicon.href = 'assets/danica-logo.png';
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

  if (heroHeading && !heroHeading.querySelector('.hero-typewriter')) {
    var firstBreak = Array.from(heroHeading.childNodes).find(function (node) {
      return node.nodeName === 'BR';
    });

    if (firstBreak) {
      var firstLineNodes = [];
      var firstLineCursor = heroHeading.firstChild;
      while (firstLineCursor && firstLineCursor !== firstBreak) {
        firstLineNodes.push(firstLineCursor);
        firstLineCursor = firstLineCursor.nextSibling;
      }
      var message = firstLineNodes.map(function (node) { return node.textContent; }).join('').trim();
      var nameElement = firstLineNodes.find(function (node) {
        return node.nodeType === Node.ELEMENT_NODE && node.matches('.homepage-header-text');
      });
      var name = nameElement ? nameElement.textContent.trim() : '';
      var messageParts = window.PortfolioLayout.splitTypewriterMessage(message, name);
      var firstLineStart = heroHeading.firstChild;
      var typewriter = document.createElement('span');
      typewriter.className = 'hero-typewriter';
      heroHeading.insertBefore(typewriter, firstLineStart);

      while (typewriter.nextSibling && typewriter.nextSibling !== firstBreak) {
        typewriter.appendChild(typewriter.nextSibling);
      }

      var ghost = document.createElement('span');
      ghost.className = 'hero-typewriter-ghost';
      ghost.setAttribute('aria-hidden', 'true');
      while (typewriter.firstChild) ghost.appendChild(typewriter.firstChild);

      var accessibleCopy = document.createElement('span');
      accessibleCopy.className = 'hero-typewriter-accessible';
      accessibleCopy.textContent = message;

      var typed = document.createElement('span');
      typed.className = 'hero-typewriter-copy';
      typed.setAttribute('aria-hidden', 'true');
      typed.innerHTML = '<span class="hero-typewriter-prefix"></span><span class="homepage-header-text hero-typewriter-name"></span><span class="hero-typewriter-suffix"></span><span class="hero-typewriter-caret"></span>';
      typewriter.appendChild(accessibleCopy);
      typewriter.appendChild(ghost);
      typewriter.appendChild(typed);

      var prefix = messageParts.prefix;
      var suffix = messageParts.suffix;
      var prefixNode = typed.querySelector('.hero-typewriter-prefix');
      var nameNode = typed.querySelector('.hero-typewriter-name');
      var suffixNode = typed.querySelector('.hero-typewriter-suffix');

      function renderTypewriter(count) {
        prefixNode.textContent = message.slice(0, Math.min(count, prefix.length));
        nameNode.textContent = count > prefix.length
          ? message.slice(prefix.length, Math.min(count, prefix.length + name.length))
          : '';
        suffixNode.textContent = count > prefix.length + name.length
          ? message.slice(prefix.length + name.length, count)
          : '';
      }

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        renderTypewriter(message.length);
        typewriter.classList.add('is-complete');
      } else {
        var character = 0;
        window.setTimeout(function typeNextCharacter() {
          character += 1;
          renderTypewriter(character);
          if (character < message.length) {
            window.setTimeout(typeNextCharacter, 48);
          } else {
            window.setTimeout(function () {
              typewriter.classList.add('is-complete');
            }, 700);
          }
        }, 450);
      }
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

    Array.from(filterNav.children).forEach(function (link) {
      if (link !== projectFilter && link !== experimentFilter) link.remove();
    });

    if (projectFilter) projectFilter.textContent = 'PROJECTS';
    if (experimentFilter) experimentFilter.textContent = 'EXPERIMENTS';

    filterNav.setAttribute('role', 'tablist');
    filterNav.setAttribute('aria-label', 'Portfolio category');
    projectFilter.id = 'portfolio-tab-projects';
    projectFilter.setAttribute('role', 'tab');
    projectFilter.setAttribute('aria-controls', 'portfolio-project-panel');
    experimentFilter.id = 'portfolio-tab-experiments';
    experimentFilter.setAttribute('role', 'tab');
    experimentFilter.setAttribute('aria-controls', 'portfolio-experiment-panel');

    var tabIndicator = document.createElement('span');
    tabIndicator.className = 'filter-tab-indicator';
    tabIndicator.setAttribute('aria-hidden', 'true');
    tabIndicator.innerHTML = '<span class="filter-tab-dot"></span>';
    filterNav.appendChild(tabIndicator);
    var activeCategoryFilter = projectFilter;
    var categoryIsSwitching = false;

    function updateTabAccessibility(activeFilter) {
      [projectFilter, experimentFilter].forEach(function (filter) {
        var isActive = filter === activeFilter;
        filter.setAttribute('aria-selected', String(isActive));
        filter.setAttribute('tabindex', isActive ? '0' : '-1');
      });
    }

    function updatePanelAccessibility(category) {
      if (projectGrid) projectGrid.setAttribute('aria-hidden', String(category !== 'work'));
      if (experimentGrid) experimentGrid.setAttribute('aria-hidden', String(category !== 'play'));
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
      if (filter !== projectFilter && filter !== experimentFilter) return;
      event.preventDefault();
      showCategory(filter === projectFilter ? 'work' : 'play', filter);
    }, true);

    filterNav.addEventListener('keydown', function (event) {
      if (event.target !== projectFilter && event.target !== experimentFilter) return;
      if (categoryIsSwitching) return;

      var nextFilter;
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        nextFilter = event.target === projectFilter ? experimentFilter : projectFilter;
      } else if (event.key === 'Home') {
        nextFilter = projectFilter;
      } else if (event.key === 'End') {
        nextFilter = experimentFilter;
      } else {
        return;
      }

      event.preventDefault();
      nextFilter.focus();
      showCategory(nextFilter === projectFilter ? 'work' : 'play', nextFilter);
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

  var projects = [
    {
      name: 'Cady',
      description: 'I&rsquo;m building Cady, a CAD tool that is actually useful for beginner designers and engineers.',
      media: 'assets/projects/cady-blueberry.mp4',
      poster: 'assets/projects/cady-blueberry-poster.jpg',
      width: 1920,
      height: 1080,
      scope: ['BEGINNER DESIGNERS + ENGINEERS'],
      className: 'is-cady',
      layout: 'landscape'
    },
    {
      name: 'Moldable',
      description: "Moldable is a way to preserve grandma's recipe and adapt it abroad.",
      links: [
        { label: 'moldable.kitchen', href: 'https://moldable.kitchen/' },
        { label: 'build vlog', href: 'https://youtu.be/CLfPRAAfsF8?si=2mQRQebrZyWqBuQX' }
      ],
      media: 'assets/projects/moldable.mp4',
      poster: 'assets/projects/moldable-poster.jpg',
      width: 1920,
      height: 1080,
      scope: ['MY GRANDMA'],
      layout: 'landscape'
    },
    {
      name: 'Lucid',
      description: 'At Lucid Motors, I deployed an internal long-running research tool in three weeks.',
      media: 'assets/projects/lucid.mp4',
      poster: 'assets/projects/lucid-poster.jpg',
      width: 1920,
      height: 1080,
      scope: ['NON-TECHNICAL RESEARCHERS'],
      layout: 'landscape'
    },
    {
      name: 'Bean',
      description: 'Bean turns a notes app for laundries into artifacts.',
      media: 'assets/projects/bean-research-launcher.mp4',
      poster: 'assets/projects/bean-research-launcher-poster.jpg',
      width: 1280,
      height: 720,
      scope: ['AI + CAD'],
      layout: 'landscape'
    },
    {
      name: 'Luxo',
      description: 'I built a real-life Pixar lamp.',
      media: 'assets/projects/luxo.mp4',
      poster: 'assets/projects/luxo-poster.jpg',
      width: 800,
      height: 800,
      scope: ['PERSONAL + CONSUMER AI'],
      layout: 'square'
    },
    {
      name: 'Toko',
      description: 'I built Toko for 4+ startups to create visual technical documentation and triage customer support.',
      image: 'assets/projects/toko.png',
      width: 2380,
      height: 2380,
      scope: ['STARTUPS'],
      layout: 'square'
    },
    {
      name: 'Yarn',
      description: 'I built Yarn with 40+ Berkeley Journalism students, exploring the intersection of local AI and physical + digital research notes.',
      media: 'assets/projects/yarn.mp4',
      poster: 'assets/projects/yarn-poster.jpg',
      width: 1920,
      height: 1080,
      scope: ['JOURNALISTS'],
      layout: 'landscape'
    },
    {
      name: 'NVIDIA',
      description: 'At NVIDIA, I built a Jupyter notebook for the PR team.',
      media: 'assets/projects/nvidia-dgx-jupyter-window.mp4',
      poster: 'assets/projects/nvidia-dgx-jupyter-window-poster.jpg',
      width: 1920,
      height: 1080,
      scope: ['PUBLIC RELATIONS'],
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

  renderPortfolioGrid(projectGrid, projectCards, 'work');
  renderPortfolioGrid(experimentGrid, experimentCards, 'play');

  window.addEventListener('resize', function () {
    renderPortfolioGrid(projectGrid, projectCards, 'work');
    renderPortfolioGrid(experimentGrid, experimentCards, 'play');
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
                    '<li>Building Cady, a tool I very much needed, aiming to bring back creative freedom to engineers and designers through CAD.</li>',
                    '<li>Teaching my first class on Alzheimer&rsquo;s.</li>',
                    '<li>Doing lots of research at my BAIR lab on children&rsquo;s pedagogy and vLLM model training.</li>',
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
