/* Seletor de cores da página do aplicativo Mulher em Ciclos.
   Carregado no <head>; a escolha fica só no navegador de quem visita (localStorage 'mmTema').
   Sem escolha, a página continua como era: rosa, e escura quando o aparelho está no modo escuro. */
(function () {
  var KEY = 'mmTema';
  var TEMAS = [
    { id: 'rosa', nome: 'Rosa', cor: '#a3305a' },
    { id: 'escuro', nome: 'Escuro', cor: '#14171f' },
    { id: 'lilas', nome: 'Lilás', cor: '#6d3fa0' },
    { id: 'menta', nome: 'Menta', cor: '#1f7a66' },
    { id: 'pessego', nome: 'Pêssego', cor: '#c2542d' },
    { id: 'azul', nome: 'Azul', cor: '#2a6fa8' }
  ];
  var ids = TEMAS.map(function (t) { return t.id; });

  function lido() { try { var v = localStorage.getItem(KEY); return ids.indexOf(v) >= 0 ? v : null; } catch (e) { return null; } }
  function gravar(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function sistema() { return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'escuro' : 'rosa'; }

  var css = '' +
    'html[data-theme="rosa"]{color-scheme:light;--bg:#fff;--fg:#1d2433;--muted:#5b6475;--accent:#a3305a;--accent-soft:#fbe9f0;--line:#e3e6ec;--card:#fafbfd}' +
    'html[data-theme="escuro"]{color-scheme:dark;--bg:#14171f;--fg:#e8eaf0;--muted:#a3abbb;--accent:#f08ab0;--accent-soft:#2b1c25;--line:#2a2f3b;--card:#1b1f29}' +
    'html[data-theme="lilas"]{color-scheme:light;--bg:#fcfaff;--fg:#2a1f3d;--muted:#6a5d80;--accent:#6d3fa0;--accent-soft:#efe6fa;--line:#e2d9f0;--card:#faf7ff}' +
    'html[data-theme="menta"]{color-scheme:light;--bg:#f8fdfb;--fg:#17332c;--muted:#4f6e65;--accent:#1f7a66;--accent-soft:#def3ec;--line:#d3e8e0;--card:#f5fbf8}' +
    'html[data-theme="pessego"]{color-scheme:light;--bg:#fffaf6;--fg:#3a2418;--muted:#7a5c4b;--accent:#c2542d;--accent-soft:#fde8dc;--line:#f1dccd;--card:#fffbf8}' +
    'html[data-theme="azul"]{color-scheme:light;--bg:#f9fcff;--fg:#172a3d;--muted:#51677d;--accent:#2a6fa8;--accent-soft:#e1eef9;--line:#d5e4f1;--card:#f6fafd}' +
    /* botão cheio: texto escuro no tema escuro (cor de destaque clara) */
    'html[data-theme="escuro"] .btn,html[data-theme="escuro"] .login-medicos:hover{color:#14171f}' +
    /* seletor */
    '.temas{position:absolute;top:12px;left:12px;display:flex;align-items:center;gap:7px}' +
    '.temas .tl{font-size:.8rem;color:var(--muted);margin-right:2px}' +
    '.temas button{width:24px;height:24px;border-radius:50%;border:2px solid var(--line);padding:0;cursor:pointer;background:var(--c)}' +
    '.temas button[aria-pressed="true"]{border-color:var(--accent);box-shadow:0 0 0 2px var(--accent-soft),0 0 0 4px var(--accent)}' +
    '.temas button:focus-visible{outline:2px solid var(--accent);outline-offset:3px}' +
    '@media (max-width:560px){.temas .tl{display:none}.temas{gap:6px}.temas button{width:22px;height:22px}}';

  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  var atual = lido();
  if (atual) document.documentElement.setAttribute('data-theme', atual);

  function marcar(div) {
    var ativo = lido() || sistema();
    Array.prototype.forEach.call(div.querySelectorAll('button'), function (b) {
      b.setAttribute('aria-pressed', b.dataset.tema === ativo ? 'true' : 'false');
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var hero = document.querySelector('header.hero');
    if (!hero) return;
    var div = document.createElement('div');
    div.className = 'temas';
    div.setAttribute('role', 'group');
    div.setAttribute('aria-label', 'Cores da página');
    div.innerHTML = '<span class="tl">Cores</span>';
    TEMAS.forEach(function (t) {
      var b = document.createElement('button');
      b.type = 'button';
      b.dataset.tema = t.id;
      b.style.setProperty('--c', t.cor);
      b.title = 'Tema ' + t.nome.toLowerCase();
      b.setAttribute('aria-label', 'Tema ' + t.nome.toLowerCase());
      b.addEventListener('click', function () {
        document.documentElement.setAttribute('data-theme', t.id);
        gravar(t.id);
        marcar(div);
      });
      div.appendChild(b);
    });
    hero.appendChild(div);
    marcar(div);
  });
})();
