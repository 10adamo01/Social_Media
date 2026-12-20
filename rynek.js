(()=>{
'use strict';
if(window.obsstudio||window.self!==window.top||new URLSearchParams(location.search).has('obs'))return;
const $=id=>document.getElementById(id),status=$('mstatus'),nav=$('mnav'),filters=$('mfilters'),list=$('mlist');
const N=window.Nova,cfg=window.ZAWLOX_CONFIG;
if(!N?.cell||!cfg||!window.supabase){status.textContent='Nie udało się uruchomić rynku. Odśwież stronę.';return}
const sb=window.supabase.createClient(cfg.supabaseUrl,cfg.supabaseAnonKey);
const tabs={oferty:'Oferty',wystaw:'Wystaw',moje:'Moje oferty',historia:'Historia',katalog:'Katalog'};
const items=[...N.byId.values()],name=id=>N.byId.get(id)?.name||id;
const date=s=>new Date(s).toLocaleString('pl-PL'),price=n=>Number(n).toLocaleString('pl-PL')+' ZC';
const el=(tag,t='')=>{const e=document.createElement(tag);e.textContent=t;return e};
function button(t,fn,primary=false){const e=el('button',t);e.onclick=fn;if(primary)e.className='primary';return e}
function select(label,values){const e=el('select');e.setAttribute('aria-label',label);for(const [v,t] of values)e.add(new Option(t,v));return e}
let me,data,busy=false,tab,limit,selected=new URLSearchParams(location.search).get('item');
let q,kind,mode;
const free=id=>(me?.copies?.[id]||0)-data.offers.filter(o=>o.mine&&o.item===id).length;
async function rpc(args,fn='trade_market'){
 const {data,error}=await sb.rpc(fn,args);if(error)throw error;return data;
}
function go(t){selected=null;history.replaceState(null,'','#'+t);render()}
async function refresh(message=''){
 if(busy)return;
 busy=true;list.inert=true;nav.inert=true;filters.inert=true;
 try{
  const {data:{session},error}=await sb.auth.getSession();if(error)throw error;
  [data,me]=await Promise.all([rpc({op:'browse'}),session?rpc({},'my_profile'):null]);
  render();status.textContent=message|| (me?'Dostępne oferty: '+data.offers.length:'Zaloguj się przez Discord, aby handlować.');
 }catch(e){status.textContent=(message+' Nie udało się odświeżyć danych. ').trim();nav.replaceChildren(button('Ponów',()=>refresh()));list.replaceChildren();filters.replaceChildren()}
 finally{busy=false;list.inert=nav.inert=filters.inert=false}
}
async function trade(args,question,ok){
 if(busy||!confirm(question+(args.op==='cancel'?'':'\nOstatnia przekazana sztuka znika również z wyposażenia.')))return;
 busy=true;$('market').inert=true;status.textContent='Zapisywanie…';
 let msg;
 try{
  if((await sb.auth.getSession()).data.session?.user.id!==me.uid)throw Error('login_required');
  try{await rpc(args)}catch(err){
   if(args.op!=='list'||err.code)throw err;
   await rpc(args);
  }
  msg=ok;selected=null;
  history.replaceState(null,'',args.op==='list'?'#moje':args.op==='take'?'#historia':'#moje');
  document.dispatchEvent(new Event('zawlox-points-changed'));
 }catch(e){
  msg=({funds:'Za mało Z Coins.',closed:'Oferta już nieaktualna.',reserved:'Brak wolnej kopii.',unavailable:'Przedmiot jest niedostępny.',too_many:'Możesz mieć do 30 ofert.',login_required:'Zaloguj się ponownie.'})[e.message]||'Sprawdź swoje oferty i historię przed ponowieniem.';
 }
 busy=false;$('market').inert=false;await refresh(msg);status.scrollIntoView({block:'nearest'});
}
function render(){
 tab=Object.hasOwn(tabs,location.hash.slice(1))?location.hash.slice(1):'oferty';
 nav.replaceChildren();filters.replaceChildren();list.replaceChildren();
 for(const [k,t] of Object.entries(tabs)){
  const b=button(t,()=>go(k));b.setAttribute('aria-pressed',String(tab===k));nav.append(b);
 }
 nav.append(button('Odśwież',()=>refresh()));
 if(me)nav.append(el('strong',price(me.balance)));
 else{
  nav.append(button('Zaloguj przez Discord',()=>sb.auth.signInWithOAuth({provider:'discord',options:{redirectTo:location.origin+location.pathname}}),true));
  if(!['oferty','katalog'].includes(tab)){list.append(el('p','Ta sekcja jest dostępna po zalogowaniu.'));return}
 }
 q=el('input');q.type='search';q.placeholder='Szukaj przedmiotu…';q.setAttribute('aria-label','Szukaj przedmiotu');
 kind=select('Kategoria',[['','Wszystkie kategorie'],...new Map(items.map(x=>[x.kind,x.label]))]);
 mode=select('Typ oferty',[['','Wszystkie oferty'],['sale','Za Z Coins'],['swap','Wymiany']]);
 filters.append(q,kind);if(tab!=='wystaw'&&tab!=='katalog')filters.append(mode);
 if(tab==='wystaw'&&selected)q.value=name(selected);
 for(const e of [q,kind,mode])e.oninput=()=>{limit=12;draw()};
 limit=12;draw();
}
function draw(){
 list.replaceChildren();
 let rows=['katalog','wystaw'].includes(tab)?items.filter(x=>tab==='katalog'||free(x.id)>0).map(x=>({item:x.id})):tab==='historia'?data.history:data.offers.filter(o=>tab!=='moje'||o.mine);
 rows=rows.filter(o=>{
  const x=N.byId.get(o.item);
  return x&&(!kind.value||kind.value===x.kind)&&(!mode.value||(o.want?'swap':'sale')===mode.value)&&[x.name,x.title||'Nova',N.grades[x.g],name(o.want)].join(' ').toLowerCase().includes(q.value.trim().toLowerCase())
 });
 if(!rows.length){
  const p=el('div',q.value||kind.value||mode.value?'Brak wyników dla tych filtrów.':({oferty:'Nie ma jeszcze ofert.',moje:'Nie masz aktywnych ofert.',historia:'Tutaj zobaczysz swoje zakupy, sprzedaże i wymiany.',wystaw:'Nie masz wolnych przedmiotów ze skrzynek.'})[tab]||'Brak wyników.');
  p.className='empty';p.append(button('Zobacz katalog',()=>go('katalog')));list.append(p);return;
 }
 rows.slice(0,limit).forEach(o=>list.append(card(o)));
 if(rows.length>limit)list.append(button('Pokaż więcej ('+(rows.length-limit)+')',()=>{limit+=12;draw()}));
}
function card(o){
 const c=el('article'),x=N.byId.get(o.item);
 c.append(N.cell(x),el('small',(x.title||'Nova')+' · '+x.label+' · Właściciele: '+(data.owners[x.id]||0)));
 const d=el('details'),body=el('div');d.append(el('summary','Ostatnie ceny'),body);
 d.ontoggle=async()=>{
  if(!d.open||body.childNodes.length)return;
  body.textContent='Ładowanie…';
  try{const rows=await rpc({op:'prices',sku:x.id});body.replaceChildren(...rows.map(r=>el('div',price(r.price)+' · '+date(r.closed))));if(!rows.length)body.textContent='Brak sprzedaży na rynku.'}
  catch{body.textContent='Brak danych.'}
 };c.append(d);
 if(tab==='katalog'){
  if(free(x.id)>0)c.append(button('Wystaw',()=>{selected=x.id;history.replaceState(null,'','#wystaw');render()}));
 }else if(tab==='wystaw'){
  c.append(el('strong','Dostępne sztuki: '+free(x.id)));
  const target=select('Forma zapłaty',[['','Sprzedaż za Z Coins'],...items.filter(y=>y.id!==x.id).map(y=>[y.id,'⇄ '+y.name+' · '+y.label+' · '+(y.title||'Nova')])]);
  const input=el('input');Object.assign(input,{type:'number',min:1,max:1000000,required:true,placeholder:'Cena w ZC'});input.setAttribute('aria-label','Cena w ZC');
  const submit=button('Wystaw 1 szt.',()=>{
   if(!target.value&&!input.reportValidity())return;
   const zc=target.value?null:input.valueAsNumber;
   trade({op:'list',oid:crypto.randomUUID(),sku:x.id,zc,swap:target.value||null},'Wystawić „'+x.name+'” za '+(target.value?name(target.value):price(zc))+'?','Oferta wystawiona.');
  },true);
  target.onchange=()=>{input.hidden=!!target.value;submit.textContent=target.value?'Zaproponuj wymianę':'Wystaw 1 szt.'};c.append(target,input,submit);
 }else if(tab==='historia'){
  c.append(el('strong',o.want?(o.selling?'Otrzymano za ten przedmiot: ':'Oddano za ten przedmiot: ')+name(o.want):(o.selling?'Sprzedaż +':'Zakup −')+price(o.price)),el('small',date(o.closed)));
 }else{
  c.append(el('small',o.mine?'Twoja oferta':'Gracz · '+o.nick),el('strong',o.want?'W zamian za „'+name(o.want)+'”':price(o.price)));
  if(o.mine)c.append(button('Wycofaj',()=>trade({op:'cancel',oid:o.id},'Wycofać „'+x.name+'”?','Oferta wycofana.')));
  else if(me){
   const can=o.want?free(o.want)>0:me.balance>=o.price;
   const b=button(can?(o.want?'Wymień':'Kup'):(o.want?'Brak wolnej kopii na wymianę':'Za mało ZC'),()=>trade({op:'take',oid:o.id,sku:x.id,zc:o.price,swap:o.want},'Odebrać „'+x.name+'” za '+(o.want?name(o.want):price(o.price))+'?', 'Transakcja zakończona.'),can);
   b.disabled=!can;c.append(b);
  }
 }
 return c;
}
window.addEventListener('hashchange',()=>{if(data&&!busy)render()});
refresh();
})();