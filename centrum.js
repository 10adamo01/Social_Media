(()=>{
'use strict';
if(self!==top||window.obsstudio||new URLSearchParams(location.search).has('obs'))return;
const $=id=>document.getElementById(id),content=$('hcontent'),msg=$('hmsg'),cfg=window.ZAWLOX_CONFIG;
const sb=cfg&&window.supabase?.createClient(cfg.supabaseUrl,cfg.supabaseAnonKey);
const links={friends:['Znajomi','profil.html#znajomi'],arena:['Arena','arena.html'],event:['Wydarzenie','sezony.html#events'],day:['Nagroda','#kalendarz'],market:['Rynek','rynek.html#historia'],trophy:['Osiągnięcie','profil.html#trofea'],news:['Ogłoszenie','./'],live:['Transmisja','./#teraz']};
let data,uid,busy=false,filter='all',limit=10;
const el=(tag,txt='',cls='')=>{let e=document.createElement(tag);e.className=cls;e.textContent=txt;return e};
function button(t,fn,cls=''){let e=el('button',t,cls);e.type='button';e.onclick=fn;return e}
function link(t,url){const a=el('a',t,'hbtn');a.href=url;return a}
const calendar=()=>location.hash==='#kalendarz';
async function sync(op='list',marks=[],url=''){
 if(busy)return;
 busy=true;content.inert=true;msg.textContent=op==='claim'?'Odbieranie nagrody…':'';
 try{
  const {data:s,error}=await sb.auth.getSession();if(error)throw error;
  const id=s.session?.user.id;
  if(!id){uid=null;data=null;render();return}
  if(uid!==id){data=null;uid=id;op='list';url=''}
  if(op==='list')await sb.rpc('trophy_cabinet');
  const r=await sb.rpc('viewer_inbox',{op,marks,for_day:data?.today||null});
  if(r.error)throw r.error;
  if((await sb.auth.getSession()).data.session?.user.id!==id)throw Error('session');
  data=r.data;
  document.dispatchEvent(new CustomEvent('hub-count',{detail:{count:data.count,id}}));
  if(op==='claim'){
   document.dispatchEvent(new Event('zawlox-points-changed'));
   msg.textContent='Dzisiejsza nagroda jest już na koncie.';
   if(data.item&&data.step!==30)window.Nova?.reveal?.(window.Nova.byId.get(data.item)?.g||0)
  }
  render();
  if(url)location.href=url
 }catch(e){
  data=null;content.replaceChildren(button('Odśwież',()=>sync()));
  msg.textContent=op==='claim'?'Odśwież kalendarz, aby sprawdzić stan odbioru.':'Nie udało się odświeżyć powiadomień.'
 }finally{content.inert=false;busy=false}
}
function render(){
 const cal=calendar();
 $('hubTitle').textContent=cal?'Kalendarz nagród':'Powiadomienia';
 $('hin').textContent='Powiadomienia'+(data?.count?' · '+data.count:'');
 $('hin').setAttribute('aria-current',cal?'false':'page');$('hcal').setAttribute('aria-current',cal?'page':'false');
 content.replaceChildren();
 if(!data){
  content.append(el('p','Zaloguj się, żeby zobaczyć swoje wiadomości i odebrać nagrodę.'),button('Zaloguj przez Discord',()=>sb.auth.signInWithOAuth({provider:'discord',options:{redirectTo:location.origin+location.pathname}}),'hprimary'));return
 }
 const {done,step,plan,news,seen,cycle,item,coins,name}=data;
 if(cal){
  const box=el('div','','hsummary'),pr=el('progress');
  const collected=step-(done?0:1);pr.max=30;pr.value=collected;pr.setAttribute('aria-label','Odebrane dni');
  box.append(el('small','CYKL '+cycle+'  /  DZIEŃ '+step+' Z 30'),el('h2',done?'Odebrano · '+(item?name+(coins?' + '+coins+' ZC':''):plan[step-1]):plan[step-1]),pr);
  if(done){
   const x=window.Nova?.byId.get(item);
   if(x)box.append(window.Nova.cell(x));
   if(item)box.append(link('Mój ekwipunek →','ekwipunek.html'));
   box.append(el('p',step===30?'Cykl ukończony! Jutro zaczniesz kolejny.':'Jutro do odebrania · '+plan[step]))
  }else{
   const chest=[7,14,28].includes(step);
   box.append(el('p',chest?'Po odbiorze jeden losowy przedmiot ze skrzynki trafi do ekwipunku.':'Nagroda trafi bezpośrednio na Twoje konto.'),
   button(chest?'Odbierz i otwórz za darmo':'Odbierz nagrodę',()=>{if(chest)window.Nova?.unlock?.();sync('claim')},'hprimary'))
  }
  box.append(el('p','Saldo · '+Number(data.balance).toLocaleString('pl-PL')+' ZC'));
  content.append(box,el('p','Jedna nagroda dziennie. Nowy dzień zaczyna się o północy czasu polskiego. Przerwa nie kasuje postępu. To dodatek do bonusu za wizytę w profilu.'));
  const grid=el('div','','hgrid');
  plan.forEach((v,j)=>{
   const i=j+1,cell=el('div','','hday'+([7,14,21,28,30].includes(i)?' special':'')+(i<=collected?' past':'')+(i===step?' now':''));
   cell.append(el('small','Dzień '+i),el('b',v),el('small',i<=collected?'✓ Odebrano':i===step?'Dzisiaj':[7,14,28].includes(i)?'Skrzynka':i===30?'Finał':''));
   grid.append(cell)
  });
  content.append(grid);return
 }
 const unread=x=>!seen.includes(x.id);
 const controls=el('div','','hrw');
 for(const [key,title] of [['all','Wszystkie'],['new','Nieprzeczytane'],['trophy','Osiągnięcia']]){
  const b=button(title,()=>{filter=key;limit=10;render()});b.setAttribute('aria-current',filter===key?'page':'false');controls.append(b)
 }
 const mark=button('Oznacz wszystkie jako przeczytane',()=>sync('mark',news.filter(unread).map(x=>x.id)));mark.disabled=!data.count;
 controls.append(mark,button('Odśwież',()=>sync()));content.append(controls);
 const rows=news.filter(x=>filter==='all'||(filter==='new'?unread(x):x.kind===filter)).sort((a,b)=>Number(unread(b))-Number(unread(a)));
 if(!rows.length)content.append(el('p','Brak wiadomości w tej kategorii.'));
 rows.slice(0,limit).forEach(x=>{
  const [title,url]=links[x.kind],card=el('article','',unread(x)?'unread':''),a=el('a');
  a.href=url;
  a.append(el('small',title+(x.stamp?' · '+new Date(x.stamp).toLocaleDateString('pl-PL'):'')+(unread(x)?' · Nowe':'')),el('b',x.label));
  card.append(a);
  if(unread(x)){
   a.onclick=e=>{if(!e.metaKey&&!e.ctrlKey&&!e.shiftKey){e.preventDefault();sync('mark',[x.id],url)}};
   const b=button('✓',()=>sync('mark',[x.id]));b.title='Oznacz jako przeczytane';b.setAttribute('aria-label',b.title+' · '+x.label);card.append(b)
  }
  content.append(card)
 });
 if(rows.length>limit)content.append(button('Pokaż więcej',()=>{limit+=10;render()}))
}
window.addEventListener('hashchange',()=>{msg.textContent='';if(!busy&&data)render();else if(!busy)sync()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});
sb?.auth.onAuthStateChange((event,s)=>{if(!busy&&(s?.user.id||null)!==uid)setTimeout(()=>sync(),0)});
setInterval(()=>{if(!document.hidden&&uid&&!busy&&data)sync('list')},60000);
sync()
})();