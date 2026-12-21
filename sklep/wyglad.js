// =====================================================================
// WYGLĄD WIDZA – ramka avatara, kolor nicku, tytuł, tło karty i medale sezonów
// (przedmioty kupuje się w sklepik.html, wygląd jest w sklep/przedmioty.css)
// =====================================================================
window.ZawloxWyglad = (function () {
    var ICONS = { 'ramka-kozacka': '🐐', 'ramka-zlota': '👑' };
    // tytuły: nazwa + ikonka (nowy tytuł = wiersz w shop_items + wpis tutaj + styl .zt-<id>)
    var TITLES = {"tytul-kuznia-9":["Giermek","⚑"],"tytul-kuznia-10":["Płatnerz","⚒"],"tytul-kuznia-11":["Strażnik bramy","♜"],"tytul-kuznia-12":["Tropiciel smoków","⌖"],"tytul-kuznia-13":["Zaklinacz stali","✦"],"tytul-kuznia-14":["Kowal run","⚙"],"tytul-kuznia-15":["Rycerz popiołu","♞"],"tytul-kuznia-16":["Herold świtu","☀"],"tytul-kuznia-17":["Mistrz ostrza","⚔"],"tytul-kuznia-18":["Dowódca legionu","♟"],"tytul-kuznia-19":["Pogromca wiwern","✵"],"tytul-kuznia-20":["Książę żaru","♚"],"tytul-kuznia-21":["Władca lawy","♛"],"tytul-kuznia-22":["Ostatni smok","◆"],"tytul-glebiny-9":["Majtek","⚓"],"tytul-glebiny-10":["Nawigator","✧"],"tytul-glebiny-11":["Poławiacz pereł","◈"],"tytul-glebiny-12":["Strażnik rafy","♆"],"tytul-glebiny-13":["Nurek wrakowy","⚙"],"tytul-glebiny-14":["Korsarz","☠"],"tytul-glebiny-15":["Kartograf mórz","⌖"],"tytul-glebiny-16":["Kapitan sztormu","⚡"],"tytul-glebiny-17":["Władca fal","≋"],"tytul-glebiny-18":["Łowca krakenów","⚔"],"tytul-glebiny-19":["Głos syren","♫"],"tytul-glebiny-20":["Król przypływu","♛"],"tytul-glebiny-21":["Strażnik Atlantydy","♜"],"tytul-glebiny-22":["Lewiatan","◆"],'tytul-kuznia-6':['Władca Kuźni','⚒'],'tytul-glebiny-6':['Admirał Otchłani','⚓'],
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
        'tytul-kalendarz': ['Władca czasu','⌛'],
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
    const timeStyle=document.createElement('style');
    timeStyle.textContent='.zt.zt-tytul-kalendarz{background:linear-gradient(115deg,#ffd574,#fff6c4,#94ffea,#ffd574);color:#171324;border-bottom:2px solid #ffc367;text-shadow:none;background-size:230% 100%}@media(prefers-reduced-motion:no-preference){.zt.zt-tytul-kalendarz{animation:zTimeGold 6s ease infinite alternate}}@keyframes zTimeGold{to{background-position:100% 50%}}';
    document.head.append(timeStyle);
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
const crestPaths=[["M9 29L21 19 31 30 20 41Z M3 60L15 48 26 60 14 72Z M10 90L19 79 31 90 20 100Z","M6 27L22 20 36 27Q35 53 20 62Q6 47 6 27ZM12 67L25 63 36 71 29 90 16 81Z","M4 5L20 16 34 61 43 58 45 64 34 68 41 85 34 88 27 70 15 74 13 68 25 64Z","M5 38Q7 14 25 12L33 22 17 42ZM11 33L23 22 21 19 10 29ZM10 35L20 31 26 69 14 70ZM12 68L29 62 39 90 23 99Z","M6 45Q6 18 32 19L38 32 15 39 30 45 22 64 12 55 15 46ZM14 26Q8 9 44 5L24 19Z","M20 33L1 11 31 24 24 43 3 35 18 57 1 61 25 78 7 84 39 93Z","M6 15L19 10 36 39 23 46 19 36 4 52 1 43 15 28Z M10 78L23 61 36 83 21 96Z","M60 26L26 32 11 7 34 21 42 5 51 18 60 0Z M13 72L37 92 48 113 20 95Z","M8 14Q9 31 33 16L23 34 44 85 37 89 16 37 2 50Q10 34 8 14Z","M42 20Q5 13 2 2L5 65Q10 40 22 62Q16 35 34 47L16 20Z M16 71L5 94 32 91Z","M59 19L30 6 41 26 19 21 5 43 25 37 30 57 37 31Z M9 67L27 80 28 62 42 89 52 74 60 108 26 99Z"],["M13 18H20V30H32V36H20V62L30 54 26 49 37 50Q35 69 17 75Q2 68 1 51L9 54 7 59 13 63V36H4V30H13Z","M20 50Q-3 38 7 23Q12 16 19 22Q29 11 37 27L26 49Z M8 67Q16 52 27 68L27 80 15 81Z","M22 30Q15 16 1 13Q15 48 4 61L24 52Z M20 67L5 75Q22 75 29 104L34 82Z","M16 20Q0 41 18 54Q40 24 16 20ZM16 29L20 36 16 46 12 38ZM16 51L10 81 20 80 21 54ZM13 85L26 74 39 94 25 101Z","M2 41C0 10 31 8 34 40Z M7 39Q-2 64 14 78Q4 57 13 39ZM21 40Q29 52 13 61Q33 60 27 40Z","M20 7L26 25 44 22 30 36 34 54 20 44 4 54 11 35 0 23 15 25Z M15 65L21 77 32 77 24 85 26 96 15 89 6 90 10 80 3 73 13 75Z","M13 88V47L3 41 1 18 10 31 7 32 14 39 16 9 23 24 20 24 21 39 30 31 27 29 35 18 34 41 21 49 20 88Z","M60 28L27 25 13 1Q36 28 41 7Q48 23 60 2Z M11 73Q12 101 49 106Q22 97 24 67Z","M30 21Q6 6 6 42Q22 63 14 77Q2 75 9 68Q-3 73 9 85Q38 83 20 42L24 31 36 35Z","M46 97Q14 91 19 48Q40 30 23 8L15 34 2 18Q0 42 13 48Q0 103 46 97Z","M5 33L29 21Q7 51 37 78Q12 70 5 33ZM15 70L32 83 41 64 45 93 60 80 60 111Q24 104 15 70Z"]],landPaths=[["M0 94V42L8 30 16 42V94H20V42L28 30 36 42V94Z","M0 25Q50 95 100 25V43Q50 110 0 43ZM9 31V98H17V35ZM80 35V98H90V31Z","M0 88L34 28 68 88H44L34 57 25 88ZM70 88Q60 77 76 48Q74 73 83 63Q93 78 83 88Z","M8 92L13 28H28L31 92ZM67 92L73 28H86L90 92ZM8 31V19H91V31Z","M0 92L28 15 43 47 60 8 100 92Z","M5 89V39L45 14 64 24V3H76V31L98 43V89H65V60H37V89Z","M45 77L42 34H25V27H45V6H55V27H75V34H58L55 77 91 91H8Z","M6 90V35H0L20 3 39 35H32V63H69V35H61L80 3 100 35H93V90Z","M50 6C-18 83 47 118 78 79Q96 51 50 6ZM55 25L33 56 50 52 41 78 67 44 49 48Z","M45 98V61L18 24 43 43 49 2 55 42 88 12 55 59 59 98Z","M2 32L32 51 50 5 69 51 98 32 80 82H18Z","M0 5L49 42 100 3 81 62 77 40 56 58 51 92 44 55 18 39 21 68Z","M0 2L38 27 50 12 63 26 100 2 82 48 69 88 50 99 30 85 17 45ZM20 39L42 55 39 63ZM80 39L58 55 61 63Z"],["M44 76V30H55V76H82L71 91H29L18 76ZM42 23V10H58V23Z","M26 97L40 30H60L75 97ZM30 29L50 6 70 29Z","M4 75H99L79 95H25ZM47 68V4L5 68ZM53 68H97L53 24Z","M46 97L40 67 11 63 4 20 17 40 30 18 22 54 44 54 52 4 58 61 82 46 77 21 90 40 98 15 91 58 60 77 57 97Z","M0 95V0H100V95Q74 -24 0 95ZM33 77A17 17 0 1 0 67 77A17 17 0 1 0 33 77Z","M6 84L85 55 80 82 26 96ZM46 66L19 6 65 34 31 30 53 63Z","M5 44Q46 -34 91 44ZM16 44Q1 65 30 95Q10 63 27 44ZM44 44Q75 69 36 91Q64 68 34 44ZM77 44L66 91 86 44Z","M0 45L33 37 46 14 53 37 80 43 98 24 94 48 100 66 78 54 44 59 29 74 35 57Z","M2 94V44H23V68H35V32H29L48 3 68 32H61V55H77V27H93V94Z","M42 96Q52 53 3 38L0 13 51 38 100 11 87 46Q56 52 59 96Z","M21 98V34L39 49 50 2 60 49 78 34V98H62V72H39V98Z","M0 41Q43 1 100 45Q51 90 0 41ZM31 44A18 18 0 1 0 67 44A18 18 0 1 0 31 44Z","M38 95Q-12 30 13 3Q4 44 37 58Q22 9 50 9Q85 13 62 62Q97 22 88 1Q112 42 64 95ZM36 35L47 42 44 49ZM65 35L53 42 56 49Z"]];
const expanded=[["ramka-kuznia-9","frame",0,0,2],["ramka-kuznia-10","frame",1,0,2],["ramka-kuznia-11","frame",2,0,2],["ramka-kuznia-12","frame",3,0,2],["ramka-kuznia-13","frame",4,0,3],["ramka-kuznia-14","frame",5,0,3],["ramka-kuznia-15","frame",6,0,3],["ramka-kuznia-16","frame",7,0,3],["ramka-kuznia-17","frame",8,0,4],["ramka-kuznia-18","frame",9,0,4],["ramka-kuznia-19","frame",10,0,5],["nick-kuznia-9","name",0,0,2],["nick-kuznia-10","name",1,0,2],["nick-kuznia-11","name",2,0,2],["nick-kuznia-12","name",3,0,2],["nick-kuznia-13","name",4,0,3],["nick-kuznia-14","name",5,0,3],["nick-kuznia-15","name",6,0,3],["nick-kuznia-16","name",7,0,3],["nick-kuznia-17","name",8,0,4],["nick-kuznia-18","name",9,0,4],["nick-kuznia-19","name",10,0,4],["nick-kuznia-20","name",11,0,4],["nick-kuznia-21","name",12,0,4],["nick-kuznia-22","name",13,0,5],["tytul-kuznia-9","title",0,0,2],["tytul-kuznia-10","title",1,0,2],["tytul-kuznia-11","title",2,0,2],["tytul-kuznia-12","title",3,0,2],["tytul-kuznia-13","title",4,0,3],["tytul-kuznia-14","title",5,0,3],["tytul-kuznia-15","title",6,0,3],["tytul-kuznia-16","title",7,0,3],["tytul-kuznia-17","title",8,0,4],["tytul-kuznia-18","title",9,0,4],["tytul-kuznia-19","title",10,0,4],["tytul-kuznia-20","title",11,0,4],["tytul-kuznia-21","title",12,0,4],["tytul-kuznia-22","title",13,0,5],["tlo-kuznia-9","banner",0,0,2],["tlo-kuznia-10","banner",1,0,2],["tlo-kuznia-11","banner",2,0,2],["tlo-kuznia-12","banner",3,0,2],["tlo-kuznia-13","banner",4,0,3],["tlo-kuznia-14","banner",5,0,3],["tlo-kuznia-15","banner",6,0,3],["tlo-kuznia-16","banner",7,0,3],["tlo-kuznia-17","banner",8,0,4],["tlo-kuznia-18","banner",9,0,4],["tlo-kuznia-19","banner",10,0,4],["tlo-kuznia-20","banner",11,0,4],["tlo-kuznia-21","banner",12,0,5],["ramka-glebiny-9","frame",0,1,2],["ramka-glebiny-10","frame",1,1,2],["ramka-glebiny-11","frame",2,1,2],["ramka-glebiny-12","frame",3,1,2],["ramka-glebiny-13","frame",4,1,3],["ramka-glebiny-14","frame",5,1,3],["ramka-glebiny-15","frame",6,1,3],["ramka-glebiny-16","frame",7,1,3],["ramka-glebiny-17","frame",8,1,4],["ramka-glebiny-18","frame",9,1,4],["ramka-glebiny-19","frame",10,1,5],["nick-glebiny-9","name",0,1,2],["nick-glebiny-10","name",1,1,2],["nick-glebiny-11","name",2,1,2],["nick-glebiny-12","name",3,1,2],["nick-glebiny-13","name",4,1,3],["nick-glebiny-14","name",5,1,3],["nick-glebiny-15","name",6,1,3],["nick-glebiny-16","name",7,1,3],["nick-glebiny-17","name",8,1,4],["nick-glebiny-18","name",9,1,4],["nick-glebiny-19","name",10,1,4],["nick-glebiny-20","name",11,1,4],["nick-glebiny-21","name",12,1,4],["nick-glebiny-22","name",13,1,5],["tytul-glebiny-9","title",0,1,2],["tytul-glebiny-10","title",1,1,2],["tytul-glebiny-11","title",2,1,2],["tytul-glebiny-12","title",3,1,2],["tytul-glebiny-13","title",4,1,3],["tytul-glebiny-14","title",5,1,3],["tytul-glebiny-15","title",6,1,3],["tytul-glebiny-16","title",7,1,3],["tytul-glebiny-17","title",8,1,4],["tytul-glebiny-18","title",9,1,4],["tytul-glebiny-19","title",10,1,4],["tytul-glebiny-20","title",11,1,4],["tytul-glebiny-21","title",12,1,4],["tytul-glebiny-22","title",13,1,5],["tlo-glebiny-9","banner",0,1,2],["tlo-glebiny-10","banner",1,1,2],["tlo-glebiny-11","banner",2,1,2],["tlo-glebiny-12","banner",3,1,2],["tlo-glebiny-13","banner",4,1,3],["tlo-glebiny-14","banner",5,1,3],["tlo-glebiny-15","banner",6,1,3],["tlo-glebiny-16","banner",7,1,3],["tlo-glebiny-17","banner",8,1,4],["tlo-glebiny-18","banner",9,1,4],["tlo-glebiny-19","banner",10,1,4],["tlo-glebiny-20","banner",11,1,4],["tlo-glebiny-21","banner",12,1,5]];
for(const [id,kind,i,j,g] of expanded){
 const hue=(j?161:5)+[0,19,43,9,78,-16,188,319,67,24,101,216,130,300][i],tone='hsl('+hue+',90%,74%)',edge='hsl('+(hue+42)+',89%,61%)';
 if(kind==='frame'){
 const m='<path fill-rule="evenodd" d="'+crestPaths[j][i]+'"/>';
 const svg=paint('<g stroke="#0a1126" stroke-width="1.2" fill="url(#metal)" stroke-linejoin="round"><circle cx="60" cy="60" r="42" stroke="url(#metal)" stroke-width="5" fill="none"/><circle cx="60" cy="60" r="46" stroke="white" opacity=".8" fill="none" stroke-dasharray="'+(i+1)+' 5"/>'+m+'<g transform="translate(120 0) scale(-1 1)">'+m+'</g><path d="M47 100L60 94 73 100 60 113Z" fill="'+tone+'"/></g>',j);
 css+='.zf.zf-'+id+'::after{content:"";position:absolute;inset:-25%;z-index:4;--a:'+tone+';background:'+svg+' center/contain no-repeat;'+(g>=4?'animation:relicGlow 1.65s ease-in-out infinite alternate;':'')+'}';
 }else if(kind==='banner'){
 const motif='<path fill-rule="evenodd" d="'+landPaths[j][i]+'"/>';
 const back='<rect width="320" height="120" fill="url(#metal)"/><circle fill="'+tone+'" cx="'+(225+i%3*12)+'" cy="53" r="43"/><g fill="#1e193c" opacity=".44"><path d="'+(j?'M0 68Q60 46 123 67T320 66V120H0Z':'M0 81L90 32 118 72 163 42 204 90 320 33V120H0Z')+'"/></g><g fill="#0b1129"><g transform="translate(184 6)">'+motif+'</g>'+(i===0?'<g transform="translate(143 23) scale(.8)">'+motif+'</g>':'')+'<path d="M0 86Q60 106 155 94T320 94V120H0Z"/></g>';
 css+='.zb.zb-'+id+'{background:linear-gradient(90deg,#090b1de8,transparent 74%),'+paint(back,j,'0 0 320 120')+' center/100% 100% !important}';
 }else if(kind==='name')css+='.zn-'+id+'{color:'+tone+'!important;background:linear-gradient('+(95+i*2)+'deg,'+tone+','+edge+',#fff,'+tone+');background-size:200% 100%;background-clip:text;-webkit-text-fill-color:transparent;'+(g>=3?'animation:relicSweep '+(8-g)+'s linear infinite;':'')+'}';
 else css+='.zt.zt-'+id+'{background:linear-gradient(120deg,#13172c,hsl('+hue+',45%,25%));color:'+tone+';border:1px solid '+edge+';'+(g>=4?'box-shadow:0 0 9px '+tone+';':'')+'}';
}
const sheet=document.createElement('style');sheet.textContent=css;document.head.append(sheet);window.relicSeal=seal;
})();