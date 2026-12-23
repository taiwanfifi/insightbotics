// English menu cards (version B): each of the four menus has its own card on the right.
// Usage: <script src="navdemo.en.js"></script> after nav.en.js. ?open=platform|tech|apps|company keeps a menu open.
(function () {
  var mega = document.getElementById('mega');
  if (!mega) return;
  var orig = mega.querySelector('a.mcard');
  if (!orig) return;
  var KEYS = ['platform', 'tech', 'apps', 'company'];
  var MAIL = 'william@insightbotics.com';
  var UP = '../';
  var LOGO = '<img src="../assets/onebit_logo_white.svg" alt="Onebit">';
  function nb(s) { return '<span class="nv-nb">' + s + '</span>'; }
  function el(html) { var d = document.createElement('div'); d.innerHTML = html; return d.firstElementChild; }
  var GOS = '<span class="gos"><a class="go" href="' + UP + 'about.html">About Insightbotics</a><a class="mail" href="mailto:' + MAIL + '">' + MAIL + '</a></span>';

  function layers() {
    var s = '', y, i;
    for (i = 0; i < 8; i++) {
      y = 4 + i * 15;
      s += (i === 3 || i === 4)
        ? '<rect x="0.5" y="' + y + '" width="150" height="11" rx="2" fill="#2B62F0" stroke="#2B62F0"/>'
        : '<rect x="0.5" y="' + y + '" width="150" height="11" rx="2" fill="none" stroke="#8FA3C9"/>';
    }
    return '<span class="fig"><svg viewBox="0 0 284 124" aria-hidden="true">' + s +
      '<text class="g" x="164" y="13.5">Applications</text>' +
      '<text class="w" x="164" y="58.5">Compiler</text>' +
      '<text class="w" x="164" y="73.5">Runtime</text>' +
      '<path d="M222 50.5h6v22h-6" fill="none" stroke="#fff"/>' +
      '<text class="w n" x="236" y="65.5" style="font-weight:600">Onebit</text>' +
      '<text class="g" x="164" y="118.5">Hardware</text>' +
      '</svg></span>';
  }
  function bars() {
    // scale: 3,205 KiB = 250px; 1,525 -> 119; budget 1,536 -> 119.8
    return '<span class="fig"><svg viewBox="0 0 284 124" aria-hidden="true">' +
      '<text class="g" x="0" y="34">Vendor tool <tspan class="n">3,205 KiB</tspan></text>' +
      '<rect x="0.5" y="42.5" width="250" height="13" rx="2" fill="none" stroke="#8FA3C9"/>' +
      '<rect x="0.5" y="82.5" width="119" height="13" rx="2" fill="#2B62F0" stroke="#2B62F0"/>' +
      '<text class="w" x="132" y="93"><tspan class="n" style="font-weight:600">Onebit</tspan> about <tspan class="n">1,525 KiB</tspan></text>' +
      '<path d="M120.5 18v100" fill="none" stroke="#fff" stroke-dasharray="3 3"/>' +
      '<text class="w" x="128" y="12">Budget <tspan class="n">1,536 KiB</tspan></text>' +
      '</svg></span>';
  }
  function pieces() {
    var s = '', i, x;
    for (i = 0; i < 5; i++) {
      x = 0.5 + i * 59.75;
      s += '<rect x="' + x + '" y="14.5" width="44" height="58" rx="4" fill="none" stroke="#fff"/>' +
        '<path d="M' + (x + 9) + ' 30.5h26M' + (x + 9) + ' 38.5h26M' + (x + 9) + ' 46.5h16" fill="none" stroke="#8FA3C9"/>' +
        '<text class="w n" x="' + (x + 22) + '" y="64" text-anchor="middle">' + (i + 1) + '</text>';
    }
    return '<span class="fig"><svg viewBox="0 0 284 124" aria-hidden="true">' + s +
      '<path d="M0.5 84v6h283v-6" fill="none" stroke="#8FA3C9"/>' +
      '<text x="0" y="112">FracShield</text>' +
      '<text class="g" x="284" y="112" text-anchor="end">Default: 5 of 5</text>' +
      '</svg></span>';
  }
  var B = {
    platform:
      '<a class="mcard b" href="' + UP + 'onebit.html">' + layers() +
      '<h3>' + nb('Onebit covers two layers:') + ' ' + nb('the compiler and the runtime') + '</h3>' +
      '<span class="go">Meet Onebit</span></a>',
    tech:
      '<a class="mcard b" href="' + UP + 'benchmarks.html">' + bars() +
      '<h3>' + nb('Memory allocation about 52% lower;') + ' ' + nb('passed co-simulation') + ' ' + nb('under a memory limit') + '</h3>' +
      '<span class="go">See the benchmark numbers</span></a>',
    apps:
      '<a class="mcard b" href="' + UP + 'fracshield.html">' + pieces() +
      '<h3>' + nb('Encrypted, then split into fragments;') + ' ' + nb('too few fragments') + ' ' + nb('cannot be restored') + '</h3>' +
      '<span class="go">See FracShield</span></a>',
    company:
      '<div class="mcard b"><span class="fig logo">' + LOGO + '<span>Insightbotics</span></span>' +
      '<h3>' + nb('From the ground up,') + ' ' + nb('bringing AI into the real world') + '</h3>' +
      GOS + '</div>'
  };

  var box = document.createElement('div');
  box.className = 'mcx';
  var def = {};
  KEYS.forEach(function (k) { var c = el(B[k]); c.setAttribute('data-k', k); def[k] = c; box.appendChild(c); });
  orig.parentNode.replaceChild(box, orig);

  var shown = null;
  function sync() {
    var p = mega.querySelector('.mp.on');
    var card = def[p ? p.dataset.p : 'platform'];
    if (card === shown) return;
    if (shown) shown.classList.remove('on');
    shown = card;
    if (shown) shown.classList.add('on');
  }
  sync();
  new MutationObserver(sync).observe(mega.querySelector('.mpanes'), { attributes: true, attributeFilter: ['class'], subtree: true });

  var q = new URLSearchParams(location.search);
  var o = q.get('open');
  if (o && KEYS.indexOf(o) > -1) {
    var btn = document.querySelector('.mi[data-m="' + o + '"]');
    document.addEventListener('mouseleave', function (e) {
      var t = e.target;
      if (t === mega || (t.classList && t.classList.contains('mi'))) e.stopPropagation();
    }, true);
    var pin = function () {
      if (btn && btn.getAttribute('aria-expanded') !== 'true') btn.click();
      mega.classList.add('pin');
      sync();
    };
    if (document.readyState === 'complete') pin(); else window.addEventListener('load', pin);
  }
})();
