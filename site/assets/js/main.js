/* Alexandra VA – interaktive Elemente (vanilla JS, keine Abhängigkeiten) */
(function () {
  'use strict';

  /* ---- Header: transparent oben, hell beim Scrollen ---- */
  var header = document.querySelector('.site-header');
  if (header && document.body.classList.contains('home')) {
    var onScroll = function () {
      header.classList.toggle('scrolled', window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---- Mobile-Navigation ---- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('open');
      var open = nav.classList.contains('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { nav.classList.remove('open'); });
    });
  }

  /* ---- Akkordeon (Leistungen) ---- */
  var items = document.querySelectorAll('.acc-item');
  function setBody(item, open) {
    var body = item.querySelector('.acc-body');
    if (!body) return;
    if (open) { body.style.maxHeight = body.scrollHeight + 'px'; }
    else { body.style.maxHeight = null; }
  }
  items.forEach(function (item) {
    var head = item.querySelector('.acc-head');
    if (!head) return;
    head.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      // Akkordeon: nur eines offen
      items.forEach(function (o) {
        if (o !== item) { o.classList.remove('open'); setBody(o, false); }
      });
      item.classList.toggle('open', !isOpen);
      setBody(item, !isOpen);
    });
  });
  // Erstes Element geöffnet starten
  if (items.length) { items[0].classList.add('open'); setBody(items[0], true); }
  // Höhe bei Resize aktualisieren
  window.addEventListener('resize', function () {
    document.querySelectorAll('.acc-item.open').forEach(function (o) { setBody(o, true); });
  });

  /* ---- Rezensions-Slider ---- */
  var track = document.querySelector('.reviews');
  var prev = document.querySelector('.rev-prev');
  var next = document.querySelector('.rev-next');
  if (track && prev && next) {
    function step() {
      var card = track.querySelector('.review');
      return card ? card.getBoundingClientRect().width + 26 : 360;
    }
    prev.addEventListener('click', function () { track.scrollBy({ left: -step(), behavior: 'smooth' }); });
    next.addEventListener('click', function () { track.scrollBy({ left: step(), behavior: 'smooth' }); });
  }
})();
