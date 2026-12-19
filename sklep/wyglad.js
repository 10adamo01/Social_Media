// =====================================================================
// WYGLĄD WIDZA – ramka avatara, kolor nicku, tytuł, tło karty i medale sezonów
// (przedmioty kupuje się w sklepik.html, wygląd jest w sklep/przedmioty.css)
// =====================================================================
window.ZawloxWyglad = (function () {
    var ICONS = { 'ramka-kozacka': '🐐', 'ramka-zlota': '👑' };
    // tytuły: nazwa + ikonka (nowy tytuł = wiersz w shop_items + wpis tutaj + styl .zt-<id>)
    var TITLES = {'tytul-kuznia-6':['Władca Kuźni','⚒'],'tytul-glebiny-6':['Admirał Otchłani','⚓'],
        'tytul-nova-1': ['Nocna zmiana', '☾'],
        'tytul-nova-2': ['Pierwszy na czacie', '✦'],
        'tytul-nova-3': ['Pilot ekipy', '⚑'],
        'tytul-nova-4': ['Fan dogrywki', '♧'],
        'tytul-nova-5': ['Mistrz skrótów', '⌁'],
        'tytul-nova-6': ['Cień lobby', '◈'],
        'tytul-nova-7': ['Łowca klipów', '◉'],
        'tytul-nova-8': ['Król powrotów', '♚'],
        'tytul-nova-9': ['Strateg chaosu', '⚔'],
        'tytul-nova-10': ['Pogromca bossów', '✪'],
        'tytul-nova-11': ['Władca pikseli', '♜'],
        'tytul-nova-12': ['Strażnik portalu', '◬'],
        'tytul-nova-13': ['Legenda transmisji', '♛'],
        'tytul-nova-14': ['Architekt czasu', '⌛'],
        'tytul-nova-15': ['Imperator gwiazd', '✵'],
        'tytul-nocny-marek':       ['Nocny Marek', '🌙'],
        'tytul-kozak-z-czatu':     ['Kozak z czatu', '💬'],
        'tytul-lowca-rekordow':    ['Łowca Rekordów', '🎯'],
        'tytul-weteran-vice-city': ['Weteran Vice City', '🌴'],
        'tytul-giga-kozak':        ['Giga Kozak', '⚡'],
        'tytul-snajper':           ['Snajper', '🎯'],
        'tytul-blyskawica':        ['Błyskawica', '⚡'],
        'tytul-mozg':              ['Mózg', '🧠'],
        'tytul-krol-weza':         ['Król Węża', '🐍'],
        'tytul-mistrz-sezonu':     ['Mistrz Sezonu', '🏆'],
        'tytul-niezlomny':         ['Niezłomny', '🔥']
    };
    function safe(id) { return typeof id === 'string' && /^[a-z0-9-]{1,40}$/.test(id) ? id : null; }

    // owija avatar (img albo span z literą) w ramkę
    function frame(avatarEl, frameId) {
        var w = document.createElement('span');
        w.className = 'zf';
        var id = safe(frameId);
        if (id) {
            w.classList.add('zf-' + id);
            if (ICONS[id]) w.setAttribute('data-zf-icon', ICONS[id]);
        }
        // ramka przejmuje odstępy avatara z układu (np. kolumnę w siatce)
        w.appendChild(avatarEl);
        return w;
    }

    // nadaje kolor nickowi (element już istnieje)
    function color(nameEl, colorId) {
        Array.prototype.slice.call(nameEl.classList).forEach(function (c) { if (c.indexOf('zn-') === 0) nameEl.classList.remove(c); });
        var id = safe(colorId);
        if (id) nameEl.classList.add('zn-' + id);
        return nameEl;
    }

    // plakietka z tytułem (null, gdy brak tytułu)
    function title(titleId, small) {
        var id = safe(titleId);
        if (!id) return null;
        var t = TITLES[id] || [id.replace(/^tytul-/, '').replace(/-/g, ' '), ''];
        var el = document.createElement('span');
        el.className = 'zt zt-' + id + (small ? ' zt-sm' : '');
        if (t[1]) el.setAttribute('data-zt-icon', t[1]);
        el.appendChild(document.createTextNode(t[0]));
        return el;
    }
    function titleName(titleId) { var t = TITLES[titleId]; return t ? t[0] : ''; }

    // tło karty profilu (element już istnieje)
    function banner(el, bannerId) {
        Array.prototype.slice.call(el.classList).forEach(function (c) { if (c === 'zb' || c.indexOf('zb-') === 0) el.classList.remove(c); });
        var id = safe(bannerId);
        if (id) el.classList.add('zb', 'zb-' + id);
        return el;
    }

    // medale sezonów: 🥇×2 🥈 🥉
    function medalText(g, s, b) {
        var out = [];
        [[g, '🥇'], [s, '🥈'], [b, '🥉']].forEach(function (m) {
            var n = Number(m[0]) || 0;
            if (n === 1) out.push(m[1]); else if (n > 1) out.push(m[1] + '×' + n);
        });
        return out.join(' ');
    }
    function medals(g, s, b) {
        var t = medalText(g, s, b);
        if (!t) return null;
        var el = document.createElement('span');
        el.className = 'zw-medale';
        el.textContent = t;
        el.title = 'Odznaki sezonów rankingu';
        return el;
    }

    var MONTHS = ['Styczeń', 'Luty', 'Marzec', 'Kwiecień', 'Maj', 'Czerwiec', 'Lipiec', 'Sierpień', 'Wrzesień', 'Październik', 'Listopad', 'Grudzień'];
    function seasonName(season) {           // '2026-11' → 'Listopad 2026'
        var p = String(season || '').split('-');
        return (MONTHS[(parseInt(p[1], 10) || 1) - 1] || '') + ' ' + (p[0] || '');
    }

    return { frame: frame, color: color, title: title, titleName: titleName, banner: banner, medals: medals, medalText: medalText, seasonName: seasonName };
})();

(()=>{if(window.obsstudio||new URLSearchParams(location.search).has('obs'))return;
const ornaments=[
'<path d="M16 40V15H22V21H28V13H34V20H39L34 31 24 40Z M23 29V38" />',
'<path d="M13 18L38 32 44 14 60 34 40 33 25 43Z M15 79L32 83 46 99 30 95Z"/><circle cx="18" cy="21" r="4"/>',
'<path d="M34 34Q8 31 2 5Q15 16 32 14L43 25 26 21 38 29ZM25 42Q9 40 4 22L20 30 12 29 30 35ZM20 55Q5 50 6 36L25 46Z M25 85Q25 108 52 114L44 101Z"/>',
'<path d="M43 28Q10 33 16 2Q25 17 42 13L55 24 30 20Z M26 37L5 30 16 54 6 50 20 75 28 62 19 43Z M34 86L27 107 49 95Z"/><path fill="white" d="M18 37L28 42 23 43Z"/>',
'<path d="M60 2L49 25H71Z M2 60L24 51V69Z M60 118L50 95H70Z M26 26L39 30 29 38Z"/><circle cx="17" cy="60" r="4"/>',
'<path fill="none" stroke="url(#metal)" stroke-width="5" stroke-linecap="round" d="M45 99Q8 89 17 53M18 74Q5 67 6 57M16 62L27 49M10 66L5 69M22 84L8 83M32 29L22 12M26 19L13 18M26 19L29 9"/><circle cx="11" cy="43" r="4"/><circle cx="6" cy="33" r="2"/>',
'<path d="M20 75Q-1 35 44 19L47 4 62 21 41 28 39 38 33 33 31 46 24 44 25 57 17 55 26 68Z M16 71L31 76 29 84 42 82 40 92 52 87 60 106Q24 103 16 71Z"/>',
'<path d="M60 26Q44 23 35 31C24 7 11 57 9 23Q1 56 24 39C16 65 -4 57 5 78Q11 87 17 75Q9 80 10 69Q20 65 21 57C17 85 40 97 23 102Q52 105 27 68L29 43 48 29Z M37 27Q37 3 60 3V26Z"/><path fill="#031430" d="M40 17L54 21Q46 28 40 17Z"/><circle cx="48" cy="21" r="2" fill="white"/>'
];
const paint=(body,j,view='0 0 120 120')=>'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+view+'" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="metal" x2=".35" y2="1"><stop stop-color="#fffadf"/><stop offset=".38" stop-color="'+(j?'#5cfff7':'#ffc452')+'"/><stop offset=".74" stop-color="'+(j?'#5361e5':'#e3401c')+'"/><stop offset="1" stop-color="#ffecbc"/></linearGradient></defs>'+body+'</svg>')+'")';
const seal=i=>paint('<g fill="url(#metal)" stroke="#130f29" stroke-width="1.3" stroke-linejoin="round"><circle cx="60" cy="60" r="41" fill="none" stroke="url(#metal)" stroke-width="6"/><circle cx="60" cy="60" r="45" fill="none" stroke="#fff4c4" stroke-dasharray="2 6"/>'+ornaments[i]+'<g transform="translate(120 0) scale(-1 1)">'+ornaments[i]+'</g><path d="M60 91L69 101 60 114 51 101Z"/></g>',i>=4);
let css='@keyframes relicGlow{to{filter:drop-shadow(0 0 4px var(--a)) brightness(1.25)}}@keyframes relicSweep{to{background-position:200% center}}';
const scenes=[
'<circle cx="230" cy="44" r="32" fill="#ffdd99"/><path d="M0 94L92 45 175 91 196 70V31L189 33 204 10 216 33H210V50H225V40H237V51H251V24H246L258 4 272 24H265V77L320 60V120H0Z"/><path stroke="#ffb448" stroke-width="4" d="M204 37v6m52-12v8m-23 23v7"/>',
'<path d="M0 97L69 35 129 92 169 66 187 68 222 24 246 24 292 69 320 57V120H0Z"/><path fill="url(#metal)" d="M221 24L196 65 224 48 207 88 236 77 161 120H228L262 75 231 78 237 49 274 65 246 24Z M222 23L203 1 232 16 247 2 242 24Z"/>',
'<path d="M0 118L80 85 165 101 200 82V46H190L240 14 290 46H280V87L320 65V120Z M212 46V91H225V46Z M236 46V90H248V46Z M259 46V90H270V46Z" fill-rule="evenodd"/><path stroke="#8beaff" opacity=".6" d="M200 45H280M184 96H290M188 101H285"/>',
'<path d="M163 48Q194 54 222 37L224 27 235 36 245 22 248 35Q275 37 300 7Q285 50 251 54L270 101 239 58Q195 74 163 48Z M66 60Q86 68 98 57L104 50 107 55 131 43 112 67 120 87 102 69Q77 76 66 60Z"/>'
];
for(let j=0;j<2;j++){
 const k=j?'glebiny':'kuznia',a=j?'#71fff7':'#ffc661',b=j?'#706bff':'#ff6234';
 for(let i=0;i<4;i++)css+='.zf.zf-ramka-'+k+'-'+(i+1)+'::after{content:"";position:absolute;inset:-25%;z-index:4;--a:'+a+';background:'+seal(4*j+i)+' center/contain no-repeat;'+(i>=2?'animation:relicGlow 1.8s ease-in-out infinite alternate;':'')+'}';
 css+='.zn-nick-'+k+'-5{color:'+a+'!important;background:linear-gradient(110deg,'+a+','+b+',white,'+a+');background-size:200% 100%;background-clip:text;-webkit-text-fill-color:transparent;animation:relicSweep 4s linear infinite}.zt.zt-tytul-'+k+'-6{background:linear-gradient(115deg,#100f20,'+b+'80,#131525);border:1px solid '+a+';color:'+a+'}';
 for(let i=0;i<2;i++)css+='.zb.zb-tlo-'+k+'-'+(7+i)+'{background:linear-gradient(90deg,#090b1dd9,transparent),'+paint('<rect width="320" height="120" fill="url(#metal)"/><g fill="#0b122c">'+Array.from({length:44},(_,t)=>'<circle cx="'+t*97%320+'" cy="'+t*47%111+'" r="1" fill="#fff" opacity=".55"/>').join('')+scenes[j*2+i]+'</g>',j,'0 0 320 120')+' center/cover!important}';
}
css+='@media(prefers-reduced-motion:reduce){.zf::after,[class*="zn-nick-"]{animation:none!important}}';
const sheet=document.createElement('style');sheet.textContent=css;document.head.append(sheet);window.relicSeal=seal;
})();