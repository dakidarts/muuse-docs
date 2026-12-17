/* MUUSE documentation interactions: menu, lightbox, copy, reveal, TOC. */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  // Year stamps
  document.querySelectorAll('[data-year]').forEach(function (node) { node.textContent = String(new Date().getFullYear()); });

  // Mobile menu
  var toggle = document.querySelector('[data-menu-toggle]');
  var nav = document.querySelector('[data-hud-nav]');
  function closeMenu() {
    if (!toggle || !nav) return;
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function (event) {
      event.stopPropagation();
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    document.addEventListener('click', function (event) {
      if (nav.classList.contains('is-open') && !nav.contains(event.target) && !toggle.contains(event.target)) closeMenu();
    });
    nav.querySelectorAll('a').forEach(function (link) { link.addEventListener('click', closeMenu); });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        closeMenu();
        toggle.focus();
      }
    });
  }

  // Lightbox with focus return + trap
  var lightbox = document.querySelector('[data-lightbox]');
  if (lightbox) {
    var image = lightbox.querySelector('[data-lightbox-img]');
    var label = lightbox.querySelector('[data-lightbox-label]');
    var close = lightbox.querySelector('[data-lightbox-close]');
    var lastTrigger = null;

    function openLightbox(shot) {
      var source = shot.querySelector('img');
      if (!source) return;
      lastTrigger = shot;
      image.src = source.currentSrc || source.src;
      image.alt = source.alt || '';
      label.textContent = shot.getAttribute('data-label') || source.alt || '';
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      document.querySelectorAll('main, header, footer').forEach(function (node) { node.setAttribute('inert', ''); });
      close.focus();
    }
    function hideLightbox() {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      document.querySelectorAll('main, header, footer').forEach(function (node) { node.removeAttribute('inert'); });
      if (lastTrigger) lastTrigger.focus();
      lastTrigger = null;
    }
    document.querySelectorAll('.shot').forEach(function (shot) {
      shot.addEventListener('click', function () { openLightbox(shot); });
    });
    close.addEventListener('click', hideLightbox);
    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox) hideLightbox();
    });
    document.addEventListener('keydown', function (event) {
      if (!lightbox.classList.contains('is-open')) return;
      if (event.key === 'Escape') { hideLightbox(); return; }
      if (event.key === 'Tab') {
        event.preventDefault();
        close.focus();
      }
    });
  }

  // Copy code buttons
  document.querySelectorAll('pre').forEach(function (pre) {
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'copy-btn';
    button.textContent = 'COPY';
    button.setAttribute('aria-label', 'Copy code block');
    button.addEventListener('click', function () {
      var block = pre.querySelector('code');
      var text = block ? block.innerText : pre.innerText;
      var done = function () {
        button.textContent = 'COPIED';
        setTimeout(function () { button.textContent = 'COPY'; }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { button.textContent = 'SELECT'; });
      } else {
        button.textContent = 'SELECT';
      }
    });
    pre.appendChild(button);
  });

  // Reveal
  var revealNodes = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealNodes.forEach(function (node) { observer.observe(node); });
  } else {
    revealNodes.forEach(function (node) { node.classList.add('in-view'); });
  }

  // Manual TOC highlight
  var links = document.querySelectorAll('.manual-side a[href^="#"]');
  if (links.length && 'IntersectionObserver' in window) {
    var map = {};
    links.forEach(function (link) { map[link.getAttribute('href').slice(1)] = link; });
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (link) { link.classList.remove('is-active'); link.removeAttribute('aria-current'); });
        var active = map[entry.target.id];
        if (active) { active.classList.add('is-active'); active.setAttribute('aria-current', 'location'); }
      });
    }, { rootMargin: '-18% 0px -68% 0px' });
    document.querySelectorAll('.manual-main section[id]').forEach(function (section) { sectionObserver.observe(section); });
  }
})();
