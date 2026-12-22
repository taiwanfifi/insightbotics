// 文章左側目錄：標出目前讀到的段落（*_a2 頁使用）
(function(){
  var links=[].slice.call(document.querySelectorAll('.tc-nav a[href^="#"]'));
  if(!links.length) return;
  var secs=links.map(function(a){return document.getElementById(a.getAttribute('href').slice(1));});
  function mark(){
    var y=window.scrollY+140, cur=0;
    secs.forEach(function(s,i){ if(s && s.getBoundingClientRect().top+window.scrollY<=y) cur=i; });
    links.forEach(function(a,i){ if(i===cur) a.setAttribute('aria-current','true'); else a.removeAttribute('aria-current'); });
  }
  window.addEventListener('scroll',mark,{passive:true});
  window.addEventListener('resize',mark);
  mark();
})();
