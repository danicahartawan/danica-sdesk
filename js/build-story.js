(function () {
  var links = Array.from(document.querySelectorAll('[data-story-link]'));
  var sections = Array.from(document.querySelectorAll('[data-story-section]'));
  if (!links.length || !sections.length) return;

  function updateCurrentSection() {
    var current = sections[0].id;
    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= window.innerHeight * 0.36) current = section.id;
    });
    links.forEach(function (link) {
      if (link.getAttribute('href') === '#' + current) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }

  updateCurrentSection();
  window.addEventListener('scroll', updateCurrentSection, { passive: true });
})();
