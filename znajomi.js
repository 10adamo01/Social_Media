(()=>{
if(window.obsstudio||window.self!==window.top||new URLSearchParams(location.search).has('obs'))return;
const el=(tag,txt='',cls='')=>{let e=document.createElement(tag);e.className=cls;e.textContent=txt;return e};
const btn=(title,fn,primary=false)=>{const b=el('button',title,'fr-btn'+(primary?' fr-primary':''));b.type='button';b.onclick=fn;return b};
const link=(text,url)=>{const a=el('a',text,'fr-btn');a.href=url;return a};
const arena=(id,host)=>'arena.html?m='+encodeURIComponent(id)+(host?'&host=1':'');
const nf=new Intl.NumberFormat('pl-PL');
const style=el('style',`
.fr-wrap{margin:8px 0 24px;min-width:0}.fr-wrap h2,.fr-dialog h2{font:800 26px/1.2 'Barlow Condensed',system-ui;margin:0 0 8px}
.fr-bar,.fr-row,.fr-actions,.fr-switch{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.fr-bar,.fr-row{justify-content:space-between}.fr-bar{margin:10px 0 16px}.fr-actions{margin-top:5px}
.fr-btn,.fr-input{display:inline-flex;align-items:center;justify-content:center;min-height:42px;padding:10px 14px;border:1px solid var(--line,#8885);background:#8881;border-radius:12px;color:inherit;font:700 13px/1.35 system-ui;text-decoration:none;cursor:pointer;max-width:100%;transition:background .16s,translate .16s}
.fr-btn:hover,.fr-btn[aria-pressed=true],.fr-primary{background:rgba(var(--accent-rgb,68,227,201),.14);border-color:var(--accent-2,#55eedd);color:var(--accent-2,#55eedd)}
.fr-input{cursor:text;min-width:0;flex:1 1 190px}.fr-input::placeholder{color:inherit;opacity:.65}
.fr-row{border:1px solid var(--line,#8885);border-radius:16px;background:#8881;margin:10px 0;padding:16px}
.fr-ident{display:grid;grid-template-columns:42px 1fr;align-items:center;gap:12px;min-width:0}
.fr-initial{display:grid;place-items:center;width:42px;height:42px;background:linear-gradient(140deg,#194549,#312550);color:#abfff2;border-radius:50%;font-weight:900}
.fr-name{font-size:17px;font-weight:800;color:inherit;overflow-wrap:anywhere;text-decoration:none}
.fr-sub{display:block;color:var(--muted,#bfc4db);font-size:13px;margin:4px 0}
.fr-on{color:var(--accent-2,#55eedd)}.fr-notice:not(:empty){padding:12px;border-left:3px solid var(--accent-2);margin:10px 0}
.fr-dialog{padding:22px;border-radius:20px;background:#111629;color:white;border:1px solid #546080;width:min(94vw,560px);max-height:85dvh;overflow:auto}
.fr-dialog::backdrop{background:#030614bb}.fr-dialog table{width:100%;table-layout:fixed;margin:14px 0;font:500 14px system-ui}
.fr-dialog td,.fr-dialog th{text-align:left;padding:9px 3px;border-bottom:1px solid #ffffff24;overflow-wrap:anywhere}
.fr-dialog td.fr-best{color:#67efcf;font-weight:800}.fr-switch{font-size:13px;cursor:pointer;margin:18px 0}.fr-switch input{width:18px;height:18px}
.fr-empty{padding:22px;border-radius:16px;background:#8881;margin:12px 0}.fr-empty a{margin-top:12px}
`);document.head.append(style);
async function rpc(db,op,peer=null,kind=null){
 const {data,error}=await db.rpc('friend_hub',{op,peer,kind});if(error)throw error;return data
}
function message(e){return e?.message?.includes('cooldown')?'Odczekaj dobę od odrzucenia zaproszenia.':e?.message?.includes('already')?'Zaproszenie do gry już czeka w zakładce Znajomi.':/limit|slow_down/.test(e?.message)?'Limit zaproszeń. Spróbuj później.':'Nie udało się wykonać tej czynności. Odśwież listę i spróbuj ponownie.'}
function controls(db,user,state,box,update,notice){
 let busy=false;
 function action(op,title,strong=false,kind=null){
 box.append(btn(title,async()=>{
 if(busy)return;
 if(op==='remove'&&!confirm('Usunąć gracza '+user.nick+' ze znajomych?'))return;
 busy=true;notice.textContent='Proszę czekać…';
 try{
 const r=await rpc(db,op,user.id,kind);
 if(op==='challenge'){location.assign(arena(r.id,true));return}
 notice.textContent=({request:'Zaproszenie wysłane.',cancel:'Zaproszenie cofnięte.',accept:'Dodano do znajomych.',decline:'Odrzucono zaproszenie.',remove:'Usunięto ze znajomych.',dismiss:'Odrzucono pojedynek.'})[op]||'';
 document.dispatchEvent(new Event('friends-updated'));await update()
 }catch(e){notice.textContent=message(e)}finally{busy=false}
 },strong))
 }
 if(state==='none')action('request','＋ Dodaj do znajomych',true);
 if(state==='sent')action('cancel','Cofnij zaproszenie');
 if(state==='received'){action('accept','Akceptuj',true);action('decline','Odrzuć')}
 if(state==='friends'){
 if(user.duel){
 const d=user.duel;box.append(link((d.mine?'Wróć do gry · ':'Dołącz · ')+(d.mode==='grid'?'Czwórka':'Grawitacja'),arena(d.id,d.mine)));
 if(!d.mine)action('dismiss','Odrzuć grę',false,d.id)
 }else{
 action('challenge','Graj · Grawitacja',true,'gravity');action('challenge','Graj · Czwórka',true,'grid')
 }
 box.append(btn('Porównaj',()=>compare(db,user,notice)));
 action('remove','Usuń ze znajomych')
 }
}
async function compare(db,user,notice){
 try{
 const {data:{session}}=await db.auth.getSession();
 const pair=await Promise.all([session.user.id,user.id].map(async id=>{
 const [p,d]=await Promise.all([db.rpc('public_profile',{p_user:id}),db.rpc('viewer_showcase',{v:id})]);
 return [p.data.points,p.data.watch_min,p.data.games,p.data.records,d.data.earned.length,d.data.arena.wins,d.data.pass]
 }));
 const dialog=el('dialog','','fr-dialog'),table=el('table'),head=table.insertRow();
 for(let t of ['Statystyka','Ty',user.nick])head.append(el('th',t));
 ['AP','Oglądanie (min)','Minigry','Rekordy','Trofea','Wygrane 1 na 1','Zawlox Pass'].forEach((label,i)=>{
 const row=table.insertRow();row.append(el('th',label));pair.forEach((v,j)=>row.append(el('td',nf.format(v[i]),v[i]>pair[1-j][i]?'fr-best':'')))
 });
 dialog.append(el('h2','Porównanie graczy'),table,btn('Zamknij',()=>dialog.close()));dialog.onclose=()=>dialog.remove();document.body.append(dialog);dialog.showModal()
 }catch{notice.textContent='Porównanie wymaga aktywnych profili obu graczy.'}
}
window.friendProfile=async(p,db,tools)=>{
 if(p.is_me){tools.append(link('Znajomi','profil.html#znajomi'));return}
 const {data:{session}}=await db.auth.getSession();
 if(!session){tools.append(link('Zaloguj się, aby dodać do znajomych','profil.html#znajomi'));return}
 const box=el('div','','fr-actions'),notice=el('span','','fr-notice');notice.setAttribute('role','status');tools.append(box,notice);
 async function draw(){
 const r=await rpc(db,'state',p.uid);
 box.replaceChildren();if(r.state==='friends'){box.append(link('✓ Znajomi','profil.html#znajomi'),btn('Porównaj',()=>compare(db,{id:p.uid,nick:p.name},notice)));return}
 controls(db,{id:p.uid,nick:p.name},r.state,box,draw,notice)
 }
 draw().catch(()=>{notice.textContent='Lista znajomych chwilowo niedostępna.'})
};

let dispose=()=>{};
window.friendsInit=(db,me)=>{
 dispose();const root=document.getElementById('znajomi');root.replaceChildren();if(!me)return;
 let active=true,mode='friends',data=null,loading=false,online=new Set(),last='';
 const header=el('div','','fr-bar'),tabs=el('div','','fr-actions'),notice=el('div','','fr-notice'),list=el('div'),input=el('input','','fr-input'),share=el('input'),label=el('label','','fr-switch');
 notice.setAttribute('role','status');input.type='search';input.placeholder='Filtruj po nicku';input.setAttribute('aria-label',input.placeholder);
 share.type='checkbox';label.append(share,el('span','Pokaż znajomym dzień ostatniej aktywności z AP. Domyślnie ukryty.'));
 const sections=[['friends','Znajomi'],['received','Otrzymane'],['sent','Wysłane'],['rank','Ranking'],['duels','Pojedynki']];
 header.append(el('h2','Znajomi'),link('Znajdź graczy w rankingu →','ranking.html'),btn('Odśwież',()=>refresh(true)));
 root.append(header,tabs,input,notice,list,label);
 function presence(detail){online=new Set((detail?.users||[]).map(x=>x.uid));for(const n of list.querySelectorAll('[data-online]')){
 const on=online.has(n.dataset.online);n.textContent=on?'● Online':'○ Offline lub niewidoczny';n.classList.toggle('fr-on',on)}}
 function draw(){
 if(!data||!active)return;
 const rows=data.rows,people=rows.filter(x=>x.state==='friends'),rank=[...people,{id:me.uid,nick:'Ty',ap:me.points}].sort((a,b)=>b.ap-a.ap);
 const subset=k=>k==='rank'?rank:k==='duels'?people.filter(x=>x.duel):rows.filter(x=>x.state===k);
 tabs.replaceChildren();
 for(const [k,name]of sections){const t=btn(name+' · '+subset(k).length,()=>{mode=k;input.value='';draw()});t.setAttribute('aria-pressed',String(mode===k));tabs.append(t)}
 list.replaceChildren();const text=input.value.trim().toLowerCase();
 for(const u of subset(mode).filter(x=>x.nick.toLowerCase().includes(text))){
 const row=el('div','','fr-row'),id=el('div','','fr-ident'),info=el('div'),name=el('a',u.nick,'fr-name');name.href='widz.html?id='+encodeURIComponent(u.id);
 id.append(el('span',mode==='rank'?'#'+(rank.indexOf(u)+1):Array.from(u.nick)[0]||'?','fr-initial'),info);
 info.append(name);
 if(u.state==='friends'){const live=el('span','','fr-sub');live.dataset.online=u.id;info.append(live);if(u.last_day)info.append(el('span','Ostatnie AP · '+u.last_day,'fr-sub'))}
 row.append(id);
 if(mode==='rank')row.append(el('strong',nf.format(u.ap)+' AP'));
 else{const actions=el('div','','fr-actions');controls(db,u,u.state,actions,()=>refresh(true),notice);row.append(actions)}
 list.append(row)
 }
 if(!list.children.length){
 const empty=el('div',text?'Brak wyników.':mode==='friends'?'Otwórz profil w rankingu i wybierz „Dodaj do znajomych”.':mode==='duels'?'Nie masz oczekujących pojedynków. Wybierz grę przy nicku znajomego.':'Brak zaproszeń.','fr-empty');
 if(mode==='friends'&&!text)empty.append(el('br'),link('Przejdź do rankingu','ranking.html'));list.append(empty)
 }
 presence(window.ZawloxNaZywo?.online())
 }
 async function refresh(force=false){
 if(!active||loading||(!force&&(root.classList.contains('z-off')||document.hidden)))return;
 loading=true;
 try{
 const next=await rpc(db,'list');if(!active)return;
 const hash=JSON.stringify(next);if(!force&&hash===last)return;
 if(!data&&next.rows.some(x=>x.duel&&!x.duel.mine))mode='duels';
 else if(!data&&next.rows.some(x=>x.state==='received'))mode='received';
 last=hash;data=next;share.checked=data.share;draw()
 }catch{notice.textContent='Nie udało się pobrać znajomych. Kliknij Odśwież.'}finally{loading=false}
 }
 share.onchange=async()=>{share.disabled=true;const wanted=share.checked;try{await rpc(db,'share',null,wanted?'yes':'no');notice.textContent='Ustawienie zapisane.';share.checked=wanted;last=''}catch{share.checked=!wanted;notice.textContent='Nie udało się zapisać ustawienia.'}finally{share.disabled=false}};
 input.oninput=draw;
 const onPresence=e=>presence(e.detail),onView=()=>refresh();
 document.addEventListener('zawlox-online',onPresence);window.addEventListener('z-section',onView);
 const timer=setInterval(onView,15000);
 dispose=()=>{active=false;clearInterval(timer);window.removeEventListener('z-section',onView);document.removeEventListener('zawlox-online',onPresence)};
 refresh()
};
})();