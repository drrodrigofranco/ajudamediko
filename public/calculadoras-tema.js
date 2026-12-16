/* Seletor de tema das páginas de calculadoras (claro, escuro e rosa).
   Carregado no <head> das 4 páginas estáticas; a escolha fica em localStorage ('calcTema'). */
(function () {
  var KEY = 'calcTema';
  var TEMAS = [
    { id: 'claro', nome: 'Claro', cor: '#ffffff' },
    { id: 'escuro', nome: 'Escuro', cor: '#14171f' },
    { id: 'rosa', nome: 'Rosa', cor: '#a3305a' }
  ];
  var ids = TEMAS.map(function (t) { return t.id; });

  function lido() { try { var v = localStorage.getItem(KEY); return ids.indexOf(v) >= 0 ? v : null; } catch (e) { return null; } }
  function gravar(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function sistema() { return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'escuro' : 'claro'; }

  var css = '' +
    'html[data-theme="claro"]{color-scheme:light;--bg:#fff;--fg:#1d2433;--muted:#5b6475;--accent:#2f5d7c;--accent-soft:#eaf1f6;--pink:#a3305a;--pink-soft:#fbe9f0;--line:#e3e6ec;--card:#fafbfd}' +
    'html[data-theme="escuro"]{color-scheme:dark;--bg:#14171f;--fg:#e8eaf0;--muted:#a3abbb;--accent:#8fb8d6;--accent-soft:#1b2630;--pink:#f08ab0;--pink-soft:#2b1c25;--line:#2a2f3b;--card:#1b1f29}' +
    'html[data-theme="rosa"]{color-scheme:light;--bg:#fff8fb;--fg:#3a1d2b;--muted:#7a5566;--accent:#a3305a;--accent-soft:#fbe3ec;--pink:#7d2a6b;--pink-soft:#f6dcec;--line:#f0d6e2;--card:#fffafc}' +
    /* texto dos botões cheios: branco nos temas com cor escura, grafite no tema escuro (cor clara) */
    'html[data-theme="escuro"] .go,html[data-theme="escuro"] .tabs button[aria-selected="true"],html[data-theme="escuro"] .app a.btn{color:#0f1722}' +
    'html[data-theme="escuro"] .err{color:#ff8a80}' +
    /* faixas de status da calculadora de peso fetal */
    'html[data-theme="claro"] .s-ok,html[data-theme="rosa"] .s-ok{background:#dff3e4;color:#14532d}' +
    'html[data-theme="claro"] .s-baixo,html[data-theme="claro"] .s-alto,html[data-theme="rosa"] .s-baixo,html[data-theme="rosa"] .s-alto{background:#fdecc8;color:#7a4b00}' +
    'html[data-theme="escuro"] .s-ok{background:#183a25;color:#bfeccb}' +
    'html[data-theme="escuro"] .s-baixo,html[data-theme="escuro"] .s-alto{background:#3d2f10;color:#f6d98a}' +
    /* seletor */
    '.top nav .temas{margin-left:auto;display:flex;align-items:center;gap:8px}' +
    '.temas .tl{font-size:.8rem;color:var(--muted)}' +
    '.temas button{width:26px;height:26px;border-radius:50%;border:2px solid var(--line);padding:0;cursor:pointer;background:var(--c)}' +
    '.temas button[aria-pressed="true"]{border-color:var(--accent);box-shadow:0 0 0 2px var(--bg),0 0 0 4px var(--accent)}' +
    '.temas button:focus-visible{outline:2px solid var(--accent);outline-offset:3px}' +
    '@media (max-width:520px){.temas .tl{display:none}}';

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
    var nav = document.querySelector('.top nav');
    if (!nav) return;
    var div = document.createElement('div');
    div.className = 'temas';
    div.setAttribute('role', 'group');
    div.setAttribute('aria-label', 'Tema de cores');
    div.innerHTML = '<span class="tl">Tema</span>';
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
    nav.appendChild(div);
    marcar(div);
  });
})();
