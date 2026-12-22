// English copy of ../nav.js: identical behaviour, only the burger aria-labels are in English.
(function () {
  var q = new URLSearchParams(location.search);
  /* nav bar and mega menu */
  var mega = document.getElementById('mega');
  var scrim = document.getElementById('scrim');
  var btns = [].slice.call(document.querySelectorAll('.mi[data-m]'));
  var panes = [].slice.call(document.querySelectorAll('.mp'));
  var burger = document.querySelector('.burger');
  var sheet = document.getElementById('sheet');
  var current = null, closeT = null;

  function open(key) {
    clearTimeout(closeT);
    current = key;
    btns.forEach(function (b) { b.setAttribute('aria-expanded', b.dataset.m === key ? 'true' : 'false'); });
    panes.forEach(function (p) { p.classList.toggle('on', p.dataset.p === key); });
    var b = btns.filter(function (x) { return x.dataset.m === key; })[0];
    if (b) {
      var mr = mega.getBoundingClientRect(), br = b.getBoundingClientRect();
      mega.style.setProperty('--cx', (br.left + br.width / 2 - mr.left) + 'px');
    }
    mega.classList.add('on');
    scrim.classList.add('on');
  }
  function close() {
    current = null;
    btns.forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
    mega.classList.remove('on');
    scrim.classList.remove('on');
  }
  function later() { clearTimeout(closeT); closeT = setTimeout(close, 180); }

  btns.forEach(function (b) {
    b.addEventListener('click', function () { current === b.dataset.m ? close() : open(b.dataset.m); });
    b.addEventListener('mouseenter', function () { if (matchMedia('(hover:hover)').matches) open(b.dataset.m); });
    b.addEventListener('mouseleave', later);
  });
  if (mega) {
    mega.addEventListener('mouseenter', function () { clearTimeout(closeT); });
    mega.addEventListener('mouseleave', later);
    mega.addEventListener('click', function (e) { if (e.target.closest('a')) close(); });
  }
  if (scrim) scrim.addEventListener('click', close);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { close(); setSheet(false); }
  });

  function setSheet(on) {
    if (!sheet) return;
    sheet.classList.toggle('on', on);
    burger.setAttribute('aria-expanded', on ? 'true' : 'false');
    burger.setAttribute('aria-label', on ? 'Close menu' : 'Open menu');
  }
  if (burger) burger.addEventListener('click', function () { setSheet(!sheet.classList.contains('on')); });
  if (sheet) sheet.addEventListener('click', function (e) { if (e.target.closest('a')) setSheet(false); });

  var m = q.get('menu');
  if (m) {
    var key = /^(platform|tech|apps|company)$/.test(m) ? m : 'platform';
    if (innerWidth < 1000) {
      setSheet(true);
      var d = sheet.querySelectorAll('details');
      var idx = ['platform', 'tech', 'apps', 'company'].indexOf(key);
      if (d[idx]) d[idx].open = true;
    } else {
      open(key);
    }
  }
})();
