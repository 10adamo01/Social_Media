(()=>{'use strict';
if(window.obsstudio||(self!==top&&!(()=>{try{return parent===top&&/^\/zawlox-pets(-nowa)?\.html$/.test(parent.location.pathname)&&frameElement?.id==='storeFrame'}catch{return false}})())||new URLSearchParams(location.search).has('obs'))return;
// sklep otwarty w grze: linki do ekwipunku pupila przełączają okno gry zamiast ładować grę w ramce
if(self!==top)document.addEventListener('click',e=>{const a=e.target.closest?.('a[href*="#sprzet"]');if(!a)return;e.preventDefault();parent.postMessage({typ:'zp-ekwipunek',n:a.dataset.gear?Number(a.dataset.gear):-1},location.origin)});
const W=window.ZawloxWyglad;
if(!W)return;
const series = [
 ['frame','Ramki','Orbita|Rysa|Szron|Miedź|Puls|Błękitna fala|Wolt|Kwarc|Jadowity cierń|Rozbłysk|Korona zorzy|Wir plazmy|Czerwony olbrzym|Serce burzy|Pierścień zaćmienia'],
 ['name','Kolory nicku','Szałwia|Srebro|Bursztyn|Lilia|Lodowiec|Arbuz|Miętowy neon|Słoneczny pył|Ultrafiolet|Syrena|Polarna noc|Smoczy oddech|Zorza borealna|Płynne złoto|Widmo supernowej'],
 ['title','Tytuły','Nocna zmiana|Pierwszy na czacie|Pilot ekipy|Fan dogrywki|Mistrz skrótów|Cień lobby|Łowca klipów|Król powrotów|Strateg chaosu|Pogromca bossów|Władca pikseli|Strażnik portalu|Legenda transmisji|Architekt czasu|Imperator gwiazd'],
 ['banner','Tła profilu','Mglisty świt|Srebrne wydmy|Bursztynowa zatoka|Lawendowe szczyty|Lodowy fiord|Karmazynowe miasto|Jadeitowa dolina|Pustynny księżyc|Cybermetropolia|Rafa o zmroku|Polarna stacja|Krater ognia|Wrota galaktyki|Złota cytadela|Ostatnia supernowa']
];
const grades=['Podstawowy','Niepospolity','Rzadki','Epicki','Legendarny','Mityczny'];
const inks=['#bdc9db','#63bdff','#ab91ff','#f87cda','#ff6968','#ffd465'];
const odds=[50,26,14,7,2.5,0.5], costs=[60,110,220,440,900,1800];
const tier=[0,0,0,0,1,1,1,1,2,2,2,3,3,4,5];
const palette=['94e1bf 337567','e3eeff 677b99','ffc15a f57930','e2acff 966bff','75dfff 355cfe','ff858c fc287f','55ffd6 19a69f','ffdd80 e84f23','b796ff 6c38fc','42f4fe f456be','85aaff 41efbd','ffac54 ff234e','62fff2 9254fa','ffdf77 ff801e','ff96fc 5ef4ff'];
const icons=Array.from('☾✦⚑♧⌁◈◉♚⚔✪♜◬♛⌛✵');
const all=series.flatMap(([kind,label,names],k)=>names.split('|').map((name,i)=>{
 const [a,b]=palette[i].split(' '),g=tier[i];
 return {id:['ramka','nick','tytul','tlo'][k]+'-nova-'+(i+1),kind,label,name,i,g,a:'#'+a,b:'#'+b,price:costs[g],icon:icons[i]};
}));
const relics=[{"id":"ramka-kuznia-1","kind":"frame","label":"Ramki","name":"Wrota bastionu","g":2,"key":"kuznia","title":"Smocza Kuźnia","price":240},{"id":"ramka-kuznia-2","kind":"frame","label":"Ramki","name":"Kuźnia króla","g":3,"key":"kuznia","title":"Smocza Kuźnia","price":400},{"id":"ramka-kuznia-3","kind":"frame","label":"Ramki","name":"Skrzydła feniksa","g":4,"key":"kuznia","title":"Smocza Kuźnia","price":700},{"id":"ramka-kuznia-4","kind":"frame","label":"Ramki","name":"Smocze rogi","g":5,"key":"kuznia","title":"Smocza Kuźnia","price":1400},{"id":"nick-kuznia-5","kind":"name","label":"Kolory nicku","name":"Rozżarzone złoto","g":2,"key":"kuznia","title":"Smocza Kuźnia","price":240},{"id":"tytul-kuznia-6","kind":"title","label":"Tytuły","name":"Władca Kuźni","g":3,"key":"kuznia","title":"Smocza Kuźnia","price":400},{"id":"tlo-kuznia-7","kind":"banner","label":"Tła profilu","name":"Czarna twierdza","g":3,"key":"kuznia","title":"Smocza Kuźnia","price":400},{"id":"tlo-kuznia-8","kind":"banner","label":"Tła profilu","name":"Dolina lawy","g":4,"key":"kuznia","title":"Smocza Kuźnia","price":700},{"id":"ramka-glebiny-1","kind":"frame","label":"Ramki","name":"Kompas kapitana","g":2,"key":"glebiny","title":"Głębiny","price":520},{"id":"ramka-glebiny-2","kind":"frame","label":"Ramki","name":"Rafa koralowa","g":3,"key":"glebiny","title":"Głębiny","price":840},{"id":"ramka-glebiny-3","kind":"frame","label":"Ramki","name":"Szczęki rekina","g":4,"key":"glebiny","title":"Głębiny","price":1500},{"id":"ramka-glebiny-4","kind":"frame","label":"Ramki","name":"Kraken","g":5,"key":"glebiny","title":"Głębiny","price":3000},{"id":"nick-glebiny-5","kind":"name","label":"Kolory nicku","name":"Bioluminescencja","g":2,"key":"glebiny","title":"Głębiny","price":520},{"id":"tytul-glebiny-6","kind":"title","label":"Tytuły","name":"Admirał Otchłani","g":3,"key":"glebiny","title":"Głębiny","price":840},{"id":"tlo-glebiny-7","kind":"banner","label":"Tła profilu","name":"Zatopiona świątynia","g":3,"key":"glebiny","title":"Głębiny","price":840},{"id":"tlo-glebiny-8","kind":"banner","label":"Tła profilu","name":"Ławica mant","g":4,"key":"glebiny","title":"Głębiny","price":1500}];
relics.push(...[{"id":"ramka-kuznia-9","kind":"frame","label":"Ramki","name":"Żelazne nity","g":2,"key":"kuznia","title":"Smocza Kuźnia","price":240,"i":0,"j":0},{"id":"ramka-kuznia-10","kind":"frame","label":"Ramki","name":"Tarcze straży","g":2,"key":"kuznia","title":"Smocza Kuźnia","price":240,"i":1,"j":0},{"id":"ramka-kuznia-11","kind":"frame","label":"Ramki","name":"Płomienne ostrza","g":2,"key":"kuznia","title":"Smocza Kuźnia","price":240,"i":2,"j":0},{"id":"ramka-kuznia-12","kind":"frame","label":"Ramki","name":"Łańcuch tytana","g":2,"key":"kuznia","title":"Smocza Kuźnia","price":240,"i":3,"j":0},{"id":"ramka-kuznia-13","kind":"frame","label":"Ramki","name":"Hełm rycerza","g":3,"key":"kuznia","title":"Smocza Kuźnia","price":400,"i":4,"j":0},{"id":"ramka-kuznia-14","kind":"frame","label":"Ramki","name":"Kolce bazaltu","g":3,"key":"kuznia","title":"Smocza Kuźnia","price":400,"i":5,"j":0},{"id":"ramka-kuznia-15","kind":"frame","label":"Ramki","name":"Runiczne młoty","g":3,"key":"kuznia","title":"Smocza Kuźnia","price":400,"i":6,"j":0},{"id":"ramka-kuznia-16","kind":"frame","label":"Ramki","name":"Korona popiołu","g":3,"key":"kuznia","title":"Smocza Kuźnia","price":400,"i":7,"j":0},{"id":"ramka-kuznia-17","kind":"frame","label":"Ramki","name":"Topory berserka","g":4,"key":"kuznia","title":"Smocza Kuźnia","price":700,"i":8,"j":0},{"id":"ramka-kuznia-18","kind":"frame","label":"Ramki","name":"Skrzydła wiwerny","g":4,"key":"kuznia","title":"Smocza Kuźnia","price":700,"i":9,"j":0},{"id":"ramka-kuznia-19","kind":"frame","label":"Ramki","name":"Paszcza smoka","g":5,"key":"kuznia","title":"Smocza Kuźnia","price":1400,"i":10,"j":0},{"id":"nick-kuznia-9","kind":"name","label":"Kolory nicku","name":"Stal damasceńska","g":2,"key":"kuznia","title":"Smocza Kuźnia","price":240,"i":0,"j":0},{"id":"nick-kuznia-10","kind":"name","label":"Kolory nicku","name":"Miedziany żar","g":2,"key":"kuznia","title":"Smocza Kuźnia","price":240,"i":1,"j":0},{"id":"nick-kuznia-11","kind":"name","label":"Kolory nicku","name":"Zielony spiż","g":2,"key":"kuznia","title":"Smocza Kuźnia","price":240,"i":2,"j":0},{"id":"nick-kuznia-12","kind":"name","label":"Kolory nicku","name":"Gorący bursztyn","g":2,"key":"kuznia","title":"Smocza Kuźnia","price":240,"i":3,"j":0},{"id":"nick-kuznia-13","kind":"name","label":"Kolory nicku","name":"Dym kadzidła","g":3,"key":"kuznia","title":"Smocza Kuźnia","price":400,"i":4,"j":0},{"id":"nick-kuznia-14","kind":"name","label":"Kolory nicku","name":"Krew rubinu","g":3,"key":"kuznia","title":"Smocza Kuźnia","price":400,"i":5,"j":0},{"id":"nick-kuznia-15","kind":"name","label":"Kolory nicku","name":"Niebieski płomień","g":3,"key":"kuznia","title":"Smocza Kuźnia","price":400,"i":6,"j":0},{"id":"nick-kuznia-16","kind":"name","label":"Kolory nicku","name":"Różowe złoto","g":3,"key":"kuznia","title":"Smocza Kuźnia","price":400,"i":7,"j":0},{"id":"nick-kuznia-17","kind":"name","label":"Kolory nicku","name":"Obsydian","g":4,"key":"kuznia","title":"Smocza Kuźnia","price":700,"i":8,"j":0},{"id":"nick-kuznia-18","kind":"name","label":"Kolory nicku","name":"Słoneczny metal","g":4,"key":"kuznia","title":"Smocza Kuźnia","price":700,"i":9,"j":0},{"id":"nick-kuznia-19","kind":"name","label":"Kolory nicku","name":"Serce wulkanu","g":4,"key":"kuznia","title":"Smocza Kuźnia","price":700,"i":10,"j":0},{"id":"nick-kuznia-20","kind":"name","label":"Kolory nicku","name":"Płomień feniksa","g":4,"key":"kuznia","title":"Smocza Kuźnia","price":700,"i":11,"j":0},{"id":"nick-kuznia-21","kind":"name","label":"Kolory nicku","name":"Smocza magia","g":4,"key":"kuznia","title":"Smocza Kuźnia","price":700,"i":12,"j":0},{"id":"nick-kuznia-22","kind":"name","label":"Kolory nicku","name":"Wieczny ogień","g":5,"key":"kuznia","title":"Smocza Kuźnia","price":1400,"i":13,"j":0},{"id":"tytul-kuznia-9","kind":"title","label":"Tytuły","name":"Giermek","g":2,"key":"kuznia","title":"Smocza Kuźnia","price":240,"i":0,"j":0},{"id":"tytul-kuznia-10","kind":"title","label":"Tytuły","name":"Płatnerz","g":2,"key":"kuznia","title":"Smocza Kuźnia","price":240,"i":1,"j":0},{"id":"tytul-kuznia-11","kind":"title","label":"Tytuły","name":"Strażnik bramy","g":2,"key":"kuznia","title":"Smocza Kuźnia","price":240,"i":2,"j":0},{"id":"tytul-kuznia-12","kind":"title","label":"Tytuły","name":"Tropiciel smoków","g":2,"key":"kuznia","title":"Smocza Kuźnia","price":240,"i":3,"j":0},{"id":"tytul-kuznia-13","kind":"title","label":"Tytuły","name":"Zaklinacz stali","g":3,"key":"kuznia","title":"Smocza Kuźnia","price":400,"i":4,"j":0},{"id":"tytul-kuznia-14","kind":"title","label":"Tytuły","name":"Kowal run","g":3,"key":"kuznia","title":"Smocza Kuźnia","price":400,"i":5,"j":0},{"id":"tytul-kuznia-15","kind":"title","label":"Tytuły","name":"Rycerz popiołu","g":3,"key":"kuznia","title":"Smocza Kuźnia","price":400,"i":6,"j":0},{"id":"tytul-kuznia-16","kind":"title","label":"Tytuły","name":"Herold świtu","g":3,"key":"kuznia","title":"Smocza Kuźnia","price":400,"i":7,"j":0},{"id":"tytul-kuznia-17","kind":"title","label":"Tytuły","name":"Mistrz ostrza","g":4,"key":"kuznia","title":"Smocza Kuźnia","price":700,"i":8,"j":0},{"id":"tytul-kuznia-18","kind":"title","label":"Tytuły","name":"Dowódca legionu","g":4,"key":"kuznia","title":"Smocza Kuźnia","price":700,"i":9,"j":0},{"id":"tytul-kuznia-19","kind":"title","label":"Tytuły","name":"Pogromca wiwern","g":4,"key":"kuznia","title":"Smocza Kuźnia","price":700,"i":10,"j":0},{"id":"tytul-kuznia-20","kind":"title","label":"Tytuły","name":"Książę żaru","g":4,"key":"kuznia","title":"Smocza Kuźnia","price":700,"i":11,"j":0},{"id":"tytul-kuznia-21","kind":"title","label":"Tytuły","name":"Władca lawy","g":4,"key":"kuznia","title":"Smocza Kuźnia","price":700,"i":12,"j":0},{"id":"tytul-kuznia-22","kind":"title","label":"Tytuły","name":"Ostatni smok","g":5,"key":"kuznia","title":"Smocza Kuźnia","price":1400,"i":13,"j":0},{"id":"tlo-kuznia-9","kind":"banner","label":"Tła profilu","name":"Palisada","g":2,"key":"kuznia","title":"Smocza Kuźnia","price":240,"i":0,"j":0},{"id":"tlo-kuznia-10","kind":"banner","label":"Tła profilu","name":"Most nad przepaścią","g":2,"key":"kuznia","title":"Smocza Kuźnia","price":240,"i":1,"j":0},{"id":"tlo-kuznia-11","kind":"banner","label":"Tła profilu","name":"Obóz straży","g":2,"key":"kuznia","title":"Smocza Kuźnia","price":240,"i":2,"j":0},{"id":"tlo-kuznia-12","kind":"banner","label":"Tła profilu","name":"Kamienny krąg","g":2,"key":"kuznia","title":"Smocza Kuźnia","price":240,"i":3,"j":0},{"id":"tlo-kuznia-13","kind":"banner","label":"Tła profilu","name":"Szczyty bazaltu","g":3,"key":"kuznia","title":"Smocza Kuźnia","price":400,"i":4,"j":0},{"id":"tlo-kuznia-14","kind":"banner","label":"Tła profilu","name":"Hala kowali","g":3,"key":"kuznia","title":"Smocza Kuźnia","price":400,"i":5,"j":0},{"id":"tlo-kuznia-15","kind":"banner","label":"Tła profilu","name":"Ołtarz miecza","g":3,"key":"kuznia","title":"Smocza Kuźnia","price":400,"i":6,"j":0},{"id":"tlo-kuznia-16","kind":"banner","label":"Tła profilu","name":"Wieże graniczne","g":3,"key":"kuznia","title":"Smocza Kuźnia","price":400,"i":7,"j":0},{"id":"tlo-kuznia-17","kind":"banner","label":"Tła profilu","name":"Smocze jajo","g":4,"key":"kuznia","title":"Smocza Kuźnia","price":700,"i":8,"j":0},{"id":"tlo-kuznia-18","kind":"banner","label":"Tła profilu","name":"Las po pożarze","g":4,"key":"kuznia","title":"Smocza Kuźnia","price":700,"i":9,"j":0},{"id":"tlo-kuznia-19","kind":"banner","label":"Tła profilu","name":"Korona słońca","g":4,"key":"kuznia","title":"Smocza Kuźnia","price":700,"i":10,"j":0},{"id":"tlo-kuznia-20","kind":"banner","label":"Tła profilu","name":"Lot wiwerny","g":4,"key":"kuznia","title":"Smocza Kuźnia","price":700,"i":11,"j":0},{"id":"tlo-kuznia-21","kind":"banner","label":"Tła profilu","name":"Przebudzenie smoka","g":5,"key":"kuznia","title":"Smocza Kuźnia","price":1400,"i":12,"j":0},{"id":"ramka-glebiny-9","kind":"frame","label":"Ramki","name":"Kotwice","g":2,"key":"glebiny","title":"Głębiny","price":520,"i":0,"j":1},{"id":"ramka-glebiny-10","kind":"frame","label":"Ramki","name":"Muszle perłowe","g":2,"key":"glebiny","title":"Głębiny","price":520,"i":1,"j":1},{"id":"ramka-glebiny-11","kind":"frame","label":"Ramki","name":"Płetwy","g":2,"key":"glebiny","title":"Głębiny","price":520,"i":2,"j":1},{"id":"ramka-glebiny-12","kind":"frame","label":"Ramki","name":"Łańcuch okrętowy","g":2,"key":"glebiny","title":"Głębiny","price":520,"i":3,"j":1},{"id":"ramka-glebiny-13","kind":"frame","label":"Ramki","name":"Meduzy","g":3,"key":"glebiny","title":"Głębiny","price":840,"i":4,"j":1},{"id":"ramka-glebiny-14","kind":"frame","label":"Ramki","name":"Rozgwiazdy","g":3,"key":"glebiny","title":"Głębiny","price":840,"i":5,"j":1},{"id":"ramka-glebiny-15","kind":"frame","label":"Ramki","name":"Trójzęby","g":3,"key":"glebiny","title":"Głębiny","price":840,"i":6,"j":1},{"id":"ramka-glebiny-16","kind":"frame","label":"Ramki","name":"Korona Neptuna","g":3,"key":"glebiny","title":"Głębiny","price":840,"i":7,"j":1},{"id":"ramka-glebiny-17","kind":"frame","label":"Ramki","name":"Koniki morskie","g":4,"key":"glebiny","title":"Głębiny","price":1500,"i":8,"j":1},{"id":"ramka-glebiny-18","kind":"frame","label":"Ramki","name":"Ogon syreny","g":4,"key":"glebiny","title":"Głębiny","price":1500,"i":9,"j":1},{"id":"ramka-glebiny-19","kind":"frame","label":"Ramki","name":"Kły lewiatana","g":5,"key":"glebiny","title":"Głębiny","price":3000,"i":10,"j":1},{"id":"nick-glebiny-9","kind":"name","label":"Kolory nicku","name":"Morska piana","g":2,"key":"glebiny","title":"Głębiny","price":520,"i":0,"j":1},{"id":"nick-glebiny-10","kind":"name","label":"Kolory nicku","name":"Laguna","g":2,"key":"glebiny","title":"Głębiny","price":520,"i":1,"j":1},{"id":"nick-glebiny-11","kind":"name","label":"Kolory nicku","name":"Mokra perła","g":2,"key":"glebiny","title":"Głębiny","price":520,"i":2,"j":1},{"id":"nick-glebiny-12","kind":"name","label":"Kolory nicku","name":"Koralowiec","g":2,"key":"glebiny","title":"Głębiny","price":520,"i":3,"j":1},{"id":"nick-glebiny-13","kind":"name","label":"Kolory nicku","name":"Zielony plankton","g":3,"key":"glebiny","title":"Głębiny","price":840,"i":4,"j":1},{"id":"nick-glebiny-14","kind":"name","label":"Kolory nicku","name":"Błękit lodowca","g":3,"key":"glebiny","title":"Głębiny","price":840,"i":5,"j":1},{"id":"nick-glebiny-15","kind":"name","label":"Kolory nicku","name":"Atrament","g":3,"key":"glebiny","title":"Głębiny","price":840,"i":6,"j":1},{"id":"nick-glebiny-16","kind":"name","label":"Kolory nicku","name":"Złoty piasek","g":3,"key":"glebiny","title":"Głębiny","price":840,"i":7,"j":1},{"id":"nick-glebiny-17","kind":"name","label":"Kolory nicku","name":"Liliowa meduza","g":4,"key":"glebiny","title":"Głębiny","price":1500,"i":8,"j":1},{"id":"nick-glebiny-18","kind":"name","label":"Kolory nicku","name":"Ocean nocą","g":4,"key":"glebiny","title":"Głębiny","price":1500,"i":9,"j":1},{"id":"nick-glebiny-19","kind":"name","label":"Kolory nicku","name":"Iskry rafy","g":4,"key":"glebiny","title":"Głębiny","price":1500,"i":10,"j":1},{"id":"nick-glebiny-20","kind":"name","label":"Kolory nicku","name":"Zorza nad wodą","g":4,"key":"glebiny","title":"Głębiny","price":1500,"i":11,"j":1},{"id":"nick-glebiny-21","kind":"name","label":"Kolory nicku","name":"Prąd głębinowy","g":4,"key":"glebiny","title":"Głębiny","price":1500,"i":12,"j":1},{"id":"nick-glebiny-22","kind":"name","label":"Kolory nicku","name":"Serce oceanu","g":5,"key":"glebiny","title":"Głębiny","price":3000,"i":13,"j":1},{"id":"tytul-glebiny-9","kind":"title","label":"Tytuły","name":"Majtek","g":2,"key":"glebiny","title":"Głębiny","price":520,"i":0,"j":1},{"id":"tytul-glebiny-10","kind":"title","label":"Tytuły","name":"Nawigator","g":2,"key":"glebiny","title":"Głębiny","price":520,"i":1,"j":1},{"id":"tytul-glebiny-11","kind":"title","label":"Tytuły","name":"Poławiacz pereł","g":2,"key":"glebiny","title":"Głębiny","price":520,"i":2,"j":1},{"id":"tytul-glebiny-12","kind":"title","label":"Tytuły","name":"Strażnik rafy","g":2,"key":"glebiny","title":"Głębiny","price":520,"i":3,"j":1},{"id":"tytul-glebiny-13","kind":"title","label":"Tytuły","name":"Nurek wrakowy","g":3,"key":"glebiny","title":"Głębiny","price":840,"i":4,"j":1},{"id":"tytul-glebiny-14","kind":"title","label":"Tytuły","name":"Korsarz","g":3,"key":"glebiny","title":"Głębiny","price":840,"i":5,"j":1},{"id":"tytul-glebiny-15","kind":"title","label":"Tytuły","name":"Kartograf mórz","g":3,"key":"glebiny","title":"Głębiny","price":840,"i":6,"j":1},{"id":"tytul-glebiny-16","kind":"title","label":"Tytuły","name":"Kapitan sztormu","g":3,"key":"glebiny","title":"Głębiny","price":840,"i":7,"j":1},{"id":"tytul-glebiny-17","kind":"title","label":"Tytuły","name":"Władca fal","g":4,"key":"glebiny","title":"Głębiny","price":1500,"i":8,"j":1},{"id":"tytul-glebiny-18","kind":"title","label":"Tytuły","name":"Łowca krakenów","g":4,"key":"glebiny","title":"Głębiny","price":1500,"i":9,"j":1},{"id":"tytul-glebiny-19","kind":"title","label":"Tytuły","name":"Głos syren","g":4,"key":"glebiny","title":"Głębiny","price":1500,"i":10,"j":1},{"id":"tytul-glebiny-20","kind":"title","label":"Tytuły","name":"Król przypływu","g":4,"key":"glebiny","title":"Głębiny","price":1500,"i":11,"j":1},{"id":"tytul-glebiny-21","kind":"title","label":"Tytuły","name":"Strażnik Atlantydy","g":4,"key":"glebiny","title":"Głębiny","price":1500,"i":12,"j":1},{"id":"tytul-glebiny-22","kind":"title","label":"Tytuły","name":"Lewiatan","g":5,"key":"glebiny","title":"Głębiny","price":3000,"i":13,"j":1},{"id":"tlo-glebiny-9","kind":"banner","label":"Tła profilu","name":"Bojki na fali","g":2,"key":"glebiny","title":"Głębiny","price":520,"i":0,"j":1},{"id":"tlo-glebiny-10","kind":"banner","label":"Tła profilu","name":"Latarnia na klifie","g":2,"key":"glebiny","title":"Głębiny","price":520,"i":1,"j":1},{"id":"tlo-glebiny-11","kind":"banner","label":"Tła profilu","name":"Żagiel na horyzoncie","g":2,"key":"glebiny","title":"Głębiny","price":520,"i":2,"j":1},{"id":"tlo-glebiny-12","kind":"banner","label":"Tła profilu","name":"Ogród koralowy","g":2,"key":"glebiny","title":"Głębiny","price":520,"i":3,"j":1},{"id":"tlo-glebiny-13","kind":"banner","label":"Tła profilu","name":"Grota pereł","g":3,"key":"glebiny","title":"Głębiny","price":840,"i":4,"j":1},{"id":"tlo-glebiny-14","kind":"banner","label":"Tła profilu","name":"Wrak galeonu","g":3,"key":"glebiny","title":"Głębiny","price":840,"i":5,"j":1},{"id":"tlo-glebiny-15","kind":"banner","label":"Tła profilu","name":"Wędrówka meduz","g":3,"key":"glebiny","title":"Głębiny","price":840,"i":6,"j":1},{"id":"tlo-glebiny-16","kind":"banner","label":"Tła profilu","name":"Rafa rekinów","g":3,"key":"glebiny","title":"Głębiny","price":840,"i":7,"j":1},{"id":"tlo-glebiny-17","kind":"banner","label":"Tła profilu","name":"Miasto pod falami","g":4,"key":"glebiny","title":"Głębiny","price":1500,"i":8,"j":1},{"id":"tlo-glebiny-18","kind":"banner","label":"Tła profilu","name":"Wielorybi ogon","g":4,"key":"glebiny","title":"Głębiny","price":1500,"i":9,"j":1},{"id":"tlo-glebiny-19","kind":"banner","label":"Tła profilu","name":"Tron Neptuna","g":4,"key":"glebiny","title":"Głębiny","price":1500,"i":10,"j":1},{"id":"tlo-glebiny-20","kind":"banner","label":"Tła profilu","name":"Oko sztormu","g":4,"key":"glebiny","title":"Głębiny","price":1500,"i":11,"j":1},{"id":"tlo-glebiny-21","kind":"banner","label":"Tła profilu","name":"Powrót krakena","g":5,"key":"glebiny","title":"Głębiny","price":3000,"i":12,"j":1}]);
const byId=new Map(all.concat(relics).map(x=>[x.id,x]));
const style=document.createElement('style');
style.textContent=all.map(({id,a,b,g,kind,i})=>{
 const grad='linear-gradient(115deg,'+a+','+b+','+(g>=3?'#fff':a)+','+a+')';
 const anim=g>=3?'background-size:230% 100%!important;animation:nvFlow '+(8-g)+'s ease-in-out infinite alternate;':'';
 if(kind==='name')return '.zn-'+id+'{color:'+a+'!important;background:'+grad+';background-clip:text;-webkit-background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 1px 2px #10101b);'+anim+'}';
 if(kind==='frame')return '.zf-'+id+'::before{background:repeating-conic-gradient(from '+i*19+'deg,'+a+' 0deg,'+b+' '+(i+5)+'deg,'+(g>1?'white':a)+' '+(i+9)+'deg,transparent '+(i+10)+'deg '+(i+12)+'deg);'+(g>=3?'animation:nvSpin '+(10-g)+'s linear infinite;':'')+'}.zf-'+id+'{--zf-w:'+(3+Math.floor(g/2))+'px;filter:drop-shadow(0 0 '+(g+1)+'px '+a+'80)}';
 if(kind==='title')return '.zt.zt-'+id+'{color:'+a+';background:linear-gradient(115deg,#101428,'+b+'55 40%,#101428 55%) #101428;box-shadow:inset 0 -2px '+a+';'+anim+'}';
 const city=[5,8,10,13].includes(i);
 let shapes=Array.from({length:42},(_,j)=>'<circle cx="'+((j*91+i*23)%600)+'" cy="'+(j*j*17%126)+'" r="'+(j%3*.45+.45)+'" fill="white" opacity=".6"/>').join('');
 shapes+='<circle cx="'+(400+i*9)+'" cy="78" r="'+(30+g*6)+'" fill="'+a+'"/>';
 if(g>=3)shapes+='<ellipse cx="'+(400+i*9)+'" cy="78" rx="98" ry="15" fill="none" stroke="white" stroke-width="3" transform="rotate(-22 '+(400+i*9)+' 78)"/>';
 for(let k=0;k<2;k++)for(let j=0;j<20;j++){
 const x=j*34-40,y=90+(i*19+j*j*7+j*11)%56+k*38;
 shapes+=city?'<rect x="'+x+'" y="'+y+'" width="35" height="160" fill="'+(k?'#091024':'#24203c')+'"/><path d="M'+(x+5)+' '+(y+7)+'h20" stroke="'+a+'" stroke-dasharray="3 4" stroke-width="3"/>':'<path d="M'+(x-60)+' 230 L'+x+' '+y+' l100 160Z" fill="'+(k?'#0c1026':'#322850')+'"/>';
 }
 const src=encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 200" preserveAspectRatio="xMaxYMid slice">'+shapes+'</svg>');
 return '.zb.zb-'+id+'::after{background:linear-gradient(90deg,#090e1bf5,transparent 95%),url("data:image/svg+xml,'+src+'") center/cover,linear-gradient(170deg,#090b26,'+b+');'+(g>=3?'animation:nvSky 9s ease-in-out infinite alternate;':'')+'}.zb.zb-'+id+'{color:white}';
}).join('\n')+`
@keyframes nvSky{from{filter:brightness(.85);background-position:0%,75%,0%}to{filter:brightness(1.25) hue-rotate(26deg);background-position:0%,100%,0%}}
@keyframes nvSpin{to{transform:rotate(360deg)}}@keyframes nvFlow{to{background-position:100% 50%}}
.nv{--lineN:#ffffff21;color:#f7f6ff;background:radial-gradient(ellipse at 18% 0%,#302657,transparent 55%),#10121f;border:1px solid #494260;border-radius:22px;padding:clamp(15px,3vw,30px);margin:18px 0;overflow:hidden;font:500 14px/1.5 Inter,system-ui,sans-serif}
.nv *{box-sizing:border-box}.nv h2{color:white;font:900 clamp(32px,5vw,56px)/1 'Barlow Condensed',sans-serif;letter-spacing:-.02em;margin:8px 0 12px;text-transform:uppercase}.nv p{margin:6px 0 12px;color:#cdcce3}.nv small,.nv-grade{font:800 11px/1.4 Inter,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--ink,#bcabff)}
.nv button,.nv a.nv-link{border:1px solid #ffffff36;border-radius:12px;padding:10px 15px;min-height:44px;background:#ffffff0b;font:700 13px Inter,sans-serif;color:white;cursor:pointer;text-decoration:none}
.nv button:hover,.nv button[aria-pressed=true]{background:#ffffff24}.nv button.nv-buy,.nv a.nv-link{background:#cbbaff;color:#17112c}.nv button:disabled{opacity:.55;cursor:default}
.nv-flex{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.nv-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr));gap:10px;margin-top:12px}
.nv-cell{display:grid;align-content:center;justify-items:center;gap:7px;min-height:145px;background:linear-gradient(0deg,color-mix(in srgb,var(--ink) 15%,#131526),#161827);border-radius:13px;border-bottom:3px solid var(--ink);padding:10px;text-align:center;min-width:0;font-size:13px}
.nv-art{display:grid;place-items:center;min-height:66px;width:100%;font-size:20px;font-weight:900}.nv-art .zt{font-size:10px;white-space:normal}.nv-art .zb{display:block;width:100%;height:66px;border-radius:9px;overflow:hidden}.nv-av{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:#27283c;color:#fff}
.nv-top{display:grid;grid-template-columns:minmax(200px,36%) 1fr;align-items:center;gap:20px}
.nv-box{width:100%;max-width:320px;justify-self:center;overflow:visible;filter:drop-shadow(0 9px 22px #9169ff55)}
.nv-roll{position:relative;overflow:hidden;mask-image:linear-gradient(90deg,transparent,black 10% 90%,transparent);margin:16px -12px}
.nv-roll:after{content:'';position:absolute;left:50%;top:0;width:3px;height:100%;background:#ffe5a0;box-shadow:0 0 12px #fb9}
.nv-strip{display:flex;width:max-content;gap:8px;padding:8px 0}.nv-strip .nv-cell{width:160px}.nv summary{cursor:pointer;font-weight:700;padding:14px 0}.nv progress{display:block;width:100%;accent-color:#bca2ff;height:12px;margin:6px 0}
.nv-grade{display:block;padding:6px 12px;text-align:center}.nv .nv-result{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:14px;margin:14px 0}.nv-result .nv-cell{width:min(230px,100%)}
.nv-running .nv-lid{animation:nvLift .65s ease forwards}.nv-running .nv-ray{animation:nvLight .7s ease forwards}
@keyframes nvLift{to{transform:translateY(-29px) rotate(-5deg);transform-origin:center}}@keyframes nvLight{to{opacity:1}}
@media(max-width:640px){.nv-top{grid-template-columns:1fr;gap:0}.nv-box{max-width:190px}.nv-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.nv-cell{padding:7px;font-size:12px}.nv-art{font-size:16px}.nv button{padding:9px 11px}}
@media(prefers-reduced-motion:reduce){[class*="-nova-"],[class*="-nova-"]::before,[class*="-nova-"]::after,.nv *{animation:none!important}}
`;
document.head.append(style);
function element(tag,cls,txt){let e=document.createElement(tag);e.className=cls||'';if(txt!=null)e.textContent=txt;return e}
function button(txt,fn,cls){let b=element('button',cls,txt);b.type='button';b.onclick=fn;return b}

function cell(x,nick='Zawlox'){
 const c=element('div','nv-cell'),art=element('div','nv-art');
 c.style.setProperty('--ink',inks[x.g]);
 if(x.n!=null&&x.id.startsWith('gear:')){c.style.setProperty('--ink',window.petLoot.inks[x.g]);art.append(window.petLoot.icon(x.n))}
 if(x.kind==='frame')art.append(W.frame(element('span','nv-av',Array.from(nick)[0]||'Z'),x.id));
 if(x.kind==='name')art.append(W.color(element('span','',Array.from(nick).slice(0,10).join('')),x.id));
 if(x.kind==='title')art.append(W.title(x.id));
 if(x.kind==='banner')art.append(W.banner(element('span'),x.id));
 c.append(art,element('strong','',x.name),element('small','',grades[x.g]));return c;
}

let audio,muted=false;
try{muted=localStorage.getItem('nova-muted')==='1'}catch{}
function unlock(){
 if(muted)return;
 try{audio??=new (window.AudioContext||window.webkitAudioContext)();audio.resume().catch(()=>{})}catch{}
}
function tone(hz,end,len,vol,delay=0){
 if(!audio||muted||document.hidden)return;
 try{
 const at=audio.currentTime+delay,o=audio.createOscillator(),g=audio.createGain();
 o.type='sine';o.frequency.setValueAtTime(hz,at);o.frequency.exponentialRampToValueAtTime(end,at+len);
 g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(vol,at+.004);g.gain.exponentialRampToValueAtTime(.0001,at+len);
 o.connect(g).connect(audio.destination);o.start(at);o.stop(at+len+.01)
 }catch{}
}
function reveal(grade){
 [392,494,587,784,988,1175].slice(0,grade>=4?6:grade>=2?4:3).forEach((n,i)=>tone(n,n,.52,.064,i*.077))
}
function soundSwitch(){
 const b=button('',()=>{muted=!muted;try{localStorage.setItem('nova-muted',muted?'1':'0')}catch{}label();unlock();tone(587,587,.19,.05)});
 function label(){b.textContent='Dźwięk skrzynek: '+(muted?'wył.':'wł.');b.setAttribute('aria-pressed',String(!muted))}
 label();return b
}
function clicks(anim,end,center){
 let last=Math.floor((center+4)/168);
 function frame(){
 if(anim.playState!=='running')return;
 const pos=Math.floor((center+4+Math.abs(end)*(anim.effect.getComputedTiming().progress||0))/168);
 if(pos!==last){last=pos;tone(1050,320,.047,.046)}
 requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
}
style.textContent+=`
.nv-shelf{margin:22px 0;container-type:inline-size}
.nv-tools{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px}
.nv-tools strong{font:800 24px 'Barlow Condensed',sans-serif;text-transform:uppercase}
.nv-tools button{border:1px solid #8886;border-radius:12px;padding:12px;background:#8881;color:inherit;cursor:pointer;font-weight:700}
.nv-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-items:start;gap:16px}
.nv-cards .nv{position:relative;margin:0;padding:20px;text-align:center;background:radial-gradient(ellipse 96% 320px at 50% 0,color-mix(in srgb,var(--tone) 26%,#101220),transparent),#101220;border-color:color-mix(in srgb,var(--tone) 40%,#202231)}
.nv-price{position:absolute;top:14px;right:14px;padding:5px 12px;border-radius:16px;background:#0e1020;color:var(--tone);font-weight:850}
.nv-cards .nv-top{grid-template-columns:minmax(0,1fr);gap:0;padding-top:16px}
.nv-cards .nv-box{max-width:230px;filter:drop-shadow(0 10px 24px color-mix(in srgb,var(--tone) 30%,transparent))}
.nv-cards h2{font-size:clamp(26px,3cqw,38px)}
.nv-cards .nv-top small{color:var(--tone)}
.nv-cards .nv-top p:not(.nv-info){min-height:4.5em;margin-inline:auto;max-width:32ch}
.nv-cards .nv-actions{display:grid;grid-template-columns:1fr}
.nv-cards .nv-buy{background:var(--tone);color:#101220}
.nv-cards .nv-flex{justify-content:center}
.nv-cards details{border-top:1px solid #ffffff24;font-size:13px}
.nv-cards .nv-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
.nv-cards .nv-cell{min-width:0;overflow-wrap:anywhere}
.nv-cards .nv-grid .nv-art{min-width:0;font-size:15px}
.nv-cards .nv-result:empty{margin:0}
@container(max-width:899px){.nv-cards{grid-template-columns:1fr}.nv-cards .nv-top p:not(.nv-info){min-height:0}.nv-cards .nv-box{max-width:190px}.nv-cards .nv-grid{grid-template-columns:repeat(auto-fit,minmax(min(130px,100%),1fr))}}
`;
style.textContent+=`
body:has(.case-view[open]){overflow:hidden}
.case-view{box-sizing:border-box;width:min(1080px,96vw);max-width:96vw;max-height:93dvh;padding:0;border:1px solid #ffffff3d;border-radius:22px;background:#0e1120;color:white;margin:auto;overscroll-behavior:contain;scrollbar-color:#585780 #111327}
.case-view::backdrop{background:#02040bef}
.case-view .nv-tools{position:sticky;z-index:5;top:0;padding:10px 18px;background:#101425f7;margin:0;border-bottom:1px solid #ffffff1a;justify-content:flex-end}
.case-view .nv-tools strong{margin-right:auto;font-size:19px}
.case-view .nv{border:none;margin:0;border-radius:0;padding-top:12px;background:radial-gradient(ellipse 75% 340px at 25% 0,color-mix(in srgb,var(--tone) 28%,transparent),transparent),#101220}
.case-view .nv-auto{border-color:var(--tone);color:var(--tone);white-space:normal}
.case-view .nv-tools .nv-stop{margin-right:auto;background:#ffb4a9;color:#241112;font-weight:800;min-height:42px}
.case-view .in-series strong,.case-view .in-series button:last-child{display:none}
.case-view .nv-tally:not(:empty){font-weight:700;color:var(--tone);padding:6px 0}
.case-view .nv-price,.case-view summary,.nv-cards .nv>details,.nv-cards .nv-result{display:none}
.case-view .nv-box{max-width:275px;filter:drop-shadow(0 10px 24px color-mix(in srgb,var(--tone) 28%,transparent))}
.case-view .nv-top small,.case-view h3{color:var(--tone)}
.case-view .nv-buy{background:var(--tone);color:#101120}
.case-view .nv-top h2{font-size:clamp(26px,4vw,48px)}
.case-view .nv-grid{grid-template-columns:repeat(auto-fill,minmax(min(150px,45%),1fr))}
.case-view .nv-cell{overflow-wrap:anywhere}
.case-view .nv-odds small{padding:5px 9px;border-radius:8px;background:#ffffff0b}
.case-view .nv-result:empty{display:none}
.case-view .nv-result:not(:empty){border-radius:16px;background:#ffffff08;padding:14px}
.case-view .nv-strip .nv-cell{flex:0 0 160px}
.case-view .nv-running details{display:none}
.case-view{scrollbar-gutter:stable;scroll-behavior:auto;overflow-anchor:none;max-width:calc(100% - 12px)}
.nv-samples{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:4px;margin:6px auto 16px;max-width:330px}
.nv-samples span{display:grid;place-items:center;aspect-ratio:1;border-radius:7px;background:linear-gradient(0deg,color-mix(in srgb,var(--ink) 18%,#151628),#101220);border-bottom:2px solid var(--ink)}
.nv-samples img{width:100%;height:auto;max-width:44px}
.case-view .nv-samples{display:none}
.nv.nv-locked .nv-box{filter:grayscale(.75) brightness(.62)}
.nv.nv-locked .nv-buy:disabled{opacity:1;filter:none;background:#3a3f55;color:#ffe2a8;cursor:not-allowed}
.case-view .nv-gear{object-fit:contain;display:block}
.case-view .nv-grid .nv-cell{content-visibility:auto;contain-intrinsic-size:auto 166px}
.case-view .nv-grid .nv-tier-3,.case-view .nv-grid .nv-tier-4,.case-view .nv-grid .nv-tier-5,.case-view .nv-result .nv-gear{filter:drop-shadow(0 0 7px color-mix(in srgb,var(--ink) 42%,transparent))}
.case-view .nv-roll{contain:layout paint;isolation:isolate;mask-image:none;overflow:clip}
.case-view .nv-roll::before{content:'';position:absolute;inset:0;pointer-events:none;z-index:2;background:linear-gradient(90deg,#101220,transparent 9% 91%,#101220)}
.case-view .nv-roll::after{z-index:3;transform:translateX(-50%)}
.case-view .nv-strip{will-change:transform;transform:translate3d(0,0,0);backface-visibility:hidden;contain:layout paint}
.case-view .nv-strip *,.case-view .nv-strip *::before,.case-view .nv-strip *::after{animation:none!important;transition:none!important;filter:none!important}
.case-view .nv-running .nv-box{filter:none}
body:has(.case-view[open]) #nova *,body:has(.case-view[open]) #shop *{animation-play-state:paused!important}
.case-view .nv-running .nv-strip .nv-cell{height:178px;overflow:hidden}
.case-view .nv-grid .nv-cell:hover .nv-gear{transform:scale(1.09)}
@media(prefers-reduced-motion:no-preference){.nv-grid .nv-gear{transition:transform .17s ease}}
@media(max-width:640px){.case-view .nv-top{grid-template-columns:minmax(0,1fr)}.case-view .nv-tools{flex-wrap:wrap}.case-view .nv-tools button{max-width:100%}}
.nv-shelf .pet-cases{grid-template-columns:repeat(auto-fit,minmax(min(265px,100%),1fr))}
.nv-shelf .pet-title{margin-top:32px}
.nv-cards .nv button.nv-buy{background:var(--tone)}
@media(max-width:640px){.case-view .nv-tools{padding:6px 10px;gap:8px}.case-view .nv-tools strong{display:none}.case-view .nv-tools button{font-size:12px;padding:9px}.case-view .nv-box{max-width:160px}.case-view .nv-top{text-align:center}.case-view .nv-actions{justify-content:center}.case-view .nv-top>div>p:not(.nv-info){display:none}.case-view .nv-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(prefers-reduced-motion:no-preference){.case-view[open]{animation:caseIn .24s ease-out}.case-view .nv-result .nv-cell{animation:caseIn .35s ease-out}@keyframes caseIn{from{opacity:0;transform:translateY(12px) scale(.97)}}}
`;
function paintGear(svg,k){
 const [light,mid,dark,edge]=[
 ['#ffd994','#9c532e','#381e22','#ffce7e'],['#ffeea1','#557a75','#142c39','#79ffe3'],['#ffb35a','#992e27','#310f25','#ff723b'],['#a8caff','#57399c','#100f38','#9bffff']][k];
 const defs=svg.querySelectorAll('linearGradient stop');
 [light,mid,dark].forEach((v,i)=>defs[i].setAttribute('stop-color',v));
 const motif=[
 '<path d="M37 118l173 14M37 144l173 14M51 127q35 10 54 3t72 9M96 161q25-14 40-2t55 6" fill="none" stroke="#57291d" stroke-width="3"/><path d="M59 106v65m126-54v66" stroke="#35242b" stroke-width="15"/><path d="M59 106v65m126-54v66" stroke="#efb15d" stroke-dasharray="6 17" stroke-width="5"/>',
 '<path d="M43 118l23 2v22l-13-1v-10m149 2-23-2v22l13 1v-10M42 157l161 14" stroke="#edca7b" fill="none" stroke-width="5"/>',
 '<path d="M41 164l31-5-26-12 26 3-10-25 43 41m91 9-27-13 30-7-29-2 17-28-57 43" fill="#ff622e" stroke="#ffbf52" stroke-width="2"/>',
 '<path d="M46 123l21 8 12-10m84 32 19 13 14-24" stroke="#9ef4ff" fill="none"/><path d="M65 133v17m-8-8h16m106-13v15m-8-8h16" stroke="#fff" stroke-width="3"/>'][k];
 const seal=[
 '<path d="M0 -34L23 -4H12L32 18H6V31H-6V18H-32L-12 -4H-23Z" fill="#ffe5ac"/><path d="M0 -15V23M-11 0L0 8 11 0" fill="none" stroke="#825024" stroke-width="4"/>',
 '<path d="M-39 0Q0 -32 39 0Q0 32 -39 0ZM0 -36L12 -21H-12ZM0 36L12 21H-12Z" fill="#ffd677"/><circle r="14" fill="#31efce"/><path d="M0 -13L6 0 0 13 -6 0Z" fill="#112639"/>',
 '<path d="M0 37L-21 17 -24 0 -49 -27 -22 -18 -27 -47 0 -22 27 -47 22 -18 49 -27 24 0 21 17Z" fill="#ff823d" stroke="#ffce72" stroke-width="3"/><path d="M0 24L-7 6 -21 -7 -4 -1 0 -13 4 -1 21 -7 7 6Z" fill="#43172d"/><path d="M-19 0l11 6m16 0 11-6" stroke="#fff5a2" stroke-width="4"/>',
 '<circle r="26" fill="#9171ff" stroke="#a9ffff" stroke-width="3"/><ellipse rx="47" ry="12" transform="rotate(-27)" fill="none" stroke="#baffff" stroke-width="5"/><path d="M-7 -26L-4 -14 7 -11 -4 -8 -7 3 -10 -8 -21 -11 -10 -14Z" fill="white"/>'][k];
 svg.querySelectorAll(':scope > path').forEach((p,i)=>{if(i>2)p.remove();else if(i===1)p.setAttribute('fill',dark);else p.setAttribute('stroke',edge)});
 const lid=svg.querySelector('.nv-lid');lid.querySelectorAll('path')[1].setAttribute('fill',dark);lid.querySelectorAll('path')[2].setAttribute('fill',mid);lid.lastElementChild.setAttribute('stroke',edge);
 svg.querySelector('.nv-ray').insertAdjacentHTML('beforebegin',motif);
 svg.insertAdjacentHTML('beforeend','<g transform="translate(125 137) skewY(5)"><path d="M0 -48L46 -25V20L0 47 -46 20V-25Z" fill="'+dark+'" stroke="'+light+'" stroke-width="4"/><path d="M0 -40L38 -20V16L0 39 -38 16V-20Z" fill="none" stroke="'+edge+'"/>'+seal+'</g>')
}
function shop(api){
 const shelf=element('div','nv-shelf');shelf.id='nova';
 document.getElementById('gate').before(shelf);
 const tools=element('div','nv-tools');tools.append(element('strong','','Skrzynki kolekcjonerskie'),soundSwitch());shelf.append(tools);
 const cards=element('div','nv-cards');shelf.append(cards);
 const pet=window.petLoot,gearCards=element('div','nv-cards pet-cases');
 if(pet){const header=element('div','nv-tools pet-title');header.append(element('strong','','Wyposażenie pupila'));shelf.append(header,gearCards)}
 const updates=(pet?[0,1,2,3,4,5,6]:[0,1,2]).map(makeCard);
 return ()=>updates.forEach(update=>update());
 function makeCard(index){
 const gear=index>=3,k=index-3,root=element('section','nv');(gear?gearCards:cards).append(root);
 root.innerHTML=`<div class="nv-top">
 <svg class="nv-box" viewBox="0 0 300 210" aria-hidden="true">
 <defs><linearGradient id="nvmetal" x2="0.8" y2="1"><stop stop-color="#9887ff"/><stop offset=".45" stop-color="#494079"/><stop offset="1" stop-color="#1b1837"/></linearGradient><radialGradient id="nvflare"><stop stop-color="white"/><stop offset=".35" stop-color="#70eaff" stop-opacity=".85"/><stop offset="1" stop-color="#a667ff" stop-opacity="0"/></radialGradient></defs>
 <ellipse cx="149" cy="183" rx="131" ry="15" fill="#060917" opacity=".6"/>
 <path fill="url(#nvmetal)" stroke="#b09bff" stroke-width="2" d="M37 99 L211 113 261 88 261 157 211 187 37 170Z"/>
 <path fill="#191930" d="M211 115L260 88V157L211 185ZM54 119L192 130V169L54 157Z"/>
 <path fill="none" stroke="#90fbff" stroke-width="4" d="M37 101L211 117 261 89M52 136v17l24 2m96 10 18 2v-15M224 136l22-12m-22 22 22-12"/>
 <ellipse class="nv-ray" cx="153" cy="92" rx="150" ry="84" fill="url(#nvflare)" opacity="0"/>
 <g class="nv-lid"><path d="M32 73L84 47 266 60V90L211 115 32 100Z" fill="url(#nvmetal)" stroke="#dfd5ff" stroke-width="2"/>
 <path fill="#221d48" d="M32 73L211 87 266 60V89L211 114V87L32 73Z"/>
 <path d="M56 70L91 53 239 62 205 79Z" fill="#292447"/><path d="M103 65L160 59 141 66 189 69 128 74 148 68Z" fill="#b9fdff"/>
 <path stroke="#b2f6ff" stroke-width="3" d="M48 87l33 3m75 5 35 3"/></g>
 <path fill="#b4faff" d="M100 121L142 124 148 138 121 158 95 134Z"/><path fill="#24203c" d="M108 128L135 130 117 142 131 143 122 150 105 145 123 133 110 133Z"/>
 </svg>
 <div><small>NOVA · Kolekcja 01</small><h2>Skrzynka Nova</h2>
 <p>W każdej skrzynce jest jeden z 60 przedmiotów. Możesz trafić powtórkę. Każdą sztukę możesz sprzedać za Z Coins.</p>
 <div class="nv-flex nv-actions"></div><p class="nv-info"></p></div></div>
 <div class="nv-roll" hidden aria-hidden="true"><div class="nv-strip"></div></div>
 <div class="nv-result" role="status"></div>
 <details><summary>Szanse i zawartość skrzynki</summary><div class="nv-flex nv-odds"></div>
 <p>Najpierw losowana jest rzadkość, potem jeden z przedmiotów tego poziomu z równą szansą. Posiadane przedmioty nie zmieniają szans. Podgląd niczego nie zapisuje.</p>
 <div class="nv-flex nv-filter"></div><div class="nv-grid"></div></details>`;
 root.querySelectorAll('svg [id]').forEach(n=>{const id=n.id;n.id=id+index;root.querySelectorAll('[fill="url(#'+id+')"]').forEach(el=>el.setAttribute('fill','url(#'+id+index+')'))});
 const q=s=>root.querySelector(s),roll=q('.nv-roll'),strip=q('.nv-strip'),result=q('.nv-result'),info=q('.nv-info'),actions=q('.nv-actions');

 const packs=[['nova','Nova',100,odds],['kuznia','Smocza Kuźnia',350,[0,0,45,34,17,4]],['glebiny','Głębiny',750,[0,0,30,40,22,8]]];
 if(gear)packs[index]=['pet'+k,['Drewniana','Starożytna','Smoczy skarbiec','Kosmiczna'][k],[150,450,1200,3000][k],grades.map((_,g)=>[60,30,10][g-k]||0)];
 // poziom najsilniejszego pupila, od którego można kupić skrzynkę wyposażenia (te same liczby w bazie: pet_quest, op buy)
 const need=gear?[10,25,45,65][k]:0,locked=()=>gear&&!pending&&api.me()?.petLevel!=null&&api.me().petLevel<need;
 let pack=packs[0],stock=all;
 const chest=q('.nv-box'),original=chest.innerHTML;
 function choose(i){
 pack=packs[i];stock=gear?pet.stock(k):i?relics.filter(x=>x.key===pack[0]):all;armed=false;filter='all';result.replaceChildren();

 const hue=['#ac94ff','#ffaf49','#59eedf','#ffc278','#6be9cc','#ff865e','#bc9aff'][i];
 root.style.setProperty('--tone',hue);root.setAttribute('aria-label',pack[1]);
 const label=element('span','nv-price',pack[2]+' ZC');root.prepend(label);
 q('.nv-top small').textContent='KOLEKCJA 0'+(i+1)+' · '+stock.length+' PRZEDMIOTÓW';
 q('.nv-top h2').textContent=pack[1];
 q('.nv-top p').textContent=i?(i===1?'Feniks, smocze rogi i twierdza na tle słońca.':'Kraken, szczęki rekina i zatopiona świątynia.')+' ':'Jeden z 60 przedmiotów. Powtórki możesz sprzedać za Z Coins.';
 chest.innerHTML=original;
 if(gear){
 q('.nv-top small').textContent='PUPILE 0'+(k+1)+' · 90 PRZEDMIOTÓW';
 q('.nv-top p').textContent=['Dębowe deski i mosiężne okucia. Pierwszy zestaw na wyprawę.','Jadeitowe oko strzeże wyposażenia dawnych strażników.','Wśród żaru i łusek kryje się legendarny oręż.','Gwiezdny pył i szansa na mityczne wyposażenie.'][k];
 paintGear(chest,k);
 const samples=element('div','nv-samples');samples.setAttribute('aria-label','Przykładowe wyposażenie');
 [0,36,72,18,54,87].forEach(index=>{
 const x=stock[index],sample=element('span','');sample.title=x.name+' · '+grades[x.g];sample.style.setProperty('--ink',pet.inks[x.g]);
 const icon=pet.icon(x.n,42);icon.alt=x.name;sample.append(icon);samples.append(sample)
 });
 actions.before(samples);
 }else if(i){
 const g=document.createElementNS('http://www.w3.org/2000/svg','g');
 g.innerHTML='<path fill="'+hue+'" opacity=".36" d="M37 99L224 110 259 89V155L209 186 38 171Z"/><path fill="#101426" stroke="'+hue+'" stroke-width="3" d="M67 98L131 70 189 103 181 163 127 191 72 159Z"/><image x="65" y="68" width="126" height="126"/>';
 g.querySelector('image').setAttribute('href',window.relicSeal(i===1?3:7).slice(5,-2));chest.append(g);
 chest.querySelector('.nv-lid').style.filter='hue-rotate('+(i===1?150:-78)+'deg)';
 }
 }
 let busy=false,armed=false,filter='frame',pending=null,account='';
 choose(index);
 const storageKey=()=>pack[0]+':order:'+account;
 const owned=()=>new Set(api.me()?.owned||[]);
 function pool(){if(gear)return stock;return stock.filter(x=>!api.me()||api.items().some(i=>i.id===x.id&&(x.key||i.buyable)))}
 function weights(a){return pack[3].map((n,g)=>a.some(x=>x.g===g)?n:0)}
 function example(a){const w=weights(a);let v=Math.random()*w.reduce((a,b)=>a+b,0);let g=w.findIndex(n=>(v-=n)<0);let group=a.filter(x=>x.g===g);return group[Math.floor(Math.random()*group.length)]}
 const dialog=element('dialog','case-view'),bar=element('div','nv-tools'),exit=button('Zamknij ×',()=>{if(!busy)closeView()}),holder=element('div');
 dialog.setAttribute('aria-label',pack[1]+' · podgląd zawartości');
 const sound=tools.querySelector('button');
 dialog.append(bar);document.body.append(dialog);
 let launch,previewMode=false;
let seriesRun=null;
 const tally=element('div','nv-tally');tally.setAttribute('role','status');info.after(tally);
 const stopBtn=button('Zatrzymaj serię',stopSeries,'nv-stop');
 function stopSeries(){
 if(!seriesRun)return;
 seriesRun.stop=true;stopBtn.disabled=true;stopBtn.textContent='Zatrzymuję…';
 }
 function watchPage(){if(document.hidden)stopSeries()}
 async function runSeries(limit){
 if(seriesRun||busy||pending||previewMode||!dialog.open||!account||document.hidden||!Number.isSafeInteger(limit)||limit<1)return;
 const run={uid:account,stop:false,done:0,spent:0};
 seriesRun=run;result.inert=true;stopBtn.disabled=false;stopBtn.textContent='Zatrzymaj serię';bar.prepend(stopBtn);bar.classList.add('in-series');
 document.addEventListener('visibilitychange',watchPage);window.addEventListener('pagehide',stopSeries);
 let reason='Seria zakończona';
 try{
 while(run.done<limit&&!run.stop&&dialog.open&&!document.hidden&&run.uid===api.uid()&&account===run.uid){
 const before=api.me();
 if(!before||before.uid!==run.uid||!(before.balance>=pack[2])||pending||!pool().length)break;
 stopBtn.textContent='Zatrzymaj · '+(run.done+1)+' / '+limit;
 tally.textContent='Automatyczne otwieranie · '+(run.done+1)+' / '+limit+' · '+pack[2]+' ZC za sztukę';
 const ok=await open(false,run);
 if(!ok||pending||run.uid!==api.uid()){reason='Seria przerwana';break}
 const after=api.me();
 if(!after||after===before||after.uid!==run.uid||!Number.isFinite(after.balance)){reason='Seria przerwana · sprawdź saldo';break}
 if(run.done>=limit||after.balance<pack[2]||run.stop)break;
 tally.textContent='Otwarto '+run.done+' / '+limit+' · Pozostało '+after.balance+' ZC';
 await new Promise(resolve=>setTimeout(resolve,1100))
 }
 }catch{reason='Seria przerwana · sprawdź saldo'}
 finally{
 document.removeEventListener('visibilitychange',watchPage);window.removeEventListener('pagehide',stopSeries);
 result.inert=false;stopBtn.remove();bar.classList.remove('in-series');seriesRun=null;
 tally.textContent=run.uid===api.uid()?(run.stop?'Zatrzymano':reason)+' · Otwarto: '+run.done+' · Wydano: '+run.spent+' ZC':'';
 refresh()
 }
 }

 function show(demo,src){
 if(dialog.open||busy)return;
 launch=src;previewMode=demo;tally.textContent='';
 result.replaceChildren();filter='all';
 holder.style.height=root.offsetHeight+'px';root.replaceWith(holder);
 bar.replaceChildren(element('strong','',demo?'Podgląd bez opłat':'Zawartość skrzynki'),sound,exit);
 dialog.append(root);q('details').open=true;dialog.showModal();refresh();dialog.scrollTop=0;exit.focus({preventScroll:true})
 }
 dialog.oncancel=e=>{e.preventDefault();if(seriesRun)stopSeries();else if(!busy)closeView()};
 function closeView(){if(seriesRun){stopSeries();return}dialog.close();tools.append(sound);q('details').open=false;holder.replaceWith(root);refresh();actions.querySelectorAll('button')[launch]?.focus({preventScroll:true})};
 let previousGallery;
 function gallery(){
 if(!dialog.open)return;
 const own=owned(),grid=q('.nv-grid');
 const available=pool(),list=available.length?available:stock;
 const key=[account,filter,api.name(),...list.map(x=>x.id+':'+(api.me()?.copies?.[x.id]||0))].join('|');
 if(previousGallery===key)return;
 previousGallery=key;grid.replaceChildren();
 for(const x of list.filter(x=>filter==='all'||x.kind===filter)){
 const card=cell(x,api.name());if(!gear&&own.has(x.id))card.append(element('b','','W kolekcji ×'+(api.me()?.copies?.[x.id]||1)));grid.append(card)}
 const filters=gear?pet.slots.map((s,i)=>[i,s]):series;
 q('.nv-filter').replaceChildren(...[['all','Wszystkie · '+list.length],...filters].map(([k,label])=>{let b=button(label,()=>{filter=k;gallery()});b.setAttribute('aria-pressed',String(filter===k));return b}));
 }
 function refresh(){
 if(busy)return;
 const m=api.me(),a=pool(),w=weights(a),sum=w.reduce((x,y)=>x+y,0),price=pack[2];
 if(account!==api.uid()){
 stopSeries();tally.textContent='';account=api.uid();pending=null;armed=false;result.replaceChildren();
 try{if(account){
 const legacy='nova:'+account;
 if((sessionStorage.getItem('box:'+account)||'nova')===pack[0]&&sessionStorage.getItem(legacy)){
 sessionStorage.setItem(storageKey(),sessionStorage.getItem(legacy));sessionStorage.removeItem(legacy)}
 pending=sessionStorage.getItem(storageKey())}}catch{}
 }

 actions.replaceChildren();
 const lock=locked();root.classList.toggle('nv-locked',lock);
 const count=gear?'': ' · '+stock.filter(x=>owned().has(x.id)).length+'/'+stock.length;
 info.textContent=m?'Saldo: '+m.balance+' ZC'+count+(lock?' · Najwyższy poziom Twoich pupili: '+(m.petLevel||0):!a.length?' · Brak dostępnych nagród':m.balance<price?' · Brakuje '+(price-m.balance)+' ZC':''):'Zaloguj się przez Discord poniżej, aby kupić.';
 if(dialog.open){
 if(seriesRun){exit.disabled=true;return}
 exit.disabled=false;
 if(!previewMode&&m){
 const buy=button(pending?'Ponów zakup':'Otwórz · '+price+' ZC',()=>open(false),'nv-buy');
 if(lock)buy.textContent='🔒 Od '+need+'. poziomu pupila';
 buy.disabled=lock||!pending&&(!a.length||m.balance<price);actions.append(buy);
 const limit=Math.floor(m.balance/price);
 if(!pending&&!lock&&limit>0&&a.length){
 const auto=button('Otwieraj do końca · '+limit+' × '+price+' = '+(limit*price)+' ZC',()=>runSeries(limit),'nv-auto');
 actions.append(auto)
 }
 }
 actions.append(button(previewMode?'Otwórz na próbę · 0 ZC':'Próba bez opłat',()=>open(true),previewMode?'nv-buy':''));
 }else{
 if(m){const go=button(lock?'🔒 Od '+need+'. poziomu pupila':pending?'Ponów zakup':'Kup i otwórz · '+price+' ZC',()=>show(false,0),'nv-buy');go.disabled=lock;actions.append(go)}
 actions.append(button('Podgląd otwarcia',()=>show(true,m?1:0)))
 }
 q('.nv-odds').replaceChildren(...w.map((n,g)=>{const label=element('small','',grades[g]+' '+(sum?n*100/sum:0).toLocaleString('pl-PL',{maximumFractionDigits:2})+'%');label.style.color=(gear?pet.inks:inks)[g];return label}).filter((_,i)=>w[i]));
 gallery();
 }
 async function open(demo,run=null){
 if(busy||!dialog.open||seriesRun!==run)return;
 if(!run)tally.textContent='';
 exit.disabled=true;dialog.scrollTop=0;unlock();const a=pool(),list=a.length?a:stock;
 busy=true;armed=false;actions.querySelectorAll('button').forEach(b=>b.disabled=true);
 result.textContent=demo?'Podgląd bez opłat':'Sprawdzam zakup…';
 let x,paid,dataBag;
 try{
 if(demo)x=example(list);
 else{
 pending=pending||crypto.randomUUID();
 try{sessionStorage.setItem(storageKey(),pending)}catch{}
 const {data,error}=gear?await window.buyPetGear(k,pending):await api.buy(pending,pack[0]);
 if(error){if(error.code==='P0001'||error.code===1)pending=null;throw error}
 x=gear?stock.find(v=>v.n===data.loot):byId.get(data.id);paid=gear?pack[2]:data.paid;if(gear)dataBag=data.game.bag[data.loot];pending=null;
 if(account!==api.uid()||!x)throw Error('unknown');
 if(run){run.done++;run.spent+=Number(paid);if(Number(paid)!==pack[2])stopSeries()}
 }
 tone(175,46,.31,.11);tone(730,210,.08,.07,.07);root.classList.add('nv-running');roll.hidden=false;
 const win=20, cards=Array.from({length:win+5},(_,i)=>cell(i===win?x:example(list),api.name()));
 strip.replaceChildren(...cards);
 dialog.scrollTop=Math.max(0,roll.offsetTop-dialog.clientHeight+roll.offsetHeight+92);
 result.textContent=demo?'Tryb podglądu · bez nagrody':'Otwieranie skrzynki…';
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&strip.animate){
 await Promise.race([Promise.all(Array.from(strip.querySelectorAll('img'),im=>im.decode().catch(()=>{}))),new Promise(r=>setTimeout(r,140))]);
 if(!document.hidden){
 await new Promise(r=>{const guard=setTimeout(r,120);requestAnimationFrame(()=>requestAnimationFrame(()=>{clearTimeout(guard);r()}))});
 const end=roll.clientWidth/2-cards[win].offsetLeft-cards[win].offsetWidth/2;
 const anim=strip.animate([{transform:'translate3d(0,0,0)'},{transform:'translate3d('+end+'px,0,0)'}],{duration:3950,easing:'cubic-bezier(.24,.54,.42,1)',fill:'forwards'});
 clicks(anim,end,roll.clientWidth/2);
 await anim.finished.catch(()=>{});await new Promise(r=>setTimeout(r,180));anim.cancel()
 }
 }
 reveal(x.g);result.dataset.prize=x.id;result.replaceChildren(cell(x,api.name()),element('strong','',(demo?'Podgląd · bez zapisu':'Zdobyto za '+paid+' ZC')+' · '+x.label+' · '+x.name));
 if(!demo&&gear&&account===api.uid()){
 const link=element('a','nv-link','Załóż w ekwipunku →');link.href='zawlox-pets.html#sprzet';link.dataset.gear=x.n;result.append(link,element('b','','W ekwipunku ×'+dataBag));document.dispatchEvent(new Event('zawlox-points-changed'));
 }else if(!demo&&account===api.uid()){
 result.append(button('Załóż teraz',async e=>{e.currentTarget.disabled=true;await api.equip(x)}));
 document.dispatchEvent(new Event('zawlox-points-changed'));
 await api.reload();
 if(account===api.uid()&&api.me()?.copies?.[x.id]){
 result.append(element('b','',api.me().copies[x.id]>1?'Powtórka · sztuk: '+api.me().copies[x.id]:'W kolekcji ×1'));
 const sell=api.sell(x);
 if(sell)result.append(sell);
 }
 }
 return true;
 }catch(e){result.textContent=e.message==='starter'?'Najpierw adoptuj pupila w zakładce Zwierzaki.':e.message==='level'?'Ta skrzynka otwiera się od '+need+'. poziomu pupila.':e.message?.includes('funds')?'Za mało Z Coins.':e.message?.includes('empty_pool')?'Brak dostępnych nagród':pending?'Nie udało się potwierdzić wyniku. Kliknij „Ponów zakup”, aby ponowić bez podwójnej opłaty.':'Odśwież stronę, aby sprawdzić kolekcję.'}
 finally{if(!pending)try{sessionStorage.removeItem(storageKey())}catch{}exit.disabled=!!seriesRun;busy=false;root.classList.remove('nv-running');roll.hidden=true;strip.replaceChildren();if(!seriesRun)refresh();result.scrollIntoView({block:"nearest"})}
 }
 refresh();return refresh;
 }
}

function profile(p,own){
 const card=document.querySelector('.card.hud');if(!card)return;
 document.getElementById('nova-profile')?.remove();
 const box=element('section','nv');box.id='nova-profile';
 const equipped=[p.frame,p.name_color,p.title,p.banner].filter(Boolean);
 const ids=new Set(own?p.owned||[]:equipped);
 const collection=all.concat(relics).filter(x=>ids.has(x.id)).sort((a,b)=>b.g-a.g);
 box.append(element('small','','Skrzynki · '+(own?'Twoja kolekcja':'Styl gracza')));
 const nick=document.getElementById('p-name')?.textContent||'Gracz';
 if(own){
 const progress=element('progress');progress.max=all.length+relics.length;progress.value=collection.length;progress.setAttribute('aria-label','Zebrane przedmioty');
 box.append(element('h2','',collection.length+' / '+progress.max),progress);
 const row=element('div','nv-flex');
 for(const [kind,label] of series)row.append(element('p','',label+' '+collection.filter(x=>x.kind===kind).length+'/15'));
 box.append(row);
 const link=element('a','nv-link','Otwórz sklepik →');link.href='sklep.html#nova';link.style.display='inline-flex';box.append(link);
 const share=button('Kopiuj link do profilu',async()=>{try{await navigator.clipboard.writeText(new URL('widz.html?id='+encodeURIComponent(p.uid),location.href).href);share.textContent='Link skopiowany'}catch{share.textContent='Skorzystaj z linku na karcie profilu'}});
 if(p.uid)box.append(' ',share);
 }else{
 box.append(element('h2','','Na wyposażeniu'));
 }
 const grid=element('div','nv-grid');
 collection.forEach(x=>{let c=cell(x,nick);if(own)c.append(element('b','','Sztuk: '+(p.copies?.[x.id]||1)));if(own&&equipped.includes(x.id))c.append(element('b','','✓ Założone'));grid.append(c)});
 if(!own){
 for(const [i,id] of [p.frame,p.name_color,p.title,p.banner].entries()){
 if(!id||byId.has(id))continue;
 const c=element('div','nv-cell');c.style.setProperty('--ink','#bca4ff');
 const art=element('div','nv-art');
 if(i===0)art.append(W.frame(element('span','nv-av',nick[0]),id));
 if(i===1)art.append(W.color(element('span','',nick.slice(0,10)),id));
 if(i===2)art.append(W.title(id));if(i===3)art.append(W.banner(element('span'),id));
 c.append(art,element('small','',series[i][1]));grid.append(c);
 }
 if(!grid.children.length)return;
 }
 if(own&&collection.length){
 const d=element('details');d.append(element('summary','','Pokaż zdobyte przedmioty'),grid);box.append(d)
 }else box.append(grid);
 card.after(box);
}
function live(){
 const hero=document.getElementById('hero');if(!hero)return;
 const wrap=document.getElementById('teraz');
 const bar=element('div','nv-livebar');bar.hidden=true;
 const status=element('strong','','● LIVE'),time=element('span'),focus=button('Tryb kinowy',()=>{wrap.classList.toggle('nv-cinema');sync();wrap.scrollIntoView({block:'start'})});
 const chat=button('Ukryj czat',()=>{wrap.classList.toggle('nv-nochat');sync()});
 const poll=element('a','','Głosuj ↓');poll.href='#glosowanie';
 bar.append(status,time,focus,chat,poll);wrap.prepend(bar);
 const meter=element('progress');meter.max=60;meter.hidden=true;meter.id='nova-watch';meter.setAttribute('aria-label','Postęp minuty do naliczenia AP i ZC');
 document.getElementById('hero-pts').after(meter);
 const frame=document.getElementById('hero-chat'),vote=document.getElementById('glosowanie');
 let start=0;
 function clock(){if(!start)return;let s=Math.floor((Date.now()-start)/1000);time.textContent='Sesja '+[Math.floor(s/3600),Math.floor(s/60)%60,s%60].map(n=>String(n).padStart(2,'0')).join(':')}
 function sync(){
 const on=hero.classList.contains('is-live');
 bar.hidden=!on;
 if(!on){start=0;wrap.classList.remove('nv-cinema','nv-nochat');meter.hidden=true;return}
 if(!start)start=Date.now();clock();
 poll.hidden=!vote||vote.hidden;chat.hidden=frame.hidden;
 focus.textContent=wrap.classList.contains('nv-cinema')?'Zwykły widok':'Tryb kinowy';
 chat.textContent=wrap.classList.contains('nv-nochat')?'Pokaż czat':'Ukryj czat';
 }
 const observer=new MutationObserver(sync);
 [hero,frame,vote].filter(Boolean).forEach(n=>observer.observe(n,{attributes:true,attributeFilter:['class','hidden']}));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){wrap.classList.remove('nv-cinema');sync()}});
 setInterval(clock,1000);sync();
}
style.textContent+=`
.nv-livebar:not([hidden]){display:flex;align-items:center;gap:10px;flex-wrap:wrap;background:linear-gradient(105deg,#44182b,#151526);color:white;padding:12px 16px;border:1px solid #ff658449;border-radius:16px;margin:12px 0;font:700 13px Inter,sans-serif}
.nv-livebar strong{color:#ff92aa}.nv-livebar span{margin-right:auto;font-variant-numeric:tabular-nums}.nv-livebar button,.nv-livebar a{color:white;background:#ffffff14;border-radius:10px;padding:12px;min-height:44px}
#teraz.nv-cinema #dash{grid-template-columns:1fr}#teraz.nv-cinema .dash-side{display:none}#teraz.nv-cinema #hero>.hud-in,#teraz.nv-nochat #hero>.hud-in{grid-template-columns:100%;grid-template-areas:"media" "chat" "body"}
#teraz.nv-cinema #hero-chat:not([hidden]){height:320px}#teraz.nv-nochat #hero-chat{display:none}#teraz.nv-nochat #hero>.hud-in{grid-template-areas:"media" "body"}
#nova-watch{width:100%;height:8px;accent-color:#ba9bff}.nv [hidden],.nv-livebar[hidden],.nv-livebar [hidden],#nova-watch[hidden]{display:none!important}
`;
window.Nova={cell,unlock,reveal,soundSwitch,shop,profile,byId,grades,inks};
if(document.getElementById('hero'))live();
})();