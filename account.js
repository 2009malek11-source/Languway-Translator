/* Languway Translator - optional LANGUWAY ID link. Nothing here is required: the translator works without an account.
   When you are signed in (same account as the other LANGUWAY sites) your dashboard numbers, saved words and best quiz score
   are synced to your account so they follow you between devices. Your translated texts and history are NEVER uploaded. */
(function () {
  'use strict';
  var URL0 = 'https://vswynduzyaepnapyflfm.supabase.co', KEY = 'sb_publishable_cAtfUYyFhQy9uc5BNVxV_Q_P8lz5Pxt', SK = 'lg.central.sess', MAIN = '../LANGUWAY/', SITE = 'translate';
  function ls(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function lsw(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
  function sess() { var s = ls(SK); return s && s.access && s.refresh ? s : null; }
  function fresh() {
    var s = sess(); if (!s) return Promise.reject(new Error('session'));
    if (Date.now() < s.exp) return Promise.resolve(s);
    return fetch(URL0 + '/auth/v1/token?grant_type=refresh_token', { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ refresh_token: s.refresh }) })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (r) {
        if (!r.ok || !r.j.access_token) throw new Error('session');
        var n = { access: r.j.access_token, refresh: r.j.refresh_token, exp: Date.now() + (r.j.expires_in || 3600) * 1000 - 30000, email: s.email, name: s.name };
        lsw(SK, n); return n;
      });
  }
  function rpc(fn, body) {
    return fresh().then(function (s) {
      return fetch(URL0 + '/rest/v1/rpc/' + fn, { method: 'POST', headers: { apikey: KEY, Authorization: 'Bearer ' + s.access, 'Content-Type': 'application/json' }, body: JSON.stringify(body || {}) })
        .then(function (r) { return r.text().then(function (t) { if (!r.ok) { var m = ''; try { m = JSON.parse(t).message || ''; } catch (e) { m = t; } throw new Error(m || 'http'); } try { return JSON.parse(t); } catch (e) { return null; } }); });
    });
  }
  function local() { return { stats: ls('lw_stats') || { total: 0, days: {} }, favs: Array.isArray(ls('lw_favs')) ? ls('lw_favs') : [], best: Number(ls('lw_best')) || 0 }; }
  function favKey(f) { return [f && f.text, f && f.src, f && f.tgt].join('|'); }
  function merge(a, b) {
    var days = {}, k, out = { stats: { total: 0, days: {} }, favs: [], best: 0 }, seen = {};
    [a.stats, b.stats].forEach(function (s) { s = s || {}; out.stats.total = Math.max(out.stats.total, +s.total || 0); for (k in (s.days || {})) days[k] = Math.max(days[k] || 0, +s.days[k] || 0); });
    var keys = Object.keys(days).sort(); while (keys.length > 60) delete days[keys.shift()];
    out.stats.days = days;
    (a.favs || []).concat(b.favs || []).forEach(function (f) { if (!f || !f.text) return; var q = favKey(f); if (!seen[q] && out.favs.length < 300) { seen[q] = 1; out.favs.push(f); } });
    out.best = Math.max(+a.best || 0, +b.best || 0);
    return out;
  }
  function same(a, b) { return JSON.stringify(a) === JSON.stringify(b); }
  var state = { busy: false, at: '', err: '' };
  function sync() {
    if (state.busy || !sess()) return Promise.resolve();
    state.busy = true; state.err = '';
    return rpc('site_progress_get', { p_site: SITE }).then(function (remote) {
      remote = remote && typeof remote === 'object' ? remote : {};
      var mine = local(), m = merge(mine, { stats: remote.stats, favs: remote.favs, best: remote.best }), changed = false;
      if (!same(m.stats, mine.stats)) { lsw('lw_stats', m.stats); changed = true; }
      if (!same(m.favs, mine.favs)) { lsw('lw_favs', m.favs); changed = true; }
      if (m.best !== mine.best) { lsw('lw_best', m.best); changed = true; }
      var out = { stats: m.stats, favs: m.favs, best: m.best };
      var p = same(out, { stats: remote.stats, favs: remote.favs, best: remote.best }) ? Promise.resolve() : rpc('site_progress_put', { p_site: SITE, p_data: out });
      return p.then(function () { state.at = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); if (changed && window.LWTR) window.LWTR.render(); });
    }).catch(function (e) { state.err = /consent/.test(String(e.message)) ? 'consent' : /session/.test(String(e.message)) ? 'session' : 'net'; })
      .then(function () { state.busy = false; paint(); });
  }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function link(href, cls, txt) { var a = el('a', cls, txt); a.href = href; return a; }
  function card() {
    var s = sess(), c = el('div', 'card'); c.id = 'lwa-card';
    c.appendChild(el('h2', 'h2 flush', 'حساب LANGUWAY (اختياري)'));
    if (!s) {
      c.appendChild(el('p', 'hint', 'المترجم يعمل بدون حساب. إن سجّلت الدخول بحساب LANGUWAY الموحّد (نفس حساب مواقع الإنجليزية والألمانية والإسبانية) تُحفظ أرقامك وشاراتك وكلماتك المحفوظة وأفضل نتيجة اختبار وتتزامن بين أجهزتك. لا تُرفَع نصوص الترجمة ولا السجل.'));
      var r = el('div', 'btn-row'); r.appendChild(link(MAIN + 'auth.html', 'go', 'تسجيل الدخول / إنشاء حساب')); c.appendChild(r);
      return c;
    }
    c.appendChild(el('p', 'hint', 'أنت مسجّل الدخول' + (s.name || s.email ? ': ' + String(s.name || s.email).slice(0, 40) : '') + '.'));
    var msg = state.err === 'consent' ? 'لم تُحفظ المزامنة: اقبل الشروط وسياسة الخصوصية أولاً من صفحة حسابك.' : state.err === 'session' ? 'انتهت جلسة الدخول؛ سجّل الدخول مجدداً.' : state.err === 'net' ? 'تعذّرت المزامنة الآن (تحقق من الاتصال). يبقى تقدّمك على جهازك.' : state.busy ? 'جارٍ المزامنة…' : state.at ? 'تمت المزامنة الساعة ' + state.at + '.' : 'جاهزة للمزامنة.';
    var p = el('p', 'hint', msg); p.setAttribute('role', 'status'); c.appendChild(p);
    var row = el('div', 'btn-row'), b = el('button', 'mini', 'زامن الآن'); b.type = 'button'; b.addEventListener('click', function () { sync(); });
    row.appendChild(b); row.appendChild(link(MAIN + 'account.html', 'mini', state.err === 'consent' ? 'فتح صفحة حسابي' : 'حسابي على LANGUWAY')); c.appendChild(row);
    return c;
  }
  function paint() {
    var box = document.getElementById('dashBox'); if (!box) return;
    var old = document.getElementById('lwa-card'), n = card();
    if (old) old.replaceWith(n); else box.insertBefore(n, box.children[1] || null);
  }
  function start() {
    var box = document.getElementById('dashBox'); if (!box) return;
    try { new MutationObserver(function () { if (!document.getElementById('lwa-card')) { paint(); if (sess() && !state.at && !state.busy) sync(); } }).observe(box, { childList: true }); } catch (e) { /* ignore */ }
    if (sess()) { sync(); setInterval(function () { if (document.visibilityState === 'visible') sync(); }, 90000); document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') sync(); }); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
