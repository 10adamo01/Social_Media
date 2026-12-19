// =====================================================================
// PANEL STRONY GŁÓWNEJ – kafelki obok „Teraz na kanale” + pasek „Na bieżąco”
// Układ (które kafelki, w jakiej kolejności, własne komunikaty w pasku)
// ustawia właściciel w Ustawieniach → Treści strony → Strona główna.
// Kafelki korzystają z danych, które strona i tak wczytuje (zdarzenia
// zawlox-auth / -profile / -polls / -discord), więc nic nie ładuje się dwa razy.
// =====================================================================
(function () {
    var T = window.ZawloxTresci, P = window.ZawloxPunkty, cfg = window.ZAWLOX_CONFIG || {};
    var grid = document.getElementById('dash-tiles');
    if (!grid) return;
    var nf = new Intl.NumberFormat('pl-PL');

    var DEFAULT = {
        tiles: ['zadania', 'top', 'ankieta', 'discord', 'zyczenia', 'postep'].map(function (id) { return { id: id, on: true }; }),
        ticker: { on: true, auto: true, items: [] }
    };
    var TILES = {
        zadania:  { k: 'Zadania dnia',  ico: '📜', href: 'profil.html#zadania', more: 'Profil' },
        top:      { k: 'Top widzów',    ico: '🏆', href: 'ranking.html',        more: 'Ranking' },
        ankieta:  { k: 'Ankieta',       ico: '🗳️', href: '#glosowanie',         more: 'Głosuj' },
        discord:  { k: 'Discord',       ico: '💬', href: 'https://discord.gg/GgkJnQAcsa', more: 'Dołącz', ext: true },
        zyczenia: { k: 'Lista życzeń',  ico: '🎮', href: 'zyczenia.html',       more: 'Zagłosuj' },
        postep:   { k: 'Twój postęp',   ico: '⭐', href: 'profil.html',         more: 'Profil' }
    };
    var bodies = {};
    var board = document.getElementById('pts-board'), boardHome = board && board.parentNode;   // lista top widzów (odświeża ją strona)
    var state = { user: null, profile: null, polls: null, discord: null };

    function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
    function rest(path, body) {
        if (!cfg.supabaseUrl) return Promise.resolve(null);
        return fetch(cfg.supabaseUrl + '/rest/v1/' + path, {
            method: body ? 'POST' : 'GET',
            headers: { apikey: cfg.supabaseAnonKey, Authorization: 'Bearer ' + cfg.supabaseAnonKey, 'Content-Type': 'application/json' },
            body: body ? JSON.stringify(body) : undefined
        }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
    }
    function bar(pct) { var b = el('div', 'dt-bar'); var i = el('i'); i.style.width = Math.max(0, Math.min(100, pct)) + '%'; b.appendChild(i); return b; }
    function loginBtn(text) {
        var b = el('button', 'dt-loginlink', (text || 'Zaloguj się') + ' →');
        b.type = 'button';
        b.addEventListener('click', function () { var n = document.getElementById('nav-login'); if (n) n.click(); });
        return b;
    }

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
    function rerender(id) { if (bodies[id] && R[id]) R[id](bodies[id]); }

    var R = {
        // Top widzów: przenosimy istniejącą listę (strona sama ją odświeża)
        top: function (b) {
            if (board && board.parentNode !== b) { b.innerHTML = ''; b.appendChild(board); }
        },
        zadania: function (b) {
            b.innerHTML = '';
            if (!state.user) {
                b.appendChild(el('p', 'dt-txt', 'Codziennie 3 zadania za AP i ZC i skrzynka za komplet.'));
                b.appendChild(loginBtn('Zaloguj się, żeby je dostać'));
                return;
            }
            if (!state.quests) { b.appendChild(el('p', 'dt-txt dt-dim', 'Wczytuję zadania…')); return; }
            (state.quests.quests || []).forEach(function (q) {
                var row = el('div', 'dt-q' + (q.claimed ? ' is-claimed' : q.done ? ' is-done' : ''));
                var top = el('div', 'dt-row');
                top.append(el('span', 'dt-ql', q.label), el('span', 'dt-qn', q.claimed ? '✓' : q.done ? 'Odbierz!' : q.progress + '/' + q.goal));
                row.append(top, bar(100 * Math.min(q.progress, q.goal) / q.goal));
                b.appendChild(row);
            });
            var claimed = (state.quests.quests || []).filter(function (q) { return q.claimed; }).length;
            b.appendChild(el('p', 'dt-foot', state.quests.bonus_claimed ? '🎁 Skrzynka odebrana – wróć jutro' : '🎁 Skrzynka +30 AP i +30 ZC za komplet (' + claimed + '/3)'));
        },
        ankieta: function (b) {
            b.innerHTML = '';
            var d = state.polls;
            if (!d) { b.appendChild(el('p', 'dt-txt dt-dim', 'Sprawdzam ankiety…')); return; }
            var p = (d.polls || [])[0];
            var more = b.parentNode.querySelector('.dt-more');
            if (more) { more.textContent = p ? 'Głosuj →' : 'Lista życzeń →'; more.href = p ? '#glosowanie' : 'zyczenia.html'; }
            if (!p) {
                b.appendChild(el('p', 'dt-txt', 'Teraz nie ma ankiety.'));
                var a = el('a', 'dt-link', 'Zaproponuj grę na stream →'); a.href = 'zyczenia.html'; b.appendChild(a);
                return;
            }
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
        zyczenia: function (b) {
            if (!state.wishes) { b.innerHTML = '<p class="dt-txt dt-dim">Wczytuję…</p>'; return; }
            b.innerHTML = '';
            if (!state.wishes.length) { b.appendChild(el('p', 'dt-txt', 'Lista jest pusta – zaproponuj pierwszą grę!')); return; }
            state.wishes.slice(0, 3).forEach(function (w, i) {
                var r = el('div', 'dt-row dt-wish');
                r.append(el('span', 'dt-ql', ['🥇', '🥈', '🥉'][i] + ' ' + w.title), el('span', 'dt-qn', '▲ ' + nf.format(w.votes)));
                b.appendChild(r);
            });
        },
        postep: function (b) {
            b.innerHTML = '';
            if (!state.user) {
                b.appendChild(el('p', 'dt-txt', 'Zdobywaj AP do rankingu i Z Coins na zakupy za oglądanie, gry i ankiety.'));
                b.appendChild(loginBtn('Zaloguj się i zacznij zbierać'));
                return;
            }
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
    function loadQuests() {
        var sb = window.ZAWLOX_SB;
        if (!sb || !state.user || !bodies.zadania) return;
        sb.rpc('daily_quests').then(function (r) { if (!r.error && r.data) { state.quests = r.data; rerender('zadania'); } });
    }
    document.addEventListener('zawlox-auth', function (e) {
        state.user = e.detail && e.detail.user; state.profile = null; state.quests = null;
        rerender('zadania'); rerender('postep'); loadQuests();
    });
    document.addEventListener('zawlox-profile', function (e) { state.profile = e.detail; rerender('postep'); loadQuests(); });
    document.addEventListener('zawlox-polls', function (e) { state.polls = e.detail; rerender('ankieta'); ticker.refresh(); });
    document.addEventListener('zawlox-discord', function (e) { state.discord = e.detail; rerender('discord'); });
    document.addEventListener('zawlox-points-changed', function () { setTimeout(loadQuests, 800); });
    setInterval(function () { if (!document.hidden) loadQuests(); }, 60000);
    rest('rpc/list_wishes', { p_status: 'open' }).then(function (rows) { state.wishes = rows || []; rerender('zyczenia'); ticker.refresh(); });

    // ---------------- tryb live: zmiana układu, gdy działa stream ----------------
    var hero = document.getElementById('hero'), dash = document.getElementById('dash');
    function syncLive() {
        var live = hero.classList.contains('is-live');
        dash.classList.toggle('is-live', live);
        dash.classList.toggle('has-chat', hero.classList.contains('has-chat'));
        ticker.live(live);
    }

    // ---------------- pasek „Na bieżąco” ----------------
    var ticker = (function () {
        var box = document.getElementById('ticker'), track = document.getElementById('ticker-track'), lbl = document.getElementById('ticker-lbl');
        var conf = DEFAULT.ticker, events = [], leader = null, lastKey = '';
        var GRY = window.ZAWLOX_GRY || {};
        var gname = function (g) { return (GRY[g] && GRY[g].name) || g || 'minigierce'; };
        function items() {
            var out = (conf.items || []).map(function (t) { return String(t || '').trim(); }).filter(Boolean);
            if (conf.auto !== false) {
                if (leader) out.push('🏆 ' + leader.name + ' prowadzi w rankingu widzów (' + nf.format(leader.points) + ' AP)');
                var p = state.polls && (state.polls.polls || [])[0];
                if (p) out.push('🗳️ Ankieta: „' + p.question + '” – zagłosuj na stronie');
                if (state.wishes && state.wishes[0]) out.push('🎮 Najbardziej chcecie: ' + state.wishes[0].title);
                events.forEach(function (e) {
                    if (e.kind === 'new_user') out.push('👋 Witamy nowego widza: ' + e.player_name);
                    else if (e.kind === 'record') out.push('🎯 ' + e.player_name + ' pobił(a) rekord w ' + gname(e.game) + (e.score != null ? ' (' + nf.format(e.score) + ')' : ''));
                    else if (e.kind === 'top1') out.push('👑 ' + e.player_name + ' jest #1 w ' + gname(e.game));
                });
            }
            return out.slice(0, 12);
        }
        function draw() {
            if (!box) return;
            var list = conf.on === false ? [] : items();
            var key = list.join('|');
            if (key === lastKey) return; lastKey = key;
            box.hidden = !list.length;
            track.innerHTML = '';
            // dwie kopie = płynne przewijanie bez przerwy
            for (var c = 0; c < 2; c++) {
                var g = el('div', 'tk-group'); if (c) g.setAttribute('aria-hidden', 'true');
                list.forEach(function (t) { g.appendChild(el('span', 'tk-it', t)); });
                track.appendChild(g);
            }
            track.style.setProperty('--tk-dur', Math.max(25, key.length * 0.22) + 's');
        }
        return {
            setConf: function (c) { conf = c || DEFAULT.ticker; lastKey = ''; draw(); },
            refresh: draw,
            live: function (on) { if (lbl) lbl.textContent = on ? '● NA ŻYWO' : 'NA BIEŻĄCO'; if (box) box.classList.toggle('is-live', on); },
            load: function () {
                var since = new Date(Date.now() - 48 * 3600 * 1000).toISOString();
                rest('stream_events?select=kind,player_name,game,score,created_at&created_at=gt.' + since + '&order=created_at.desc&limit=6')
                    .then(function (r) { events = (r || []).filter(function (e) { return e && e.player_name; }); draw(); });
                rest('rpc/points_top', { p_limit: 1 }).then(function (r) { leader = r && r[0]; draw(); });
            }
        };
    })();

    // ---------------- start ----------------
    if (hero) { new MutationObserver(syncLive).observe(hero, { attributes: true, attributeFilter: ['class'] }); syncLive(); }
    build(DEFAULT);
    ticker.load();
    // zmiany na żywo (nazywo.js): lista życzeń i treści z Ustawień
    document.addEventListener('zawlox-rt', function (e) {
        var ev = e.detail && e.detail.event;
        if (ev === 'zyczenia') rest('rpc/list_wishes', { p_status: 'open' }).then(function (rows) { state.wishes = rows || []; rerender('zyczenia'); ticker.refresh(); });
        if (ev === 'tresci' && window.ZawloxTresci) { window.ZawloxTresci.clearCache(); ticker.load(); }
    });
    // pasek przesuwa się tylko, gdy jest widoczny na ekranie
    (function () {
        var box = document.getElementById('ticker');
        if (!box || !('IntersectionObserver' in window)) return;
        new IntersectionObserver(function (en) { box.classList.toggle('is-off', !en[0].isIntersecting); }).observe(box);
    })();
    setInterval(function () { if (!document.hidden) ticker.load(); }, 120000);
    if (T) {
        T.load().then(function (d) {
            var conf = d.panel && Array.isArray(d.panel.tiles) ? d.panel : DEFAULT;
            build(conf);
            ticker.setConf(conf.ticker || DEFAULT.ticker);
        });
        var e = T.editLink('panel'); if (e) { var slot = document.getElementById('dash-edit'); if (slot) slot.appendChild(e); }
    }
    window.ZawloxPanel = { TILES: TILES, DEFAULT: DEFAULT };
})();
