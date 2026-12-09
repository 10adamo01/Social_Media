// =====================================================================
// WSPÓLNY CZAT TWITCH + KICK (tylko podgląd, bez pisania)
//  • Twitch: oficjalne połączenie IRC tylko do odczytu (anonimowe, bez kluczy),
//  • Kick: publiczny kanał czatu (ten sam, którego używają nakładki czatu).
//    To nie jest oficjalne API – gdy Kick coś zmieni, okno pokaże
//    „Kick chwilowo niedostępny”, a reszta strony działa normalnie.
// Bezpieczeństwo: wiadomości trafiają na stronę wyłącznie jako zwykły tekst,
// linki nie są klikalne, wiadomości usunięte przez moderatorów znikają też tutaj.
// Wydajność: najwyżej 150 wiadomości, bez animacji; połączenie zamyka się,
// gdy karta jest w tle. Włączanie/wyłączanie: Ustawienia → Strona główna.
// =====================================================================
window.ZawloxCzat = (function () {
    var MAX = 150;
    var KICK_PUSHER = 'wss://ws-us2.pusher.com/app/32cbd69e4b950bf97679?protocol=7&client=js&version=8.4.0&flash=false';
    var CSS = [
        '.cz{display:flex;flex-direction:column;height:100%;min-height:0;font:500 14px/1.45 Inter,-apple-system,system-ui,sans-serif;color:var(--text,#f4f4f5)}',
        '.cz-head{display:flex;align-items:center;gap:6px;padding:10px 12px;border-bottom:1px solid var(--line,rgba(255,255,255,.1))}',
        '.cz-head b{font-size:14px;margin-right:auto}',
        '.cz-f{height:28px;padding:0 10px;border:0;border-radius:8px;background:none;color:var(--muted,#a1a1aa);font:600 12px Inter,system-ui,sans-serif;cursor:pointer}',
        '.cz-f[aria-pressed="true"]{background:var(--surface-2,rgba(255,255,255,.08));color:var(--text,#fff)}',
        '.cz-list{flex:1;min-height:0;overflow-y:auto;padding:8px 12px;overscroll-behavior:contain;scrollbar-width:thin}',
        '.cz-m{padding:3px 0;overflow-wrap:anywhere}',
        '.cz-p{display:inline-grid;place-items:center;width:16px;height:16px;margin-right:6px;border-radius:4px;font-size:10px;font-weight:800;color:#fff;vertical-align:-2px}',
        '.cz-p.t{background:#9146ff}.cz-p.k{background:#28a428}',
        '.cz-b{display:inline-block;margin-right:4px;padding:0 5px;border-radius:4px;font-size:10px;font-weight:800;line-height:16px;vertical-align:1px;background:var(--surface-2,rgba(255,255,255,.1));color:var(--muted,#a1a1aa)}',
        '.cz-n{font-weight:700}',
        '[data-tryb="jasny"] .cz-n{filter:brightness(.72) saturate(1.2)}',
        '.cz.only-t .cz-m.k,.cz.only-k .cz-m.t{display:none}',
        '.cz-sys{padding:6px 0;font-size:12px;color:var(--muted,#a1a1aa)}',
        '.cz-new{position:sticky;bottom:6px;display:block;margin:6px auto 0;padding:6px 12px;border:0;border-radius:99px;background:var(--accent,#9147ff);color:var(--on-accent,#fff);font:700 12px Inter,system-ui,sans-serif;cursor:pointer}',
        '.cz-foot{display:flex;gap:10px;flex-wrap:wrap;align-items:center;padding:8px 12px;border-top:1px solid var(--line,rgba(255,255,255,.1));font-size:12px;color:var(--muted,#a1a1aa)}',
        '.cz-foot a{color:var(--accent-2,#a970ff);font-weight:700;text-decoration:none}',
        '.cz-st{margin-left:auto;display:flex;gap:8px}',
        '.cz-st i{font-style:normal}.cz-st i::before{content:"●";margin-right:3px;color:#71717a}.cz-st i.on::before{color:#30d158}.cz-st i.err::before{color:#ff453a}'
    ].join('');

    function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt !== undefined) e.textContent = txt; return e; }
    function hex(c) { return /^#[0-9a-f]{6}$/i.test(c || '') ? c : ''; }

    function mount(box, opt) {
        opt = opt || {};
        var twitch = opt.twitch || 'zawlox', kick = opt.kick || 'zawlox';
        if (!document.getElementById('cz-css')) { var st = el('style'); st.id = 'cz-css'; st.textContent = CSS; document.head.appendChild(st); }
        box.innerHTML = '';
        var root = el('div', 'cz');
        var head = el('div', 'cz-head'); head.appendChild(el('b', '', 'Czat na żywo'));
        var filt = 'all';
        [['all', 'Wszystko'], ['t', 'Twitch'], ['k', 'Kick']].forEach(function (f) {
            var b = el('button', 'cz-f', f[1]); b.type = 'button'; b.setAttribute('aria-pressed', String(f[0] === 'all'));
            b.addEventListener('click', function () {
                filt = f[0]; root.classList.toggle('only-t', filt === 't'); root.classList.toggle('only-k', filt === 'k');
                head.querySelectorAll('.cz-f').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
                stick = true; list.scrollTop = list.scrollHeight;
            });
            head.appendChild(b);
        });
        var list = el('div', 'cz-list'); list.setAttribute('role', 'log'); list.setAttribute('aria-live', 'off'); list.setAttribute('aria-label', 'Wiadomości z czatu Twitch i Kick');
        list.appendChild(el('div', 'cz-sys', 'Łączę z czatem…'));
        var more = el('button', 'cz-new', 'Nowe wiadomości ↓'); more.type = 'button'; more.hidden = true;
        var foot = el('div', 'cz-foot');
        foot.appendChild(document.createTextNode('Pisz na: '));
        var at = el('a', '', 'Twitch ↗'); at.href = 'https://www.twitch.tv/popout/' + twitch + '/chat'; at.target = '_blank'; at.rel = 'noopener noreferrer';
        var ak = el('a', '', 'Kick ↗'); ak.href = 'https://kick.com/popout/' + kick + '/chat'; ak.target = '_blank'; ak.rel = 'noopener noreferrer';
        var stat = el('span', 'cz-st'); var sT = el('i', '', 'Twitch'), sK = el('i', '', 'Kick'); stat.append(sT, sK);
        foot.append(at, ak, stat);
        root.append(head, list, more, foot); box.appendChild(root);

        var stick = true, first = true;
        list.addEventListener('scroll', function () {
            stick = list.scrollHeight - list.scrollTop - list.clientHeight < 40;
            if (stick) more.hidden = true;
        }, { passive: true });
        more.addEventListener('click', function () { stick = true; more.hidden = true; list.scrollTop = list.scrollHeight; });

        function add(p, id, user, color, badges, text) {
            if (!text) return;
            if (first) { list.innerHTML = ''; first = false; }
            var m = el('div', 'cz-m ' + p); if (id) m.dataset.id = p + String(id).replace(/[^A-Za-z0-9_-]/g, ''); m.dataset.u = p + String(user).toLowerCase().replace(/[^a-z0-9_]/g, '');
            m.appendChild(el('span', 'cz-p ' + p, p === 't' ? 'T' : 'K')).setAttribute('aria-label', p === 't' ? 'Twitch' : 'Kick');
            (badges || []).slice(0, 2).forEach(function (b) { m.appendChild(el('span', 'cz-b', b)); });
            var n = el('span', 'cz-n', user); var c = hex(color); if (c) n.style.color = c;
            m.append(n, document.createTextNode(': ' + text));
            list.appendChild(m);
            while (list.children.length > MAX) list.removeChild(list.firstChild);
            if (stick) list.scrollTop = list.scrollHeight; else more.hidden = false;
        }
        function removeId(p, id) { var x = list.querySelector('[data-id="' + p + String(id).replace(/[^A-Za-z0-9_-]/g, '') + '"]'); if (x) x.remove(); }
        function removeUser(p, u) { list.querySelectorAll('[data-u="' + p + String(u).toLowerCase().replace(/[^a-z0-9_]/g, '') + '"]').forEach(function (x) { x.remove(); }); }
        function setStat(e, s) { e.className = s; }

        // ---------- Twitch (IRC przez WebSocket, anonimowo) ----------
        var tw = null, kw = null, kTimer = null, closed = false;
        var BADGE = { broadcaster: 'TWÓRCA', moderator: 'MOD', vip: 'VIP', subscriber: 'SUB' };
        function tags(raw) {
            var o = {}; raw.split(';').forEach(function (kv) { var i = kv.indexOf('='); o[kv.slice(0, i)] = kv.slice(i + 1).replace(/\\s/g, ' ').replace(/\\:/g, ';'); });
            return o;
        }
        function twitchOn() {
            try { tw = new WebSocket('wss://irc-ws.chat.twitch.tv:443'); } catch (e) { setStat(sT, 'err'); return; }
            tw.onopen = function () {
                tw.send('CAP REQ :twitch.tv/tags twitch.tv/commands');
                tw.send('PASS SCHMOOPIIE'); tw.send('NICK justinfan' + (10000 + Math.floor(Math.random() * 80000)));
                tw.send('JOIN #' + twitch);
                setStat(sT, 'on');
            };
            tw.onmessage = function (ev) {
                String(ev.data).split('\r\n').forEach(function (line) {
                    if (!line) return;
                    if (line.indexOf('PING') === 0) { tw.send('PONG' + line.slice(4)); return; }
                    var m = line.match(/^@(\S+) :([^!\s]+)!\S+ PRIVMSG #\S+ :(.*)$/);
                    if (m) {
                        var t = tags(m[1]);
                        var b = (t.badges || '').split(',').map(function (x) { return BADGE[x.split('/')[0]]; }).filter(Boolean);
                        add('t', t.id, t['display-name'] || m[2], t.color, b, m[3].replace(/^\u0001ACTION (.*)\u0001$/, '$1'));
                        return;
                    }
                    var d = line.match(/^@(\S+) :\S+ CLEARMSG #\S+ :/);
                    if (d) { removeId('t', tags(d[1])['target-msg-id'] || ''); return; }
                    var c = line.match(/CLEARCHAT #\S+(?: :(\S+))?$/);
                    if (c) { if (c[1]) removeUser('t', c[1]); else { list.querySelectorAll('.cz-m.t').forEach(function (x) { x.remove(); }); } }
                });
            };
            tw.onclose = function () { setStat(sT, closed ? '' : 'err'); if (!closed) setTimeout(function () { if (!closed && !document.hidden) twitchOn(); }, 5000); };
        }

        // ---------- Kick (publiczny kanał czatu) ----------
        function kickRoom() {
            if (opt.kickRoom && /^\d{1,12}$/.test(String(opt.kickRoom))) return Promise.resolve(String(opt.kickRoom));
            return fetch('https://kick.com/api/v2/channels/' + encodeURIComponent(kick), { headers: { Accept: 'application/json' } })
                .then(function (r) { return r.ok ? r.json() : null; })
                .then(function (j) { return j && j.chatroom && j.chatroom.id ? String(j.chatroom.id) : null; })
                .catch(function () { return null; });
        }
        function kickOn() {
            kickRoom().then(function (room) {
                if (closed) return;
                if (!room) { setStat(sK, 'err'); sK.title = 'Kick chwilowo niedostępny'; return; }
                try { kw = new WebSocket(KICK_PUSHER); } catch (e) { setStat(sK, 'err'); return; }
                kw.onopen = function () { kw.send(JSON.stringify({ event: 'pusher:subscribe', data: { auth: '', channel: 'chatrooms.' + room + '.v2' } })); };
                kw.onmessage = function (ev) {
                    var msg; try { msg = JSON.parse(ev.data); } catch (e) { return; }
                    if (msg.event === 'pusher_internal:subscription_succeeded') { setStat(sK, 'on'); return; }
                    if (msg.event === 'pusher:ping') { kw.send(JSON.stringify({ event: 'pusher:pong', data: {} })); return; }
                    var d; try { d = typeof msg.data === 'string' ? JSON.parse(msg.data) : msg.data; } catch (e) { return; }
                    if (!d) return;
                    if (msg.event === 'App\\Events\\ChatMessageEvent') {
                        var s = d.sender || {}, idn = s.identity || {};
                        var b = (idn.badges || []).map(function (x) { return BADGE[x.type] || (x.type === 'og' ? 'OG' : ''); }).filter(Boolean);
                        var text = String(d.content || '').replace(/\[emote:\d+:([^\]]+)\]/g, '$1');
                        add('k', d.id, s.username || 'widz', idn.color, b, text);
                    } else if (msg.event === 'App\\Events\\MessageDeletedEvent') {
                        removeId('k', (d.message && d.message.id) || '');
                    } else if (msg.event === 'App\\Events\\UserBannedEvent') {
                        removeUser('k', (d.user && d.user.username) || '');
                    }
                };
                kw.onclose = function () { setStat(sK, closed ? '' : 'err'); if (!closed) kTimer = setTimeout(function () { if (!closed && !document.hidden) kickOn(); }, 8000); };
            });
        }

        function start() { closed = false; twitchOn(); kickOn(); }
        function stop() {
            closed = true; clearTimeout(kTimer);
            try { if (tw) tw.close(); } catch (e) {} try { if (kw) kw.close(); } catch (e) {}
            tw = kw = null;
        }
        // karta w tle – rozłączamy; po powrocie łączymy od nowa
        function vis() { if (document.hidden) stop(); else if (closed && box.isConnected) start(); }
        document.addEventListener('visibilitychange', vis);
        start();
        return { destroy: function () { stop(); document.removeEventListener('visibilitychange', vis); box.innerHTML = ''; } };
    }

    return { mount: mount };
})();
