/* 語音轉錄頁 s4～s6（agent B） */
(function () {
  var root = document.documentElement;
  var isStatic = root.classList.contains('static');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* s4：隨捲動點亮時間軸節點 */
  var tl = document.querySelector('.s4-tl');
  if (tl) {
    var items = [].slice.call(tl.querySelectorAll('.s4-it'));
    var prog = tl.querySelector('.s4-prog');
    var all = function () {
      items.forEach(function (it) { it.classList.add('on'); });
      if (prog) prog.style.height = '100%';
    };
    if (isStatic || reduce) { all(); }
    else {
      var tick = false;
      var upd = function () {
        tick = false;
        var line = window.innerHeight * 0.72;
        var top = tl.getBoundingClientRect().top;
        items.forEach(function (it) {
          if (it.getBoundingClientRect().top < line) it.classList.add('on');
        });
        if (prog) prog.style.height = Math.max(0, line - top - 30) + 'px';
      };
      window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
      window.addEventListener('resize', upd);
      upd();
    }
  }

  /* s6：角色切換。桌機點了捲到該段；手機用 CSS 切換顯示。網址可帶 ?role=op|it|mg */
  var pick = document.querySelector('.s6-pick');
  if (pick) {
    var m = /[?&]role=(op|it|mg)\b/.exec(location.search);
    if (m) { var r = document.getElementById('s6-' + m[1]); if (r) r.checked = true; }
    var wide = function () { return window.innerWidth >= 760; };
    [].slice.call(pick.querySelectorAll('.s6-col')).forEach(function (col) {
      col.addEventListener('click', function () {
        var id = col.getAttribute('for').replace('s6-', '');
        var sec = document.getElementById(id);
        if (sec && wide()) setTimeout(function () { sec.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); }, 0);
      });
    });
    /* 桌機：捲到哪一段，上面對應的欄就亮 */
    if ('IntersectionObserver' in window && !isStatic) {
      var io = new IntersectionObserver(function (es) {
        if (!wide()) return;
        es.forEach(function (e) {
          if (e.isIntersecting) { var rr = document.getElementById('s6-' + e.target.id); if (rr) rr.checked = true; }
        });
      }, { rootMargin: '-40% 0px -55% 0px' });
      ['op', 'it', 'mg'].forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
    }
  }
})();
