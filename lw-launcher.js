/* LANGUWAY launcher: one small floating button that opens a list of the five LANGUWAY sites. Same file in every site.
   No data is collected, nothing is sent; styling is applied through CSSOM so it works under strict CSP. */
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
  var here = location.pathname.toLowerCase(), cur = '';
  SITES.forEach(function (s) { if (here.indexOf(s.path.toLowerCase()) === 0) cur = s.id; });
  var rtl = (document.documentElement.getAttribute('dir') || '').toLowerCase() === 'rtl';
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
    SITES.forEach(function (s) {
      var a = mk('a', { display: 'block', padding: '9px 10px', borderRadius: '9px', color: '#fff', textDecoration: 'none', background: s.id === cur ? 'rgba(233,185,73,.18)' : 'transparent' }); a.href = s.url; a.setAttribute('role', 'menuitem'); if (s.id === cur) a.setAttribute('aria-current', 'page');
      a.appendChild(mk('div', { font: '700 14px/1.2 system-ui,sans-serif' }, s.name)); a.appendChild(mk('div', { font: '12px/1.3 system-ui,sans-serif', color: '#b8c4da' }, s.sub));
      a.addEventListener('focus', function () { a.style.background = 'rgba(255,255,255,.12)'; }); a.addEventListener('blur', function () { a.style.background = s.id === cur ? 'rgba(233,185,73,.18)' : 'transparent'; });
      panel.appendChild(a);
    });
    function set(open) { panel.style.display = open ? 'block' : 'none'; btn.setAttribute('aria-expanded', String(open)); }
    btn.addEventListener('click', function (e) { e.stopPropagation(); set(panel.style.display === 'none'); });
    document.addEventListener('click', function (e) { if (!root.contains(e.target)) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { set(false); } });
    root.appendChild(panel); root.appendChild(btn); document.body.appendChild(root);
  }
  if (document.body) build(); else document.addEventListener('DOMContentLoaded', build);
})();
