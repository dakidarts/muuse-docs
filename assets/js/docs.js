/* MUUSE documentation interactions: menu, lightbox, copy, reveal, TOC. */
(function () {
  'use strict';

  // Year stamps
  document.querySelectorAll('[data-year]').forEach(function (node) { node.textContent = String(new Date().getFullYear()); });

  // Mobile menu
  var toggle = document.querySelector('[data-menu-toggle]');
  var nav = document.querySelector('[data-hud-nav]');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Lightbox
  var lightbox = document.querySelector('[data-lightbox]');
  if (lightbox) {
    var image = lightbox.querySelector('[data-lightbox-img]');
    var label = lightbox.querySelector('[data-lightbox-label]');
    var close = lightbox.querySelector('[data-lightbox-close]');
    document.querySelectorAll('.shot').forEach(function (shot) {
      shot.addEventListener('click', function () {
        var source = shot.querySelector('img');
        image.src = source.src;
        image.alt = source.alt;
        label.textContent = shot.getAttribute('data-label') || source.alt || '';
        lightbox.classList.add('is-open');
        document.body.style.overflow = 'hidden';
        close.focus();
      });
    });
    function hide() {
      lightbox.classList.remove('is-open');
      document.body.style.overflow = '';
    }
    close.addEventListener('click', hide);
    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox) hide();
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && lightbox.classList.contains('is-open')) hide();
    });
  }

  // Copy code
  document.querySelectorAll('pre').forEach(function (pre) {
    var button = document.createElement('button');
    button.type = 'button';
    button.textContent = 'COPY';
    button.setAttribute('aria-label', 'Copy code');
    Object.assign(button.style, {
      position: 'absolute', top: '8px', right: '8px', background: 'transparent',
      border: '1px solid rgba(226,232,240,.12)', color: 'rgba(226,232,240,.5)',
      font: '9px/1 "JetBrains Mono", monospace', letterSpacing: '.14em', padding: '5px 7px', cursor: 'pointer'
    });
    pre.style.position = 'relative';
    button.addEventListener('click', function () {
      var text = pre.querySelector('code') ? pre.querySelector('code').innerText : pre.innerText;
      (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(function () {
        button.textContent = 'COPIED';
        setTimeout(function () { button.textContent = 'COPY'; }, 1600);
      }, function () { button.textContent = 'SELECT'; });
    });
    pre.appendChild(button);
  });

  // Reveal
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(function (node) { observer.observe(node); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (node) { node.classList.add('in-view'); });
  }

  // Manual TOC highlight
  var links = document.querySelectorAll('.manual-side a[href^="#"]');
  if (links.length && 'IntersectionObserver' in window) {
    var map = {};
    links.forEach(function (link) { map[link.getAttribute('href').slice(1)] = link; });
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (link) { link.classList.remove('is-active'); });
        var active = map[entry.target.id];
        if (active) active.classList.add('is-active');
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    document.querySelectorAll('.manual-main section[id]').forEach(function (section) { sectionObserver.observe(section); });
  }
})();
