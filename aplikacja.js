// =====================================================================
// ZAWLOX JAKO APLIKACJA + POWIADOMIENIA NA TELEFON
//  • rejestruje service worker (sw.js), który odbiera powiadomienia,
//  • na iPhonie w Safari pokazuje instrukcję „Dodaj do ekranu początkowego”
//    (na iPhonie powiadomienia ze stron działają tylko po dodaniu ikony),
//  • dzwonek 🔔 w menu: włączanie/wyłączanie powiadomień i wybór tematów,
//  • na Androidzie/komputerze przycisk „Zainstaluj aplikację”.
// Nic się nie pokazuje w OBS ani z ?obs w adresie.
// =====================================================================
window.ZawloxApp = (function () {
    var cfg = window.ZAWLOX_CONFIG || {};
    var inObs = !!window.obsstudio || /(^|[?&])obs(=|&|$)/.test(location.search.slice(1));
    var ua = navigator.userAgent || '';
    var isIOS = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
    var standalone = navigator.standalone === true || (window.matchMedia && matchMedia('(display-mode: standalone)').matches);
    var pushOk = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
    var TOPICS = [['live', '🔴', 'Start streama', 'Gdy zaczynam nadawać na Twitchu lub Kicku'],
                  ['ankiety', '🗳️', 'Nowe ankiety', 'Możesz od razu zagłosować (+5 pkt)'],
                  ['ogloszenia', '📣', 'Ogłoszenia', 'Ważne informacje ode mnie']];
    var ls = {
        get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
        set: function (k, v) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
    };
    var reg = null, installEvt = null, publicKey = null, bellBtn = null;

    // ---------------- pomocnicze ----------------
    function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
    function token() {
        try {
            var ref = (cfg.supabaseUrl || '').replace(/^https:\/\//, '').split('.')[0];
            var s = JSON.parse(localStorage.getItem('sb-' + ref + '-auth-token') || 'null');
            return s && s.access_token && s.expires_at * 1000 > Date.now() ? s.access_token : null;
        } catch (e) { return null; }
    }
    function rpc(name, body) {
        return fetch(cfg.supabaseUrl + '/rest/v1/rpc/' + name, {
            method: 'POST',
            headers: { apikey: cfg.supabaseAnonKey, Authorization: 'Bearer ' + (token() || cfg.supabaseAnonKey), 'Content-Type': 'application/json' },
            body: JSON.stringify(body || {})
        }).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
    }
    function keyBytes(b64) {
        var s = b64.replace(/-/g, '+').replace(/_/g, '/'); s += '==='.slice((s.length + 3) % 4);
        var bin = atob(s), out = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
        return out;
    }
    function getKey() {
        if (publicKey) return Promise.resolve(publicKey);
        return rpc('push_public_key').then(function (k) {
            if (k) return (publicKey = k);
            // pierwsze uruchomienie: funkcja na serwerze tworzy klucze
            return fetch(cfg.supabaseUrl + '/functions/v1/powiadomienia', {
                method: 'POST', headers: { apikey: cfg.supabaseAnonKey, 'Content-Type': 'application/json' }, body: '{"type":"init"}'
            }).then(function () { return rpc('push_public_key'); }).then(function (k2) { return (publicKey = k2); });
        });
    }
    function savedTopics() {
        try { var t = JSON.parse(ls.get('zawlox-push-tematy') || 'null'); if (Array.isArray(t)) return t; } catch (e) {}
        return ['live', 'ankiety', 'ogloszenia'];
    }

    // ---------------- service worker ----------------
    function register() {
        if (!('serviceWorker' in navigator)) return Promise.resolve(null);
        return navigator.serviceWorker.register('sw.js', { scope: './' }).then(function (r) { reg = r; return r; }).catch(function () { return null; });
    }
    function currentSub() {
        if (!pushOk) return Promise.resolve(null);
        return (reg ? Promise.resolve(reg) : navigator.serviceWorker.ready).then(function (r) { return r.pushManager.getSubscription(); }).catch(function () { return null; });
    }

    // ---------------- włączanie / wyłączanie ----------------
    function enable(topics) {
        // pytanie o zgodę musi paść od razu po kliknięciu (wymóg iPhone'a)
        return Notification.requestPermission().then(function (perm) {
            if (perm !== 'granted') throw new Error(perm === 'denied' ? 'denied' : 'dismissed');
            return Promise.all([getKey(), reg ? reg : navigator.serviceWorker.ready]);
        }).then(function (a) {
            var key = a[0], r = a[1];
            if (!key) throw new Error('nokey');
            return r.pushManager.getSubscription().then(function (s) {
                return s || r.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: keyBytes(key) });
            });
        }).then(function (sub) {
            return rpc('save_push', { p_sub: sub.toJSON(), p_topics: topics }).then(function () {
                ls.set('zawlox-push-tematy', JSON.stringify(topics)); ls.set('zawlox-push-sync', String(Date.now()));
                updateBell(true);
                return true;
            });
        });
    }
    function saveTopics(topics) {
        return currentSub().then(function (sub) {
            if (!sub) return enable(topics);
            return rpc('save_push', { p_sub: sub.toJSON(), p_topics: topics }).then(function () { ls.set('zawlox-push-tematy', JSON.stringify(topics)); return true; });
        });
    }
    function disable() {
        return currentSub().then(function (sub) {
            if (!sub) return true;
            var ep = sub.endpoint;
            return sub.unsubscribe().catch(function () {}).then(function () { return rpc('remove_push', { p_endpoint: ep }).catch(function () {}); });
        }).then(function () { updateBell(false); return true; });
    }

    // ---------------- wygląd: arkusz u dołu ekranu ----------------
    var css = '' +
        '.za-sheet-bg{position:fixed;inset:0;z-index:1200;background:rgba(0,0,0,.55);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);animation:za-fade .2s ease-out}' +
        '.za-sheet{position:fixed;left:50%;bottom:0;z-index:1201;width:min(480px,100%);transform:translateX(-50%);max-height:88vh;overflow:auto;' +
        'padding:22px 20px calc(22px + env(safe-area-inset-bottom));color:#f4f4f5;font:15px/1.5 Inter,system-ui,sans-serif;' +
        'background:linear-gradient(180deg,rgba(32,32,40,.96),rgba(16,16,20,.97));-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);' +
        'box-shadow:0 -1px 0 rgba(255,255,255,.12),0 -20px 60px rgba(0,0,0,.5);clip-path:polygon(18px 0,100% 0,100% 100%,0 100%,0 18px);animation:za-up .3s cubic-bezier(.16,1,.3,1)}' +
        '@media (min-width:700px){.za-sheet{bottom:24px;clip-path:polygon(18px 0,100% 0,100% calc(100% - 18px),calc(100% - 18px) 100%,0 100%,0 18px)}}' +
        '.za-sheet h2{margin:0 0 6px;font:900 26px/1.05 "Barlow Condensed",sans-serif;text-transform:uppercase;letter-spacing:.01em}' +
        '.za-sheet p{margin:0 0 14px;color:#a1a1aa}' +
        '.za-x{position:absolute;right:12px;top:12px;width:34px;height:34px;border:0;background:rgba(255,255,255,.08);color:#d4d4d8;font-size:20px;border-radius:50%;cursor:pointer}' +
        '.za-steps{list-style:none;margin:6px 0 16px;padding:0;display:grid;gap:8px;counter-reset:s}' +
        '.za-steps li{display:flex;align-items:center;gap:12px;padding:12px 14px;background:rgba(255,255,255,.06);counter-increment:s}' +
        '.za-steps li::before{content:counter(s);flex-shrink:0;width:26px;height:26px;display:grid;place-items:center;border-radius:50%;background:var(--accent,#9147ff);color:#fff;font-weight:800;font-size:13px}' +
        '.za-steps b{color:#fff}.za-ic{display:inline-flex;vertical-align:-5px;width:24px;height:24px;margin:0 2px;padding:3px;border-radius:6px;background:rgba(255,255,255,.12)}' +
        '.za-ic svg{width:100%;height:100%;fill:none;stroke:#0a84ff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}' +
        '.za-arrow{position:fixed;left:50%;bottom:calc(6px + env(safe-area-inset-bottom));z-index:1202;transform:translateX(-50%);font-size:30px;animation:za-bob 1.2s ease-in-out infinite;pointer-events:none;filter:drop-shadow(0 2px 6px rgba(0,0,0,.6))}' +
        '.za-btns{display:flex;gap:10px;flex-wrap:wrap}.za-btn{flex:1;min-width:130px;padding:13px 16px;border:0;cursor:pointer;font:800 15px/1 "Barlow Condensed",sans-serif;letter-spacing:.08em;text-transform:uppercase;' +
        'color:#fff;background:linear-gradient(135deg,var(--accent-2,#a970ff),var(--accent,#9147ff));clip-path:polygon(9px 0,100% 0,100% calc(100% - 9px),calc(100% - 9px) 100%,0 100%,0 9px)}' +
        '.za-btn.ghost{background:rgba(255,255,255,.09);color:#e4e4e7}.za-btn.red{background:rgba(255,77,79,.16);color:#ff8a8b}.za-btn:disabled{opacity:.6;cursor:wait}' +
        '.za-topics{display:grid;gap:8px;margin:4px 0 16px}.za-topic{display:flex;align-items:center;gap:12px;padding:12px 14px;background:rgba(255,255,255,.06);cursor:pointer}' +
        '.za-topic input{width:20px;height:20px;accent-color:var(--accent,#9147ff);flex-shrink:0}.za-topic b{display:block;color:#fff}.za-topic small{color:#a1a1aa;font-size:13px}' +
        '.za-note{margin:12px 0 0;font-size:12.5px;color:#71717a}.za-ok{color:#4ade80;font-weight:700}.za-err{color:#ff8a8b}' +
        '.za-bell{position:relative}.za-bell.is-on .za-bell-dot{display:block}' +
        '.za-bell-dot{display:none;position:absolute;right:7px;top:7px;width:8px;height:8px;border-radius:50%;background:#4ade80;box-shadow:0 0 0 2px #0e0e10}' +
        '.za-card{position:fixed;left:12px;right:12px;bottom:calc(76px + env(safe-area-inset-bottom));z-index:1100;display:flex;align-items:center;gap:12px;padding:14px;' +
        'color:#f4f4f5;font:14px/1.4 Inter,system-ui,sans-serif;background:rgba(24,24,30,.94);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);' +
        'box-shadow:inset 0 0 0 1px rgba(255,255,255,.12),0 10px 40px rgba(0,0,0,.5);clip-path:polygon(12px 0,100% 0,100% calc(100% - 12px),calc(100% - 12px) 100%,0 100%,0 12px);animation:za-up .35s ease-out}' +
        '.za-card b{display:block}.za-card .za-btn{flex:0 0 auto;min-width:0;padding:11px 14px;font-size:14px}.za-card .za-x{position:static;flex-shrink:0}' +
        '@media (min-width:761px){.za-card{left:auto;right:24px;bottom:24px;width:380px}}' +
        '@keyframes za-up{from{transform:translate(-50%,40px);opacity:0}}@keyframes za-fade{from{opacity:0}}@keyframes za-bob{50%{transform:translate(-50%,8px)}}' +
        '.za-card{animation-name:za-in}@keyframes za-in{from{transform:translateY(30px);opacity:0}}' +
        '@media (prefers-reduced-motion:reduce){.za-sheet,.za-card,.za-arrow,.za-sheet-bg{animation:none}}';
    function ensureCss() { if (document.getElementById('za-css')) return; var s = el('style'); s.id = 'za-css'; s.textContent = css; document.head.appendChild(s); }

    var SHARE_IC = '<span class="za-ic"><svg viewBox="0 0 24 24"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M6 11v9h12v-9"/></svg></span>';
    var ADD_IC = '<span class="za-ic"><svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/></svg></span>';

    var open = null;
    function closeSheet() { if (open) { open.forEach(function (n) { n.remove(); }); open = null; } }
    function sheet(build) {
        ensureCss(); closeSheet();
        var bg = el('div', 'za-sheet-bg'), sh = el('div', 'za-sheet');
        sh.setAttribute('role', 'dialog'); sh.setAttribute('aria-modal', 'true');
        var x = el('button', 'za-x', '×'); x.type = 'button'; x.setAttribute('aria-label', 'Zamknij');
        x.addEventListener('click', closeSheet); bg.addEventListener('click', closeSheet);
        sh.appendChild(x); build(sh);
        document.body.append(bg, sh); open = [bg, sh];
        var f = sh.querySelector('button.za-btn'); if (f) f.focus();
        return sh;
    }
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeSheet(); });

    // ---------- instrukcja dla iPhone'a ----------
    function iosGuide(fromBell) {
        var sh = sheet(function (sh) {
            sh.insertAdjacentHTML('beforeend',
                '<h2>Dodaj Zawlox do ekranu</h2>' +
                '<p>Otworzysz stronę jednym dotknięciem, jak aplikację' + (fromBell ? ', a potem włączysz powiadomienia o streamach.' : ' – i będziesz mógł włączyć powiadomienia, gdy zaczynam streama.') + '</p>' +
                '<ol class="za-steps">' +
                '<li><span>Stuknij ' + SHARE_IC + ' <b>Udostępnij</b> ' + (/CriOS|EdgiOS/.test(ua) ? 'w pasku adresu u góry' : 'na pasku na dole ekranu') + '</span></li>' +
                '<li><span>Przewiń w dół i wybierz ' + ADD_IC + ' <b>Do ekranu początkowego</b></span></li>' +
                '<li><span>Stuknij <b>Dodaj</b> w prawym górnym rogu</span></li>' +
                '<li><span>Otwórz Zawlox z nowej ikony i stuknij 🔔, żeby włączyć powiadomienia</span></li>' +
                '</ol>');
            var btns = el('div', 'za-btns');
            var ok = el('button', 'za-btn', 'Rozumiem'); ok.type = 'button';
            var later = el('button', 'za-btn ghost', 'Nie teraz'); later.type = 'button';
            ok.addEventListener('click', function () { ls.set('zawlox-ios-podpowiedz', 'ok'); closeSheet(); });
            later.addEventListener('click', function () {
                var n = (Number(ls.get('zawlox-ios-pomin')) || 0) + 1;
                ls.set('zawlox-ios-pomin', String(n)); ls.set('zawlox-ios-pomin-czas', String(Date.now())); closeSheet();
            });
            btns.append(ok, later); sh.appendChild(btns);
            if (/iOS 1[0-5]_|OS 1[0-5]_/.test(ua)) sh.appendChild(el('p', 'za-note', 'Powiadomienia działają od iOS 16.4 – zaktualizuj iPhone’a w Ustawieniach.'));
        });
        // strzałka wskazująca przycisk Udostępnij w Safari (pasek na dole)
        if (!/CriOS|EdgiOS|FxiOS/.test(ua) && window.innerWidth < 700) {
            var arrow = el('div', 'za-arrow', '⬇️'); arrow.setAttribute('aria-hidden', 'true');
            document.body.appendChild(arrow); open.push(arrow);
            sh.style.bottom = 'calc(54px + env(safe-area-inset-bottom))';
        }
    }

    // ---------- ustawienia powiadomień (dzwonek) ----------
    function bellSheet() {
        if (isIOS && !standalone) return iosGuide(true);
        sheet(function (sh) {
            sh.insertAdjacentHTML('beforeend', '<h2>Powiadomienia</h2>');
            if (!pushOk) {
                sh.insertAdjacentHTML('beforeend', '<p>Ta przeglądarka nie obsługuje powiadomień ze stron. Spróbuj w Chrome, Edge albo Firefox.</p>');
                return;
            }
            if (Notification.permission === 'denied') {
                sh.insertAdjacentHTML('beforeend', '<p class="za-err">Powiadomienia są zablokowane dla tej strony.</p><p>' +
                    (isIOS ? 'Wejdź w <b>Ustawienia iPhone’a → Powiadomienia → Zawlox</b> i włącz „Zezwalaj na powiadomienia”.' :
                             'Kliknij ikonę kłódki obok adresu strony → <b>Powiadomienia → Zezwalaj</b>, a potem odśwież stronę.') + '</p>');
                return;
            }
            var status = el('p', null, 'Dostaniesz powiadomienie na telefon albo komputer – nawet gdy strona jest zamknięta.');
            sh.appendChild(status);
            var box = el('div', 'za-topics'), chosen = savedTopics();
            TOPICS.forEach(function (t) {
                var l = el('label', 'za-topic');
                l.innerHTML = '<input type="checkbox"><span><b></b><small></small></span>';
                l.querySelector('input').checked = chosen.indexOf(t[0]) >= 0; l.querySelector('input').value = t[0];
                l.querySelector('b').textContent = t[1] + ' ' + t[2]; l.querySelector('small').textContent = t[3];
                box.appendChild(l);
            });
            sh.appendChild(box);
            var btns = el('div', 'za-btns'); sh.appendChild(btns);
            var msg = el('p', 'za-note'); sh.appendChild(msg);
            var picked = function () { return Array.prototype.map.call(box.querySelectorAll('input:checked'), function (i) { return i.value; }); };
            getKey().catch(function () {});           // klucz pobrany zawczasu – zgoda pada od razu po kliknięciu
            currentSub().then(function (sub) {
                var on = !!sub && Notification.permission === 'granted';
                var main = el('button', 'za-btn', on ? 'Zapisz' : '🔔 Włącz powiadomienia'); main.type = 'button';
                main.addEventListener('click', function () {
                    var t = picked();
                    if (!t.length) { msg.className = 'za-note za-err'; msg.textContent = 'Zaznacz przynajmniej jedną rzecz.'; return; }
                    main.disabled = true; msg.className = 'za-note'; msg.textContent = 'Chwilka…';
                    (on ? saveTopics(t) : enable(t)).then(function () {
                        msg.className = 'za-note za-ok'; msg.textContent = on ? 'Zapisano ✓' : 'Gotowe! Powiadomienia włączone ✓';
                        setTimeout(closeSheet, 1400);
                    }).catch(function (e) {
                        main.disabled = false; msg.className = 'za-note za-err';
                        msg.textContent = e && e.message === 'denied' ? 'Nie zezwolono na powiadomienia. Możesz to zmienić w ustawieniach przeglądarki.'
                            : e && e.message === 'dismissed' ? 'Zamknięto okienko zgody – spróbuj jeszcze raz.' : 'Coś poszło nie tak – spróbuj ponownie za chwilę.';
                    });
                });
                btns.appendChild(main);
                if (on) {
                    var off = el('button', 'za-btn red', 'Wyłącz'); off.type = 'button';
                    off.addEventListener('click', function () { off.disabled = true; disable().then(function () { msg.className = 'za-note'; msg.textContent = 'Powiadomienia wyłączone.'; setTimeout(closeSheet, 1200); }); });
                    btns.appendChild(off);
                }
                if (installEvt && !standalone) {
                    var inst = el('button', 'za-btn ghost', '📲 Zainstaluj aplikację'); inst.type = 'button';
                    inst.addEventListener('click', function () { installEvt.prompt(); installEvt.userChoice.finally(function () { installEvt = null; inst.remove(); }); });
                    btns.appendChild(inst);
                }
            });
        });
    }

    function updateBell(on) { if (bellBtn) { bellBtn.classList.toggle('is-on', !!on); bellBtn.setAttribute('aria-label', on ? 'Powiadomienia włączone – zmień' : 'Włącz powiadomienia'); } }

    // dzwonek w górnym menu strony głównej (obok przycisku udostępniania)
    function addBell() {
        var share = document.getElementById('share-btn');
        if (!share || document.querySelector('.za-bell')) return;
        ensureCss();
        bellBtn = el('button', share.className + ' za-bell', '<span class="hud-in"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true" style="fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg></span><span class="za-bell-dot"></span>');
        bellBtn.type = 'button'; bellBtn.removeAttribute('id');
        bellBtn.addEventListener('click', bellSheet);
        share.parentNode.insertBefore(bellBtn, share);
        updateBell(false);
        currentSub().then(function (s) { updateBell(!!s && Notification.permission === 'granted'); });
    }

    // karta zachęty: po zainstalowaniu na iPhonie (albo raz w przeglądarce z obsługą powiadomień)
    function promptCard() {
        if (!pushOk || Notification.permission !== 'default' || ls.get('zawlox-push-karta')) return;
        if (isIOS && !standalone) return;
        currentSub().then(function (s) {
            if (s) return;
            ensureCss();
            var c = el('div', 'za-card');
            c.innerHTML = '<span style="font-size:24px">🔔</span><span style="flex:1"><b>Nie przegap streama</b>Powiadomię Cię, gdy zaczynam nadawać.</span>';
            var b = el('button', 'za-btn', 'Włącz'); b.type = 'button';
            var x = el('button', 'za-x', '×'); x.type = 'button'; x.setAttribute('aria-label', 'Nie teraz');
            b.addEventListener('click', function () { ls.set('zawlox-push-karta', '1'); c.remove(); bellSheet(); });
            x.addEventListener('click', function () { ls.set('zawlox-push-karta', '1'); c.remove(); });
            c.append(b, x); document.body.appendChild(c);
        });
    }

    // podpowiedź dla iPhone'a w Safari: po kilku sekundach, max 3 razy, co najmniej 10 dni przerwy
    function maybeIosGuide() {
        if (!isIOS || standalone || ls.get('zawlox-ios-podpowiedz') === 'ok') return;
        var n = Number(ls.get('zawlox-ios-pomin')) || 0, last = Number(ls.get('zawlox-ios-pomin-czas')) || 0;
        if (n >= 3 || (n && Date.now() - last < 10 * 86400000)) return;
        setTimeout(function () { if (!open) iosGuide(false); }, 6000);
    }

    // odświeżenie zapisu raz na dobę (np. po zalogowaniu wiąże telefon z kontem)
    function resync() {
        if (!pushOk || Notification.permission !== 'granted') return;
        if (Date.now() - (Number(ls.get('zawlox-push-sync')) || 0) < 86400000) return;
        currentSub().then(function (s) {
            if (!s) return;
            rpc('save_push', { p_sub: s.toJSON(), p_topics: savedTopics() }).then(function () { ls.set('zawlox-push-sync', String(Date.now())); }).catch(function () {});
        });
    }

    window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); installEvt = e; });

    function init() {
        if (inObs || !cfg.supabaseUrl) return;
        register().then(function () {
            addBell(); resync();
            if (document.getElementById('share-btn')) {     // zachęty tylko na stronie głównej
                maybeIosGuide();
                setTimeout(promptCard, standalone ? 2500 : 20000);
            }
        });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

    return { open: bellSheet, iosGuide: iosGuide, enable: enable, disable: disable, isIOS: isIOS, standalone: standalone, supported: pushOk };
})();
