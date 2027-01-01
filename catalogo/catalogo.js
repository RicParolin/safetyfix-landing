(function () {
  var $ = function (id) { return document.getElementById(id); };
  var all = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  function load(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (x) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (x) {} }
  var cart = load('sf-pedido', {}), form = load('sf-form', {});
  var wa = function (m) { return 'https://wa.me/' + WHATS + '?text=' + encodeURIComponent(m); };

  // busca e categorias
  var cat = '', cards = all('.card');
  var norm = function (s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
  function filter() {
    var q = norm($('q').value.trim()), n = 0;
    cards.forEach(function (c) {
      var ok = (!cat || c.dataset.cat === cat) && norm(c.dataset.s).indexOf(q) > -1;
      c.hidden = !ok;
      if (ok) n += c.querySelectorAll('.badge span').length;
    });
    $('count').textContent = n + (n === 1 ? ' código' : ' códigos');
    $('empty').hidden = n > 0;
  }
  $('q').addEventListener('input', filter);
  all('.f').forEach(function (b) {
    b.addEventListener('click', function () {
      all('.f').forEach(function (x) { x.classList.toggle('on', x === b); });
      cat = b.dataset.f; filter();
      $('count').scrollIntoView({ block: 'center' });
    });
  });

  // pedido
  function message() {
    var lines = Object.keys(cart).map(function (c) { return '• ' + cart[c] + 'x ' + c + ' - ' + NAMES[c]; });
    var who = $('c-nome').value.trim();
    return 'Olá! Quero uma cotação:\n' + lines.join('\n') + (who ? '\n\nNome/empresa: ' + who : '');
  }
  function el(tag, text, cls) { var e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; }
  function render() {
    var codes = Object.keys(cart).filter(function (c) { return NAMES[c]; });
    var units = codes.reduce(function (s, c) { return s + cart[c]; }, 0);
    $('fab').hidden = units === 0;
    $('fab-n').textContent = units;
    var ul = $('list'); ul.textContent = '';
    if (!codes.length) ul.appendChild(el('li', 'Sua lista está vazia.'));
    codes.forEach(function (c) {
      var li = el('li'), info = el('div'), q = el('div', '', 'q');
      info.appendChild(el('b', c)); info.appendChild(document.createTextNode(NAMES[c]));
      var minus = el('button', '−'), plus = el('button', '+');
      minus.type = plus.type = 'button';
      minus.setAttribute('aria-label', 'Menos um ' + c); plus.setAttribute('aria-label', 'Mais um ' + c);
      minus.onclick = function () { if (--cart[c] < 1) delete cart[c]; save('sf-pedido', cart); render(); };
      plus.onclick = function () { cart[c]++; save('sf-pedido', cart); render(); };
      q.appendChild(minus); q.appendChild(el('span', cart[c])); q.appendChild(plus);
      li.appendChild(info); li.appendChild(q); ul.appendChild(li);
    });
    $('send').href = wa(message());
  }
  all('[data-add]').forEach(function (b) {
    b.addEventListener('click', function () {
      var c = b.dataset.add; cart[c] = (cart[c] || 0) + 1; save('sf-pedido', cart); render();
      b.classList.add('ok'); setTimeout(function () { b.classList.remove('ok'); }, 700);
      var f = $('fab'); f.classList.remove('pop'); void f.offsetWidth; f.classList.add('pop');
    });
  });
  function drawer(open) { $('drawer').hidden = $('shade').hidden = !open; if (open) $('close').focus(); }
  $('fab').onclick = function () { drawer(true); };
  $('close').onclick = $('shade').onclick = function () { drawer(false); };
  document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') drawer(false); });
  $('clear').onclick = function () { cart = {}; save('sf-pedido', cart); render(); };
  $('copy').onclick = function () {
    var b = this;
    var done = function (t) { b.textContent = t; setTimeout(function () { b.textContent = 'Copiar pedido'; }, 1800); };
    try { navigator.clipboard.writeText(message()).then(function () { done('Pedido copiado'); }, function () { done('Não foi possível copiar'); }); }
    catch (x) { done('Não foi possível copiar'); }
  };

  // formulário de vidro
  var fields = ['v-modelo', 'v-chassi', 'v-cam', 'c-nome'];
  function glass() {
    $('v-send').href = wa('Olá! Quero cotar um vidro.\nModelo, ano e versão: ' + $('v-modelo').value +
      '\nChassi: ' + $('v-chassi').value + '\nCâmera ou sensor: ' + $('v-cam').value);
  }
  fields.forEach(function (id) {
    if (form[id]) $(id).value = form[id];
    $(id).addEventListener('input', function () { form[id] = $(id).value; save('sf-form', form); glass(); render(); });
  });
  $('vf').addEventListener('submit', function (ev) { ev.preventDefault(); });

  // vitrine do topo
  var imgs = all('.rot img'), i = 0;
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setInterval(function () {
      imgs[i].classList.remove('on'); i = (i + 1) % imgs.length; imgs[i].classList.add('on');
      $('hc').textContent = imgs[i].dataset.c; $('hn').textContent = imgs[i].dataset.n;
    }, 2600);
  }
  glass(); render(); filter();
})();
