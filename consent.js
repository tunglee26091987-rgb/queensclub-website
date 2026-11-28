/* Cookie-Einwilligung + Google-Tag (Google Ads AW-18581745231)
   28.11.2026: Google-Tag wird ERST nach Klick auf „Akzeptieren“ geladen.
   Vorher: keine Verbindung zu Google, keine IP-Übertragung. Ablehnen = gleichwertig sichtbar. */
(function () {
  var TAG_ID = 'AW-18581745231';
  var KEY = 'qc_consent_v1';

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function loadTag() {
    if (window.__qcTagLoaded) return;
    window.__qcTagLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('consent', 'default', {
      ad_storage: 'granted', ad_user_data: 'granted',
      ad_personalization: 'granted', analytics_storage: 'granted'
    });
    gtag('js', new Date());
    gtag('config', TAG_ID);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + TAG_ID;
    document.head.appendChild(s);
  }

  /* Klicks auf Buchen / Anrufen / WhatsApp als Ereignis melden (nur mit Einwilligung) */
  document.addEventListener('click', function (e) {
    if (!window.__qcTagLoaded) return;
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var h = a.getAttribute('href');
    var ev = h.indexOf('shore.com') > -1 ? 'booking_click'
           : h.indexOf('tel:') === 0 ? 'phone_click'
           : h.indexOf('wa.me') > -1 ? 'whatsapp_click' : null;
    if (ev) gtag('event', ev, { link_url: h });
  }, true);

  function banner() {
    if (document.getElementById('qc-consent')) return;
    var css = document.createElement('style');
    css.textContent =
      '#qc-consent{position:fixed;left:1rem;right:1rem;bottom:1rem;z-index:99999;max-width:560px;margin:0 auto;' +
      'background:#141210;color:#f5ebe0;border:1px solid rgba(197,165,114,.45);border-radius:14px;padding:1.1rem 1.2rem;' +
      'font:14px/1.5 Inter,-apple-system,BlinkMacSystemFont,sans-serif;box-shadow:0 10px 40px rgba(0,0,0,.5)}' +
      '#qc-consent p{margin:0 0 .9rem}#qc-consent a{color:#d9bd87}' +
      '#qc-consent .qc-btns{display:flex;gap:.6rem;flex-wrap:wrap}' +
      '#qc-consent button{flex:1 1 140px;cursor:pointer;border-radius:999px;padding:.65rem 1rem;font:600 14px Inter,sans-serif;' +
      'border:1px solid #c5a572}' +
      '#qc-consent .qc-yes{background:#c5a572;color:#0a0908}#qc-consent .qc-no{background:transparent;color:#f5ebe0}';
    document.head.appendChild(css);
    var d = document.createElement('div');
    d.id = 'qc-consent';
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-label', 'Cookie-Einstellungen');
    d.innerHTML =
      '<p>Wir möchten mit dem <strong>Google-Tag</strong> (Google Ads) messen, ob unsere Werbung wirkt, und dafür Cookies setzen. ' +
      'Das passiert nur mit deiner Einwilligung — du kannst sie jederzeit über „Cookie-Einstellungen“ im Seitenfuß widerrufen. ' +
      '<a href="datenschutz.html#google-ads">Mehr in der Datenschutzerklärung</a>.</p>' +
      '<div class="qc-btns"><button type="button" class="qc-no">Ablehnen</button>' +
      '<button type="button" class="qc-yes">Akzeptieren</button></div>';
    document.body.appendChild(d);
    d.querySelector('.qc-yes').onclick = function () { save('granted'); d.remove(); loadTag(); };
    d.querySelector('.qc-no').onclick = function () { save('denied'); d.remove(); };
  }

  window.qcOpenConsent = function () {
    var was = read();
    try { localStorage.removeItem(KEY); } catch (e) {}
    if (was === 'granted') { location.reload(); return; } /* Widerruf: Seite ohne Tag neu laden */
    banner();
  };

  function init() {
    var c = read();
    if (c === 'granted') loadTag();
    else if (c !== 'denied') banner();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
