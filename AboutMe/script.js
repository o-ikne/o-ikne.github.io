// Tabs driven by the URL hash, so every tab has its own link (e.g. #publications).
// Without JavaScript all sections are simply shown one after the other.
(function () {
  var panels = document.querySelectorAll('.panel');
  var tabs = document.querySelectorAll('.tabs a');
  var ids = Array.prototype.map.call(panels, function (p) { return p.id; });

  document.documentElement.classList.add('js');

  function show(id) {
    if (ids.indexOf(id) === -1) id = 'about';
    panels.forEach(function (p) { p.hidden = p.id !== id; });
    tabs.forEach(function (t) {
      var on = t.getAttribute('href') === '#' + id;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
  }

  window.addEventListener('hashchange', function () {
    show(location.hash.slice(1));
    window.scrollTo(0, 0);
  });
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  show(location.hash.slice(1));
  window.addEventListener('load', function () { setTimeout(function () { window.scrollTo(0, 0); }, 0); });

  // Light / dark mode (choice remembered in this browser)
  var toggle = document.querySelector('.theme-toggle');
  if (toggle) toggle.addEventListener('click', function () {
    var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  // Keep the current tab when switching language
  var lang = document.querySelector('.lang');
  if (lang) lang.addEventListener('click', function () {
    lang.href = lang.getAttribute('href').split('#')[0] + location.hash;
  });

  // Publication filter
  var chips = document.querySelectorAll('.chip');
  var items = document.querySelectorAll('#publications [data-topic]');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var f = chip.dataset.filter;
      chips.forEach(function (c) { c.classList.toggle('active', c === chip); });
      items.forEach(function (el) {
        el.hidden = !(f === 'all' || el.dataset.topic === f);
      });
      var other = document.querySelector('.other');
      var anyOther = other && other.querySelector('li:not([hidden])');
      document.querySelector('.other-h').hidden = !anyOther;
      if (other) other.hidden = !anyOther;
    });
  });
})();
