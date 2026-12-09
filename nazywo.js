// =====================================================================
// ZMIANY NA ŻYWO + KTO JEST NA STRONIE (Supabase Realtime, kanał „zawlox”)
//  • baza wysyła krótkie sygnały (ankieta, ankiety, zyczenia, tresci, top) –
//    strona rozsyła je jako zdarzenie „zawlox-rt”, a poszczególne części
//    same się odświeżają (gdy coś nie działa – zostaje zwykłe odświeżanie co chwilę),
//  • obecność: licznik osób na stronie i małe avatary zalogowanych
//    (widz może się ukryć w menu → Ustawienia). Zdarzenie „zawlox-online”.
// Połączenie działa tylko, gdy karta jest widoczna. Nigdy w OBS.
// =====================================================================
window.ZawloxNaZywo = (function () {
    var cfg = window.ZAWLOX_CONFIG || {};
    var obs = window.obsstudio || /(^|[?&])obs(=|&|$)/.test(location.search.slice(1));
    var SB_JS = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js';
    var REF = (cfg.supabaseUrl || '').replace(/^https:\/\//, '').split('.')[0];
    var EVENTS = ['ankieta', 'ankiety', 'zyczenia', 'tresci', 'top'];
    var client = null, ch = null, online = { count: 0, users: [] }, idleT = null, joined = false;

    function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } }
    function emit(name, detail) { try { document.dispatchEvent(new CustomEvent(name, { detail: detail })); } catch (e) {} }

    // kim jestem – z zapamiętanego logowania (tylko do pokazania avatara obok innych)
    function me() {
        try {
            var s = JSON.parse(ls('sb-' + REF + '-auth-token') || 'null');
            if (!s || !s.user) return null;
            var m = s.user.user_metadata || {};
            return { id: s.user.id, name: String((m.custom_claims && m.custom_claims.global_name) || m.full_name || m.name || 'Widz').slice(0, 32), av: m.avatar_url || '' };
        } catch (e) { return null; }
    }
    function deviceKey() {
        var k = ls('zawlox-rt-id');
        if (!k) { k = 'g' + Math.random().toString(36).slice(2, 12); ls('zawlox-rt-id', k); }
        return k;
    }
    function hidden() { return ls('zawlox-online-ukryj') === '1'; }
    // avatary tylko z Discorda (dane obecności wysyła przeglądarka, więc nic innego nie pokazujemy)
    function okAvatar(u) { return typeof u === 'string' && /^https:\/\/cdn\.discordapp\.com\/[A-Za-z0-9/_.-]+(\?size=\d+)?$/.test(u) ? u : ''; }

    function meta() {
        var m = me();
        if (!m || hidden()) return { t: Date.now() };
        return { t: Date.now(), uid: m.id, name: m.name, av: okAvatar(m.av) };
    }

    function sync() {
        if (!ch) return;
        var st = ch.presenceState(), users = [], seen = {}, count = 0;
        Object.keys(st).forEach(function (key) {
            count++;
            var p = (st[key] || [])[0] || {};
            if (p.uid && /^[0-9a-f-]{36}$/.test(p.uid) && !seen[p.uid]) {
                seen[p.uid] = 1;
                users.push({ uid: p.uid, name: String(p.name || 'Widz').slice(0, 32), av: okAvatar(p.av) });
            }
        });
        online = { count: count, users: users };
        emit('zawlox-online', online);
    }

    function withLib(cb) {
        if (window.supabase && window.supabase.createClient) return cb();
        var sc = document.createElement('script'); sc.src = SB_JS; sc.onload = cb; sc.onerror = function () {}; document.head.appendChild(sc);
    }

    function join() {
        if (joined || obs || !cfg.supabaseUrl || !cfg.supabaseAnonKey) return;
        joined = true;
        withLib(function () {
            try {
                if (!client) client = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey, {
                    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false, storageKey: 'zawlox-rt' }
                });
                var m = me();
                ch = client.channel('zawlox', { config: { broadcast: { self: false }, presence: { key: m && !hidden() ? m.id : deviceKey() } } });
                EVENTS.forEach(function (ev) {
                    ch.on('broadcast', { event: ev }, function (msg) { emit('zawlox-rt', { event: ev, payload: (msg && msg.payload) || {} }); });
                });
                ch.on('presence', { event: 'sync' }, sync);
                ch.subscribe(function (status) {
                    if (status === 'SUBSCRIBED') ch.track(meta());
                });
            } catch (e) { joined = false; }
        });
    }
    function leave() {
        if (!joined) return;
        joined = false;
        try { if (ch) { ch.untrack(); client.removeChannel(ch); } } catch (e) {}
        ch = null;
    }
    function retrack() { if (!ch) return; leave(); join(); }

    // tylko gdy karta jest widoczna; po minucie w tle – rozłączenie (oszczędza limit połączeń)
    document.addEventListener('visibilitychange', function () {
        clearTimeout(idleT);
        if (document.hidden) idleT = setTimeout(leave, 60000);
        else join();
    });
    document.addEventListener('zawlox-auth', function () { setTimeout(retrack, 800); });

    function init() { if (!document.hidden) join(); }
    if (!obs) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else setTimeout(init, 0); }

    return {
        online: function () { return online; },
        hidden: hidden,
        setHidden: function (on) { ls('zawlox-online-ukryj', on ? '1' : null); retrack(); }
    };
})();
