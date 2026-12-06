// =====================================================================
// DOLNY PASEK NA TELEFONIE: Start · Gry · Ranking · Sklepik · Profil
// Pokazuje się tylko na wąskich ekranach (do 760 px), nigdy w OBS
// ani z ?obs w adresie. Avatar przy „Profil” bierze z zapamiętanego logowania.
// =====================================================================
(function () {
    if (window.obsstudio || /(^|[?&])obs(=|&|$)/.test(location.search.slice(1))) return;
    var cfg = window.ZAWLOX_CONFIG || {};
    var ICONS = {
        start:   '<path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z"/>',
        gry:     '<path d="M7 7h10a5 5 0 0 1 4.9 6l-.7 3.6a2.4 2.4 0 0 1-4.3 1L15 15H9l-1.9 2.6a2.4 2.4 0 0 1-4.3-1L2.1 13A5 5 0 0 1 7 7zm0 3v1.5H5.5v1.5H7v1.5h1.5V13H10v-1.5H8.5V10zm9.5.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm-2 2a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"/>',
        ranking: '<path d="M7 3h10v2h4v3a5 5 0 0 1-4.2 4.9A5 5 0 0 1 13 16v2h3v3H8v-3h3v-2a5 5 0 0 1-3.8-3.1A5 5 0 0 1 3 8V5h4zm0 4H5v1a3 3 0 0 0 2 2.8zm10 0v3.8A3 3 0 0 0 19 8V7z"/>',
        sklep:   '<path d="M4 4h16l-1 5a3 3 0 0 1-5.5 1A3 3 0 0 1 8 10 3 3 0 0 1 3 9zm1 8.6A5 5 0 0 0 8 13a5 5 0 0 0 4-1.5 5 5 0 0 0 7 1V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"/>',
        profil:  '<path d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zm0 2c-4.4 0-8 2.2-8 5v2h16v-2c0-2.8-3.6-5-8-5z"/>'
    };
    var ITEMS = [
        ['start', 'Start', './', /(^|\/)(index\.html)?$/],
        ['gry', 'Gry', 'minigierki.html', /(minigierki|gra|refleks|pamiec|snake)\.html$/],
        ['ranking', 'Ranking', 'ranking.html', /(ranking|widz)\.html$/],
        ['sklep', 'Sklepik', 'sklep.html', /sklep\.html$/],
        ['profil', 'Profil', 'profil.html', /profil\.html$/]
    ];

    function avatar() {
        try {
            var ref = (cfg.supabaseUrl || '').replace(/^https:\/\//, '').split('.')[0];
            var raw = localStorage.getItem('sb-' + ref + '-auth-token');
            var s = raw && JSON.parse(raw);
            var m = s && s.user && s.user.user_metadata;
            var u = m && m.avatar_url;
            return typeof u === 'string' && /^https:\/\//.test(u) ? u : null;
        } catch (e) { return null; }
    }

    var css = '.zn-tabbar{display:none}' +
        '@media (max-width:760px){' +
        '.zn-tabbar{position:fixed;left:0;right:0;bottom:0;z-index:950;display:flex;justify-content:space-around;' +
        'padding:6px 6px calc(6px + env(safe-area-inset-bottom));background:rgba(14,14,16,.92);' +
        '-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border-top:1px solid var(--line,#27272a)}' +
        '.zn-tabbar a{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;padding:6px 2px;' +
        'font:700 11px/1 Inter,system-ui,sans-serif;color:var(--muted,#adadb8);text-decoration:none;-webkit-tap-highlight-color:transparent}' +
        '.zn-tabbar a[aria-current="page"]{color:var(--accent-2,#a970ff)}' +
        '.zn-tabbar svg{width:22px;height:22px;fill:currentColor}' +
        '.zn-tabbar img{width:24px;height:24px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 2px currentColor}' +
        'body.zn-has-tabbar{padding-bottom:calc(64px + env(safe-area-inset-bottom))}' +
        /* linki „Wróć do…” u góry dublują dolny pasek – na telefonie je chowamy */
        'body.zn-has-tabbar .top>.back{display:none}' +
        'body.zn-has-tabbar .top:not(:has(>:not(.back))){display:none}' +
        'body.zn-has-tabbar .toast.show{bottom:calc(78px + env(safe-area-inset-bottom))}' +
        '}';

    function init() {
        var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
        var nav = document.createElement('nav');
        nav.className = 'zn-tabbar'; nav.setAttribute('aria-label', 'Nawigacja');
        var path = location.pathname;
        var av = avatar();
        ITEMS.forEach(function (it) {
            var a = document.createElement('a');
            a.href = it[2];
            if (it[3].test(path)) a.setAttribute('aria-current', 'page');
            if (it[0] === 'profil' && av) {
                var img = document.createElement('img'); img.src = av; img.alt = ''; img.referrerPolicy = 'no-referrer';
                img.onerror = function () { img.replaceWith(icon(it[0])); };
                a.appendChild(img);
            } else a.appendChild(icon(it[0]));
            a.appendChild(document.createTextNode(it[1]));
            nav.appendChild(a);
        });
        document.body.appendChild(nav);
        document.body.classList.add('zn-has-tabbar');
    }
    function icon(id) {
        var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true');
        s.innerHTML = ICONS[id];
        return s;
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
