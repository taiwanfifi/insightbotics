/* m13：手機的八個畫面（m10 的基礎上換了對照的晶片、部署流程、YOLOv8n 的最高記憶體、三欄對照、六站）。桌機上 #m13 帶 hidden 屬性不顯示，這裡的事件與觀察都不會觸發。
   ?static 或系統設定減少動態時，不加 .m13-on，所有畫面直接是最後狀態。 */
(function () {
  var root = document.getElementById('m13');
  if (!root || !window.matchMedia) return;
  var de = document.documentElement;
  var mq = window.matchMedia('(max-width:760px)');
  var still = location.search.indexOf('static') > -1 ||
    window.matchMedia('(prefers-reduced-motion:reduce)').matches ||
    !('IntersectionObserver' in window);
  var scns = [].slice.call(root.querySelectorAll('.q-scn'));
  function each(sel, fn, ctx) { [].slice.call((ctx || root).querySelectorAll(sel)).forEach(fn); }

  /* 03 八層：點任一層，下方說明換成那一層 */
  var lays = [].slice.call(root.querySelectorAll('.q-lay'));
  var panel = root.querySelector('.q-panel');
  function showLay(i) {
    lays.forEach(function (l, k) {
      l.classList.toggle('on', k === i);
      l.setAttribute('aria-pressed', k === i ? 'true' : 'false');
    });
    var l = lays[i];
    function put(key, text) { panel.querySelector('[data-p="' + key + '"]').textContent = text; }
    put('pos', i + 1);
    put('name', l.querySelector('.n').textContent);
    put('en', l.querySelector('.e').textContent);
    put('desc', l.querySelector('.d').textContent);
    put('own', l.querySelector('.o').textContent);
  }
  if (panel && lays.length) {
    lays.forEach(function (l, i) {
      l.parentNode.style.setProperty('--i', i);
      l.addEventListener('click', function () { showLay(i); });
    });
    showLay(3);
  }

  /* 08 六站：點中間四站之一，下方換成那一站的三個回答 */
  var stns = [].slice.call(root.querySelectorAll('.q-stn.srv'));
  function showRole(r) {
    stns.forEach(function (s) {
      var on = s.getAttribute('data-role') === r;
      s.classList.toggle('on', on);
      s.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    each('.q-rp', function (p) { p.classList.toggle('on', p.getAttribute('data-role') === r); });
  }
  stns.forEach(function (s) {
    s.addEventListener('click', function () { showRole(s.getAttribute('data-role')); });
  });
  var role = /[?&]role=(chip|module|device|brand)\b/.exec(location.search);
  if (role) showRole(role[1]);

  /* 依序出現用的序號 */
  each('.m13-st', function (e, i) { e.style.setProperty('--i', i); });
  each('.q-stn', function (e, i) { e.style.setProperty('--i', i); });

  /* 右側細線：現在在第幾個畫面 */
  var dots = document.createElement('nav');
  dots.className = 'm13-dots';
  dots.hidden = true;
  dots.setAttribute('aria-hidden', 'true');
  scns.forEach(function (s) {
    var a = document.createElement('a');
    a.href = '#' + s.id;
    a.tabIndex = -1;
    dots.appendChild(a);
  });
  document.body.appendChild(dots);
  var marks = [].slice.call(dots.children);
  var wait = false;
  function upd() {
    wait = false;
    if (!mq.matches) return;
    var line = window.innerHeight * 0.45, cur = 0;
    scns.forEach(function (s, i) { if (s.getBoundingClientRect().top <= line) cur = i; });
    marks.forEach(function (m, i) { m.classList.toggle('on', i === cur); });
    dots.classList.toggle('off', root.getBoundingClientRect().bottom < line);
  }
  function ask() { if (!wait) { wait = true; requestAnimationFrame(upd); } }
  window.addEventListener('scroll', ask, { passive: true });
  window.addEventListener('resize', ask);
  upd();

  /* 進入畫面時的一次性動態 */
  if (still) {
    scns.forEach(function (s) { s.classList.add('in'); });
    return;
  }

  function fmt(v, dp) {
    return v.toLocaleString('en-US', { minimumFractionDigits: dp, maximumFractionDigits: dp });
  }
  each('.q-cnt', function (c) {
    c.setAttribute('data-end', c.textContent);
    c.textContent = fmt(parseFloat(c.getAttribute('data-from')), +c.getAttribute('data-dp'));
  });
  function count(c, delay, dur) {
    var a = parseFloat(c.getAttribute('data-from')), b = parseFloat(c.getAttribute('data-to'));
    var dp = +c.getAttribute('data-dp'), t0 = null;
    function step(t) {
      if (t0 === null) t0 = t + delay;
      var k = Math.min(1, Math.max(0, (t - t0) / dur));
      var e = 1 - Math.pow(1 - k, 3);
      if (k < 1) { c.textContent = fmt(a + (b - a) * e, dp); requestAnimationFrame(step); }
      else c.textContent = c.getAttribute('data-end');
    }
    requestAnimationFrame(step);
  }
  var delays = { 'm13-1': 300, 'm13-2': 1000 };

  de.classList.add('m13-on');
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var s = e.target;
      io.unobserve(s);
      s.classList.add('in');
      each('.q-cnt', function (c) { count(c, delays[s.id] || 0, 900); }, s);
    });
  }, { threshold: 0.3 });
  scns.forEach(function (s) { io.observe(s); });
})();
