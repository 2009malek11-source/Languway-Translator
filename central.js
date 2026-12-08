/* LANGUWAY central link for TRANSLATE: anonymous, aggregate counters only. No account, no cookie, no ID, no text you translate.
   Sent: event name, day, device class (phone/tablet/desktop), UI language. Skipped when the browser sends Do-Not-Track / Global Privacy Control. */
(function () {
  'use strict';
  var URL0 = 'https://vswynduzyaepnapyflfm.supabase.co', KEY = 'sb_publishable_cAtfUYyFhQy9uc5BNVxV_Q_P8lz5Pxt', SITE = 'translate';
  try { if (navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.globalPrivacyControl === true) return; } catch (e) { return; }
  function send(fn, body) {
    try { fetch(URL0 + '/rest/v1/rpc/' + fn, { method: 'POST', headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body), keepalive: true, credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store' }).catch(function () {}); } catch (e) { /* ignore */ }
  }
  var w = window.innerWidth || 1024, d = w < 600 ? 'phone' : w < 1000 ? 'tablet' : 'desktop', ui = (document.documentElement.lang || 'ar').slice(0, 5);
  var day = new Date().toISOString().slice(0, 10);
  send('central_log', { p_site: SITE, p_events: [{ n: 'visit', day: day, d: d, ui: ui }] });
  var sent = 0;
  window.addEventListener('error', function (e) {
    if (sent++ >= 3) return;
    send('central_log_error', { p_site: SITE, p_errors: [{ kind: 'js', msg: String(e.message || 'error').slice(0, 300), stack: String((e.filename || '').split('/').pop() + ':' + (e.lineno || 0)).slice(0, 80) }] });
  });
})();
