// =====================================================================
// PANEL STRONY GŁÓWNEJ – kafelki obok „Teraz na kanale”
// Układ (które kafelki i w jakiej kolejności)
// ustawia właściciel w Ustawieniach → Treści strony → Strona główna.
// Kafelki korzystają z danych, które strona i tak wczytuje (zdarzenia
// zawlox-auth / -profile / -polls / -discord), więc nic nie ładuje się dwa razy.
// =====================================================================
(function () {
    var T = window.ZawloxTresci, P = window.ZawloxPunkty;
    var grid = document.getElementById('dash-tiles');
    if (!grid) return;
    var nf = new Intl.NumberFormat('pl-PL');

    var DEFAULT = {
        tiles: ['top', 'discord', 'ankieta', 'postep'].map(function (id) { return { id: id, on: true }; })
    };
    var TILES = {
        top:      { k: 'Top widzów',    ico: '🏆', href: 'ranking.html',        more: 'Ranking' },
        ankieta:  { k: 'Ankieta',       ico: '🗳️', href: '#glosowanie',         more: 'Głosuj' },
        discord:  { k: 'Discord',       ico: '💬', href: 'https://discord.gg/GgkJnQAcsa', more: 'Dołącz', ext: true },
        postep:   { k: 'Twój postęp',   ico: '⭐', href: 'profil.html',         more: 'Profil' }
    };
    var bodies = {};
    var board = document.getElementById('pts-board'), boardHome = board && board.parentNode;   // lista top widzów (odświeża ją strona)
    var state = { user: null, profile: null, polls: null, discord: null };

    function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
    function bar(pct) { var b = el('div', 'dt-bar'); var i = el('i'); i.style.width = Math.max(0, Math.min(100, pct)) + '%'; b.appendChild(i); return b; }
    // ---------------- budowa kafelków wg ustawień ----------------
    function build(conf) {
        if (board && boardHome && board.parentNode !== boardHome) boardHome.appendChild(board);   // ratujemy listę przed przebudową
        bodies = {};
        grid.innerHTML = '';
        var list = (conf.tiles || DEFAULT.tiles).filter(function (t) { return t && t.on && TILES[t.id]; });
        grid.dataset.count = list.length;
        list.forEach(function (t) {
            var d = TILES[t.id];
            var a = el('article', 'dtile hud'); a.dataset.tile = t.id;
            var inn = el('div', 'hud-in');
            var head = el('div', 'dt-head');
            var k = el('span', 'dt-k'); k.textContent = d.ico + ' ' + d.k;
            var more = el('a', 'dt-more', d.more + ' →'); more.href = d.href;
            if (d.ext) { more.target = '_blank'; more.rel = 'noopener noreferrer'; }
            head.append(k, more);
            var body = el('div', 'dt-body');
            inn.append(head, body); a.appendChild(inn); grid.appendChild(a);
            bodies[t.id] = body;
        });
        document.getElementById('dash').classList.toggle('no-tiles', !list.length);
        renderAll();
    }
    function renderAll() { Object.keys(bodies).forEach(function (id) { if (R[id]) R[id](bodies[id]); }); }
    function show(id, on) {
        bodies[id].closest('.dtile').hidden = !on;
        grid.classList.toggle('is-few', grid.querySelectorAll('.dtile:not([hidden])').length < 3);
    }
    function rerender(id) { if (bodies[id] && R[id]) R[id](bodies[id]); }

    var R = {
        // Top widzów: przenosimy istniejącą listę (strona sama ją odświeża)
        top: function (b) {
            if (board && board.parentNode !== b) { b.innerHTML = ''; b.appendChild(board); }
        },
        ankieta: function (b) {
            b.innerHTML = '';
            var d = state.polls;
            // kafelek jest widoczny tylko wtedy, gdy trwa ankieta
            var p = d && (d.polls || [])[0];
            show('ankieta', !!p);
            if (!p) return;
            b.appendChild(el('p', 'dt-big-q', p.question));
            var votes = (d.results && d.results[p.id]) || [];
            var sum = votes.reduce(function (s, v) { return s + v; }, 0);
            var best = 0; votes.forEach(function (v, i) { if (v > votes[best]) best = i; });
            if (sum) {
                var r = el('div', 'dt-row');
                r.append(el('span', 'dt-ql', 'Prowadzi: ' + p.options[best]), el('span', 'dt-qn', Math.round(100 * votes[best] / sum) + '%'));
                b.append(r, bar(100 * votes[best] / sum));
                b.appendChild(el('p', 'dt-foot', nf.format(sum) + ' ' + (sum === 1 ? 'głos' : 'głosów') + ' · +5 AP i +5 ZC za głos'));
            } else b.appendChild(el('p', 'dt-foot', 'Bądź pierwszy – +5 AP i +5 ZC za głos'));
        },
        discord: function (b) {
            b.innerHTML = '';
            var d = state.discord;
            if (!d) {
                b.appendChild(el('p', 'dt-txt', 'Wbij na serwer Giga Kozaki.'));
                var a = el('a', 'dt-link', 'Dołącz do Discorda →'); a.href = 'https://discord.gg/GgkJnQAcsa'; a.target = '_blank'; a.rel = 'noopener noreferrer'; b.appendChild(a);
                return;
            }
            var big = el('p', 'dt-num'); big.append(document.createTextNode(nf.format(d.online) + ' '), el('small', null, 'online'));
            b.appendChild(big);
            if (d.avatars && d.avatars.length) {
                var avs = el('div', 'dt-avs');
                d.avatars.forEach(function (a) { var i = el('img'); i.src = a.url; i.alt = ''; i.title = a.name; i.loading = 'lazy'; i.referrerPolicy = 'no-referrer'; avs.appendChild(i); });
                b.appendChild(avs);
            }
            b.appendChild(el('p', 'dt-txt', d.voice ? '🔊 ' + d.voice : 'Nikt teraz nie gada – wbij pierwszy!'));
        },
        postep: function (b) {
            b.innerHTML = '';
            show('postep', !!state.user);          // tylko dla zalogowanych
            if (!state.user) return;
            var p = state.profile;
            if (!p || !P) { b.appendChild(el('p', 'dt-txt dt-dim', 'Wczytuję…')); return; }
            var pts = Number(p.points) || 0, lv = P.level(pts), owner = p.role === 'owner';
            var rk = P.rankOf ? P.rankOf(lv.level) : null;
            var big = el('p', 'dt-num'); big.append(document.createTextNode(nf.format(pts) + ' '), el('small', null, 'AP')); big.append(el('small',null,' · '+nf.format(Number(p.balance)||0)+' ZC'));
            b.appendChild(big);
            var r = el('div', 'dt-row');
            r.append(el('span', 'dt-ql', owner ? '★ Twórca' : (rk ? rk.icon + ' ' + rk.name : 'Poziom ' + lv.level) + ' · poz. ' + lv.level),
                     el('span', 'dt-qn', '🔥 ' + (Number(p.streak) || 0)));
            b.append(r, bar(lv.progress * 100));
            b.appendChild(el('p', 'dt-foot', p.rank ? 'Miejsce w rankingu: #' + p.rank : 'Do poziomu ' + (lv.level + 1) + ': ' + nf.format(lv.left) + ' AP'));
        }
    };

    // ---------------- dane ----------------
    document.addEventListener('zawlox-auth', function (e) { state.user = e.detail && e.detail.user; state.profile = null; rerender('postep'); });
    document.addEventListener('zawlox-profile', function (e) { state.profile = e.detail; rerender('postep'); });
    document.addEventListener('zawlox-polls', function (e) { state.polls = e.detail; rerender('ankieta'); });
    document.addEventListener('zawlox-discord', function (e) { state.discord = e.detail; rerender('discord'); });

    // ---------------- tryb live: zmiana układu, gdy działa stream ----------------
    var hero = document.getElementById('hero'), dash = document.getElementById('dash');
    function syncLive() {
        var live = hero.classList.contains('is-live');
        dash.classList.toggle('is-live', live);
        dash.classList.toggle('has-chat', hero.classList.contains('has-chat'));
    }

    // ---------------- start ----------------
    if (hero) { new MutationObserver(syncLive).observe(hero, { attributes: true, attributeFilter: ['class'] }); syncLive(); }
    build(DEFAULT);
    if (T) {
        T.load().then(function (d) {
            var conf = d.panel && Array.isArray(d.panel.tiles) ? d.panel : DEFAULT;
            build(conf);
        });
        var e = T.editLink('panel'); if (e) { var slot = document.getElementById('dash-edit'); if (slot) slot.appendChild(e); }
    }
    window.ZawloxPanel = { TILES: TILES, DEFAULT: DEFAULT };
})();
