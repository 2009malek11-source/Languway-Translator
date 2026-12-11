/* LANGUWAY launcher: one small floating button that opens a list of the five LANGUWAY sites. Same file in every site.
   Also shows site notices published by the administrator and lets visitors send an anonymous problem report (only when they press Send).
   Styling is applied through CSSOM so it works under strict CSP. */
(function () {
  'use strict';
  if (window.__lwLauncher || window.top !== window.self) return; window.__lwLauncher = 1;
  var BASE = 'https://2009malek11-source.github.io/';
  var SITES = [
    { id: 'main', name: 'LANGUWAY', sub: 'Home · الرئيسية', url: BASE + 'LANGUWAY/', path: '/LANGUWAY/' },
    { id: 'english', name: 'English', sub: 'Learn English', url: BASE + 'Languway-English/', path: '/Languway-English/' },
    { id: 'german', name: 'Deutsch', sub: 'Deutsch lernen', url: BASE + 'Languway-German/', path: '/Languway-German/' },
    { id: 'spanish', name: 'Español', sub: 'Aprender español', url: BASE + 'LanguWay-Spanish/', path: '/LanguWay-Spanish/' },
    { id: 'translate', name: 'Translate · ترجمة', sub: 'Translator', url: BASE + 'Languway-Translator/', path: '/Languway-Translator/' }
  ];
  var DB = 'https://vswynduzyaepnapyflfm.supabase.co', KEY = 'sb_publishable_cAtfUYyFhQy9uc5BNVxV_Q_P8lz5Pxt';
  var here = location.pathname.toLowerCase(), cur = '';
  SITES.forEach(function (s) { if (here.indexOf(s.path.toLowerCase()) === 0) cur = s.id; });
  var rtl = (document.documentElement.getAttribute('dir') || '').toLowerCase() === 'rtl';
  var L = String(document.documentElement.lang || navigator.language || 'en').slice(0, 2).toLowerCase();
  var T = { en: ['Report a problem', 'Describe the problem or idea (no personal data please)', 'Send', 'Thank you! Your message was sent.', 'Could not send. Try again later.', 'Too short.', 'Close'], ar: ['أبلغ عن مشكلة', 'اكتب المشكلة أو الاقتراح (بدون بيانات شخصية)', 'إرسال', 'شكراً! وصلتنا رسالتك.', 'تعذّر الإرسال. حاول لاحقاً.', 'الرسالة قصيرة.', 'إغلاق'], de: ['Problem melden', 'Problem oder Idee beschreiben (bitte ohne persönliche Daten)', 'Senden', 'Danke! Deine Nachricht wurde gesendet.', 'Senden fehlgeschlagen. Später erneut versuchen.', 'Zu kurz.', 'Schließen'], es: ['Informar de un problema', 'Describe el problema o la idea (sin datos personales)', 'Enviar', '¡Gracias! Tu mensaje se ha enviado.', 'No se pudo enviar. Inténtalo más tarde.', 'Demasiado corto.', 'Cerrar'] }[L] || null;
  if (!T) T = ['Report a problem', 'Describe the problem or idea (no personal data please)', 'Send', 'Thank you! Your message was sent.', 'Could not send. Try again later.', 'Too short.', 'Close'];
  function rpc(fn, args) { return fetch(DB + '/rest/v1/rpc/' + fn, { method: 'POST', headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(args), credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : Promise.reject(r.status); }); }
  /* Learning counter: local only (same-origin localStorage, never sent anywhere). Sites call LWLearn.done(siteId) when a lesson/activity is completed. */
  var LK = 'lw.learn', lastDone = {};
  function dkey(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function lread() { try { var o = JSON.parse(localStorage.getItem(LK) || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } }
  function lstats() {
    var o = lread(), d = new Date(), t = (o[dkey(d)] || {}), n = 0, k, streak = 0, i;
    for (k in t) n += +t[k] || 0;
    function tot(x) { var y = o[dkey(x)] || {}, c = 0, kk; for (kk in y) c += +y[kk] || 0; return c; }
    var x = new Date(); if (!n) x.setDate(x.getDate() - 1);
    for (i = 0; i < 400; i++) { if (tot(x) > 0) { streak++; x.setDate(x.getDate() - 1); } else break; }
    return { today: n, streak: streak };
  }
  window.LWLearn = { done: function (site) {
    try {
      site = String(site || cur || 'main').slice(0, 12); var now = Date.now(); if (lastDone[site] && now - lastDone[site] < 4000) return; lastDone[site] = now;
      var o = lread(), k = dkey(new Date()), keys = Object.keys(o).sort(); while (keys.length > 60) delete o[keys.shift()];
      o[k] = o[k] || {}; o[k][site] = (+o[k][site] || 0) + 1; localStorage.setItem(LK, JSON.stringify(o));
    } catch (e) { /* storage unavailable */ }
  }, stats: lstats };
  function css(el, o) { for (var k in o) el.style[k] = o[k]; return el; }
  function mk(tag, o, text) { var e = document.createElement(tag); if (o) css(e, o); if (text != null) e.textContent = text; return e; }
  function build() {
    if (document.getElementById('lw-launcher')) return;
    var side = rtl ? 'left' : 'right';
    var root = mk('div', { position: 'fixed', bottom: 'calc(86px + env(safe-area-inset-bottom, 0px))', zIndex: '2147483000', fontFamily: 'system-ui,-apple-system,Segoe UI,Roboto,sans-serif', direction: 'ltr' }); root.id = 'lw-launcher'; root.style[side] = '12px';
    var btn = mk('button', { width: '44px', height: '44px', borderRadius: '50%', border: '2px solid #e9b949', background: '#0b1d3a', color: '#e9b949', font: '800 20px/1 system-ui,sans-serif', cursor: 'pointer', boxShadow: '0 4px 14px rgba(0,0,0,.35)', padding: '0' }, 'L');
    btn.type = 'button'; btn.setAttribute('aria-label', 'LANGUWAY – all sites'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-haspopup', 'true');
    var panel = mk('div', { display: 'none', position: 'absolute', bottom: '54px', width: '250px', maxWidth: '82vw', background: '#0b1d3a', color: '#fff', border: '1px solid #e9b949', borderRadius: '14px', padding: '8px', boxShadow: '0 10px 30px rgba(0,0,0,.45)' }); panel.style[side] = '0'; panel.setAttribute('role', 'menu');
    panel.appendChild(mk('div', { font: '700 12px/1 system-ui,sans-serif', letterSpacing: '.14em', color: '#e9b949', padding: '8px 10px 10px' }, 'LANGUWAY'));
    /* LANGUWAY ID status: reads the shared sign-in (same browser only), nothing is sent */
    var who = null; try { var se = JSON.parse(localStorage.getItem('lg.central.sess') || 'null'); if (se && se.exp > Date.now()) who = se; } catch (e) { who = null; }
    var AC = { en: ['Sign in', 'My account'], ar: ['تسجيل الدخول', 'حسابي'], de: ['Anmelden', 'Mein Konto'], es: ['Iniciar sesión', 'Mi cuenta'] }[L] || ['Sign in', 'My account'];
    var ar = mk('a', { display: 'block', margin: '0 0 6px', padding: '8px 10px', borderRadius: '9px', background: 'rgba(255,255,255,.08)', color: '#e9b949', textDecoration: 'none', font: '700 13px/1.3 system-ui,sans-serif' });
    ar.href = BASE + 'LANGUWAY/' + (who ? 'account.html' : 'auth.html'); ar.textContent = who ? AC[1] + (who.name || who.email ? ' · ' + String(who.name || who.email).slice(0, 24) : '') : AC[0]; ar.dir = 'auto'; panel.appendChild(ar);
    var LT = { en: ['Today', 'activities', 'Streak', 'days'], ar: ['اليوم', 'نشاط مكتمل', 'التتابع', 'يوم'], de: ['Heute', 'Aktivitäten', 'Serie', 'Tage'], es: ['Hoy', 'actividades', 'Racha', 'días'] }[L] || ['Today', 'activities', 'Streak', 'days'];
    var ls = lstats(), lr = mk('div', { margin: '0 0 6px', padding: '6px 10px', borderRadius: '9px', background: 'rgba(233,185,73,.12)', color: '#fff', font: '600 12px/1.4 system-ui,sans-serif' }, '🔥 ' + LT[0] + ': ' + ls.today + ' ' + LT[1] + ' · ' + LT[2] + ': ' + ls.streak + ' ' + LT[3]); lr.dir = 'auto'; lr.setAttribute('aria-label', 'learning today'); panel.appendChild(lr);
    SITES.forEach(function (s) {
      var a = mk('a', { display: 'block', padding: '9px 10px', borderRadius: '9px', color: '#fff', textDecoration: 'none', background: s.id === cur ? 'rgba(233,185,73,.18)' : 'transparent' }); a.href = s.url; a.setAttribute('role', 'menuitem'); if (s.id === cur) a.setAttribute('aria-current', 'page');
      a.appendChild(mk('div', { font: '700 14px/1.2 system-ui,sans-serif' }, s.name)); a.appendChild(mk('div', { font: '12px/1.3 system-ui,sans-serif', color: '#b8c4da' }, s.sub));
      a.addEventListener('focus', function () { a.style.background = 'rgba(255,255,255,.12)'; }); a.addEventListener('blur', function () { a.style.background = s.id === cur ? 'rgba(233,185,73,.18)' : 'transparent'; });
      panel.appendChild(a);
    });
    /* problem report */
    var fbBtn = mk('button', { display: 'block', width: '100%', textAlign: 'start', margin: '6px 0 0', padding: '9px 10px', borderRadius: '9px', border: '1px dashed rgba(233,185,73,.6)', background: 'transparent', color: '#e9b949', font: '700 13px/1.2 system-ui,sans-serif', cursor: 'pointer' }, T[0]); fbBtn.type = 'button';
    var fbBox = mk('div', { display: 'none', marginTop: '6px' }), ta = mk('textarea', { width: '100%', boxSizing: 'border-box', minHeight: '70px', borderRadius: '8px', border: '1px solid #3a4d73', background: '#102447', color: '#fff', padding: '8px', font: '13px/1.4 system-ui,sans-serif', resize: 'vertical' });
    ta.maxLength = 600; ta.placeholder = T[1]; ta.setAttribute('aria-label', T[1]); ta.dir = 'auto';
    var send = mk('button', { marginTop: '6px', padding: '8px 14px', borderRadius: '8px', border: '0', background: '#e9b949', color: '#1b1405', font: '800 13px/1 system-ui,sans-serif', cursor: 'pointer' }, T[2]); send.type = 'button';
    var st = mk('div', { font: '12px/1.3 system-ui,sans-serif', color: '#b8c4da', marginTop: '6px' });
    fbBtn.addEventListener('click', function () { fbBox.style.display = fbBox.style.display === 'none' ? 'block' : 'none'; if (fbBox.style.display === 'block') ta.focus(); });
    send.addEventListener('click', function () {
      var m = ta.value.trim(); if (m.length < 5) { st.textContent = T[5]; return; } send.disabled = true;
      rpc('feedback_send', { p_site: cur || 'main', p_msg: m }).then(function (r) { send.disabled = false; if (r && r.ok) { ta.value = ''; st.textContent = T[3]; } else st.textContent = r && r.error === 'length' ? T[5] : T[4]; }, function () { send.disabled = false; st.textContent = T[4]; });
    });
    fbBox.appendChild(ta); fbBox.appendChild(send); fbBox.appendChild(st); panel.appendChild(fbBtn); panel.appendChild(fbBox);
    function set(open) { if (open) { var q = lstats(); lr.textContent = '🔥 ' + LT[0] + ': ' + q.today + ' ' + LT[1] + ' · ' + LT[2] + ': ' + q.streak + ' ' + LT[3]; } panel.style.display = open ? 'block' : 'none'; btn.setAttribute('aria-expanded', String(open)); }
    btn.addEventListener('click', function (e) { e.stopPropagation(); set(panel.style.display === 'none'); });
    document.addEventListener('click', function (e) { if (!root.contains(e.target)) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { set(false); } });
    root.appendChild(panel); root.appendChild(btn); document.body.appendChild(root);
    /* Adaptive placement: the button never sits on top of text, buttons or inputs. It tries several spots and keeps the one that covers the least. */
    var pos = 0, placing = 0, applied = 0, SP = 44;
    function busyAt(x, y) {
      var els = document.elementsFromPoint(x, y), i, e;
      for (i = 0; i < els.length; i++) {
        e = els[i]; if (root.contains(e)) continue; if (e === document.body || e === document.documentElement) return false;
        if (e.closest && e.closest('button,a,input,textarea,select,label,[role=button],img,video,canvas')) return true;
        for (var n = e.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && n.textContent.trim().length > 1) return true;
        return false;
      }
      return false;
    }
    function cands() {
      var W = window.innerWidth, H = window.innerHeight, a = side === 'right' ? W - 12 - SP : 12, b = side === 'right' ? 12 : W - 12 - SP, bot = H - 86 - SP, bot2 = H - 16 - SP, top = 70, mid = Math.round(H / 2 - SP / 2);
      return [[a, bot], [b, bot], [a, bot2], [b, bot2], [a, top], [b, top], [a, mid], [b, mid], [a, 8], [b, 8], [a, Math.round(H * 0.3)], [b, Math.round(H * 0.3)]];
    }
    function score(c) { var n = 0, dx, dy; for (dx = 0; dx < 3; dx++) for (dy = 0; dy < 3; dy++) if (busyAt(c[0] + 4 + dx * 18, c[1] + 4 + dy * 18)) n++; return n; }
    function apply(c) {
      var W = window.innerWidth, H = window.innerHeight, atTop = c[1] < H / 2 - 1;
      root.style.left = 'auto'; root.style.right = 'auto'; root.style.top = 'auto'; root.style.bottom = 'auto';
      if (c[0] + SP / 2 > W / 2) root.style.right = (W - c[0] - SP) + 'px'; else root.style.left = c[0] + 'px';
      if (atTop) { root.style.top = c[1] + 'px'; panel.style.bottom = 'auto'; panel.style.top = '54px'; } else { root.style.bottom = (H - c[1] - SP) + 'px'; panel.style.top = 'auto'; panel.style.bottom = '54px'; }
      var rightSide = c[0] + SP / 2 > W / 2; panel.style.left = rightSide ? 'auto' : '0'; panel.style.right = rightSide ? '0' : 'auto';
    }
    function place() {
      placing = 0; if (panel.style.display === 'block') return;
      var list = cands(), cur0 = list[pos] || list[0], sc = score(cur0), best = pos, bs = sc, i, t;
      if (sc > 0) for (i = 0; i < list.length; i++) { if (i === pos) continue; t = score(list[i]); if (t < bs) { bs = t; best = i; if (t === 0) break; } }
      if (best !== pos || !applied) { pos = best; applied = 1; apply(list[pos]); }
    }
    function later() { if (!placing) placing = setTimeout(place, 350); }
    window.addEventListener('resize', later); window.addEventListener('scroll', later, { passive: true, capture: true }); window.addEventListener('hashchange', later);
    try { new MutationObserver(function (recs) { for (var k = 0; k < recs.length; k++) if (!root.contains(recs[k].target)) { later(); return; } }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style', 'hidden', 'open'] }); } catch (e) { /* ignore */ }
    place(); setTimeout(place, 1200);
  }
  /* notices published by the administrator (public, read-only; shows nothing when there is none) */
  function notices() {
    rpc('site_notice_get', { p_site: cur || 'main' }).then(function (list) {
      if (!Array.isArray(list) || !list.length) return;
      var seen = {}; try { seen = JSON.parse(sessionStorage.getItem('lw.nseen') || '{}'); } catch (e) { seen = {}; }
      list = list.filter(function (n) { return !seen[n.id]; }); if (!list.length) return;
      var COL = { info: ['#12305f', '#e8f0ff'], warn: ['#6b4a00', '#fff1c9'], critical: ['#7a1020', '#ffe3e6'] };
      var bar = mk('div', { position: 'fixed', top: '0', left: '0', right: '0', zIndex: '2147483001', fontFamily: 'system-ui,-apple-system,Segoe UI,Roboto,sans-serif', padding: '0 0 0 0' }); bar.setAttribute('role', 'status');
      list.forEach(function (n) {
        var c = COL[n.level] || COL.info, row = mk('div', { background: c[1], color: c[0], padding: '9px 44px 9px 14px', borderBottom: '1px solid ' + c[0], font: '14px/1.4 system-ui,sans-serif', position: 'relative', textAlign: 'center' });
        row.dir = 'auto'; row.appendChild(mk('b', null, n.title)); if (n.body) row.appendChild(mk('span', null, ' — ' + n.body));
        var x = mk('button', { position: 'absolute', top: '4px', insetInlineEnd: '8px', width: '30px', height: '30px', border: '0', background: 'transparent', color: c[0], font: '700 20px/1 system-ui,sans-serif', cursor: 'pointer' }, '×'); x.type = 'button'; x.setAttribute('aria-label', T[6]);
        x.addEventListener('click', function () { row.remove(); seen[n.id] = 1; try { sessionStorage.setItem('lw.nseen', JSON.stringify(seen)); } catch (e) { /* ignore */ } });
        row.appendChild(x); bar.appendChild(row);
      });
      document.body.appendChild(bar);
    }, function () { /* offline: nothing to show */ });
  }
  function start() { build(); setTimeout(notices, 800); }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
