(function () {
  var layers = [].slice.call(document.querySelectorAll('.layers .lay'));
  var panel = document.getElementById('panel');
  if (!layers.length || !panel) return;

  var map = panel.querySelector('.panel-map');
  var el = {
    pos: document.getElementById('p-pos'),
    name: document.getElementById('p-name'),
    en: document.getElementById('p-en'),
    desc: document.getElementById('p-desc'),
    own: document.getElementById('p-own')
  };

  layers.forEach(function (lay) {
    var tick = document.createElement('i');
    if (lay.classList.contains('core')) tick.className = 'core';
    map.appendChild(tick);
  });
  var ticks = [].slice.call(map.children);

  function show(i) {
    var lay = layers[i];
    layers.forEach(function (l, k) {
      l.classList.toggle('on', k === i);
      ticks[k].classList.toggle('on', k === i);
      l.querySelector('.slab').setAttribute('aria-pressed', k === i ? 'true' : 'false');
    });
    el.pos.textContent = i + 1;
    el.name.textContent = lay.querySelector('.n').textContent;
    el.en.textContent = lay.querySelector('.e').textContent;
    el.desc.textContent = lay.querySelector('.d').textContent;
    el.own.textContent = lay.querySelector('.own em').textContent;
    panel.classList.toggle('is-core', lay.classList.contains('core'));
  }

  layers.forEach(function (lay, i) {
    var slab = lay.querySelector('.slab');
    slab.addEventListener('mouseenter', function () { show(i); });
    slab.addEventListener('focus', function () { show(i); });
    slab.addEventListener('click', function () { show(i); });
  });

  show(3);
})();
