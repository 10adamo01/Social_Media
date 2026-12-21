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
const forms=['Maluch','Dorosły','Rozwinięty','Elitarny','Przebudzony','Ostateczna forma'],phase=x=>Math.floor(level(x)/20);
function metal(n){
 const k=slot(n),c=inks[tier(n)],r=3+n%5;
 return '<g stroke="#10162e" stroke-width="2.5" fill="'+c+'">'+[
 '<path d="M-5 8V-22L0 -32 5 -22V8H16V14H3V29H-3V14H-16V8Z"/><path d="M0 -21V5" stroke="white"/>',
 '<path d="M-22 -15L0 -24 22 -15Q24 12 0 24Q-24 12 -22 -15Z"/><path d="M-15 -11L0 -17 15 -11Q15 6 0 16Q-15 6 -15 -11Z" fill="#2c3858"/>',
 '<path d="M-37 -10L-24 -20Q0 -2 24 -20L37 -10 28 1 24 22H-24L-28 1Z"/><path d="M-21 6L0 15 21 6" fill="none"/>',
 '<path d="M-42 -9H-18V9H-54Q-57 -2 -42 -2ZM42 -9H18V9H54Q57 -2 42 -2Z"/>',
 '<path d="M-37 -13Q0 14 37 -13" stroke="'+c+'" stroke-width="4" fill="none"/><circle cy="5" r="10"/>',
 '<circle r="10" fill="none" stroke="'+c+'" stroke-width="5"/>'][k]+'<path transform="translate(0 '+[11,0,1,0,4,-10][k]+') scale('+(k===3?.01:1)+')" fill="'+['#93e7ff','#ff7654','#c694ff','#fff38b','#69ffc7'][n%5]+'" d="M0 -'+r+'L'+r+' 0 0 '+r+' -'+r+' 0Z"/></g>'
}
function dressed(i,x=0,g={}){
 g=g||{};const l=phase(x),c=inks[rank(i)],s=.79+.042*l;
 const wing='<path d="M85 148Q12 136 6 46L42 81 30 47 86 103Z" fill="'+c+'" opacity=".8"/>';
 return art(i,x).replace(/(<svg[^>]*>)/,'$1<g transform="translate(110 198) scale('+s+') translate(-110 -198)">'+(l>=3?wing+'<g transform="translate(220 0) scale(-1 1)">'+wing+'</g>':'')+(l>=4?'<circle class="orbit" cx="110" cy="106" r="98" stroke="'+c+'" stroke-dasharray="9 12" fill="none"/>':'')).replace('</svg>',(l>=1?'<path d="M69 144Q110 159 151 144L144 155 139 179 128 155Q94 161 69 151Z" fill="'+c+'"/>':'')+(l===5?'<path fill="gold" d="M71 38L58 5 88 23 110 0 132 23 162 5 149 38Z"/>':'')+[2,3,4,0,1,5].map(k=>g[k]==null?'':'<g transform="translate('+[37,178,110,110,110,65][k]+' '+[140,150,166,191,149,165][k]+') rotate('+(k===0?-25:0)+')">'+metal(g[k])+'</g>').join('')+'</g></svg>')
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
 if(location.pathname.endsWith('widz.html')&&(await sb.auth.getSession()).data.session?.user.id!==id){
 const challenge=document.createElement('button');challenge.className='btn btn-primary';challenge.textContent='Wyzwij pupila · 1 vs 1';panel.append(challenge);
 challenge.onclick=async()=>{challenge.disabled=true;const {error}=await sb.rpc('pet_duel',{cmd:'invite',ref:id});challenge.textContent=error?({limit:'Zaproszenie już wysłane lub limit wyzwań',pets:'Najpierw adoptuj pupila'}[error.message]||'Zaloguj się i spróbuj ponownie'):'Wysłano · ważne 24 h'}
 }
};
if(document.getElementById('shop')){
 window.petLoot={slots,inks,metal,stock:k=>Array.from({length:90},(_,i)=>{
 const n=k*30+i;
 return {id:'gear:'+n,n,g:tier(n),kind:slot(n),label:'Wyposażenie',name:item(n).slice(item(n).indexOf(' ')+1)}
 })};return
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
  info.append(el('strong','Poziom '+l+' · '+(l===100?'Pełna ewolucja':x%100+' / 100 XP')),prog,el('p',forms[phase(x)]+' · '+x+' XP'));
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
  b.style.setProperty('--tone',inks[rank(j)]);b.setAttribute('aria-pressed',String(i===j));b.innerHTML=dressed(j,mine?.xp);
  b.append(el('small',ranks[rank(j)]),el('strong',mine?.name||label),el('span',mine?(key===home.active?'Aktywny · ':'')+'Poz. '+level(mine.xp):j===11?'Sekret':j>=12?bits(j)+' / '+need(j)+' frag.':threshold(j)<=home.total?'Dostępny':threshold(j)+' XP'));grid.append(b)
 });panels();
}

const bosses=['Król mchów','Strażnik korzeni','Wąż piasków','Lodowy golem','Smok popiołu','Cień twierdzy','Pożeracz gwiazd','Król Awokado'],colors=['#88ed80','#3ee0ae','#ffbf6a','#85eaff','#ff7149','#bf96ff','#879cff','#bdf651'],gates=[0,150,400,800,1500,3000,6000,10000];
const realms=['Zielona polana','Zaczarowany las','Pustynia','Lodowa kraina','Wulkan','Mroczna twierdza','Kosmos','Kraina Awokado'];
const spells=['Deszcz zarodników','Ciernisty splot','Jadowity kolec','Lodowa iglica','Ognisty oddech','Widmowe ostrze','Puls supernowej','Pestka zagłady'];
function foe(k){
 const c=colors[k],dark='#101529',gold='#ffd76b',white='#fffee3';
 const p=(d,f=c)=>'<path d="'+d+'" fill="'+f+'"/>',o=(x,y,r,s,f)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+s+'" fill="'+f+'"/>',pair=s=>s+'<g transform="translate(220 0) scale(-1 1)">'+s+'</g>',gem=(x,y,r,f)=>p('M'+x+' '+(y-r)+'l'+r*.7+' '+r+' -'+r*.7+' '+r+' -'+r*.7+' -'+r+'Z',f);
 const crown=p('M69 62L59 20 90 38 110 6 130 38 161 20 151 62Z',gold)+gem(110,40,13,'#ff5770');
 const hands=pair(p('M42 110L12 123 4 160 31 182 59 164 65 130Z',k===3?'#5496da':'#886041')+p('M12 127L42 116 54 133 25 144Z',c));
 let body=[
 pair(o(54,182,32,18,'#39774c'))+p('M21 164Q13 84 68 64Q129 20 179 89Q202 133 196 168Q178 198 110 185Q30 201 21 164Z','#3c9964')+pair(o(44,119,30,30,'#69cc65')+o(62,88,31,29,'#7be474'))+o(110,84,46,37,c)+pair(p('M32 85L38 53H48L51 85Z',white)+p('M14 57Q42 8 68 58Z','#ff6644')+o(39,44,5,4,white))+crown,
 pair(p('M93 112L36 68 10 54 32 54 15 13 43 43 53 7 61 54 86 66 78 22 107 85Z','#955139')+p('M41 43Q0 41 6 17Q30 13 41 43Z'))+p('M48 193L69 137 52 68 110 48 168 68 151 137 172 193 122 174 110 206 96 174Z','#945738')+pair(p('M65 70L99 89 91 161 74 174 85 143Z','#ce8650'))+hands+gem(110,75,24,c),
 o(109,178,89,24,'#ba663d')+o(110,165,73,18,gold)+p('M96 175Q4 116 35 58Q110 4 185 58Q216 116 124 175Z','#d58e38')+pair(p('M83 146L47 109 40 77 69 60 59 89 85 123Z',dark))+p('M60 99Q78 52 110 53Q142 52 160 99L132 150H88Z',gold)+gem(110,65,21,'#35ede3')+pair(p('M79 132L92 160 98 133Z',white))+p('M107 139H113V158L126 168 110 164 94 168 107 158Z','#ff5065'),
 pair(p('M82 103L5 55 38 52 44 14 92 70Z','#a0f4ff'))+p('M34 157L43 92 70 61 94 13 110 53 140 8 149 64 178 82 187 162 150 196H70Z','#4384be')+p('M48 87L78 48 115 73 145 38 169 89 110 100Z',white)+hands+gem(110,158,30,c),
 pair(p('M99 130Q67 7 3 39L25 66 4 104 42 100 26 146Z','#b73336')+p('M60 85L19 9 81 59Z',gold))+p('M41 188L64 134 49 75 94 61 110 18 126 61 171 75 156 134 179 188 110 206Z','#87243c')+p('M55 80L110 103 165 80 149 132 110 162 71 132Z','#ed5334')+pair(p('M66 141L84 167 90 140Z',white))+gem(110,69,17,gold),
 p('M14 196L43 123 60 56 110 5 160 56 177 123 206 196 145 175 110 206 83 172Z','#4a337f')+pair(p('M73 87L28 21 29 92 58 122 16 109 68 168Z','#9160cd'))+p('M64 74L110 48 156 74 143 139 110 177 77 139Z',dark)+gem(110,68,16,c)+p('M99 132L110 153 121 132Z',white),
 pair(p('M92 124L4 57 43 61 26 15 102 73Z','#7157cc'))+o(110,115,81,79,'#28205b')+o(110,115,64,62,dark)+'<g class="starwheel">'+Array.from({length:8},(_,n)=>'<g transform="rotate('+45*n+' 110 115)">'+gem(110,39,16,c)+'</g>').join('')+'</g>'+o(110,114,52,29,'#b79fff')+o(110,114,27,27,'#fdf6cf')+gem(110,114,23,dark),
 p('M40 190Q23 169 46 118L63 79Q110 0 157 79L174 118Q197 169 180 190L162 175 154 201 66 201 58 175Z','#469436')+p('M54 142Q86 -3 110 53Q145 16 166 142Q180 194 110 194Q40 194 54 142Z','#d2f477')+o(110,159,32,31,'#af5a31')+o(101,151,9,7,'#ffbf68')+pair(p('M43 149L7 121 2 153 29 179 63 170Z',gold))+crown
 ][k];
 if(k!==6)body+=pair(p('M63 93L102 104 98 122 76 117Z',dark)+p('M75 101L96 108 93 115 81 112Z',k===7?'#ff525a':white));
 return '<svg viewBox="-4 -4 228 218" stroke="'+dark+'" stroke-width="3.5" stroke-linejoin="round" aria-hidden="true">'+body+'</svg>'
}
function landscape(k){
 const [sky,haze,far,land]=[['284489','ffd187','638777','174944'],['120d38','38d2bf','21656e','0d2f3e'],['903861','ffd67c','d06642','6a3240'],['353994','9dfaff','708bd2','233c74'],['290e39','ff6326','ad3131','44192b'],['100924','bb84ff','573a89','241c45'],['080927','ac5cee','5246a0','1a1740'],['066378','ffe174','78a940','22553b']][k],c=colors[k];
 const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const scene=[
 '<path d="M-50 0L0 -110 50 0Z"/><circle cy="-85" r="44"/><circle cx="-24" cy="-69" r="32"/>',
 '<path d="M-55 0Q-7 -50 -42 -320H46Q6 -50 62 0L10 -18Z"/><path d="M-60 -320Q0 -30 62 -320" fill="none" stroke="#326269" stroke-width="5"/>',
 '<path d="M-130 0L0 -173 130 0Z"/><path d="M0 -173L130 0H44Z" fill="#401f32" opacity=".58"/>',
 '<path d="M-100 0L-23 -160 0 -95 46 -230 92 0Z"/><path fill="#d2fbff" d="M18 -147L46 -230 65 -135 38 -163Z"/>',
 '<path d="M-190 0L-26 -168H26L190 0Z"/><path fill="#ffa536" d="M-27 -169H26L61 -133 19 -147 43 -85 0 -146 -63 -98Z"/>',
 '<path d="M-87 0V-116H-62V-172L-34 -241 -8 -172V-113H18V-145L39 -204 61 -145V-95H85V0Z"/><path stroke="#e6c6ff" stroke-width="6" d="M-34 -155v20m71 14v20m-43 35v19"/>',
 '<circle cy="-99" r="68"/><ellipse cy="-99" rx="100" ry="15" fill="none" stroke="#e4ccff" stroke-width="7" transform="rotate(-24 0 -99)"/>',
 '<path d="M-36 0L-12 -152H12L36 0Z"/><path d="M-104 -114Q-60 -206 0 -156Q60 -206 104 -114L30 -143 64 -69 0 -132 -64 -69 -30 -143Z"/>'
 ][k];
 const key='land'+k;
 return '<svg class="land" viewBox="0 0 960 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="'+key+'" x2="0" y2="1"><stop stop-color="#'+sky+'"/><stop offset=".74" stop-color="#'+haze+'"/></linearGradient></defs><rect width="960" height="400" fill="url(#'+key+')"/><circle cx="428" cy="142" r="79" fill="#fff" opacity=".1"/><circle cx="428" cy="142" r="54" fill="#ffefbd" opacity=".85"/>'+rep(65,i=>'<circle cx="'+(i*157+i*i*23)%960+'" cy="'+(i*71+i*i*17)%215+'" r="'+(i%3+.5)+'" fill="white" opacity=".45"/>')+'<path fill="#'+far+'" d="M0 235L156 130 298 264 365 215 525 259 745 119 960 206V400H0Z"/>'+rep(9,i=>'<g fill="#'+land+'" opacity="'+(i%2?.54:.83)+'" transform="translate('+i*120+' 310) scale('+(i===4?.23:.49+(i*7%5)*.16)+')">'+scene+'</g>')+'<path d="M0 273Q345 321 570 289T960 270V400H0Z" fill="#'+land+'"/><path d="M0 348Q430 303 960 350V400H0Z" fill="#060a20" opacity=".58"/>'+[240,720].map(x=>'<ellipse cx="'+x+'" cy="329" rx="148" ry="24" fill="#091325" stroke="'+c+'" stroke-width="3"/><ellipse cx="'+x+'" cy="329" rx="131" ry="17" fill="'+c+'" opacity=".22"/>').join('')+'</svg>'
}
function battlefield(k,id,kit){
 const s=el('div','','wild');s.style.setProperty('--beam',colors[k]);
 s.innerHTML=landscape(k)+'<div class="fighter ally">'+dressed(idx(id),home.pets[id]?.xp||0,kit)+'</div><div class="fighter enemy">'+foe(k)+'</div><i class="bolt"></i><i class="counter">'+['✿','⌁','◆','❄','☄','⚔','✦','●'][k]+'</i><i class="burst">✷</i><b class="hitText">−2 s</b><div class="caption" aria-live="polite"><strong>'+bosses[k]+'</strong><span>'+spells[k]+'</span></div>';
 return s
}
let areaId=0;
function atlas(z,g,zones){
 const panel=el('div','','world'),m=el('div','','trail'),scene=el('div'),title=el('h3');
 panel.append(title,scene,m);
 zones.forEach((name,k)=>{const b=btn('',()=>{z.value=k;z.onchange()});b.style.setProperty('--beam',colors[k]);b.innerHTML=foe(k);b.append(el('span',(g.boss?.[k]?'✓ ':'')+name),el('small',gates[k]+' mocy'));b.setAttribute('aria-label',name);m.append(b)});
 z.value=areaId;z.onchange=()=>{areaId=+z.value;title.textContent='0'+(areaId+1)+' / 08   ·   '+zones[areaId];scene.replaceChildren(battlefield(areaId,home.active||'cat',g.gear));m.querySelectorAll('button').forEach((b,k)=>b.setAttribute('aria-pressed',String(areaId===k)))};
 z.onchange();return [panel]
}
function fight(trip,a){
 const stage=battlefield(trip.zone,trip.pet,trip.kit??home.game.gear);
 const hit=btn('Wspomóż atak',()=>quest('strike'),'primary');a.append(stage,hit);
 return hit
}
let seq=0;
async function arena(cmd='list',ref=null){
 const area=$('duelList'),n=++seq;area.textContent='Ładowanie…';
 if(!user){area.textContent='Zaloguj się, by walczyć.';return}
 const {data,error}=await sb.rpc('pet_duel',{cmd,ref});
 if(seq!==n)return;
 area.replaceChildren();
 if(error||!data?.length){area.textContent=error?'Nie udało się odświeżyć pojedynków.':'Brak pojedynków. Wyzwij widza na jego profilu.';return}
 for(const r of data){
 const row=el('article','','duel');row.append(el('strong',r.rival));
 if(r.status==='open'){
 if(!r.sent)row.append(btn('Przyjmij',()=>arena('accept',r.id),'primary'));
 row.append(btn(r.sent?'Wycofaj zaproszenie':'Odrzuć',()=>arena('cancel',r.id)))
 }else{
 const [l,h]=r.sent?r.cards:[...r.cards].reverse(),stage=el('div','','bout');
 stage.innerHTML=dressed(idx(l.active),l.pet.xp,l.gear)+'<b>VS</b>'+dressed(idx(h.active),h.pet.xp,h.gear);
 stage.classList.add(r.won?'leftWins':'rightWins');const d=el('details'),result=el('summary',(r.won?'Wygrana':'Przegrana')+' · '+l.power+' vs '+h.power);
 d.append(result,stage,el('p',l.pet.name+' kontra '+h.pet.name));row.append(d);d.open=cmd==='accept'&&ref===r.id
 }area.append(row)
 }
}
$('refreshDuels').onclick=()=>arena();
let timer,offset=0;
async function quest(op,choice=0,target=''){
 if(busy)return;busy=root.inert=true;
 try{
 const {error,data}=await sb.rpc('pet_quest',{op,choice,target});if(error)throw error;
 offset=data.clock-Date.now()/1000;home=data;selected=idx(home.active);render();if(op==='strike')$('adventure').querySelector('.wild')?.classList.add('heavy');
 msg.textContent=data.gain?'+'+data.gain+' XP · '+species[idx(data.target)][1]+' · fragmenty +'+data.gift:op==='strike'?'Trafienie! −2 s':op==='start'?'Wyprawa rozpoczęta.':op==='hatch'?'Nowy pupil w kolekcji!':'Zestaw zapisany.'
 }catch(e){msg.textContent=({power:'Zbyt niska moc.',locked:'Brakuje wymaganych osiągnięć.',wait:'Sprawdź czas wyprawy.'})[e.message]||'Odśwież stronę i sprawdź stan konta.'}
 finally{busy=root.inert=false}
}
function panels(){
 clearInterval(timer);
 const g=home.game||{},gear=g.gear||{},trip=g.trip,a=$('adventure'),bag=$('bag');
 bag.replaceChildren();a.replaceChildren();
 if(!home.active){bag.textContent='Najpierw wybierz kota, psa lub królika.';const z=el('select');realms.forEach((s,i)=>z.add(new Option(s,i)));a.append(...atlas(z,g,realms),el('p','Podgląd walki · Adoptuj pupila, żeby rozpocząć wyprawę.'));return}
 slots.forEach((s,k)=>{
 const c=el('article'),n=gear[k];c.append(el('strong',icons[k]+' '+s));
 if(n!=null)c.append(btn('Zdejmij · +'+val(n),()=>quest('remove',k)));
 Object.entries(g.bag||{}).filter(([id])=>slot(+id)===k).sort(([x],[y])=>y-x).forEach(([id,count])=>{
 const b=btn(item(+id)+' ×'+count+(+id===n?' ✓':''),()=>quest('equip',+id));b.insertAdjacentHTML('afterbegin','<svg width="40" height="40" viewBox="-58 -36 116 72" aria-hidden="true">'+metal(+id)+'</svg>');b.style.borderColor=inks[tier(+id)];b.disabled=+id===n;c.append(b)
 });bag.append(c)
 });
 const zones=realms;
 a.append(el('p','Wyprawy: '+(g.wins||0)+' · Krainy: '+Object.keys(g.boss||{}).length+'/8 · Dni: '+(g.days||0)+'/100'));
 if(trip){
 const b=btn('',()=>quest('claim'),'primary'),p=el('progress');p.max=Math.max(1,trip.end-trip.start);const hit=fight(trip,a);p.setAttribute('aria-label','Pozostała wytrzymałość bossa');
 a.append(el('h3',zones[trip.zone]+' · '+home.pets[trip.pet].name+' → '+species[idx(trip.target)][1]),p,b);
 function tick(){const t=Math.max(0,trip.end-Math.floor(Date.now()/1000+offset));const cooldown=Math.max(0,(trip.hit||0)+3-Math.floor(Date.now()/1000+offset));if(!t)a.querySelector('.wild').classList.add('won');hit.disabled=t===0||cooldown>0;hit.textContent=t===0?'Boss pokonany':cooldown?'Ładowanie '+cooldown+' s':'Wspomóż atak · −2 s';p.value=t;b.disabled=t>0;b.textContent=t?'Powrót za '+t+' s':'Odbierz nagrodę'}
 tick();timer=setInterval(tick,1000);return
 }
 const z=el('select'),f=el('select');z.setAttribute('aria-label','Kraina');f.setAttribute('aria-label','Fragmenty');
 zones.forEach((s,k)=>z.add(new Option(s+' · moc '+[0,150,400,800,1500,3000,6000,10000][k],k)));
 for(const i of order.slice(0,30))if(!home.pets[species[i][0]])f.add(new Option(species[i][1]+' · '+bits(i)+'/'+need(i),species[i][0]));
 if(!f.length)f.add(new Option('Trening','cat'));
 a.append(...atlas(z,g,zones),z,f,btn('Wyślij na wyprawę',()=>quest('start',+z.value,f.value),'primary'))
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
  ready=true;if(location.hash==='#pojedynki')arena();msg.textContent=user?'':'Zaloguj się, by wybrać pupila i zapisać postępy.';
 }catch{msg.textContent='Nie udało się połączyć z kontem.'}
 render()
}
$('zmine').onclick=()=>{filter=filter==='mine'?'all':'mine';if(filter==='mine')selected=species.findIndex(x=>x[0]===home.active);render()};
sb?.auth.onAuthStateChange((event,session)=>{if(ready&&!busy&&session?.user.id!==user?.id)setTimeout(init,0)});
function tabs(){
 if(location.hash==='#skrzynki'){history.replaceState(null,'','#kolekcja')}
 if(location.hash==='#pojedynki')arena();const buttons=[...document.querySelectorAll('#petTabs button')];
 buttons.forEach(b=>{const on=b.dataset.tab===(['#przygoda','#sprzet','#pojedynki'].includes(location.hash)?location.hash.slice(1):'kolekcja');$(b.dataset.tab).hidden=!on;b.setAttribute('aria-pressed',String(on));b.onclick=()=>{location.hash=b.dataset.tab}})
}
window.addEventListener('hashchange',tabs);tabs();init();
})();