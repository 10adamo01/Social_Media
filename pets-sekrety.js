// Zawlox Pets: sekrety poza drogami, zakątki i wydarzenia na mapie (dane, obrazki i rozmieszczenie; zasady nagród trzyma baza)
(()=>{
const D='#1a1426';
// trzy zakątki na świat: nazwa i to, co można tam wyczytać
const nooks=[
[['Kamień Rybaka','Ktoś wyrył na głazie: „Zanim był bród, była tu tylko cisza i jeden uparty pstrąg”.'],['Gniazdo Zielarki','Pod liśćmi leży pusty koszyk Miry. W środku kartka: „Mech nie rośnie sam. Ktoś go karmi”.'],['Zapomniana Huśtawka','Sznur jest stary, ale węzeł świeży. Ktoś nadal tu przychodzi.']],
[['Szepczący Dąb','Kiedy przyłożysz ucho do kory, słychać kroki. Korzenie wędrują nocą.'],['Krąg Świetlików','Świetliki układają się w strzałkę i zaraz gasną. Pokazywały na północ.'],['Domek w Pniu','Miniaturowe łóżko, miniaturowy stół i ślad łapy większy od drzwi.']],
[['Studnia bez Dna','Wrzucony kamień wraca po chwili. Jest mokry i ciepły.'],['Kości Karawany','W zasypanym wozie został dziennik: „Wąż nie poluje. On pilnuje wody”.'],['Bursztynowe Oko','W bryle bursztynu śpi owad sprzed tysiąca lat. Chyba mrugnął.']],
[['Zamarznięty Dzwon','Dzwon nie bije, ale w nocy słychać go w porcie.'],['Obóz Polarników','Cztery kubki, trzy śpiwory. Czwarty ślad prowadzi prosto do lodowca.'],['Lodowe Zwierciadło','Twoje odbicie spóźnia się o jeden krok.']],
[['Wystygła Kuźnia','Na kowadle leży niedokończona tarcza. Kowal zostawił napis: „Za gorąco nawet dla mnie”.'],['Smocza Łuska','Łuska jest wielka jak drzwi. I wciąż ciepła.'],['Ogród w Popiele','Jeden czerwony kwiat rośnie tam, gdzie nic nie powinno rosnąć.']],
[['Krucza Poczta','Setki listów bez adresu. Na każdym ta sama pieczęć: zamknięte oko.'],['Tajny Taras','Stąd widać całą twierdzę. Strażnicy nigdy nie patrzą w górę.'],['Cela Numer Zero','Drzwi są otwarte od środka. Cień twierdzy też był kiedyś więźniem.']],
[['Wrak Sondy','Ostatni zapis w pamięci sondy: „Gwiazdy znikają po kolei. Liczę dalej”.'],['Ogród bez Grawitacji','Rośliny rosną w każdą stronę naraz. Pachną jak deszcz.'],['Radio Lyra','Z głośnika płynie piosenka, której jeszcze nikt nie napisał.']],
[['Pierwsza Pestka','Podobno z niej wyrosła cała kraina. Lepiej jej nie podlewać.'],['Bar pod Skórką','Menu ma jedną pozycję: guacamole. Rachunek nadal nieopłacony.'],['Tron Zapasowy','Król Awokado trzyma tu drugi tron. Na wypadek, gdyby pierwszy dojrzał.']]];
const beasts=['Król Rzepodzików','Pradawny Korzeniak','Faraon Bandaży','Wielki Yeti','Magmowy Kleszczak','Żelazny Rycerz','Trójoki Najeźdźca','Nachosaurus'];
const tone=['#7fd66a','#58d3a0','#ffc35e','#9fe6ff','#ff7d4a','#b58cff','#8d9bff','#c4ea55'];
const svg=s=>'<svg viewBox="0 0 64 64" stroke="'+D+'" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><ellipse cx="32" cy="58" rx="24" ry="5" fill="#0004" stroke="none"/>'+s+'</svg>';
const star=(x,y,r,c='#fff6c8')=>'<path d="M'+x+' '+(y-r)+'l'+r*.3+' '+r*.7+' '+r*.7+' '+r*.3+'-'+r*.7+' '+r*.3+'-'+r*.3+' '+r*.7+'-'+r*.3+'-'+r*.7+'-'+r*.7+'-'+r*.3+' '+r*.7+'-'+r*.3+'z" fill="'+c+'" stroke="none"/>';
// zakątek: kamień z runą, stara studnia albo namiot przy ognisku
const nookArt=(k,n)=>{const c=tone[k];return svg([
'<path d="M14 57L18 20Q24 7 36 8Q48 10 49 24L52 57Z" fill="#8d93a6"/><path d="M22 53L25 24Q28 15 35 15" fill="none" stroke="#c4c9d8"/><path d="M34 24l8 9-8 9-8-9zM34 42v7" fill="none" stroke="'+c+'" stroke-width="4"/><path d="M11 57q5-9 10 0M44 57q6-8 11 0" fill="'+c+'"/>',
'<path d="M14 36H50V55Q32 62 14 55Z" fill="#8d93a6"/><path d="M14 45H50M26 37v8M38 37v8M20 46v10M32 46v12M44 46v10" stroke-width="2.200"/><ellipse cx="32" cy="36" rx="18" ry="6" fill="#23506e"/><path d="M17 35V16M47 35V16" stroke="#7a4a2c" stroke-width="5"/><path d="M8 19L32 4 56 19Z" fill="'+c+'"/><path d="M32 19v12" stroke-width="2.200"/><path d="M27 29h10l-2 8h-6z" fill="#c08a52"/>',
'<path d="M6 55L28 14 50 55Z" fill="'+c+'"/><path d="M28 14L22 55H36Z" fill="#33264a"/><path d="M28 14V6" /><path d="M28 6l11 4-11 4z" fill="#ffdc75"/><path d="M44 57l14-5M58 57l-14-5" stroke="#7a4a2c" stroke-width="5"/><path d="M51 34q8 8 4 14-4 5-8 0-3-6 4-14z" fill="#ff8a3c"/>'][n]+star(54,14,6))};
// rzadkie surowce: 1 kryształy, 2 drewno, 3 zioła
const rareArt=m=>svg((m===1?'<path d="M22 56L12 34l7-9 8 9zM42 56l10-24-7-8-8 10z" fill="#8a6cff"/><path d="M22 56L20 22 32 6 44 22 42 56Z" fill="#b5a2ff"/><path d="M26 52L25 24 32 14" fill="none" stroke="#fff" stroke-width="2.500"/>'
:m===2?'<path d="M9 40L45 22Q56 22 56 34T47 48L14 58Q5 56 9 40Z" fill="#a9683a"/><ellipse cx="13" cy="49" rx="6" ry="9" fill="#ffd9a0"/><path d="M13 45q3 4 0 8" fill="none" stroke-width="2"/><path d="M24 33Q26 18 38 24Q48 18 48 27Q38 36 24 33Z" fill="#6fcf62"/><path d="M34 45l12-6" stroke="#7a4524"/>'
:'<path d="M32 57V30M32 48Q18 48 14 36Q28 34 32 46M32 48Q46 48 50 36Q36 34 32 46" fill="#58ab3f"/><path d="M32 8q7 2 6 9 8-1 9 6-3 7-10 5-1 7-5 8-5-1-6-8-7 2-9-5 2-7 9-6-1-7 6-9z" fill="#ff8fd0"/><circle cx="32" cy="22" r="5" fill="#ffe36b"/>')+star(52,12,7)+star(11,18,5));
const hiddenArt=svg('<path d="M9 30h46v24H9z" fill="#3f8f7a"/><path d="M9 30Q9 12 32 12T55 30z" fill="#56b89d"/><path d="M9 30h46M20 14v40M44 14v40" stroke-width="2.500"/><rect x="26" y="25" width="12" height="13" rx="2" fill="#ffd766"/><path d="M6 57q3-13 8 0 3-9 7 0M42 57q4-12 9 0 3-8 7 0" fill="#58ab3f"/>'+star(50,10,7));
const merchantArt='<svg viewBox="0 0 96 84" stroke="'+D+'" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><ellipse cx="48" cy="78" rx="42" ry="5" fill="#0004" stroke="none"/><path d="M10 46H64V68H10Z" fill="#a9683a"/><path d="M10 56H64" /><path d="M13 46V20M61 46V20" stroke="#7a4524" stroke-width="5"/><path d="M4 26L12 8H62L70 26Q64 34 57 26Q50 34 43 26Q37 34 30 26Q24 34 17 26Q10 34 4 26Z" fill="#e2486b"/><path d="M17 26L22 8H32L30 26Q24 34 17 26ZM43 26L42 8H52L57 26Q50 34 43 26Z" fill="#fff0d0"/><path d="M17 46q1-10 7-10t7 10zM35 46V36h9v10z" fill="#ffd25c"/><circle cx="53" cy="41" r="5" fill="#8a6cff"/><circle cx="21" cy="70" r="9" fill="#7a4524"/><circle cx="53" cy="70" r="9" fill="#7a4524"/><circle cx="21" cy="70" r="2.500" fill="#ffd25c"/><circle cx="53" cy="70" r="2.500" fill="#ffd25c"/><path d="M70 76L72 50Q80 41 88 50L91 76Z" fill="#3f6fb8"/><circle cx="80" cy="40" r="9" fill="#ffd1a3"/><path d="M66 36Q80 28 94 36L88 33Q87 20 80 20T72 33Z" fill="#6b3fa0"/><path d="M76 40v1M84 40v1"/><path d="M74 45Q80 54 86 45Q80 47 74 45Z" fill="#f4f0e6" stroke-width="2"/></svg>';
const rng=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;return()=>{h=Math.imul(h^h>>>15,2246822507)>>>0;h=Math.imul(h^h>>>13,3266489909)>>>0;h=(h^h>>>16)>>>0;return h/4294967296}};
// w: {N,H,cells,spots,start,places,nests}; zakątki i wydarzenia są takie same dla wszystkich, sekrety losują się co dzień dla gracza
function make(k,w,who){
const {N,spots,start,places,nests}=w,X=p=>p%N,Y=p=>Math.floor(p/N),dist=(p,q)=>Math.abs(X(p)-X(q))+Math.abs(Y(p)-Y(q));
// odległość od najbliższej drogi, placu lub mostu
const road=new Map(),list=[];w.cells.forEach((c,p)=>{if('lpb'.includes(c)){road.set(p,0);list.push(p)}});
for(const p of list)for(const q of [p-1,p+1,p-N,p+N])if(q>=0&&q<w.cells.length&&!road.has(q)&&Math.abs(X(p)-X(q))<2){road.set(q,road.get(p)+1);list.push(q)}
const calm=(p,a,b)=>dist(p,start)>a&&places.every(s=>dist(s,p)>3)&&nests.every(g=>dist(g,p)>b);
const pick=(rnd,from,used,gap)=>{for(let g=gap;g>1;g-=2){const L=from.filter(p=>used.every(u=>dist(u,p)>=g));if(L.length)return L[Math.floor(rnd()*L.length)]}return from[Math.floor(rnd()*from.length)]};
let need=6,wild=[];while(need>0){wild=spots.filter(p=>road.get(p)>=need&&calm(p,14,5));if(wild.length>=24)break;need--}
const nook=[],r1=rng('zakatek:'+k);for(let n=0;n<3;n++)nook.push(pick(r1,wild,nook,24));
const secret=[],r2=rng('sekret:'+k+':'+who);for(let n=0;n<3;n++)secret.push(pick(r2,wild,[...nook,...secret],12));
const open=spots.filter(p=>calm(p,16,7)&&nook.every(q=>dist(q,p)>5));
return{nook,secret,wild,need,event:(kind,slot)=>open[Math.floor(rng(kind+':'+k+':'+slot)()*open.length)]}}
window.ZPS={nooks,beasts,tone,nookArt,rareArt,hiddenArt,merchantArt,make};
})();
