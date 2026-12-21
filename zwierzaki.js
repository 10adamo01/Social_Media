(()=>{
'use strict';
if(window.obsstudio||self!==top||new URLSearchParams(location.search).has('obs'))return;
const species=[
['cat','Kot','Karmel','#f8ae68',0,'Wypatruje kursora nawet podczas drzemki.'],
['dog','Pies','Bruno','#cc8750',0,'Słyszy otwieranie paczki smakołyków z drugiego pokoju.'],
['bunny','Królik','Chmurka','#e6dbfc',0,'Skacze w rytm muzyki na starcie transmisji.'],
['fox','Lis','Iskra','#ff753c',400,'Ukrywa skarby za prawym monitorem.'],
['panda','Panda','Bambus','#edf1e9',650,'Przerwy na przekąski traktuje jak trening.'],
['penguin','Pingwin','Fala','#41638c',900,'Ślizga się po podkładce, gdy nikt nie patrzy.'],
['dragon','Smok','Żar','#4cd2b4',1500,'Pilnuje skarbów w Smoczej Kuźni.'],
['phoenix','Feniks','Zorza','#ff7552',2100,'Każdy powrót na LIVE wita deszczem iskier.'],
['ghost','Duszek','Echo','#a69aff',2800,'Mieszka w poświacie wyłączonego monitora.'],
['wolf','Kosmiczny wilk','Orion','#6074c7',3800,'Rozpoznaje gwiazdozbiory nawet na pikselowym niebie.'],
['gold','Złoty smok','Aurum','#ffbd32',4900,'Zbiera promienie światła w łuskach.'],
['avo','Awokado Zawloxa','Avo','#a7d95b',6500,'Z półki obok komputera prosto do Twojej kolekcji.']
];
const boxes=['Leśny gaj','Lodowa grań','Mgławica'],prices=[150,350,650],tones=['#77ebaa','#83dfff','#e297ff'],extras=[["mech","Leśny kot",0,"#83de96"],["paproc","Lis paproci",3,"#40b997"],["gaj","Strażnik gaju",6,"#aadb45"],["szron","Śnieżny królik",2,"#acddff"],["zefir","Wilk polarny",9,"#689dfb"],["zorza","Feniks zorzy",7,"#77f9ed"],["pyl","Gwiezdny duszek",8,"#da9cff"],["kometa","Smok komety",6,"#9659ff"],["kosmos","Kosmiczny lis",3,"#ff77bf"]];
extras.forEach(([id,name,base,c],k)=>species.push([id,name,name,c,Infinity,'Zbieraj fragmenty na wyprawach.']));
extras.push(['ember','Lis żaru',3,'#ec633d'],['mokka','Miś kawowy',4,'#c38958'],['luna','Księżycowy królik',2,'#ad8edf'],['jade','Jadeitowy pies',1,'#52dabc'],['onyx','Wilk onyksu',9,'#505478'],['storm','Smok burzy',6,'#4289df'],['sun','Słoneczny feniks',7,'#ffc450'],['void','Widmo otchłani',8,'#7437ab'],['time','Smok czasu',10,'#45eacc'],['prism','Lis pryzmatu',3,'#fa52c5']);
extras.slice(9).forEach(([id,n,b,c])=>species.push([id,n,n,c]));
const order=[0,1,2,3,4,5,12,13,15,21,22,23,24,6,8,16,17,25,7,9,14,18,26,10,19,20,27,28,29,30,11],grade=n=>n<7?0:n<13?1:n<18?2:n<23?3:n<27?4:n<30?5:6;
const ranks=['Podstawowy','Niepospolity','Rzadki','Epicki','Legendarny','Mityczny','Nie do zdobycia'],inks=['#c5d5e0','#76eba9','#79beff','#c999ff','#ff7887','#ffd064','#8ffffe'];
const rank=i=>grade(order.indexOf(i)),level=x=>Math.min(100,1+Math.floor(x/100)),evo=x=>[10,25,50].filter(t=>t<=level(x)).length;
function art(i,x=0,skin=null){
 if(i>=12){
 const k=i-12,t=Math.floor(k/3)%3,c=tones[t],shape=['M0 10Q-21 -6 8 -19Q17 5 0 10ZM0 10L5 -8','M0 -16L11 0 0 16 -11 0ZM0 -16V16M-11 0H11','M0 -17L5 -5 17 0 5 5 0 17 -5 5 -17 0 -5 -5Z'][t];
 return art(extras[k][2],x,i).replace('</svg>', '<g class="zmagic" fill="'+c+'">'+[[24,55],[193,79],[183,174]].map(([a,b],n)=>'<path transform="translate('+a+' '+b+') scale('+(1-n*.21)+')" d="'+shape+'"/>').join('')+'</g></svg>')
 }
 const [id,, ,fur]=species[skin??i],ink='#11192a',cream='#fff0ce',pink='#fb938d',hi=inks[rank(i)],dark='#26334a',a=evo(x);
 const path=(d,c='none',w=3)=>'<path d="'+d+'" fill="'+c+'" stroke-width="'+w+'"/>',o=(cx,cy,rx,ry,c,w=3)=>'<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'" stroke-width="'+w+'"/>',g=(s,cls='')=>'<g class="'+cls+'">'+s+'</g>',pair=s=>s+'<g transform="translate(220 0) scale(-1 1)">'+s+'</g>';
 const dragon=i===6||i===10,bird=i===5||i===7;
 let ears='',tail='',face='',crest='',feet='',body='',wings='';
 if([0,3,9].includes(i))ears=path('M52 93 Q39 66 44 31 Q55 27 89 60Z',fur)+path('M55 77L53 45 76 63Z',i===9?'#9aeaff':pink,2);
 if(i===1)ears=path('M75 64Q28 29 24 99Q20 137 50 126L66 91Z','#74442e')+path('M32 102Q31 81 42 70',cream,2);
 if(i===2)ears=o(80,52,19,46,fur)+o(80,49,10,31,pink,0);
 if(i===4)ears=o(62,70,25,24,dark)+o(61,69,13,13,'#505d74',1);
 if(dragon){
 ears=path('M60 92L30 59 59 62 70 76Z',fur)+path('M65 72Q44 48 61 19Q69 43 90 55Z',cream)+path('M59 40L70 36M61 52L77 46',ink,1.5);
 wings=path('M76 158Q42 117 8 114L21 132 10 151Q29 141 35 161Q49 154 66 177Z',fur)+path('M20 124L62 164 30 145',i===10?'#ff8b38':'#006973',2);
 crest=path('M92 65L91 35 110 46 126 26 132 64Z',fur);
 }
 if(i===7){crest=path('M72 78Q41 45 74 34L88 49Q77 24 118 7Q114 37 134 37L152 24 141 73Z',fur)+path('M98 57Q89 40 112 26Q105 46 130 51L121 69Z','#ffde64',1);wings=path('M81 148Q36 136 8 95Q8 127 26 134L11 131Q20 151 42 152L29 155 68 173Z','#ffb42c')+path('M25 121L64 153M35 142L64 158',fur,2)}
 if([0,1,3,9,6,10].includes(i)){
 tail=path('M140 183Q183 197 197 157Q206 127 186 112Q186 141 164 143L169 134Q146 146 140 183Z',fur)+path('M165 144Q187 143 186 113Q206 133 195 161L184 150 178 156Z',cream,2);
 }
 body=o(110,153,49,44,fur)+o(110,161,30,30,cream,1.5);
 feet=pair(o(80,187,23,12,bird?'#ffb434':i===4?dark:cream)+path('M73 198L74 192M81 198L81 192',ink,1.5));
 let head=path('M44 107C44 69 70 50 110 50S176 69 176 107Q184 152 110 151Q36 152 44 107Z',fur);
 if(i===8){body=path('M44 118Q38 49 112 45Q179 49 176 120Q173 155 195 168Q178 190 152 174Q135 208 108 181Q72 206 62 177Q28 190 25 162Q43 155 44 118Z',fur)+path('M56 93Q61 63 97 59',cream,4);head=feet='';crest=path('M83 47Q78 29 107 17L103 34Q118 25 127 34L116 50',fur)}
 if(i===11){body=path('M110 32Q153 30 163 89C222 229 1 229 57 89Q67 30 110 32Z','#317758')+path('M110 41Q144 41 155 94C208 214 13 214 65 94Q75 41 110 41Z',fur,2)+o(110,156,29,25,'#91452c')+path('M90 154Q95 139 108 139','#ffb16b',3);crest=path('M109 36Q78 31 77 9Q105 8 109 36Q119 9 143 14Q135 32 109 36Z','#65c683');head=feet=''}
 if([3,5,7,9].includes(i))face=pair(path('M110 101Q94 69 70 92Q61 112 51 115Q62 150 110 149',cream,0));
 if(i===4)face=pair(o(81,106,20,20,dark,0));
 if(i===1)face=o(83,100,26,29,'#905133',0)+o(110,129,29,19,cream,0);
 if(i===0)face=path('M92 54L97 73 103 51M108 51L114 69 121 51M46 107L63 112 46 117M175 107L157 112 175 117','#a85a37',0);
 if(i===9)face+=path('M79 72L101 77 114 60 136 74M106 68L109 60','#719aff',1)+o(101,77,3,3,'white',0);
 if(dragon)face=o(110,131,32,16,cream,2)+pair(o(99,128,2,2,ink));
 const eyes=pair(o(83,106,10,13,ink)+o(80,101,4,4,'white',0)+o(86,111,2,2,hi,0));
 const smile=bird?path('M96 118L110 111 124 118 110 130Z','#ffb024'):dragon?path('M103 136Q110 141 117 136'):i===11||i===8?path('M102 116Q110 126 118 116'):path('M104 117Q110 114 116 117L110 122Z',ink)+path('M99 126Q105 132 110 123Q115 132 121 126');
 let detail=pair(o(68,122,8,4,pink,0)+path('M65 121l-2 3M71 121l-2 3',cream,1));
 if([0,2,3].includes(i))detail+=pair(path('M59 120L31 116M59 126L34 132',ink,2));
 const badge=a?path('M76 150Q110 163 144 150L142 163Q110 177 78 163Z',a===1?'#e76a4e':a===2?'#7ce9ff':'#ffb941')+o(110,166,8,8,'#ffde72',2):'';
 const crown=a>=2?path('M87 54L77 25 97 37 110 14 123 37 143 25 133 54Z',a===3?'#ffc943':'#9febff')+o(110,42,5,5,'#ff6587',1):'';
 return '<svg viewBox="0 0 220 213" aria-hidden="true" stroke="'+ink+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">'+o(110,196,74,9,'#06092280',0)+g(g(tail,'ztail')+pair(g(wings,'zwing'))+body+feet+g((i===1?'':pair(g(ears,'zear')))+crest+head+(i===1?pair(g(ears,'zear')):'')+face+detail+g(eyes,'zeyes')+smile+crown,'zhead')+badge+pair(path('M66 144Q48 146 55 167Q67 178 79 160Z',i===4?dark:fur)+path('M58 157l6 -6M62 162l7 -7',cream,1)),'zbody')+pair(g(path('M24 64L28 76 39 80 28 83 24 94 21 83 10 80 21 76Z',a===3?'#fff':hi,1.6),'zstar'))+'</svg>';
}


const slots=['Miecz','Tarcza','Zbroja','Buty','Medalion','Pierścień'],icons=['⚔️','🛡️','🦺','🥾','📿','💍'],labels=['Atak','Obrona','Zdrowie','Szybkość','Szczęście','Krytyk'],tier=n=>Math.floor(n/30),slot=n=>Math.floor(n%30/5),val=n=>n==null?0:[1,6,13,26,46,76][tier(n)]+n%5*[1,1,3,4,7,11][tier(n)],item=n=>icons[slot(n)]+' '+slots[slot(n)]+' '+['mgły','żaru','nocy','burzy','świtu'][n%5]+' · +'+val(n)+' '+labels[slot(n)],idx=id=>species.findIndex(a=>a[0]===id);
function dressed(i,x,g={}){
 return art(i,x).replace('</svg>',slots.map((_,k)=>g[k]==null?'':'<text x="'+[30,178,110,110,110,58][k]+'" y="'+[161,160,182,205,158,179][k]+'" font-size="'+[39,38,33,22,18,16][k]+'" stroke="none" text-anchor="middle" style="filter:drop-shadow(0 0 4px '+inks[tier(g[k])]+')">'+icons[k]+'</text>').join('')+'</svg>')
}
function stats(x,g={}){
 const v=slots.map((_,k)=>val(g[k])),l=level(x);
 return '<div class="pzstats"><b>Moc '+(50+(l-1)*90+v.reduce((a,b)=>a+b)*12)+'</b>'+v.map((a,k)=>'<span>'+labels[k]+' +'+a+'</span>').join('')+'</div>'
}
function safe(s){const a=document.createElement('span');a.textContent=s;return a.innerHTML}
window.showCompanion=async(sb,id)=>{
 const panel=document.querySelector('#petPanel');if(!panel||!id)return;panel.dataset.uid=id;panel.replaceChildren();
 const {data:r}=await sb.rpc('pet_card',{owner_id:id});if(panel.dataset.uid!==id)return;
 if(!r){panel.textContent='Brak aktywnego pupila';return}
 const i=idx(r.active);if(i<0)return;
 panel.innerHTML=dressed(i,r.pet.xp,r.gear)+'<div><small>AKTYWNY PUPIL · '+ranks[rank(i)]+'</small><h3>'+safe(r.pet.name)+' · Poz. '+level(r.pet.xp)+'</h3>'+stats(r.pet.xp,r.gear)+'<small>'+r.pet.xp+' XP · Wyprawy: '+(r.wins||0)+'</small></div>'
};
const shelf=document.querySelector('#nova');
if(shelf){
 const box=document.createElement('div');box.className='pzshop';shelf.append(box);
 box.innerHTML='<h2>Wyposażenie pupila</h2><p>Każdy przedmiot ma jedną z 6 statystyk. W obrębie rzadkości wszystkie 30 wariantów ma równe szanse. Powtórki zostają w ekwipunku.</p><div class="pzgrid"></div>';
 let pending,buying=false;
 ['Drewniana','Starożytna','Smoczy skarbiec','Kosmiczna'].forEach((name,k)=>{
 const c=document.createElement('article'),price=[100,300,750,1500][k];c.style.setProperty('--tone',inks[k+2]);
 c.innerHTML='<svg viewBox="0 0 180 106" stroke="currentColor" fill="#141728" stroke-width="3"><path d="M25 42H155V94H25Z"/><path fill="currentColor" opacity=".22" d="M31 49H149V88H31Z"/><path d="M19 48V32Q19 11 42 11H138Q161 11 161 32V48ZM45 13V90M135 13V90"/><circle cx="90" cy="48" r="23"/><text x="90" y="58" font-size="29" text-anchor="middle" fill="currentColor" stroke="none">'+['♧','◇','♨','✦'][k]+'</text></svg><h3>'+name+'</h3>'+[60,30,10].map((p,t)=>'<p style="color:'+inks[k+t]+'">'+ranks[k+t]+' · '+p+'%</p>').join('')+'<button>Otwórz · '+price+' ZC</button><div role="status"></div><details><summary>90 przedmiotów</summary>'+Array.from({length:90},(_,j)=>'<p style="color:'+inks[tier(k*30+j)]+'">'+item(k*30+j)+'</p>').join('')+'</details>';
 box.querySelector('.pzgrid').append(c);const out=c.querySelector('[role=status]');
 c.querySelector('button').onclick=async()=>{
 if(buying||!confirm('Otworzyć skrzynkę „'+name+'” za '+price+' ZC?'))return;
 buying=true;out.textContent='Losowanie…';c.classList.add('rolling');
 try{
 pending??={k,t:crypto.randomUUID()};if(pending.k!==k){out.textContent='Najpierw ponów poprzedni zakup.';return}
 window.Nova?.unlock();
 const [{data,error}]=await Promise.all([window.buyPetGear(k,pending.t),new Promise(r=>setTimeout(r,850))]);
 if(error)throw error;pending=null;out.innerHTML='<p style="color:'+inks[tier(data.loot)]+'">'+item(data.loot)+'</p><a href="zwierzaki.html#sprzet">Załóż w ekwipunku →</a>';window.Nova?.reveal(tier(data.loot));
 }catch(e){if(e.code)pending=null;out.textContent=({starter:'Najpierw adoptuj pupila.',funds:'Za mało Z Coins.',login:'Zaloguj się.'})[e.message]||'Sprawdź połączenie i ponów zakup.'}
 finally{buying=false;c.classList.remove('rolling')}
 }
 });return
}
if(!document.getElementById('zoo'))return;
const $=id=>document.getElementById(id),root=$('zoo'),hero=$('petHero'),grid=$('petGrid'),msg=$('petStatus');
const cfg=window.ZAWLOX_CONFIG,sb=cfg&&window.supabase?.createClient(cfg.supabaseUrl,cfg.supabaseAnonKey);
let user=null,home={pets:{},total:0},selected=0,busy=false,ready=false,filter='all';
const threshold=i=>i>=11?Infinity:Math.max(species[i][4],home.active?100:0),need=i=>[10,25,50,100,200,500][rank(i)],bits=i=>home.game?.bits?.[species[i][0]]||0;
function el(tag,txt='',cls=''){let e=document.createElement(tag);e.className=cls;e.textContent=txt;return e}
function btn(txt,run,cls=''){let b=el('button',txt,cls);b.type='button';b.onclick=run;return b}
function render(){
 const i=selected,[id,title,suggest,,gate,story]=species[i],pet=home.pets[id],active=id===home.active,x=pet?.xp||0,l=level(x),missing=threshold(i)-home.total;
 const scene=el('div','','zscene'),info=el('div','','zinfo');
 hero.style.setProperty('--tone',inks[rank(i)]);scene.innerHTML=dressed(i,x,active?home.game?.gear:{});if(active)info.innerHTML=stats(x,home.game?.gear);
 info.append(el('small',ranks[rank(i)]+' / '+title+(active?' · Aktywny':'')),el('h2',pet?.name||title),el('p',story||'Zbieraj fragmenty na wyprawach.'));
 if(pet){
  const prog=el('progress');prog.max=100;prog.value=l===100?100:x%100;prog.setAttribute('aria-label','Postęp poziomu');
  info.append(el('strong','Poziom '+l+' · '+(l===100?'Pełna ewolucja':x%100+' / 100 XP')),prog,el('p','Ewolucja '+evo(x)+' z 3 · '+x+' XP'));
 }
 const row=el('div','','zrow');
 function form(rename){
  const f=el('form','','zrow'),input=el('input');input.placeholder='Imię pupila';input.value=pet?.name||suggest;input.minLength=2;input.maxLength=18;input.required=true;input.setAttribute('aria-label','Imię pupila');
  const submit=el('button',rename?'Zapisz imię':'Adoptuj za darmo','primary');f.append(input,submit);
  f.onsubmit=e=>{e.preventDefault();act(rename?'rename':'adopt',input.value.trim())};return f
 }
 if(!ready)row.append(btn('Połącz ponownie',init));
 else if(!user)row.append(btn('Zaloguj przez Discord',async()=>{const r=await sb.auth.signInWithOAuth({provider:'discord',options:{redirectTo:location.origin+location.pathname}});if(r.error)msg.textContent='Logowanie nie powiodło się.'},'primary'));
 else if(active){
  for(const [op,done,t] of [['feed',home.fed,'Nakarm'],['play',home.played,'Baw się']]){
   const b=btn(done?(op==='feed'?'Nakarmiono ✓':'Zabawa ✓'):t+' +15 XP',()=>act(op),'primary');b.disabled=done;row.append(b);
  }
  const d=el('details');d.append(el('summary','Zmień imię'),form(true));info.append(row,d)
 }else if(pet)row.append(btn('Ustaw jako aktywnego',()=>act('switch'),'primary'));
 else if(missing<=0)row.append(form(false));
 if(!active)info.append(row);
 if(!pet&&home.active&&(i===11||bits(i)>=need(i)))info.append(btn(i===11?'Sprawdź wymagania':'Wykluj pupila',()=>quest('hatch',0,id),'primary'));
 if(!pet)info.append(el('p',i===11?'30 pupili · 5 na poziomie 100 · 500 wypraw · 8 krain · 6 założonych mitycznych przedmiotów · 100 dni w zakładce Zwierzaki.':i>=12?bits(i)+' / '+need(i)+' fragmentów z wypraw':missing>0?'Do odblokowania brakuje '+missing+' XP kolekcji.':gate===0&&!home.active?'Pierwszy wybór jest darmowy. Pozostałe dwa odblokujesz po 100 XP.':'Możesz już dodać tego pupila do kolekcji.'));
 hero.replaceChildren(scene,info);
 $('zcount').textContent=Object.keys(home.pets).length+' / 31 · '+home.total+' XP kolekcji';
 $('zmine').hidden=!home.active;
 $('zmine').setAttribute('aria-pressed',String(filter==='mine'));
 grid.replaceChildren();
 order.forEach(j=>{const [key,label]=species[j];
  const mine=home.pets[key];if(filter==='mine'&&!mine)return;
  const b=btn('',()=>{selected=j;msg.textContent='';render();hero.scrollIntoView({block:'nearest'});hero.focus({preventScroll:true})},'zcard');
  b.style.setProperty('--tone',inks[rank(j)]);b.setAttribute('aria-pressed',String(i===j));b.innerHTML=art(j,mine?.xp);
  b.append(el('small',ranks[rank(j)]),el('strong',mine?.name||label),el('span',mine?(key===home.active?'Aktywny · ':'')+'Poz. '+level(mine.xp):j===11?'Sekret':j>=12?bits(j)+' / '+need(j)+' frag.':threshold(j)<=home.total?'Dostępny':threshold(j)+' XP'));grid.append(b)
 });panels();
}

let timer,offset=0;
async function quest(op,choice=0,target=''){
 if(busy)return;busy=root.inert=true;
 try{
 const {error,data}=await sb.rpc('pet_quest',{op,choice,target});if(error)throw error;
 offset=data.clock-Date.now()/1000;home=data;selected=idx(home.active);render();
 msg.textContent=data.gain?'+'+data.gain+' XP · '+species[idx(data.target)][1]+' · fragmenty +'+data.gift:op==='start'?'Wyprawa rozpoczęta.':op==='hatch'?'Nowy pupil w kolekcji!':'Zestaw zapisany.'
 }catch(e){msg.textContent=({power:'Zbyt niska moc.',locked:'Brakuje wymaganych osiągnięć.',wait:'Sprawdź czas wyprawy.'})[e.message]||'Odśwież stronę i sprawdź stan konta.'}
 finally{busy=root.inert=false}
}
function panels(){
 clearInterval(timer);
 const g=home.game||{},gear=g.gear||{},trip=g.trip,a=$('adventure'),bag=$('bag');
 bag.replaceChildren();a.replaceChildren();
 if(!home.active){bag.textContent=a.textContent='Najpierw wybierz kota, psa lub królika.';return}
 slots.forEach((s,k)=>{
 const c=el('article'),n=gear[k];c.append(el('strong',icons[k]+' '+s));
 if(n!=null)c.append(btn('Zdejmij · +'+val(n),()=>quest('remove',k)));
 Object.entries(g.bag||{}).filter(([id])=>slot(+id)===k).sort(([x],[y])=>y-x).forEach(([id,count])=>{
 const b=btn(item(+id)+' ×'+count+(+id===n?' ✓':''),()=>quest('equip',+id));b.style.borderColor=inks[tier(+id)];b.disabled=+id===n;c.append(b)
 });bag.append(c)
 });
 const zones=['Zielona polana','Zaczarowany las','Pustynia','Lodowa kraina','Wulkan','Mroczna twierdza','Kosmos','Kraina Awokado'];
 a.append(el('p','Wyprawy: '+(g.wins||0)+' · Krainy: '+Object.keys(g.boss||{}).length+'/8 · Dni: '+(g.days||0)+'/100'));
 if(trip){
 const b=btn('',()=>quest('claim'),'primary'),p=el('progress');p.max=trip.end-trip.start;
 a.append(el('h3',zones[trip.zone]+' · '+home.pets[trip.pet].name+' → '+species[idx(trip.target)][1]),p,b);
 function tick(){const t=Math.max(0,trip.end-Math.floor(Date.now()/1000+offset));p.value=p.max-t;b.disabled=t>0;b.textContent=t?'Powrót za '+t+' s':'Odbierz nagrodę'}
 tick();timer=setInterval(tick,1000);return
 }
 const z=el('select'),f=el('select');z.setAttribute('aria-label','Kraina');f.setAttribute('aria-label','Fragmenty');
 zones.forEach((s,k)=>z.add(new Option(s+' · moc '+[0,150,400,800,1500,3000,6000,10000][k],k)));
 for(const i of order.slice(0,30))if(!home.pets[species[i][0]])f.add(new Option(species[i][1]+' · '+bits(i)+'/'+need(i),species[i][0]));
 if(!f.length)f.add(new Option('Trening','cat'));
 a.append(z,f,btn('Wyślij na wyprawę',()=>quest('start',+z.value,f.value),'primary'))
}
async function act(action,pet_name=null){
 if(busy||!user)return;
 busy=true;root.inert=true;msg.textContent='Zapisywanie…';
 const speciesId=species[selected][0];
 try{
  if((await sb.auth.getSession()).data.session?.user.id!==user.id)throw Error('session');
  const {data,error}=await sb.rpc('pet_home',{action,species:speciesId,pet_name});if(error)throw error;
  home={...home,...data};selected=species.findIndex(x=>x[0]===home.active);render();
  msg.textContent=({feed:'Smacznego! +15 XP',play:'Udana zabawa! +15 XP',rename:'Imię zapisane.',switch:'Aktywny pupil zmieniony.',adopt:'Pupil dołączył do kolekcji!'})[action];
  if(['play','feed'].includes(action)){
   const stage=hero.querySelector('.zscene');stage.classList.add(action);stage.append(el('b',action==='play'?'★':'♥','zpop'))
  }
 }catch(e){let text=({bad_name:'Wpisz imię o długości od 2 do 18 znaków.',done:'Ta nagroda została już dziś odebrana.',changed:'Zmieniono aktywnego pupila.'})[e.message]||'Sprawdź stan kolekcji po odświeżeniu.';await init();msg.textContent=text}
 finally{busy=false;root.inert=false}
}
async function init(){
 ready=false;user=null;home={pets:{},total:0};filter='all';selected=0;
 try{
  const {data,error}=await sb.auth.getSession();if(error)throw error;
  user=data.session?.user;
  if(user){const r=await sb.rpc('pet_quest');if(r.error)throw r.error;home=r.data;offset=(home.clock||Date.now()/1000)-Date.now()/1000;selected=Math.max(0,species.findIndex(x=>x[0]===home.active))}
  ready=true;msg.textContent=user?'':'Zaloguj się, by wybrać pupila i zapisać postępy.';
 }catch{msg.textContent='Nie udało się połączyć z kontem.'}
 render()
}
$('zmine').onclick=()=>{filter=filter==='mine'?'all':'mine';if(filter==='mine')selected=species.findIndex(x=>x[0]===home.active);render()};
sb?.auth.onAuthStateChange((event,session)=>{if(ready&&!busy&&session?.user.id!==user?.id)setTimeout(init,0)});
function tabs(){
 if(location.hash==='#skrzynki'){history.replaceState(null,'','#kolekcja')}
 const buttons=[...document.querySelectorAll('#petTabs button')];
 buttons.forEach(b=>{const on=b.dataset.tab===(['#przygoda','#sprzet'].includes(location.hash)?location.hash.slice(1):'kolekcja');$(b.dataset.tab).hidden=!on;b.setAttribute('aria-pressed',String(on));b.onclick=()=>{location.hash=b.dataset.tab}})
}
window.addEventListener('hashchange',tabs);tabs();init();
})();