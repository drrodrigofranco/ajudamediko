/* Conversão do Google Ads "Agendamento Clínica Franco": registra o clique no WhatsApp da clínica.
   Não envia nenhum dado do paciente, só o aviso de que houve o clique. */
(function () {
  if (window.trackWhatsAppClick) return;
  var AW_ID = 'AW-17670106209';
  var SEND_TO = AW_ID + '/cZR6CP7w_tscEOHY4elB';

  function track() {
    // Contato de perícia não é agendamento da clínica.
    if (location.pathname.indexOf('/pericia-medica') === 0) return;
    if (typeof window.gtag !== 'function') return;
    // O destino do Ads precisa estar configurado antes do evento (index.html o carrega com atraso).
    if (typeof window.loadGtagRuntime === 'function') window.loadGtagRuntime();
    var configured = (window.dataLayer || []).some(function (c) {
      return c && c[0] === 'config' && c[1] === AW_ID;
    });
    if (!configured) window.gtag('config', AW_ID);
    window.gtag('event', 'conversion', { send_to: SEND_TO });
  }

  window.trackWhatsAppClick = track;
  document.addEventListener('click', function (e) {
    var link = e.target && e.target.closest && e.target.closest('a[href*="wa.me/5567998446674"]');
    if (link) track();
  }, true);
})();
