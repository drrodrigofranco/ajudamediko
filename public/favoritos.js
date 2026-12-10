/* Botão "Salvar nos favoritos" — Clínica Franco.
   Navegadores não deixam o site criar favorito sozinho; o botão mostra o atalho certo para o aparelho. */
(function () {
  if (window.__favoritosBtn) return;
  window.__favoritosBtn = true;

  function init() {
    if (!document.body) return;
    var ua = navigator.userAgent || '';
    var isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    var isAndroid = /Android/i.test(ua);
    var isMac = /Mac/i.test(navigator.platform || '') && !isIOS;

    var msg;
    if (isIOS) msg = 'Toque no botão Compartilhar do Safari (quadrado com seta) e escolha "Adicionar à Tela de Início" ou "Adicionar Marcador".';
    else if (isAndroid) msg = 'Toque no menu ⋮ do navegador e escolha "Adicionar à tela inicial" ou toque na estrela ☆ para salvar nos favoritos.';
    else if (isMac) msg = 'Aperte ⌘ + D para salvar esta página nos favoritos.';
    else msg = 'Aperte Ctrl + D para salvar esta página nos favoritos.';

    var css = document.createElement('style');
    css.textContent =
      '#fav-btn{position:fixed;right:16px;bottom:16px;z-index:2147483000;display:inline-flex;align-items:center;gap:6px;' +
      'background:#fff;color:#1f2937;border:1px solid #d1d5db;border-radius:999px;padding:8px 14px;font:600 13px/1 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;' +
      'box-shadow:0 2px 8px rgba(0,0,0,.15);cursor:pointer}' +
      '#fav-btn:hover{background:#f3f4f6}#fav-btn:focus-visible{outline:3px solid #2563eb;outline-offset:2px}' +
      '#fav-tip{position:fixed;right:16px;bottom:62px;z-index:2147483000;max-width:min(300px,calc(100vw - 32px));background:#111827;color:#fff;' +
      'border-radius:12px;padding:12px 14px;font:400 13px/1.45 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.3)}' +
      '#fav-tip button{margin-top:8px;margin-right:8px;background:#374151;color:#fff;border:0;border-radius:8px;padding:6px 10px;font:600 12px system-ui,sans-serif;cursor:pointer}' +
      '@media print{#fav-btn,#fav-tip{display:none!important}}';
    document.head.appendChild(css);

    var btn = document.createElement('button');
    btn.id = 'fav-btn';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Salvar esta página nos favoritos');
    btn.innerHTML = '<span aria-hidden="true" style="color:#f59e0b;font-size:15px">★</span> Salvar nos favoritos';
    document.body.appendChild(btn);

    var tip = null;
    function closeTip() {
      if (tip && tip.parentNode) tip.parentNode.removeChild(tip);
      tip = null;
    }
    btn.addEventListener('click', function () {
      if (tip) { closeTip(); return; }
      tip = document.createElement('div');
      tip.id = 'fav-tip';
      tip.setAttribute('role', 'status');
      var p = document.createElement('div');
      p.textContent = msg;
      tip.appendChild(p);
      if (navigator.share && (isIOS || isAndroid)) {
        var s = document.createElement('button');
        s.type = 'button';
        s.textContent = 'Compartilhar';
        s.addEventListener('click', function () {
          navigator.share({ title: document.title, url: location.href }).catch(function () {});
        });
        tip.appendChild(s);
      }
      var c = document.createElement('button');
      c.type = 'button';
      c.textContent = 'Fechar';
      c.addEventListener('click', closeTip);
      tip.appendChild(c);
      document.body.appendChild(tip);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
