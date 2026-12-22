// 導覽列下拉選單示範：四個選單右側各有自己的卡片（A／B／C 三種做法共用這一支）
// 用法：<script src="navdemo.js" data-v="A|B|C"></script>，放在 nav.js 之後。
// 網址參數：?open=platform|tech|apps|company 載入後打開該選單並保持開啟；C 版另有 &item=<第幾個>。
(function () {
  var V = (document.currentScript && document.currentScript.getAttribute('data-v')) || 'A';
  var mega = document.getElementById('mega');
  if (!mega) return;
  var orig = mega.querySelector('a.mcard');
  if (!orig) return;
  var KEYS = ['platform', 'tech', 'apps', 'company'];
  var MAIL = 'william@insightbotics.com';
  var LOGO = '<img src="assets/onebit_logo_white.svg" alt="Onebit">';

  function nb(s) { return '<span class="nv-nb">' + s + '</span>'; }
  function el(html) { var d = document.createElement('div'); d.innerHTML = html; return d.firstElementChild; }
  var GOS = '<span class="gos"><a class="go" href="about.html">關於群悦資通</a><a class="mail" href="mailto:' + MAIL + '">' + MAIL + '</a></span>';

  /* ── A 版：每個選單一個重點數字或一句話（技術＝原本那張，直接複製） ── */
  var A = {
    tech:
      '<a class="mcard" href="benchmarks.html">' + LOGO +
      '<h3>' + nb('經 Onebit 處理後，') + nb('模型輸出逐位元相同') + '</h3>' +
      '<p class="big">4,800<small>張 CPU 參考測試影像</small></p>' +
      '<p>另有 12 張受限記憶體聯合模擬' + nb('測試影像，輸出同樣逐位元一致。') + '</p>' +
      '<p class="sc">比對對象是未經 Onebit 處理的' + nb('同一個全整數量化模型。') + '</p>' +
      '<span class="go">看量測條件</span></a>',
    apps:
      '<a class="mcard" href="fracshield.html"><span class="tag">資安</span>' +
      '<h3>' + nb('碎形盾 FracShield：') + nb('加密後拆成碎片，') + nb('未達片數無法還原') + '</h3>' +
      '<p class="big">5<i>取</i>5<small>預設</small></p>' +
      '<p>五片分送不同的硬碟、機房或保管人，' + nb('五片到齊、再加上機關金鑰，') + nb('才能還原。') + '</p>' +
      '<p class="sc">碎片讀回還原、與原檔比對相同' + nb('才回報成功。') + '</p>' +
      '<span class="go">看碎形盾</span></a>',
    company:
      '<div class="mcard"><span class="tag">群悦資通 Insightbotics</span>' +
      '<h3>' + nb('從底層出發，') + nb('讓 AI 真正走進現實') + '</h3>' +
      '<p class="big">4<small>個應用領域</small></p>' +
      '<p>由國立臺灣大學電機工程學系' + nb('背景組成的研發團隊。') + '</p>' +
      '<p class="sc">語音、視覺、資安、長照溝通，' + nb('出自同一支團隊。') + '</p>' +
      GOS + '</div>'
  };

  /* ── B 版：每張卡上半一個白線小圖，下半一句話加連結 ── */
  function layers() {
    var s = '', y, i;
    for (i = 0; i < 8; i++) {
      y = 4 + i * 15;
      s += (i === 3 || i === 4)
        ? '<rect x="0.5" y="' + y + '" width="150" height="11" rx="2" fill="#2B62F0" stroke="#2B62F0"/>'
        : '<rect x="0.5" y="' + y + '" width="150" height="11" rx="2" fill="none" stroke="#8FA3C9"/>';
    }
    return '<span class="fig"><svg viewBox="0 0 284 124" aria-hidden="true">' + s +
      '<text class="g" x="164" y="13.5">應用</text>' +
      '<text class="w" x="164" y="58.5">編譯器</text>' +
      '<text class="w" x="164" y="73.5">執行系統</text>' +
      '<path d="M222 50.5h6v22h-6" fill="none" stroke="#fff"/>' +
      '<text class="w n" x="236" y="65.5" style="font-weight:600">Onebit</text>' +
      '<text class="g" x="164" y="118.5">硬體</text>' +
      '</svg></span>';
  }
  function bars() {
    // 比例：3,205 KiB = 250px；1,525 → 119；預算 1,536 → 119.8
    return '<span class="fig"><svg viewBox="0 0 284 124" aria-hidden="true">' +
      '<text class="g" x="0" y="34">原廠工具 <tspan class="n">3,205 KiB</tspan></text>' +
      '<rect x="0.5" y="42.5" width="250" height="13" rx="2" fill="none" stroke="#8FA3C9"/>' +
      '<rect x="0.5" y="82.5" width="119" height="13" rx="2" fill="#2B62F0" stroke="#2B62F0"/>' +
      '<text class="w" x="132" y="93"><tspan class="n" style="font-weight:600">Onebit</tspan> 約 <tspan class="n">1,525 KiB</tspan></text>' +
      '<path d="M120.5 18v100" fill="none" stroke="#fff" stroke-dasharray="3 3"/>' +
      '<text class="w" x="128" y="12">預算 <tspan class="n">1,536 KiB</tspan></text>' +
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
      '<text x="0" y="112">碎形盾 FracShield</text>' +
      '<text class="g" x="284" y="112" text-anchor="end">預設 5 取 5</text>' +
      '</svg></span>';
  }
  var B = {
    platform:
      '<a class="mcard b" href="onebit.html">' + layers() +
      '<h3>' + nb('Onebit 負責') + nb('編譯器與執行系統這兩層') + '</h3>' +
      '<span class="go">認識 Onebit</span></a>',
    tech:
      '<a class="mcard b" href="benchmarks.html">' + bars() +
      '<h3>' + nb('記憶體配置降低約 52%，') + nb('通過受限記憶體聯合模擬') + '</h3>' +
      '<span class="go">看實測數字</span></a>',
    apps:
      '<a class="mcard b" href="fracshield.html">' + pieces() +
      '<h3>' + nb('加密後拆成碎片，') + nb('未達片數無法還原') + '</h3>' +
      '<span class="go">看碎形盾</span></a>',
    company:
      '<div class="mcard b"><span class="fig logo">' + LOGO + '<span>群悦資通 Insightbotics</span></span>' +
      '<h3>' + nb('從底層出發，') + nb('讓 AI 真正走進現實') + '</h3>' +
      GOS + '</div>'
  };

  /* ── C 版：每個連結項目自己的卡（順序＝選單裡由上到下、由左到右的順序） ── */
  var ARROW = '<i>→</i>';
  var C = {
    platform: [
      { h: nb('降低原尺寸模型的') + nb('工作記憶體需求'), big: '<p class="big">約 52%<small>工作記憶體配置降低</small></p>',
        p: '模型不改、權重不改、解析度不縮，' + nb('Onebit 重新規劃計算') + nb('與記憶體的使用。'), go: '認識 Onebit' },
      { h: nb('把模型翻成') + nb('晶片的指令'), big: '<p class="big kw">第 4 層<small>由上往下，共 8 層</small></p>',
        p: '把模型翻譯成這顆晶片能執行的指令，' + nb('並決定計算的順序') + nb('和記憶體怎麼用。'), go: '看 AI 編譯器' },
      { h: nb('模型在晶片上') + nb('執行時的管理'), big: '<p class="big kw">第 5 層<small>由上往下，共 8 層</small></p>',
        p: '模型在晶片上跑的時候，負責管理' + nb('執行過程、調度硬體的') + nb('那一套程式。'), go: '看 AI 執行系統' },
      { h: nb('把數值換成') + nb('晶片算得動的格式'), big: '<p class="big">8<small>位元整數</small></p>',
        p: '量化動的是模型的數值；Onebit 不動模型，' + nb('重新規劃計算與記憶體。') + nb('兩者可以搭配。'), go: '看模型量化' }
    ],
    tech: [
      { h: nb('YOLOv8n 640 × 640，') + nb('工作記憶體配置') + nb('降低約 52%'), big: '<p class="big"><s>3,205</s>' + ARROW + '1,525<small>KiB</small></p>',
        p: '通過 1,536 KiB 限制下的聯合模擬驗證。' + nb('同一記憶體預算下，') + nb('小物體辨識 11.15 → 17.76 AP。'), go: '看 YOLOv8n 實測' },
      { h: nb('YOLOv8n 的數字') + nb('和怎麼量的'), big: '<p class="big">1,536<small>KiB 工作記憶體預算</small></p>',
        p: '驗證採主機端與 Arm Corstone‑300 模擬器' + nb('聯合執行；記憶體數字') + nb('限模型推論工作區。'), go: '看量測條件' }
    ],
    apps: [
      { h: nb('繁體中文語音辨識') + nb('與大規模轉寫'), big: '<p class="big">2<small>份逐字稿</small></p>',
        p: '同一通錄音，產出一般版與' + nb('去識別化版；') + nb('兩個版本分別加密。'), go: '看語音轉錄' },
      { h: nb('每個人') + nb('聽自己的語言'), big: '<p class="big">10<small>種語言</small></p>',
        p: '手機或電腦都能進，每位與會者' + nb('各自選擇要聽的語言。'), go: '看 BirdHour' },
      { h: nb('以語音互動') + nb('做即時客服'), big: '<p class="big kw">直接說</p>',
        p: '客人直接開口說需求，' + nb('系統聽懂之後，') + nb('用語音回應。'), go: '看語音即時客服' },
      { h: nb('AI 視覺在設備裡') + nb('直接運行'), big: '<p class="big"><s>11.15</s>' + ARROW + '17.76<small>AP</small></p>',
        p: '同一顆晶片、同一個記憶體預算，' + nb('小物體辨識相對提升 59%；') + nb('差異來自輸入解析度。'), go: '看邊緣視覺' },
      { h: nb('加密後拆成碎片，') + nb('片數不足無法還原'), big: '<p class="big">AES-256-GCM</p>',
        p: '分段加密，每一段都附驗證碼；' + nb('碎片寫入後') + nb('全部讀回檢查。'), go: '看碎形盾' },
      { h: nb('用眼睛') + nb('表達需求'), big: '<p class="big kw">一支舊手機</p>',
        p: '長輩用眨眼或轉動眼睛選出' + nb('要說的那一句；') + nb('影像不上雲端。'), go: '看邊緣眼動溝通' }
    ],
    company: [
      { h: nb('從底層出發，') + nb('讓 AI 真正走進現實'), big: '<p class="big">4<small>個應用領域</small></p>',
        p: '語音、視覺、資安、長照溝通，' + nb('出自同一支團隊、') + nb('同一種底層工程功夫。'), go: '關於群悦資通' },
      { h: nb('合作、採購') + nb('或任何問題'), big: '<p class="big em">' + MAIL + '</p>',
        p: '寫信給我們。', go: '寫信' }
    ]
  };

  /* ── 組出卡片，疊在原本那張卡的位置 ── */
  var box = document.createElement('div');
  box.className = 'mcx';
  var def = {};          // 每個選單的預設卡
  var itemCards = [];    // C 版：{a: 連結項目, card: 卡片}
  var first = orig.cloneNode(true);

  KEYS.forEach(function (k) {
    var src = (V === 'B') ? B[k] : (k === 'platform' ? null : A[k]);
    var c = src ? el(src) : first;
    c.setAttribute('data-k', k);
    def[k] = c;
    box.appendChild(c);
  });

  if (V === 'C') {
    KEYS.forEach(function (k) {
      var links = [].slice.call(mega.querySelectorAll('.mp[data-p="' + k + '"] .ml a'));
      links.forEach(function (a, i) {
        var d = C[k][i];
        if (!d) return;
        var ic = a.querySelector('.ic svg');
        var name = a.querySelector('b').textContent;
        var c = el('<a class="mcard" href="' + a.getAttribute('href') + '"><span class="tag">' +
          (ic ? ic.outerHTML : '') + '<b>' + name + '</b></span><h3>' + d.h + '</h3>' + d.big +
          '<p>' + d.p + '</p><span class="go">' + d.go + '</span></a>');
        box.appendChild(c);
        itemCards.push({ a: a, card: c, k: k });
      });
    });
  }

  orig.parentNode.replaceChild(box, orig);

  var shown = null;
  function show(card) {
    if (card === shown) return;
    if (shown) shown.classList.remove('on');
    shown = card;
    if (shown) shown.classList.add('on');
  }
  function activeKey() {
    var p = mega.querySelector('.mp.on');
    return p ? p.dataset.p : 'platform';
  }
  var hovered = null;
  function sync() {
    var k = activeKey();
    if (hovered && hovered.k !== k) setHover(null);
    show(hovered ? hovered.card : def[k]);
  }
  function setHover(it) {
    if (hovered) hovered.a.classList.remove('hv');
    hovered = it;
  }
  sync();
  // nav.js 切換選單時是改 .mp 的 class，跟著它換卡
  new MutationObserver(sync).observe(mega.querySelector('.mpanes'), { attributes: true, attributeFilter: ['class'], subtree: true });

  if (V === 'C') {
    itemCards.forEach(function (it) {
      function on() { setHover(it); sync(); }
      it.a.addEventListener('mouseenter', on);
      it.a.addEventListener('focus', on);
      it.a.addEventListener('blur', function () { if (hovered === it) { setHover(null); sync(); } });
    });
    // 滑鼠離開左側清單（例如移到右邊卡片上）就回到該選單的預設卡
    [].forEach.call(mega.querySelectorAll('.mp'), function (p) {
      p.addEventListener('mouseleave', function () { setHover(null); sync(); });
    });
  }

  /* ── 網址參數：?open= 保持開啟；C 版 &item= 模擬滑到第幾個項目 ── */
  var q = new URLSearchParams(location.search);
  var o = q.get('open');
  if (o && KEYS.indexOf(o) > -1) {
    var btn = document.querySelector('.mi[data-m="' + o + '"]');
    // 擋掉 nav.js 的「滑鼠離開就關」，選單按鈕才會一直維持選取的樣子；面板本身由 .pin 樣式固定開著
    document.addEventListener('mouseleave', function (e) {
      var t = e.target;
      if (t === mega || (t.classList && t.classList.contains('mi'))) e.stopPropagation();
    }, true);
    function pin() {
      if (btn && btn.getAttribute('aria-expanded') !== 'true') btn.click();
      mega.classList.add('pin');
      sync();
      var n = parseInt(q.get('item'), 10);
      if (V === 'C' && n) {
        var list = itemCards.filter(function (it) { return it.k === o; });
        if (list[n - 1]) { setHover(list[n - 1]); list[n - 1].a.classList.add('hv'); sync(); }
      }
    }
    if (document.readyState === 'complete') pin(); else window.addEventListener('load', pin);
  }
})();
