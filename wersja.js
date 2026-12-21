// =====================================================================
// NOWA WERSJA STRONY – przycisk „Odśwież” dla osób ze starą wersją.
//  • przy wejściu zapamiętuje numer z wersja.json,
//  • co minutę i po powrocie do karty sprawdza go ponownie,
//  • gdy na serwerze jest nowszy numer – pokazuje przycisk u góry ekranu.
// Nie działa w OBS (?obs) ani w ramkach (iframe).
// =====================================================================
(function () {
    if (window.obsstudio || /(^|[?&])obs(=|&|$)/.test(location.search.slice(1))) return;
    if (window.self !== window.top || window.__zawloxWersja) return;
    window.__zawloxWersja = true;
    var base = null, shown = false, last = 0, closed = null;
    try { closed = sessionStorage.getItem('zawlox-wersja-x'); } catch (e) {}

    function check(force) {
        if (shown || document.hidden) return;
        var now = Date.now();
        if (!force && now - last < 10000) return;
        last = now;
        fetch('wersja.json?t=' + now, { cache: 'no-store' })
            .then(function (r) { return r.ok ? r.json() : null; })
            .then(function (d) {
                if (!d || !d.v) return;
                if (base === null) { base = d.v; return; }
                if (d.v > base && d.v !== closed) show(d);
            })
            .catch(function () {});
    }

    function show(d) {
        shown = true;
        var bar = document.createElement('div');
        bar.setAttribute('role', 'status');
        bar.style.cssText = 'position:fixed;z-index:2147483000;left:50%;top:calc(10px + env(safe-area-inset-top));transform:translateX(-50%);display:flex;align-items:center;gap:8px;width:max-content;max-width:calc(100vw - 20px);white-space:nowrap;box-sizing:border-box;padding:8px 8px 8px 14px;border-radius:999px;background:#0b1a2d;border:1px solid #7af2dc;color:#fff;font:700 14px/1.2 system-ui,-apple-system,Segoe UI,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.55)';
        var txt = document.createElement('span');
        txt.textContent = innerWidth < 420 ? 'Nowa wersja' : '✨ Jest nowa wersja strony';
        txt.style.cssText = 'white-space:nowrap';
        var go = document.createElement('button');
        go.type = 'button';
        go.textContent = '🔄 Odśwież';
        go.style.cssText = 'display:inline-flex;align-items:center;gap:6px;width:auto;min-width:0;min-height:40px;margin:0;white-space:nowrap;box-shadow:none;border:0;border-radius:999px;padding:8px 14px;background:#7af2dc;color:#062019;font:800 14px/1 system-ui,-apple-system,Segoe UI,sans-serif;cursor:pointer';
        go.onclick = function () { go.disabled = true; go.textContent = 'Odświeżam…'; var url = new URL(location.href); url.searchParams.set('_update',d.v); location.replace(url.href); };
        var x = document.createElement('button');
        x.type = 'button';
        x.textContent = '×';
        x.title = 'Później';
        x.setAttribute('aria-label', 'Zamknij');
        x.style.cssText = 'display:inline-flex;width:auto;min-width:0;min-height:0;margin:0;box-shadow:none;border:0;background:transparent;color:#9fb3c8;font:700 20px/1 system-ui,sans-serif;padding:8px;cursor:pointer';
        x.onclick = function () { try { sessionStorage.setItem('zawlox-wersja-x', d.v); } catch (e) {} closed = d.v; shown = false; bar.remove(); };
        bar.append(txt, go, x);
        (document.body || document.documentElement).append(bar);
    }

    window.addEventListener('pageshow', function(e){ if(e.persisted) check(true); });
    check(true);
    setInterval(function () { check(false); }, 60000);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) check(false); });
    window.addEventListener('focus', function () { check(false); });
})();
