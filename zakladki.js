(()=>{
if(window.obsstudio||new URLSearchParams(location.search).has('obs'))return;
const find=s=>document.querySelector(s),profile=find('#profile'),admin=find('#settings'),shop=find('#shop');
const root=profile||admin||shop;if(!root)return;
const style=document.createElement('style');style.textContent=`
.z-tabs{display:flex;flex-wrap:wrap;gap:6px;padding:6px;background:rgba(127,136,154,.09);border:1px solid var(--line,#8884);border-radius:16px;margin:0 0 18px;grid-column:1/-1;scroll-margin-top:94px;min-width:0}
.z-tabs a,.z-hub a{font:700 14px/1.3 Inter,system-ui,sans-serif;color:inherit;text-decoration:none;padding:12px 16px;border-radius:11px;display:flex;align-items:center;justify-content:center;min-height:44px}
.z-tabs a:hover,.z-hub a:hover{background:#8882}
.z-tabs a[aria-current]{background:rgba(var(--accent-rgb,68,227,201),.16);color:var(--accent-2,currentColor);box-shadow:inset 0 0 0 1px rgba(var(--accent-rgb,68,227,201),.38)}
.z-hub{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr));gap:14px;grid-column:1/-1}
.z-hub a{border:1px solid var(--line,#8884);align-items:flex-start;flex-direction:column;padding:22px;gap:8px;font-size:18px}
.z-hub small{font-size:13px;font-weight:500;color:var(--muted)}
.z-off,#profile:not([data-view="motywy"]) #nova-profile,body[data-store="przedmioty"] #nova,body[data-store="nova"] #shop{display:none!important}
#settings .z-tabs{margin:0}#settings[data-view="nagrody"] #nagrody,#settings #doladuj{grid-column:1/-1}
#profile[data-view="konto"] .col:last-child{display:none}
#profile[data-view="historia"] .cols{grid-template-columns:1fr}
#profile[data-view="historia"] .col:first-child{display:none}
#profile[data-view="trofea"] .cols{grid-template-columns:1fr}
#profile[data-view="trofea"] .col:first-child{grid-template-columns:repeat(auto-fit,minmax(min(330px,100%),1fr))}
#profile[data-view="trofea"] .col:last-child{display:none}
@media(max-width:650px){.z-tabs a{flex:1 1 28%;padding:10px 6px;font-size:12px}.z-tabs{gap:4px}}
`;document.head.append(style);
const nav=document.createElement('nav');nav.className='z-tabs';nav.setAttribute('aria-label',profile?'Sekcje profilu':admin?'Sekcje panelu właściciela':'Działy sklepu');
const groups=profile?[
 ['przeglad','Przegląd','.card.hud,.daily'],
 ['znajomi','Znajomi','#znajomi'],
 ['statystyki','Statystyki','.stats,[aria-labelledby="ranks-title"],[aria-labelledby="rec-title"],[aria-labelledby="top-title"]'],
 ['trofea','Osiągnięcia','#trofea,[aria-labelledby="season-title"],[aria-labelledby="badge-title"]'],
 ['historia','Historia','[aria-labelledby="hist-title"],[aria-labelledby="how-title"]'],
 ['motywy','Personalizacja','#motywy'],
 ['konto','Konto','[aria-labelledby="acc-title"]']
]:admin?[
 ['pulpit','Pulpit','.z-hub'],
 ['nagrody','Użytkownicy','#doladuj,#nagrody','Waluty i uprawnienia do ankiet'],
 ['tresci','Treści','#tresci','Teksty i elementy strony'],
 ['wyglad','Wygląd','[aria-labelledby="theme-title"],[aria-labelledby="color-title"]','Motyw i kolor strony'],
 ['powiadomienia','Powiadomienia','#powiadomienia','Wiadomości na telefon'],
 ['discord','Discord','[aria-labelledby="dc-title"]','Ogłoszenia dla społeczności']
]:[['nova','Skrzynki'],['przedmioty','Przedmioty']];
function link(dest,label){const a=document.createElement('a');a.href=dest;a.textContent=label;return a}
if(admin){
 const hub=document.createElement('div');hub.className='z-hub';root.prepend(hub);
 const old=root.querySelector('a[href="sezony.html#owner"]');
 for(const [id,title,,desc] of [...groups.slice(1),['sezony.html#owner','Wydarzenia',null,'Cele, typowanie i skrzynki LIVE']]){
 const a=link(id.includes('.html')?id:'#'+id,title+' →'),sub=document.createElement('small');sub.textContent=desc;a.append(sub);hub.append(a)}
 old?.remove();
}
for(const [id,title] of groups)nav.append(link('#'+id,title));
if(profile){root.querySelector(':scope > a[href="#trofea"]')?.remove();root.querySelectorAll(':scope > a').forEach(a=>nav.append(link(a.getAttribute('href'),a.href.includes('ekwipunek')?'Ekwipunek':'Pass')));root.querySelectorAll(':scope > a').forEach(a=>a.remove())}
if(admin)nav.append(link('sezony.html#owner','Wydarzenia ↗'));
if(shop){nav.append(link('rynek.html','Rynek ↗'),link('ekwipunek.html','Ekwipunek ↗'));find('.top a[href="ekwipunek.html"]')?.remove();find('main .title-row').after(nav)}
else root.prepend(nav);
function show(){
 const key=location.hash.slice(1),alias={doladuj:'nagrody',zadania:'przeglad',seria:'przeglad','hist-title':'historia','rec-title':'statystyki','badge-title':'trofea','theme-title':admin?'wyglad':'motywy',items:'przedmioty',shop:'przedmioty'};
 const id=groups.find(g=>g[0]===(key.startsWith('tresci-')?'tresci':alias[key]||key))?.[0]||groups[0][0];
 root.dataset.view=id;
 if(shop)document.body.dataset.store=id;
 groups.forEach(([k,,selector],i)=>{
 const a=nav.children[i];if(k===id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
 if(selector)root.querySelectorAll(selector).forEach(n=>n.classList.toggle('z-off',k!==id))
 });
 if(profile){root.querySelector('.cols').classList.toggle('z-off',!['statystyki','trofea','historia','konto'].includes(id));if(id==='konto')root.querySelector('.cols').style.gridTemplateColumns='1fr';else root.querySelector('.cols').style.gridTemplateColumns=''}
 window.dispatchEvent(new Event('z-section'))
}
function switchTab(e){
 const a=e.target.closest('a[href^="#"]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 e.preventDefault();history.pushState(null,'',a.hash);show();nav.scrollIntoView({block:'start'})
}
nav.addEventListener('click',switchTab);root.querySelector('.z-hub')?.addEventListener('click',switchTab);
window.addEventListener('hashchange',show);window.addEventListener('popstate',show);show()
})();