// =====================================================================
// MENU STRONY (wszystkie podstrony)
//  • komputer (od 1100 px): szklany pasek po lewej z zakładkami,
//    na dole konto: „Zaloguj przez Discorda” albo avatar, punkty,
//    Mój profil, Ustawienia oraz przełącznik Jasny / Ciemny / Auto,
//  • telefon i tablet: górny pasek z ☰ – to samo menu wysuwa się z boku.
// Nigdy nie pokazuje się w OBS ani z ?obs w adresie.
// Konto czyta z zapamiętanego logowania Supabase (bez osobnego klienta),
// a logowanie uruchamia to samo co strona (na stronie głównej #nav-login).
// =====================================================================
(function () {
    if (window.obsstudio || /(^|[?&])obs(=|&|$)/.test(location.search.slice(1))) return;
    // osadzone w grze Zawlox Pets (sklep/ekwipunek w panelu) – bez drugiego menu strony
    if (window.self !== window.top && /(^|[?&])pets=/.test(location.search.slice(1))) return;
    // przycisk „Odśwież”, gdy na serwerze jest nowsza wersja strony (wersja.js + wersja.json)
    (function () { var w = document.createElement('script'); w.src = 'wersja.js?v=2'; w.defer = true; document.head.appendChild(w); })();
    var cfg = window.ZAWLOX_CONFIG || {};
    var root = document.documentElement;
    var REF = (cfg.supabaseUrl || '').replace(/^https:\/\//, '').split('.')[0];
    var TOKEN_KEY = 'sb-' + REF + '-auth-token';
    var SB_JS = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js';
    root.classList.add('zm-on');
    var modern = window.self === window.top && !!document.currentScript?.src.includes('v=aur30');
    if(modern)root.classList.add('aur30');

    // ---------- ikony (obrys, jak w iOS) ----------
    var P = {
        start: 'M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z',
        live: 'M10 12a2 2 0 1 0 4 0a2 2 0 1 0-4 0M7.8 16.2a6 6 0 0 1 0-8.4M16.2 7.8a6 6 0 0 1 0 8.4M4.9 19.1a10 10 0 0 1 0-14.2M19.1 4.9a10 10 0 0 1 0 14.2',
        poll: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
        trophy: 'M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4',
        star: 'm12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z',
        paw: 'M6 17Q6 15 9 12Q12 8 15 12Q18 15 18 17C18 22 14 19 12 19S6 22 6 17ZM4 9a1.5 2 0 1 0 .1 0M9 4a1.5 2 0 1 0 .1 0M15 4a1.5 2 0 1 0 .1 0M20 9a1.5 2 0 1 0 .1 0',
        game: 'M6 12h4M8 10v4M15 13h.01M18 11h.01M8 6h8a6 6 0 0 1 0 12H8A6 6 0 0 1 8 6z',
        bag: 'M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2',
        lupa: 'M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 0 0 0-13zM20 20l-4.8-4.8',
        setup: 'M5 4h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM8 20h8M12 16v4',
        work: 'M5 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zM9 7V5h6v2',
        faq: 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M9.5 9a2.5 2.5 0 0 1 4.9.8c0 1.7-2.4 2.2-2.4 3.7M12 17h.01',
        user: 'M8 8a4 4 0 1 0 8 0a4 4 0 1 0-8 0M4 21a8 8 0 0 1 16 0',
        gear: 'M9 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0M12 2v3M12 19v3M4.9 4.9 7 7M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1',
        crown: 'M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z',
        bell: 'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21h4',
        palette: 'M12 3a9 9 0 1 0 0 18c1.1 0 1.5-.8 1.5-1.5 0-1.2-1-1.6-1-2.6 0-.8.7-1.4 1.5-1.4H16a5 5 0 0 0 5-5c0-4.1-4-7.5-9-7.5zM7.5 11h.01M10 7.5h.01M14.5 7.5h.01',
        out: 'M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l-4-4 4-4M6 12h10',
        share: 'M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6',
        burger: 'M4 7h16M4 12h16M4 17h16',
        close: 'M6 6l12 12M18 6 6 18',
        chev: 'm9 6 6 6-6 6'
    };
    var DISCORD = '<svg viewBox="0 0 24 24" aria-hidden="true" class="zm-dc"><path fill="currentColor" d="M19.3 5.3A17 17 0 0 0 15 4l-.5 1a16 16 0 0 0-5 0L9 4a17 17 0 0 0-4.3 1.3C2 9.4 1.3 13.4 1.6 17.3A17 17 0 0 0 6.8 20l1.1-1.7c-.6-.2-1.2-.5-1.7-.9l.4-.3a12 12 0 0 0 10.8 0l.4.3c-.5.4-1.1.7-1.7.9l1.1 1.7a17 17 0 0 0 5.2-2.7c.4-4.5-.7-8.5-3.1-12zM8.5 14.9c-1 0-1.9-1-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.8 2.1-1.9 2.1zm7 0c-1 0-1.9-1-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.8 2.1-1.9 2.1z"/></svg>';
    function ic(name) { return '<svg viewBox="0 0 24 24" aria-hidden="true" class="zm-ic"><path d="' + P[name] + '"/></svg>'; }

    var isHome = /(^|\/)(index\.html)?$/.test(location.pathname);
    var HOME = isHome ? '' : './';
    // [klucz, nazwa, adres, ikona, wzór adresu dla „jesteś tutaj”]
    var GROUPS = [
        ['Kanał',[
            ['start', 'Start', isHome ? '#top' : './', 'start', null],
            ['live', 'Na żywo', HOME + '#teraz', 'live', null],
            ['ranking', 'Ranking', 'ranking.html', 'trophy', /(ranking|widz)\.html$/],
            ['ankiety', 'Ankiety', HOME + '#glosowanie', 'poll', null],
            ['zyczenia', 'Lista życzeń gier', 'zyczenia.html', 'star', /zyczenia\.html$/]
        ]],
        ['Gry',[
            ['pets', 'Zwierzaki', 'zawlox-pets.html', 'paw', /(zwierzaki|zawlox-pets)\.html$/],
            ['detektyw', 'Biuro Śledcze', 'detektyw/', 'lupa', /\/detektyw\/(index\.html)?$/]
        ]],
        ['Moje konto',[
            ['profil','Mój profil','profil.html','user',/profil\.html$/],
            ['friends','Znajomi','profil.html#znajomi','user',null],
            ['ekwipunek', 'Ekwipunek', 'ekwipunek.html', 'bag', /ekwipunek\.html$/]
        ]],
        ['Sklep',[
            ['sklep', 'Skrzynki', 'sklep.html', 'bag', /sklep\.html$/],
            ['market','Rynek','rynek.html','bag',/rynek\.html$/]
        ]],
        ['O mnie',[
            ['setup', 'Mój setup', 'setup.html', 'setup', /setup\.html$/],
            ['wspolpraca', 'Współpraca', 'wspolpraca.html', 'work', /wspolpraca\.html$/]
        ]]
    ];

    // ---------- pamięć przeglądarki ----------
    function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
    function ssGet(k) { try { return JSON.parse(sessionStorage.getItem(k)); } catch (e) { return null; } }
    function ssSet(k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
    function session() {
        try {
            var s = JSON.parse(lsGet(TOKEN_KEY) || 'null');
            if (!s || !s.user) return null;
            var m = s.user.user_metadata || {};
            var name = (m.custom_claims && m.custom_claims.global_name) || m.full_name || m.name || m.user_name || 'Widz';
            var av = typeof m.avatar_url === 'string' && /^https:\/\//.test(m.avatar_url) ? m.avatar_url : null;
            return { id: s.user.id, name: String(name).slice(0, 40), avatar: av, token: s.access_token, fresh: !s.expires_at || s.expires_at * 1000 > Date.now() + 5000 };
        } catch (e) { return null; }
    }

    // ---------- style menu (działają w każdym motywie) ----------
    var CSS = [
        '.zm-top-me{display:flex;align-items:center;gap:7px}',
        'html.zm-on .topnav, html.zm-on .zn-tabbar, html.zm-on .back[href="./"]{display:none!important}',
        '.zm-side{--zm-w:256px;position:fixed;z-index:960;top:16px;bottom:16px;left:16px;width:var(--zm-w);box-sizing:border-box;display:flex;flex-direction:column;',
        'padding:16px 12px 12px;color:var(--text,#f4f4f5);font:500 15px/1.3 Inter,-apple-system,system-ui,sans-serif;',
        'background:var(--glass-strong,rgba(22,22,28,.86));border:1px solid var(--glass-border,rgba(255,255,255,.1));box-shadow:var(--glass-shadow,0 10px 40px rgba(0,0,0,.35));',
        '-webkit-backdrop-filter:var(--blur,blur(24px) saturate(160%));backdrop-filter:var(--blur,blur(24px) saturate(160%));',
        'border-radius:20px 28px 20px 28px;corner-shape:superellipse(.15) round superellipse(.15) round}',
        '.zm-side *{box-sizing:border-box}',
        '.zm-side a,.zm-top a{color:inherit;text-decoration:none}',
        '.zm-side button,.zm-top button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer}',
        '.zm-ic{width:20px;height:20px;flex-shrink:0;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}',
        '.zm-head{display:flex;align-items:center;gap:8px;padding:0 4px 10px}',
        '.zm-logo{display:flex;align-items:center;gap:10px;min-width:0;font-weight:700;font-size:18px}',
        '.zm-mark{position:relative;width:36px;height:36px;flex-shrink:0;display:grid;place-items:center;color:var(--on-accent,#fff);background:var(--accent,#9147ff);font-weight:800;font-size:18px;border-radius:9px 12px 9px 12px;corner-shape:superellipse(.15) round superellipse(.15) round}',
        '.zm-live{display:none;font-size:11px;font-weight:700;color:#fff;background:#e5383b;padding:3px 8px;border-radius:99px;letter-spacing:.02em}',
        'html.zm-is-live .zm-live{display:inline-block}',
        '.zm-head .zm-live{position:absolute;left:44px;top:12px;width:12px;height:12px;padding:0;font-size:0;border-radius:50%;box-shadow:0 0 0 3px var(--glass-strong,#1a1a20)}',
        '.zm-head{position:relative}',
        '.zm-acts{margin-left:auto;display:flex;gap:6px}',
        '.zm-acts > button{position:relative;width:36px;height:36px;display:grid;place-items:center;border-radius:50%;background:var(--zm-btn,rgba(255,255,255,.08));clip-path:none!important;padding:0!important;box-shadow:none!important;border:0!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;corner-shape:round!important}',
        '.zm-acts > button > .hud-in{display:grid!important;place-items:center;background:none!important;clip-path:none!important;padding:0!important}',
        '.zm-acts > button:hover{background:var(--zm-hover,rgba(255,255,255,.14))}',
        '.zm-acts .ic,.zm-acts svg{width:18px!important;height:18px!important}',
        '.zm-close{display:none}',
        '.zm-online{display:flex;align-items:center;gap:8px;margin:0 4px 6px;padding:7px 10px;border-radius:12px;background:var(--zm-card,rgba(255,255,255,.05));font-size:13px;font-weight:600;color:var(--muted,#a1a1aa)}',
        '.zm-online[hidden]{display:none}',
        '.zm-dot{width:8px;height:8px;border-radius:50%;background:#30d158;box-shadow:0 0 0 3px rgba(48,209,88,.18);flex-shrink:0}',
        '.zm-on-t{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
        '.zm-avs{display:flex}.zm-avs img,.zm-avs span{width:22px;height:22px;border-radius:50%;object-fit:cover;margin-left:-6px;box-shadow:0 0 0 2px var(--glass-strong,#1a1a20);background:linear-gradient(135deg,#5865f2,var(--accent,#9147ff));color:#fff;font-size:10px;font-weight:700;display:grid;place-items:center}',
        '.zm-avs > :first-child{margin-left:0}',
        '.zm-groups{flex:1;min-height:0;overflow-y:auto;scrollbar-width:none;margin:0 -4px;padding:0 4px}',
        '.zm-groups::-webkit-scrollbar{display:none}',
        '.zm-gname{font-size:12px;font-weight:600;color:var(--muted,#a1a1aa);padding:10px 10px 4px}',
        '.zm-link{display:flex;align-items:center;gap:12px;height:38px;padding:0 10px;border-radius:12px;font-size:15px;font-weight:500;transition:background-color .15s}',
        '.zm-link:hover{background:var(--zm-hover,rgba(255,255,255,.08))}',
        '.zm-link[aria-current="page"]{background:var(--zm-active,rgba(var(--accent-rgb,145,71,255),.16));color:var(--zm-active-text,var(--accent-2,#a970ff));font-weight:600}',
        '.zm-me{margin-top:8px;padding:10px;border-radius:14px 20px 14px 20px;corner-shape:superellipse(.15) round superellipse(.15) round;background:var(--zm-card,rgba(255,255,255,.06));display:flex;flex-direction:column;gap:4px}',
        '.zm-who{display:flex;align-items:center;gap:10px;padding:2px 4px 6px;min-width:0}',
        '.zm-side .zm-av,.zm-top .zm-av{width:40px;height:40px;flex-shrink:0;border-radius:50%;object-fit:cover;background:linear-gradient(135deg,#5865f2,var(--accent,#9147ff));color:#fff;display:grid;place-items:center;font-weight:700}',
        '.zm-who b{display:block;font-size:15px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
        '.zm-who .zm-sub-t{display:block;font-size:13px;color:var(--muted,#a1a1aa)}',
        '.zm-row{display:flex;align-items:center;gap:12px;height:38px;padding:0 10px;border-radius:11px;font-size:15px;font-weight:500;width:100%;text-align:left}',
        '.zm-row:hover{background:var(--zm-hover,rgba(255,255,255,.08))}',
        '.zm-row .zm-chev{margin-left:auto;width:16px;height:16px;opacity:.45;transition:transform .2s}',
        '.zm-row[aria-expanded="true"] .zm-chev{transform:rotate(90deg)}',
        '.zm-sub{display:flex;flex-direction:column;gap:2px;padding:2px 0 4px 12px}',
        '.zm-sub[hidden]{display:none}',
        '.zm-sub .zm-row{height:36px;font-size:14px}',
        '.zm-sub .zm-out{color:#e5484d}',
        '.zm-login{display:flex;align-items:center;justify-content:center;gap:10px;height:46px;border-radius:11px 16px 11px 16px;corner-shape:superellipse(.15) round superellipse(.15) round;background:#5865f2!important;color:#fff!important;font-weight:600!important;font-size:15px}',
        '.zm-login:hover{background:#4752c4!important}',
        '.zm-dc{width:22px;height:22px}',
        '.zm-hint{font-size:12px;color:var(--muted,#a1a1aa);text-align:center;padding:4px 6px 2px}',
        '.zm-seg{display:flex;gap:2px;padding:3px;margin-top:6px;border-radius:11px;background:var(--zm-seg,rgba(255,255,255,.08))}',
        '.zm-seg button{flex:1;height:30px;border-radius:8px;font-size:13px;font-weight:600;color:var(--muted,#a1a1aa)}',
        '.zm-seg button[aria-pressed="true"]{background:var(--zm-seg-on,rgba(255,255,255,.18));color:var(--text,#fff);box-shadow:0 1px 4px rgba(0,0,0,.18)}',
        '.zm-more{display:block;text-align:center;font-size:13px;font-weight:600;color:var(--accent-2,#a970ff);padding:8px 0 2px}',
        '.zm-top{display:none}',
        '.zm-scrim{position:fixed;inset:0;z-index:955;background:rgba(0,0,0,.38);opacity:0;pointer-events:none;transition:opacity .25s}',
        '@media (min-width:1100px){html.zm-on body{padding-left:288px}html.zm-on .toast{margin-left:144px}}',
        '@media (max-width:1099.98px){',
        '.zm-side{top:10px;bottom:10px;left:10px;width:min(300px,calc(100vw - 40px));transform:translateX(calc(-100% - 24px));transition:transform .3s cubic-bezier(.2,.8,.2,1);visibility:hidden}',
        'html.zm-open .zm-side{transform:none;visibility:visible}',
        'html.zm-open .zm-scrim{opacity:1;pointer-events:auto}',
        '.zm-close{display:grid;place-items:center;width:44px;height:44px;margin-right:-6px;border-radius:50%}',
        '.zm-top{position:sticky;top:0;z-index:950;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;padding-top:calc(10px + env(safe-area-inset-top));',
        'background:var(--zm-topbar,rgba(14,14,18,.72));-webkit-backdrop-filter:blur(20px) saturate(160%);backdrop-filter:blur(20px) saturate(160%);border-bottom:1px solid var(--line,rgba(255,255,255,.08));color:var(--text,#f4f4f5);font:600 17px/1 Inter,-apple-system,system-ui,sans-serif}',
        '.zm-top .zm-burger,.zm-top .zm-me-btn{width:44px;height:44px;display:grid;place-items:center;border-radius:50%;background:var(--zm-btn,rgba(255,255,255,.08))}',
        '.zm-top .zm-me-btn img,.zm-top .zm-me-btn .zm-av{width:36px;height:36px;font-size:15px}',
        '.zm-top .zm-me-btn.is-login{background:#5865f2;color:#fff}',
        '.zm-top-brand{display:flex;align-items:center;gap:8px;font-weight:700}',
        '}',
        '@media (prefers-reduced-motion:reduce){.zm-side,.zm-scrim{transition:none}}'
    ].join('');

    var side, top, scrim, meBox, topMe;

    function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; }

    function build() {
        var st = el('style'); st.id = 'zm-css'; st.textContent = modern ? CSS.replace('@media (max-width:1099.98px){','@media all{').replace('@media (min-width:1100px){html.zm-on body{padding-left:288px}html.zm-on .toast{margin-left:144px}}','') : CSS; document.head.appendChild(st);

        // górny pasek (telefon / tablet)
        top = el('div', 'zm-top');
        top.innerHTML = '<button type="button" class="zm-burger" aria-label="Otwórz menu" aria-controls="zm-side" aria-expanded="false">' + ic('burger') + '</button>' +
            '<a class="zm-top-brand" href="./">Zawlox <span class="zm-live">LIVE</span></a><span class="zm-top-me"></span>';
        topMe = top.querySelector('.zm-top-me');
        if(modern){
            top.querySelector('.zm-top-brand').insertAdjacentHTML('afterbegin','<svg width="35" height="35" viewBox="0 0 42 42" aria-hidden="true"><path fill="#52eacd" d="M8 4h33L19 24h11L3 41l10-15H2L24 11H4z"/><path fill="#89adff" d="M27 29h11l-4 7H16z"/></svg>');
            var links=el('nav','aur-links');
            links.setAttribute('aria-label','Główne działy');
            [['start','Start',isHome?'#top':'./'],['live','Kanał',HOME+'#teraz'],['trophy','Ranking','ranking.html'],['bag','Sklep','sklep.html'],['setup','Setup','setup.html'],['user','Profil','profil.html']].forEach(function(item){
                var a=el('a','',ic(item[0])+item[1]);a.href=item[2];links.appendChild(a);
            });
            function highlight(){
                var key=isHome?(location.hash==='#teraz'?'#teraz':'#top'):location.pathname.split('/').pop();
                for(var a of links.children){
                    if(a.getAttribute('href')===key)a.setAttribute('aria-current','location');
                    else a.removeAttribute('aria-current');
                }
            }
            highlight();window.addEventListener('hashchange',highlight);
            topMe.before(links);
        }
        scrim = el('div', 'zm-scrim'); scrim.setAttribute('aria-hidden', 'true');

        // pasek boczny
        side = el('nav', 'zm-side'); side.id = 'zm-side'; side.setAttribute('aria-label', 'Menu strony');
        var path = location.pathname, h = '';
        h += '<div class="zm-head"><a class="zm-logo" href="./"><span class="zm-mark">Z</span>Zawlox</a><span class="zm-live">LIVE</span>' +
             '<div class="zm-acts"></div><button type="button" class="zm-close" aria-label="Zamknij menu">' + ic('close') + '</button></div>';
        h += '<div class="zm-online" hidden><span class="zm-dot" aria-hidden="true"></span><span class="zm-on-t"></span><span class="zm-avs" aria-hidden="true"></span></div>';
        h += '<div class="zm-groups">';
        GROUPS.forEach(function (g) {
            h += '<details class="zm-fold"><summary class="zm-gname">' + g[0] + '</summary>';
            g[1].forEach(function (it) {
                var cur = (it[4] && it[4].test(path)) || (it[0] === 'start' && isHome);
                h += '<a class="zm-link" data-k="' + it[0] + '" href="' + it[2] + '"' + (cur ? ' aria-current="page"' : '') + '>' + ic(it[3]) + '<span>' + it[1] + '</span></a>';
            });
            h+='</details>';
        });
        h += '</div><div class="zm-me"></div>';
        side.innerHTML = h;
        const folders=side.querySelectorAll('.zm-fold');
        folders.forEach((folder,i)=>{
            const key='z-menu2-open-'+i;
            folder.open=lsGet(key)==='yes'||(lsGet(key)===null&&i<2);
            folder.addEventListener('toggle',()=>{try{localStorage.setItem(key,folder.open?'yes':'no')}catch{}});
        });
        function highlight(){
            const hash=location.hash;
            let active=isHome?({'#teraz':'live','#glosowanie':'ankiety'}[hash]||'start'):null;
            GROUPS.forEach(g=>g[1].forEach(it=>{if(it[4]&&it[4].test(path))active=it[0]}));
            if(active==='profil'&&hash==='#znajomi')active='friends';
            side.querySelectorAll('.zm-fold a').forEach(a=>{
                if(a.dataset.k===active){a.setAttribute('aria-current','page');a.closest('details').open=true}
                else a.removeAttribute('aria-current');
            });
        }
        highlight();window.addEventListener('hashchange',highlight);window.addEventListener('z-section',highlight);
        meBox = side.querySelector('.zm-me');

        // udostępnianie
        var acts = side.querySelector('.zm-acts');
        var share = document.getElementById('share-btn');
        if (share) acts.appendChild(share);
        else {
            share = el('button', 'zm-share', ic('share'));
            share.type = 'button'; share.id = 'share-btn'; share.setAttribute('aria-label', 'Udostępnij stronę');
            share.addEventListener('click', function () {
                var url = location.href.split('#')[0];
                if (navigator.share) navigator.share({ title: document.title, url: url }).catch(function () {});
                else if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { toast('Skopiowano link'); });
            });
            acts.appendChild(share);
        }

        document.body.insertBefore(scrim, document.body.firstChild);
        document.body.insertBefore(side, document.body.firstChild);
        document.body.insertBefore(top, document.body.firstChild);

        top.querySelector('.zm-burger').addEventListener('click', function () { setOpen(true); });
        side.querySelector('.zm-close').addEventListener('click', function () { setOpen(false); });
        scrim.addEventListener('click', function () { setOpen(false); });
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && root.classList.contains('zm-open')) setOpen(false); });
        side.addEventListener('click', function (e) {
            var a = e.target.closest('a.zm-link');
            if (!a) return;
            if (a.dataset.k === 'ankiety' && isHome) {       // bez trwającej ankiety – do panelu na górze
                var s = document.getElementById('glosowanie');
                if (!s || s.hidden) { e.preventDefault(); go('#teraz'); }
            }
            if (isHome && a.getAttribute('href').charAt(0) === '#') {
                side.querySelectorAll('.zm-link[aria-current]').forEach(function (x) { x.removeAttribute('aria-current'); });
                a.setAttribute('aria-current', 'page');
            }
            setOpen(false);
        });

        if (window.self === window.top) enhanceMenu();
        watchLive();
        render();
    }

    function enhanceMenu() {
        var style = el('style');
        style.textContent = `
        .zm-dock { display:none }
        .zm-side .zm-fold{border:0;margin:0;padding:0;background:none}
.zm-side .zm-fold summary{display:flex;align-items:center;justify-content:space-between;cursor:pointer;min-height:42px;list-style:none}
.zm-fold summary::-webkit-details-marker{display:none}
.zm-side .zm-fold summary::after{content:"＋";font-size:14px}
.zm-side .zm-fold[open] summary::after{content:"−"}
.zm-side .zm-gname { font-size:11px; text-transform:uppercase; letter-spacing:.15em; font-weight:800; padding-top:16px }
        .zm-side .zm-link { height:42px; gap:13px }
        .zm-side .zm-link[aria-current] { box-shadow:inset 3px 0 var(--accent); background:linear-gradient(100deg,rgba(var(--accent-rgb,145,71,255),.22),rgba(var(--accent-rgb,145,71,255),.05)); color:var(--text) }
        .zm-side .zm-link[aria-current] .zm-ic { color:var(--accent-2) }
        .zm-side .zm-groups { scrollbar-width:thin; scrollbar-color:var(--line) transparent; overscroll-behavior:contain }
        :is(.zm-dock,.zm-side,.zm-top) :focus-visible { outline:2px solid currentColor; outline-offset:-3px }
        .zm-side .zm-mark { box-shadow:0 4px 18px rgba(var(--accent-rgb,145,71,255),.36) }
        .zm-is-live [data-k="live"]::after { content:""; width:7px; height:7px; border-radius:50%; background:#ff475d; box-shadow:0 0 9px #ff475da0 }
        html.zm-polish main > .title-row { padding:clamp(16px,3vw,30px); border:1px solid var(--line); border-radius:20px; background:linear-gradient(112deg,rgba(var(--accent-rgb,145,71,255),.14),transparent 74%),repeating-linear-gradient(115deg,transparent 0 13px,rgba(var(--accent-rgb,145,71,255),.045) 13px 15px); align-items:center }
        html.zm-polish .title-row > div { min-width:0; max-width:100%; overflow-wrap:anywhere }
        html.zm-polish .title-row .kicker { display:flex; align-items:center; gap:10px; color:var(--text); font-size:11px; letter-spacing:.15em }
        html.zm-polish .title-row .kicker::before { content:""; width:22px; height:3px; border-radius:4px; background:var(--accent) }
        html.zm-polish #gear .gear { grid-template-columns:repeat(auto-fill,minmax(min(100%,260px),1fr)) }
        html.zm-polish #gear .gear-item { min-width:0; overflow-wrap:anywhere }
        @media (max-height:680px) {
            nav.zm-side { overflow-y:auto; overscroll-behavior:contain }
            nav.zm-side > * { flex:none }
            nav.zm-side .zm-groups { flex:none; overflow:visible }
        }
        @media(max-width:1099.98px) {
            html.zm-open { overflow:hidden }
            .zm-side .zm-link { height:46px }
            html.zm-polish main :is(button.btn,a.btn,.tabs button,.ctabs button) { min-height:44px }
            html.zm-polish main :is(input,textarea,select) { font-size:16px }
            html.zm-polish main .tabs { flex-wrap:wrap }
            html.zm-polish main :is(input,textarea,select,button,a) { scroll-margin-block:90px }
        }
        @media(max-width:1099.98px) and (min-height:520px) {
            html.zm-has-dock body { padding-bottom:calc(86px + env(safe-area-inset-bottom)) }
            html.zm-has-dock .toast.show { bottom:calc(90px + env(safe-area-inset-bottom)) }
            .zm-dock { position:fixed; z-index:920; bottom:calc(9px + env(safe-area-inset-bottom)); left:50%; transform:translateX(-50%); width:min(480px,calc(100% - 20px)); display:grid; grid-template-columns:repeat(5,1fr); gap:2px; padding:5px; box-sizing:border-box; border-radius:21px; border:1px solid var(--line); background:var(--surface,#18181b); box-shadow:0 8px 28px #0004 }
            .zm-dock a { position:relative; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:5px; min-height:54px; text-decoration:none; font:600 11px/1.1 Inter,system-ui,sans-serif; color:var(--text); border-radius:16px }
            .zm-dock a[aria-current],.zm-dock a:hover { background:rgba(var(--accent-rgb,145,71,255),.19) }
            .zm-dock a[aria-current] svg { color:var(--accent-2); stroke-width:2.4 }
            .zm-dock [data-k="live"]::after { position:absolute; top:6px; left:calc(50% + 10px) }
            html.zm-open .zm-dock,body:has(input:focus,textarea:focus,select:focus,[contenteditable=true]:focus,dialog[open]) .zm-dock { display:none }
        }
        @media(prefers-reduced-motion:no-preference) and (hover:hover) {
            .zm-link .zm-ic { transition:transform .18s }
            .zm-link:hover .zm-ic { transform:translateX(2px) }
        }`;
        document.head.appendChild(style);
        var mobile = matchMedia(modern?'all':'(max-width:1099.98px)');
        mobile.addEventListener('change',function(){ if(!mobile.matches) setOpen(false); });
        side.addEventListener('keydown',function(e){
            if(e.key!=='Tab'||!root.classList.contains('zm-open')||!mobile.matches) return;
            var links=Array.from(side.querySelectorAll('a[href],button:not(:disabled),input:not(:disabled),[tabindex="0"]')).filter(function(x){return x.getClientRects().length && x.tabIndex>=0});
            var first=links[0], last=links[links.length-1];
            if(first && e.target===(e.shiftKey?first:last)){e.preventDefault();(e.shiftKey?last:first).focus();}
        });
        root.classList.add('zm-polish');
        if (/ustawienia\.html$/.test(location.pathname)) return;
        var dock=el('nav','zm-dock');
        dock.setAttribute('aria-label','Szybki dostęp');
        [['start','Start'],['live','Kanał'],['pets','Zwierzaki'],['sklep','Sklep'],['profil','Profil']].forEach(function(pair){
            var original=side.querySelector('[data-k="'+pair[0]+'"]');
            if(!original) return;
            var link=original.cloneNode(true);
            link.className='';
            link.querySelector('span').textContent=pair[1];
            dock.appendChild(link);
        });
        function sync(){
            if(!isHome) return;
            var key=location.hash==='#teraz'?'live':'start';
            dock.querySelectorAll('a').forEach(function(a){
                if(a.dataset.k===key) a.setAttribute('aria-current','page');
                else a.removeAttribute('aria-current');
            });
            if(['','#top','#teraz'].includes(location.hash)) {
                side.querySelectorAll('.zm-link[aria-current]').forEach(function(a){ a.removeAttribute('aria-current'); });
                side.querySelector('[data-k="'+key+'"]').setAttribute('aria-current','page');
            }
        }
        document.body.appendChild(dock);
        root.classList.add('zm-has-dock');
        sync();
        window.addEventListener('hashchange',sync);
        window.addEventListener('pageshow',function(){setOpen(false);sync();});
    }

    function go(hash) { var t = document.querySelector(hash); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    function toast(msg) {
        var t = document.getElementById('toast');
        if (t) { t.textContent = msg; t.classList.add('show'); setTimeout(function () { t.classList.remove('show'); }, 2200); }
    }

    var opener;
    function setOpen(on) {
        if (on && !root.classList.contains('zm-open')) opener = document.activeElement;
        if (!on && root.classList.contains('zm-open') && side.contains(document.activeElement)) {
            var back = opener && opener.closest('.zm-top, .zm-dock') ? opener : top.querySelector('.zm-burger');
            back.focus({preventScroll:true});
        }
        root.classList.toggle('zm-open', on);
        top.querySelector('.zm-burger').setAttribute('aria-expanded', String(on));
        if (on) { var f = side.querySelector('.zm-close'); if (f) f.focus(); }
    }

    // ---------- konto ----------
    var lastKey = null, prof = null, settingsOpen = false;

    // co 5 minut zapisuje postęp osiągnięć zalogowanego widza
    var checking=false;
    async function syncTrophies(){
      const s=session();if(!s?.fresh||checking||document.hidden||self!==top||!cfg.supabaseUrl)return;
      const k='hub-trophy-'+s.id;checking=true;
      try{if(Date.now()-Number(sessionStorage.getItem(k))>300000){const r=await fetch(cfg.supabaseUrl+'/rest/v1/rpc/trophy_cabinet',{method:'POST',headers:{apikey:cfg.supabaseAnonKey,Authorization:'Bearer '+s.token,'Content-Type':'application/json'},body:'{}'});if(r.ok)sessionStorage.setItem(k,Date.now())}
      }catch{}finally{checking=false}
    }
    document.addEventListener('zawlox-auth',syncTrophies);
    document.addEventListener('visibilitychange',syncTrophies);
    setTimeout(syncTrophies,800);setInterval(syncTrophies,60000);
    function render() {
        var s = session();
        var key = s ? s.id + '|' + (prof ? prof.points + '|' + prof.balance + '|' + prof.role : '') : 'gosc';
        key += '|' + tryb() + '|' + motyw() + '|' + settingsOpen;
        if (key === lastKey) return;
        lastKey = key;
        meBox.innerHTML = '';
        topMe.innerHTML = '';
        if(modern){
            document.getElementById('aur-welcome')?.remove();
            if(s && prof){
                var coins=el('a','aur-coins');coins.href='sklep.html';coins.textContent=fmt(prof.balance)+' ZC';topMe.appendChild(coins);
            }
            if(s && isHome){
                var greet=function(){
                    var hero=document.querySelector('#tresc #top');
                    if(!hero || document.getElementById('aur-welcome'))return;
                    var bar=el('div','','<b></b><small></small><a href="profil.html#zadania">Zadania dnia →</a>');
                    bar.id='aur-welcome';bar.querySelector('b').textContent='Cześć, '+s.name+'!';
                    if(prof)bar.querySelector('small').textContent=fmt(prof.points)+' AP';
                    hero.before(bar);
                };
                if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',greet,{once:true});else greet();
            }
        }
        if (!s) {
            var b = el('button', 'zm-login', DISCORD + 'Zaloguj przez Discorda'); b.type = 'button';
            b.addEventListener('click', login);
            meBox.appendChild(b);
            meBox.appendChild(el('div', 'zm-hint', 'AP do rankingu · ZC do sklepiku'));
            var tb = el('button', 'zm-me-btn is-login', DISCORD); tb.type = 'button'; tb.setAttribute('aria-label', 'Zaloguj przez Discorda');
            tb.addEventListener('click', login);
            topMe.appendChild(tb);
        } else {
            var who = el('div', 'zm-who');
            who.appendChild(avatar(s));
            var t = el('div'); t.style.minWidth = '0';
            var nb = el('b'); nb.textContent = s.name; t.appendChild(nb);
            var ps = el('span', 'zm-sub-t'); if(prof){
                ps.style.cssText='display:flex;flex-wrap:wrap;gap:4px;font-size:11px;font-weight:800';
                var apTag=el('span'),zcTag=el('span');
                apTag.textContent=fmt(prof.points)+' AP';apTag.title='Activity Points · ranking';
                zcTag.textContent=fmt(prof.balance)+' ZC';zcTag.title='Z Coins · sklep';
                apTag.style.cssText='background:#302451;color:#d9c7ff;border-radius:6px;padding:3px 5px';
                zcTag.style.cssText='background:#382909;color:#ffda78;border-radius:6px;padding:3px 5px';
                ps.append(apTag,zcTag);
            }else ps.textContent='Zalogowano';
            t.appendChild(ps); who.appendChild(t);
            meBox.appendChild(who);
            meBox.appendChild(row('a', 'user', 'Mój profil', 'profil.html'));
            var set = row('button', 'gear', 'Ustawienia');
            set.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 24 24" aria-hidden="true" class="zm-ic zm-chev"><path d="' + P.chev + '"/></svg>');
            set.setAttribute('aria-expanded', String(settingsOpen));
            set.setAttribute('aria-controls', 'zm-sub');
            set.addEventListener('click', function () { settingsOpen = !settingsOpen; lastKey = null; render(); });
            meBox.appendChild(set);
            var sub = el('div', 'zm-sub'); sub.id = 'zm-sub'; sub.hidden = !settingsOpen;
            var bell = row('button', 'bell', 'Ustawienia push');
            bell.addEventListener('click', function () { if (window.ZawloxApp && window.ZawloxApp.open) { setOpen(false); window.ZawloxApp.open(); } else toast('Powiadomienia działają na stronie głównej'); });
            sub.appendChild(bell);
            sub.appendChild(row('a', 'palette', 'Motywy strony', 'profil.html#motywy'));
            if (window.ZawloxNaZywo) {
                var vis = row('button', 'user', window.ZawloxNaZywo.hidden() ? 'Pokazuj mnie online' : 'Nie pokazuj mnie online');
                vis.addEventListener('click', function () { window.ZawloxNaZywo.setHidden(!window.ZawloxNaZywo.hidden()); lastKey = null; render(); });
                sub.appendChild(vis);
            }
            if (prof && prof.role === 'owner') sub.appendChild(row('a', 'crown', 'Panel właściciela', 'ustawienia.html'));
            var out = row('button', 'out', 'Wyloguj się'); out.classList.add('zm-out');
            out.addEventListener('click', logout);
            sub.appendChild(out);
            meBox.appendChild(sub);
            var ta = el('a', 'zm-me-btn'); ta.href = 'profil.html'; ta.setAttribute('aria-label', 'Mój profil');
            ta.appendChild(avatar(s));
            topMe.appendChild(ta);
        }
        // Jasny / Ciemny / Auto – tylko w motywie podstawowym
        if (motyw() === 'domyslny' && window.ZawloxMotyw && window.ZawloxMotyw.setTryb) {
            var seg = el('div', 'zm-seg'); seg.setAttribute('role', 'group'); seg.setAttribute('aria-label', 'Wygląd strony');
            [['jasny', 'Jasny'], ['ciemny', 'Ciemny'], ['auto', 'Auto']].forEach(function (o) {
                var x = el('button'); x.type = 'button'; x.textContent = o[1];
                x.setAttribute('aria-pressed', String(tryb() === o[0]));
                if (o[0] === 'auto') x.title = 'Jak w Twoim telefonie lub komputerze';
                x.addEventListener('click', function () { window.ZawloxMotyw.setTryb(o[0]); });
                seg.appendChild(x);
            });
            meBox.appendChild(seg);
        }
        if (s) {
            var more = el('a', 'zm-more', motyw() === 'domyslny' ? 'Więcej motywów →' : 'Motyw: ' + nazwaMotywu() + ' · zmień →');
            more.href = 'profil.html#motywy';
            meBox.appendChild(more);
        }
    }

    function row(tag, icon, label, href) {
        var r = el(tag, 'zm-row', ic(icon) + '<span>' + label + '</span>');
        if (tag === 'a') r.href = href; else r.type = 'button';
        return r;
    }
    function avatar(s) {
        if (s.avatar) {
            var i = el('img', 'zm-av'); i.src = s.avatar; i.alt = ''; i.referrerPolicy = 'no-referrer';
            i.onerror = function () { i.replaceWith(initial(s)); };
            return i;
        }
        return initial(s);
    }
    function initial(s) { var d = el('span', 'zm-av'); d.textContent = (s.name || 'W').trim().charAt(0).toUpperCase(); d.setAttribute('aria-hidden', 'true'); return d; }
    function fmt(n) { return (Number(n) || 0).toLocaleString('pl-PL'); }
    function tryb() { return window.ZawloxMotyw && window.ZawloxMotyw.tryb ? window.ZawloxMotyw.tryb() : 'auto'; }
    function motyw() { return window.ZawloxMotyw ? (window.ZawloxMotyw.current() || 'domyslny') : (root.getAttribute('data-motyw') || 'domyslny'); }
    function nazwaMotywu() { var t = window.ZawloxMotyw && window.ZawloxMotyw.find(motyw()); return t ? t.nazwa : 'własny'; }

    // punkty i rola – z bazy, zapamiętane na minutę
    var loading = false;
    function loadProfile(force) {
        var s = session();
        if (!s) { prof = null; render(); return; }
        var c = ssGet('zm-prof');
        if (!force && c && c.p && c.p.balance != null && c.id === s.id && Date.now() - c.t < 60000) { prof = c.p; render(); return; }
        if (!s.fresh || loading || !cfg.supabaseUrl) { render(); return; }
        loading = true;
        fetch(cfg.supabaseUrl.replace(/\/$/, '') + '/rest/v1/rpc/my_profile', {
            method: 'POST', headers: { apikey: cfg.supabaseAnonKey, Authorization: 'Bearer ' + s.token, 'Content-Type': 'application/json' }, body: '{}'
        }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
            if (d && typeof d === 'object') { prof = { points: Number(d.points) || 0, balance: Number(d.balance) || 0, role: d.role || null }; ssSet('zm-prof', { id: s.id, t: Date.now(), p: prof }); }
        }).catch(function () {}).then(function () { loading = false; render(); });
    }

    // ---------- logowanie / wylogowanie ----------
    function withSb(cb) {
        if (window.ZAWLOX_SB) return cb(window.ZAWLOX_SB);
        function make() { if (!window.__zmSb) window.__zmSb = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey); cb(window.__zmSb); }
        if (window.supabase && window.supabase.createClient) return make();
        var sc = document.createElement('script'); sc.src = SB_JS; sc.onload = make; document.head.appendChild(sc);
    }
    function login() {
        var own = document.getElementById('nav-login');           // strona główna ma własne logowanie
        if (own) { setOpen(false); own.click(); return; }
        withSb(function (sb) { sb.auth.signInWithOAuth({ provider: 'discord', options: { redirectTo: location.origin + location.pathname } }); });
    }
    function logout() {
        var own = document.getElementById('nav-logout');
        if (own) { own.click(); setTimeout(function () { lastKey = null; prof = null; render(); }, 400); return; }
        withSb(function (sb) {
            sb.auth.signOut().catch(function () {}).then(function () { try { localStorage.removeItem(TOKEN_KEY); sessionStorage.removeItem('zm-prof'); } catch (e) {} location.reload(); });
        });
    }

    // stan „na żywo” ze strony głównej
    function watchLive() {
        var hero = document.getElementById('hero');
        if (!hero || !window.MutationObserver) return;
        var upd = function () { root.classList.toggle('zm-is-live', hero.classList.contains('is-live')); };
        new MutationObserver(upd).observe(hero, { attributes: true, attributeFilter: ['class'] });
        upd();
    }

    // ---------- kto jest teraz na stronie ----------
    function osoby(n) { var d = n % 10, s = n % 100; return n === 1 ? 'osoba' : (d >= 2 && d <= 4 && (s < 12 || s > 14) ? 'osoby' : 'osób'); }
    function online(o) {
        var box = side && side.querySelector('.zm-online');
        if (!box || !o) return;
        box.hidden = !o.count;
        box.querySelector('.zm-on-t').textContent = o.count + ' ' + osoby(o.count) + ' na stronie';
        box.title = o.users.length ? 'Zalogowani: ' + o.users.map(function (u) { return u.name; }).join(', ') : '';
        var avs = box.querySelector('.zm-avs'); avs.innerHTML = '';
        o.users.slice(0, 5).forEach(function (u) {
            var a;
            if (u.av) { a = document.createElement('img'); a.src = u.av; a.alt = ''; a.referrerPolicy = 'no-referrer'; a.loading = 'lazy'; }
            else { a = document.createElement('span'); a.textContent = (u.name || '?').charAt(0).toUpperCase(); }
            avs.appendChild(a);
        });
    }

    // ---------- logowanie dla gier w osobnych folderach (np. Biuro Śledcze) ----------
    // Gra odsyła tu z ?zaloguj=1 i zapamiętuje, dokąd wrócić. Po zalogowaniu wracamy do gry.
    function backToGame() {
        var w; try { w = JSON.parse(localStorage.getItem('zawlox-wroc') || 'null'); } catch (e) { w = null; }
        if (!w || !w.url) return false;
        if (Date.now() - (w.t || 0) > 15 * 60000 || !/^\/[a-z0-9_-]+\//i.test(w.url)) { try { localStorage.removeItem('zawlox-wroc'); } catch (e) {} return false; }
        if (!lsGet(TOKEN_KEY)) return false;
        try { localStorage.removeItem('zawlox-wroc'); } catch (e) {}
        location.replace(w.url);
        return true;
    }
    function loginRequest() {
        if (!/[?&]zaloguj=1\b/.test(location.search)) return;
        history.replaceState(null, '', location.pathname + location.hash);
        if (backToGame()) return;
        setTimeout(login, 700);                         // strona główna musi najpierw przygotować swoje logowanie
    }

    // ---------- start ----------
    function init() {
        if (document.getElementById('zm-side')) return;
        if (backToGame()) return;
        // powrót z logowania na stronie bez klienta Supabase – trzeba odebrać sesję z adresu
        if (/access_token=/.test(location.hash) && !window.supabase && cfg.supabaseUrl) withSb(function () { setTimeout(function () { loadProfile(true); }, 600); });
        build();
        loadProfile(false);
        loginRequest();
        var lastTok = lsGet(TOKEN_KEY), n = 0;
        var iv = setInterval(function () {               // strona może jeszcze kończyć logowanie
            var t = lsGet(TOKEN_KEY);
            if (t !== lastTok) { lastTok = t; ssSet('zm-prof', null); loadProfile(true); if (t && backToGame()) return; }
            if (++n > 20) clearInterval(iv);
        }, 1500);
        window.addEventListener('storage', function (e) { if (e.key === TOKEN_KEY) loadProfile(true); });
        window.addEventListener('focus', function () { loadProfile(false); });
        document.addEventListener('zawlox-auth', function () { if (backToGame()) return; setTimeout(function () { loadProfile(true); }, 300); });
        document.addEventListener('zawlox-profile', function(e){var d=e.detail, s=session(); if(!s||!d||d.uid!==s.id)return;prof={points:Number(d.points)||0,balance:Number(d.balance)||0,role:d.role||null};ssSet('zm-prof',{id:s.id,t:Date.now(),p:prof});render();});
        document.addEventListener('zawlox-points-changed', function () { setTimeout(function () { loadProfile(true); }, 300); });
        document.addEventListener('zawlox-tryb', function () { render(); });
        document.addEventListener('zawlox-online', function (e) { online(e.detail); });
        document.addEventListener('zawlox-motyw', function () { render(); });
    }
    if (document.body) init(); else document.addEventListener('DOMContentLoaded', init);
    async function friendCounts(){
        if(!side||document.hidden||window.self!==window.top)return;
        const link=side.querySelector('[data-k="friends"] span');
        if(!link)return;
        const header=link.closest('details').querySelector('summary');
        const s=session();
        function paint(n){
            link.textContent='Znajomi'+(n?' · '+n:'');
            header.textContent='Moje konto'+(n?' · '+n:'');
        }
        if(!s||!s.fresh||!s.token){paint(0);return}
        try{
            const r=await fetch(cfg.supabaseUrl+'/rest/v1/rpc/friend_hub',{method:'POST',headers:{apikey:cfg.supabaseAnonKey,Authorization:'Bearer '+s.token,'Content-Type':'application/json'},body:JSON.stringify({op:'counts'})});
            if(r.ok){const d=await r.json();if(session()?.id===s.id)paint(Number(d.n)||0)}
        }catch{}
    }
    friendCounts();setInterval(friendCounts,45000);
    document.addEventListener('friends-updated',friendCounts);
    document.addEventListener('zawlox-auth',friendCounts);
    window.ZawloxMenu = { open: function () { setOpen(true); }, close: function () { setOpen(false); }, refresh: function () { loadProfile(true); } };
})();
