(()=>{
'use strict';
const $=id=>document.getElementById(id),view=$('view'),nav=$('switch'),notice=$('notice');
const config=window.ZAWLOX_CONFIG,db=window.supabase?.createClient(config.supabaseUrl,config.supabaseAnonKey);
const invite=new URLSearchParams(location.search).get('m');
const arena=location.pathname.endsWith('/arena.html');
if(!arena&&(invite||location.hash==='#arena')){location.replace('arena.html'+location.search+location.hash);return}
let page=arena?'arena':location.hash.slice(1)||'pass',session=null,state=null,room=null,timer=null,tick=null,serial=0,busy=false;
const metrics={watch:'Minuty oglądania',play:'Nagradzane minigierki',quest:'Odebrane zadania dnia',ap:'AP za aktywność'};
const modes={gravity:'Grawitacja',grid:'Czwórka'};
const prizes={nova:'Losowy przedmiot NOVA',legend:'Legendarny lub mityczny przedmiot',frame:'Ramka Orbita',name:'Kolor Prąd polarny',banner:'Tło Horyzont'};
const tabs={pass:'Zawlox Pass',missions:'Misje',events:'Wydarzenia'};
function el(tag,txt,cls){let a=document.createElement(tag);if(txt!=null)a.textContent=txt;if(cls)a.className=cls;return a}
const box=(cls='tilez')=>el('div',null,cls),p=t=>el('p',t),h=t=>el('h2',t),small=t=>el('small',t);
function btn(t,fn,hot=false){let b=el('button',t,hot?'hot':'');b.type='button';b.onclick=fn;return b}
function link(t,url){let a=el('a',t,'link');a.href=url;return a}
function progress(n,max){let pr=el('progress');pr.max=max;pr.value=Math.min(n,max);pr.setAttribute('aria-label',n+' / '+max);return pr}
function msg(t){notice.textContent=t;if(t&&notice.getBoundingClientRect().top<0)notice.scrollIntoView({block:'nearest'})}
function error(e){let messages={already_claimed:'Nagroda już odebrana.',not_ready:'Nagroda jeszcze niedostępna.',closed:'Wydarzenie zostało zamknięte.',owner_only:'Panel tylko dla właściciela.',occupied:'To miejsce jest już zajęte.',occupied_cell:'Wybierz inne pole.',wait_turn:'Teraz ruch przeciwnika.',slow_down:'Zaczekaj chwilę przed kolejną grą.',active_drop:'Skrzynka jest już dostępna.',login_required:'Zaloguj się ponownie.'};msg(messages[e?.message]||'Nie udało się wykonać operacji. Odśwież widok i spróbuj ponownie.')}
async function call(action,arg={},duel=false){
 const {data,error}=await db.rpc(duel?'z_duel':'z_season',{action,arg});if(error)throw error;return data
}
async function run(fn){if(busy)return;busy=true;msg('');try{await fn()}catch(e){error(e)}finally{busy=false}}
function act(action,arg){return run(async()=>{
 const out=await call(action,arg);
 await refresh();
 if(out.reward){msg('Odebrano · '+[out.ap?'+'+out.ap+' AP':'',out.zc?'+'+out.zc+' ZC':'',out.item].filter(Boolean).join(' · '));document.dispatchEvent(new Event('zawlox-points-changed'))}
 else msg(action==='vote'?'Typ zapisany.':'Zapisano.');
})}
function drawTabs(){nav.replaceChildren();for(const [id,title] of Object.entries({...tabs,...(state?.owner?{owner:'Panel właściciela'}:{})})){
 const b=btn(title,()=>go(id));b.setAttribute('aria-pressed',String(page===id));nav.append(b)
}}
function go(id){clearTimeout(timer);clearInterval(tick);room=null;page=id;history.replaceState(null,'',arena?'arena.html':'sezony.html#'+id);window.dispatchEvent(new Event('z-section'));msg('');refresh().catch(error)}
function claim(card,r,ready){if(r.claimed)card.append(el('strong','✓ Odebrano','won'));else if(ready)card.append(btn('Odbierz',()=>act('claim',{key:r.key}),true));else card.append(p('W trakcie'))}
function pass(){
 const lvl=Math.min(30,Math.floor(state.score/50)),top=box();
 top.append(small('Sezon '+state.month.slice(4)+' / '+state.month.slice(0,4)),h('Poziom '+lvl+' / 30'),p(state.score+' AP w tym miesiącu · '+(lvl<30?((lvl+1)*50-state.score)+' AP do kolejnego poziomu':'Wszystkie poziomy odblokowane')),progress(state.score,1500),p('Co 50 AP odblokowujesz nagrodę. Odbierz ją przed końcem miesiąca według czasu polskiego. Przedmioty trafiają do sklepiku, gdzie możesz je założyć.'),link('Sklepik · '+state.balance+' ZC','sklep.html'));
 view.append(top,h('Nagrody sezonu'));
 const grid=box('track');
 for(let r of state.pass){
 const c=box('tilez'+(r.loot?' special':'')+(r.ready&&!r.claimed?' ready':''));
 c.append(small('Poziom '+r.level),el('div',r.loot?({nova:'✧',legend:'♛',frame:'◎',name:'Aa',banner:'◩'})[r.loot]:'◉','loot'),el('strong',r.loot?prizes[r.loot]:r.zc+' ZC'),small(r.level*50+' AP'));
 claim(c,r,r.ready);grid.append(c)
 }view.append(grid)
}
function missions(){
 view.append(p('Tydzień zaczyna się w poniedziałek. Miesiąc zaczyna się pierwszego dnia. Odbierz nagrody przed resetem o północy czasu polskiego.'));
 for(let period of ['w','m']){
 view.append(h(period==='w'?'Misje tygodniowe':'Misje miesięczne'));let grid=box('cards');
 for(let r of state.missions.filter(r=>r.key.startsWith(period))){
 let c=box();c.append(small('+'+r.ap+' AP · +'+r.zc+' ZC'),el('h3',metrics[r.metric]),p(r.count+' / '+r.target),progress(r.count,r.target));claim(c,r,r.count>=r.target);grid.append(c)
 }view.append(grid)}
}
function eventCard(e,owner){
 const c=box(),row=box('row'),date=new Date(e.ends).toLocaleString('pl-PL',{timeZone:'Europe/Warsaw',dateStyle:'short',timeStyle:'short'});
 c.append(small(({pick:'Typowanie',goal:'Cel społeczności',drop:'Skrzynka LIVE'})[e.kind]),el('h3',e.title),p((e.closed?'Koniec: ':'Do ')+date+' · Warszawa'));
 if(e.kind==='drop'){c.append(link('Przejdź do LIVE','./#teraz'));return c}
 c.append(el('strong','+'+e.reward+' AP i +'+e.reward+' ZC'));
 if(e.kind==='goal')c.append(p(metrics[e.metric]+' · '+e.total+' / '+e.target+' · Twój wkład: '+e.mine),progress(e.total,e.target));
 if(e.kind==='pick'){
 c.append(p('Liczba typów: '+e.entries+(e.choice!==null?' · Twój typ: '+(e.choice?'Tak':'Nie'):'')+(e.answer!==null?' · Wynik: '+(e.answer?'Tak':'Nie'):e.closed?' · Trwa oczekiwanie na wynik':'')));
 if(!owner&&!e.closed&&e.choice===null)for(let choice of [true,false])row.append(btn(choice?'Tak':'Nie',()=>act('vote',{id:e.id,choice})));
 }
 if(owner){
 if(e.kind==='pick'&&e.answer===null){
 if(!e.closed)row.append(btn('Zamknij typowanie',()=>act('lock',{id:e.id})));
 for(let answer of [true,false]){let t='Wynik: '+(answer?'Tak':'Nie');row.append(btn(t,()=>{if(confirm(e.title+' — '+t+'? Wyniku nie można zmienić.'))act('resolve',{id:e.id,answer})}))}
 }
 if(e.answer===null&&!(e.kind==='goal'&&e.total>=e.target))row.append(btn('Anuluj wydarzenie',()=>{if(confirm('Anulować „'+e.title+'”?'))act('cancel',{id:e.id})}));
 }else if(e.claimed)row.append(el('b','✓ Odebrano','won'));else if(e.won)row.append(btn('Odbierz nagrodę',()=>act('event',{id:e.id}),true));
 c.append(row);return c
}
function events(owner){
 if(owner){
 const form=el('form',null,'tilez');
 form.innerHTML=`<h3>Nowe wydarzenie</h3><label>Rodzaj<select name="kind"><option value="pick">Typowanie tak / nie</option><option value="goal">Cel społeczności</option></select></label><label>Pytanie lub nazwa celu<input name="title" minlength="3" maxlength="120" required></label><div hidden><label>Co liczymy<select name="metric"><option value="play">Gry</option><option value="watch">Minuty oglądania</option><option value="quest">Zadania</option><option value="ap">AP za aktywność</option></select></label><label>Cel<input type="number" min="1" max="100000000" name="target" value="100" required></label></div><label>Czas w minutach<input name="minutes" type="number" min="1" max="44640" value="10" required></label><label>Nagroda dla każdej osoby · tyle samo AP i ZC<input name="reward" type="number" min="1" max="100" value="25" required></label><button class="hot">Opublikuj</button>`;
 form.elements.kind.onchange=()=>{const goal=form.elements.kind.value==='goal';form.querySelector('div').hidden=!goal;form.elements.minutes.value=goal?10080:10};
 form.onsubmit=e=>{e.preventDefault();const arg=Object.fromEntries(new FormData(form));if(confirm('Opublikować „'+arg.title+'” na '+arg.minutes+' min? Nagroda dla każdej uprawnionej osoby: '+arg.reward+' AP i '+arg.reward+' ZC.'))act('create',arg)};
 view.append(form,h('Skrzynki LIVE'),p('Automatyczne rozdanie co 8–18 minut aktywności LIVE. Odbiór przez 60 sekund. Wymagana naliczona minuta LIVE w ostatnich 100 sekundach.'),btn(state.auto?'Wyłącz automatyczne':'Włącz automatyczne',()=>act('auto',{enabled:!state.auto})),btn('Rozdaj teraz',()=>{if(confirm('Uruchomić skrzynkę na 60 sekund?'))act('create',{kind:'drop'})},true));
 }else view.append(p('Typujesz raz, bez stawki. Do celu społecznościowego dołączasz przez aktywność w czasie wydarzenia. Po sukcesie każdy uczestnik może odebrać nagrodę.'),link('Skrzynki podczas LIVE →','./#teraz'));
 view.append(h('Wydarzenia'),btn('Odśwież',()=>run(refresh)));
 if(!state.events.length)view.append(p('Brak wydarzeń. Nowe cele i typowania pojawią się tutaj.'));
 const grid=box('cards');for(const e of state.events)grid.append(eventCard(e,owner));view.append(grid);
}
function duel(action,arg){return run(async()=>{const t=++serial;clearTimeout(timer);try{const d=await call(action,arg,true);if(t===serial)showRoom(d)}catch(e){if(room&&t===serial)showRoom(room);throw e}})}
function practice(mode){
 const board=box('board'),caption=h(modes[mode]),label=el('h3'),cells=Array(42).fill(0);
 let turn=1,over=false;
 const describe=()=>{label.textContent=turn===1?'Ruch 1 · koło':'Ruch 2 · kwadrat';label.className=turn===1?'cyan':'amber'};
 describe();view.replaceChildren(btn('← Wróć',()=>{view.replaceChildren();refresh().catch(error)}),caption,p('Dwie osoby na jednym ekranie · bez punktów. Ułóż cztery znaki w linii.'),label,board,btn('Zagraj ponownie',()=>practice(mode)));
 function move(i){
 if(over)return;
 if(mode==='gravity'){i=35+i%7;while(i>=0&&cells[i])i-=7}
 if(i<0||cells[i])return;
 cells[i]=turn;const b=board.children[i];b.className=turn===1?'a':'b';b.setAttribute('aria-label',turn===1?'Koło':'Kwadrat');
 for(let [x,y] of [[1,0],[0,1],[1,1],[1,-1]]){
 let line=[i];for(let sign of [-1,1])for(let n=1;n<4;n++){
 let col=i%7+sign*x*n,row=Math.floor(i/7)+sign*y*n;
 if(col<0||col>6||row<0||row>5||cells[7*row+col]!==turn)break;
 line.push(7*row+col)
 }
 if(line.length>=4){over=true;label.textContent='Wygrywa gracz '+turn+'!';line.forEach(j=>board.children[j].style.outline='2px solid white');return}
 }
 if(cells.every(Boolean)){label.textContent='Remis';over=true;return}
 turn=3-turn;describe()
 }
 cells.forEach((v,i)=>{const b=btn('',()=>move(i));b.setAttribute('aria-label','Pole '+(i+1));board.append(b)})
}
function localOptions(){
 const row=box('row');for(const mode in modes)row.append(btn(modes[mode],()=>practice(mode)));
 view.append(h('Dwie osoby na jednym ekranie'),p('Zagrajcie bez logowania, bez punktów i bez limitu czasu.'),row)
}
function lobby(info){view.append(link('Znajomi i zaproszenia →','profil.html#znajomi'));
 view.append(h('Arena 1 na 1'),p('Wygrane: '+info.wins+' · Ułóż cztery znaki w pionie, poziomie lub po skosie. Masz 90 sekund na ruch. Pełny mecz daje obu graczom po 3 AP i 3 ZC w ramach limitu 10 gier dziennie. Poddanie i upływ czasu nie dają punktów.'));
 const grid=box('cards');
 for(let mode of Object.keys(modes)){
 const c=box(),row=box('row');
 c.append(small(mode==='grid'?'◇  Taktyka':'↓  Żetony'),h(modes[mode]),p(mode==='grid'?'Zajmij dowolne wolne pole na planszy.':'Wybierz kolumnę. Żeton spadnie na najniższe wolne pole.'));
 row.append(btn('Szukaj rywala',()=>duel('find',{mode}),true),btn('Zaproś znajomego',()=>duel('create',{mode})));c.append(row);grid.append(c)
 }view.append(grid);
 localOptions();if(info.recent.length){view.append(h('Ostatnie mecze'));for(const m of info.recent)view.append(btn(modes[m.mode]+' · '+m.state,()=>duel('status',{id:m.id})))}
}
function showRoom(d){
 clearTimeout(timer);clearInterval(tick);
 const t=serial;room=d;view.replaceChildren();
 const turn=1+d.moves%2,active=d.result===null,ours=d.mine===turn;
 const row=box('row'),clock=el('strong'),heading=h(modes[d.mode]);
 row.append(btn('← Arena',()=>go('arena')),clock);
 if(active)row.append(btn(d.joined?'Poddaj się':'Anuluj',()=>{if(confirm('Zakończyć pojedynek?'))duel('leave',{id:d.id})}));
 view.append(row,heading);
 const title=!active?(d.result===0?(d.joined?'Remis':'Zaproszenie wygasło'):d.result===d.mine?'Wygrywasz!':'Wygrywa przeciwnik'):!d.joined?'Oczekiwanie na rywala…':ours?'Twój ruch':'Ruch rywala';
 view.append(el('h3',title,ours?'cyan':'amber'),p((d.mine===1?'Twój znak: turkusowe koło':'Twój znak: złoty kwadrat')+(d.joined?' · Rywal: '+(d.opponent||'Gracz'):'')+' · '+(d.mode==='grid'?'Wybierz pole':'Wybierz kolumnę')));
 if(!d.joined&&active&&d.direct)view.append(p('Wysłano zaproszenie do znajomego. Ma 10 minut na dołączenie.'));
 if(!d.joined&&active&&!d.direct){
 const url=new URL('arena.html?m='+d.id,location.href).href;
 const input=el('input');input.readOnly=true;input.value=url;input.setAttribute('aria-label','Link do pojedynku');
 view.append(p(d.listed?'Szukamy rywala. Możesz również wysłać ten link.':'Wyślij link drugiemu graczowi. Zaproszenie jest ważne 10 minut.'),input,btn('Kopiuj link',async()=>{try{await navigator.clipboard.writeText(url);msg('Skopiowano zaproszenie')}catch{input.select();msg('Skopiuj zaznaczony adres')}}));
 }
 if(d.joined){
 const board=box('board');Array.from(d.board).forEach((v,i)=>{
 const b=btn('',()=>duel('move',{id:d.id,cell:i,rev:d.moves}));
 b.className=v==='1'?'a':v==='2'?'b':'';
 b.setAttribute('aria-label','Kolumna '+(i%7+1)+', rząd '+(1+Math.floor(i/7))+[' puste',' koło',' kwadrat'][+v]);
 b.disabled=!active||!ours||(d.mode==='gravity'?d.board[i%7]!=='0':v!=='0');
 board.append(b)
 });view.append(board)}
 if(!active){view.append(btn('Nowy pojedynek',()=>go('arena'),true));document.dispatchEvent(new Event('zawlox-points-changed'));return}
 const until=Date.now()+d.left*1000;
 const update=()=>clock.textContent=Math.max(0,Math.ceil((until-Date.now())/1000))+' s';update();tick=setInterval(update,500);
 async function poll(){
 if(t!==serial)return;
 try{if(!document.hidden){const r=await call('status',{id:d.id},true);if(t!==serial)return;
 if(r.moves!==d.moves||r.joined!==d.joined||r.result!==null){showRoom(r);return}
 }}catch{msg('Ponawiam połączenie z grą…')}
 if(t===serial)timer=setTimeout(poll,2300)
 }
 timer=setTimeout(poll,1800);
}
async function refresh(){
 const t=++serial;
 if(!session){
 nav.replaceChildren();view.replaceChildren(h(arena?'Graj online':'Graj i zbieraj nagrody'),p(arena?'Zaloguj się, by zaprosić znajomego lub wyszukać rywala.':'30 poziomów co miesiąc, 6 misji, wspólne cele i typowanie.'),btn('Zaloguj przez Discord',async()=>{if(!db){location.reload();return}const {error}=await db.auth.signInWithOAuth({provider:'discord',options:{redirectTo:location.origin+location.pathname+location.search}});if(error)msg('Nie udało się zalogować.')},true));
 if(invite)view.prepend(h('Zaproszenie do pojedynku'));
 if(arena){localOptions();return}
 const grid=box('cards');for(const [a,b] of [['Zawlox Pass','50 AP za poziom. Na poziomach 10, 20 i 30 czekają sezonowe kosmetyki.'],['Misje i wydarzenia','Graj, oglądaj i odbieraj nagrody. Typowanie bez stawek.']]){const c=box();c.append(el('h3',a),p(b));grid.append(c)}view.append(grid);return}
 if(!arena){
 const result=await call('state');if(t!==serial)return;state=result;
 if(!Object.hasOwn(tabs,page)&&!(page==='owner'&&state.owner))page='pass';
 $('zs').querySelector('h1').textContent=tabs[page]||'Panel właściciela';drawTabs()}
 view.replaceChildren();
 if(page==='pass')pass();else if(page==='missions')missions();else if(page==='arena'){
 const data=await call('lobby',{},true);if(t!==serial)return;
 if(invite&&new URLSearchParams(location.search).get('m')&&new URLSearchParams(location.search).has('host')){
 const direct=await call('status',{id:invite},true);if(t===serial)showRoom(direct)
 }else if(invite&&new URLSearchParams(location.search).get('m')){view.append(h('Zaproszenie do pojedynku'),btn('Dołącz do gry',()=>duel('join',{id:invite}),true),btn('Wróć do areny',()=>go('arena')))}
 else lobby(data)
 }else events(page==='owner');
}
async function init(){
 if(!db){await refresh();msg('Logowanie jest niedostępne.');return}
 session=(await db.auth.getSession()).data.session;
 db.auth.onAuthStateChange((_,next)=>{if(session?.user.id!==next?.user.id){session=next;clearInterval(tick);clearTimeout(timer);setTimeout(()=>refresh().catch(error),0)}});
 await refresh();
}
if(!arena)window.addEventListener('hashchange',()=>{const id=location.hash.slice(1)||'pass';if(id!==page)go(id)});
init().catch(error)
})();
;