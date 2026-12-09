// =====================================================================
// TREŚCI STRONY – edytowane w Ustawieniach → „Treści strony”
//  • pasek „ważna informacja” na górze każdej strony, która ma ten skrypt
//    (nie pokazuje się w OBS ani z ?obs w adresie),
//  • ZawloxTresci.load() → { ogloszenie, setup, faq, wspolpraca, 'o-mnie' }
//    dla stron, które wyświetlają te treści.
// Czytanie jest publiczne (klucz anon), zmieniać może tylko właściciel.
// =====================================================================
window.ZawloxTresci = (function () {
    var cfg = window.ZAWLOX_CONFIG || {};
    var CACHE = 'zawlox-tresci', TTL = 60 * 1000;     // minuta – zmiany z panelu widać szybko
    var promise = null;

    function store(fn) { try { return fn(); } catch (e) { return null; } }

    // tylko http(s) – żaden „javascript:” nie trafi na stronę
    function safeUrl(u) {
        u = String(u || '').trim();
        if (!u) return '';
        if (/^mailto:[^\s"'<>]+$/i.test(u)) return u;
        try { var x = new URL(u, location.href); return (x.protocol === 'https:' || x.protocol === 'http:') ? x.href : ''; }
        catch (e) { return ''; }
    }

    // zdjęcia z panelu: tylko z własnego magazynu Supabase (folder „strona”), nic z zewnątrz
    var IMG_BASE = (cfg.supabaseUrl || '').replace(/\/$/, '') + '/storage/v1/object/public/strona/';
    function imgUrl(u) {
        u = String(u || '').trim();
        if (!u || !cfg.supabaseUrl || u.indexOf(IMG_BASE) !== 0) return '';
        var rest = u.slice(IMG_BASE.length);
        return /^[a-z0-9-]+\/[A-Za-z0-9._-]+\.(webp|jpe?g|png|gif)$/.test(rest) ? u : '';
    }
    function img(u, cls, alt) {
        var src = imgUrl(u); if (!src) return null;
        var i = document.createElement('img'); i.src = src; i.alt = alt || ''; i.loading = 'lazy'; i.decoding = 'async';
        if (cls) i.className = cls;
        return i;
    }

    // wgrywanie (tylko Ustawienia – zapis i tak sprawdza baza: może tylko właściciel)
    // zdjęcie jest zmniejszane do 1600 px i zapisywane jako WebP/JPEG, żeby strona ładowała się szybko
    function compress(file, max) {
        max = max || 1600;
        return new Promise(function (ok, bad) {
            if (!file || !/^image\/(png|jpe?g|webp|gif|heic|heif)$/i.test(file.type || '')) return bad(new Error('To nie jest zdjęcie (JPG, PNG, WebP)'));
            if (file.size > 25 * 1024 * 1024) return bad(new Error('Zdjęcie jest za duże (max 25 MB)'));
            var url = URL.createObjectURL(file), im = new Image();
            im.onload = function () {
                var sc = Math.min(1, max / Math.max(im.naturalWidth, im.naturalHeight));
                var c = document.createElement('canvas');
                c.width = Math.max(1, Math.round(im.naturalWidth * sc)); c.height = Math.max(1, Math.round(im.naturalHeight * sc));
                c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
                URL.revokeObjectURL(url);
                c.toBlob(function (b) {
                    if (b && b.type === 'image/webp') return ok(b);
                    c.toBlob(function (j) { j ? ok(j) : bad(new Error('Nie udało się przygotować zdjęcia')); }, 'image/jpeg', 0.85);
                }, 'image/webp', 0.82);
            };
            im.onerror = function () { URL.revokeObjectURL(url); bad(new Error('Nie udało się odczytać zdjęcia')); };
            im.src = url;
        });
    }
    function upload(sb, file, folder) {
        folder = String(folder || 'inne').replace(/[^a-z0-9-]/g, '') || 'inne';
        return compress(file).then(function (blob) {
            if (blob.size > 3 * 1024 * 1024) throw new Error('Zdjęcie po zmniejszeniu nadal ma ponad 3 MB');
            var ext = blob.type === 'image/webp' ? 'webp' : 'jpg';
            var name = folder + '/' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8) + '.' + ext;
            return sb.storage.from('strona').upload(name, blob, { contentType: blob.type, cacheControl: '31536000', upsert: false }).then(function (r) {
                if (r.error) throw new Error(/row-level|403|Unauthorized/i.test(r.error.message || '') ? 'Tylko właściciel może wgrywać zdjęcia' : 'Nie udało się wysłać zdjęcia');
                return IMG_BASE + name;
            });
        });
    }

    function fetchAll() {
        if (!cfg.supabaseUrl || !cfg.supabaseAnonKey) return Promise.resolve({});
        return fetch(cfg.supabaseUrl + '/rest/v1/site_content?select=key,data,updated_at', {
            headers: { apikey: cfg.supabaseAnonKey, Authorization: 'Bearer ' + cfg.supabaseAnonKey }
        }).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
          .then(function (rows) {
              var out = {};
              (rows || []).forEach(function (r) { out[r.key] = r.data || {}; out[r.key]._updated = r.updated_at; });
              store(function () { sessionStorage.setItem(CACHE, JSON.stringify({ t: Date.now(), d: out })); });
              return out;
          });
    }

    // fresh = true pomija pamięć (np. zaraz po zapisie w panelu)
    function load(fresh) {
        if (promise && !fresh) return promise;
        if (!fresh) {
            var c = store(function () { return JSON.parse(sessionStorage.getItem(CACHE) || 'null'); });
            if (c && c.d && Date.now() - c.t < TTL) { promise = Promise.resolve(c.d); return promise; }
        }
        promise = fetchAll().catch(function () { return {}; });
        return promise;
    }
    function clearCache() { store(function () { sessionStorage.removeItem(CACHE); }); promise = null; }

    // ---------------- pasek ważnej informacji ----------------
    var KINDS = {
        info:  { icon: 'ℹ️', bg: 'rgba(var(--accent-rgb, 145, 71, 255), 0.16)', line: 'rgb(var(--accent-rgb, 145, 71, 255))' },
        wazne: { icon: '⚠️', bg: 'rgba(245, 197, 66, 0.14)', line: '#f5c542' },
        pilne: { icon: '🔴', bg: 'rgba(255, 77, 94, 0.16)', line: '#ff4d5e' },
        live:  { icon: '🎮', bg: 'rgba(47, 209, 122, 0.14)', line: '#2fd17a' }
    };
    var css = '.zt-bar{display:flex;align-items:center;gap:12px;margin:0 0 18px;padding:12px 14px 12px 16px;font:600 14px/1.45 Inter,system-ui,sans-serif;color:#f4f4f5;' +
        'border-left:3px solid var(--zt-line);background:var(--zt-bg);animation:zt-in .35s ease-out}' +
        '.zt-bar .zt-img{width:44px;height:44px;flex-shrink:0;border-radius:10px;object-fit:cover}.zt-bar .zt-img + .zt-ic{display:none}' +
        '.zt-bar .zt-ic{font-size:18px;flex-shrink:0}.zt-bar .zt-tx{flex:1;min-width:0;overflow-wrap:anywhere}' +
        '.zt-bar a.zt-link{flex-shrink:0;padding:7px 12px;font-weight:800;font-size:13px;color:#fff;background:rgba(255,255,255,.1);text-decoration:none;white-space:nowrap}' +
        '.zt-bar a.zt-link:hover{background:rgba(255,255,255,.18)}' +
        '.zt-bar button{flex-shrink:0;width:30px;height:30px;border:0;background:none;color:#a1a1aa;font-size:20px;line-height:1;cursor:pointer}.zt-bar button:hover{color:#fff}' +
        '.zt-edit{display:inline-flex;align-items:center;gap:6px;padding:5px 10px;font:700 12px/1 Inter,system-ui,sans-serif;color:#f5c542;background:rgba(245,197,66,.1);' +
        'box-shadow:inset 0 0 0 1px rgba(245,197,66,.35);text-decoration:none}.zt-edit:hover{background:rgba(245,197,66,.2)}' +
        '@keyframes zt-in{from{opacity:0;transform:translateY(-6px)}}' +
        '@media (max-width:560px){.zt-bar{flex-wrap:wrap}.zt-bar a.zt-link{order:3;margin-left:30px}}' +
        '@media (prefers-reduced-motion:reduce){.zt-bar{animation:none}}';

    function ensureCss() {
        if (document.getElementById('zt-css')) return;
        var st = document.createElement('style'); st.id = 'zt-css'; st.textContent = css; document.head.appendChild(st);
    }

    function inObs() {
        return !!window.obsstudio || /(^|[?&])obs(=|&|$)/.test(location.search.slice(1));
    }
    function hashOf(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return String(h); }

    function renderBar(a) {
        if (!a || !a.on || !String(a.text || '').trim()) return;
        if (a.until && Date.parse(a.until) && Date.parse(a.until) < Date.now()) return;      // wygasło
        var id = hashOf((a.text || '') + '|' + (a.link || '') + '|' + (a._updated || ''));
        if (store(function () { return localStorage.getItem('zawlox-tresci-ukryj'); }) === id) return;
        var main = document.querySelector('main');
        if (!main || document.querySelector('.zt-bar')) return;
        ensureCss();
        var k = KINDS[a.kind] || KINDS.info;
        var bar = document.createElement('div');
        bar.className = 'zt-bar'; bar.setAttribute('role', 'status');
        bar.style.setProperty('--zt-bg', k.bg); bar.style.setProperty('--zt-line', k.line);
        var ic = document.createElement('span'); ic.className = 'zt-ic'; ic.setAttribute('aria-hidden', 'true'); ic.textContent = k.icon;
        var tx = document.createElement('span'); tx.className = 'zt-tx'; tx.textContent = String(a.text).trim();
        var pic = img(a.img, 'zt-img');
        if (pic) bar.append(pic);
        bar.append(ic, tx);
        var url = safeUrl(a.link);
        if (url) {
            var l = document.createElement('a'); l.className = 'zt-link'; l.href = url;
            l.textContent = String(a.link_text || '').trim() || 'Więcej →';
            if (!/^https?:\/\/(www\.)?zawlox\.pl/i.test(url) && url.indexOf(location.origin) !== 0) { l.target = '_blank'; l.rel = 'noopener noreferrer'; }
            bar.appendChild(l);
        }
        var x = document.createElement('button'); x.type = 'button'; x.setAttribute('aria-label', 'Ukryj komunikat'); x.textContent = '×';
        x.addEventListener('click', function () {
            store(function () { localStorage.setItem('zawlox-tresci-ukryj', id); });
            bar.remove();
        });
        bar.appendChild(x);
        main.insertBefore(bar, main.firstChild);
    }

    // przycisk „✏️ Edytuj” widzi tylko właściciel (to tylko skrót – zmiany i tak sprawdza baza)
    function isOwnerHint() { return store(function () { return localStorage.getItem('zawlox-tworca'); }) === '1'; }
    function editLink(tab) {
        if (!isOwnerHint()) return null;
        var a = document.createElement('a');
        a.className = 'zt-edit'; a.href = 'ustawienia.html#tresci-' + tab; a.textContent = '✏️ Edytuj';
        ensureCss();
        return a;
    }

    function init() {
        if (inObs()) return;
        load().then(function (d) { renderBar(d.ogloszenie); });
        document.addEventListener('zawlox-rt', function (e) {
            if (!e.detail || e.detail.event !== 'tresci' || (e.detail.payload || {}).key !== 'ogloszenie') return;
            clearCache();
            load(true).then(function (d) { var old = document.querySelector('.zt-bar'); if (old) old.remove(); renderBar(d.ogloszenie); });
        });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

    return { load: load, clearCache: clearCache, safeUrl: safeUrl, imgUrl: imgUrl, img: img, upload: upload, editLink: editLink, inObs: inObs, ensureCss: ensureCss };
})();
