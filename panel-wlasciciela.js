/* Navigation only. Existing owner checks, forms and requests stay in ustawienia.html. */
(() => {
  const root = document.getElementById('settings');
  if (!root || window.obsstudio || new URLSearchParams(location.search).has('obs')) return;
  const pages = [
    ['pulpit','Pulpit','','M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z'],
    ['nagrody','Użytkownicy','Przyznaj AP i Z Coins lub nadaj dostęp do ankiet.','M15 21v-2a6 6 0 0 0-12 0v2 M9 3a4 4 0 1 0 .01 0 M18 9v6m-3-3h6','#doladuj','#nagrody'],
    ['live-bonus','Bonus LIVE','Włącz lub wyłącz premię dla widzów.','M8 8a6 6 0 0 0 0 8m8 0a6 6 0 0 0 0-8 M5 5a10 10 0 0 0 0 14m14 0a10 10 0 0 0 0-14 M12 10a2 2 0 1 0 .01 0','#live-bonus'],
    ['tresci','Treści strony','Edytuj teksty, ogłoszenia, setup i FAQ.','M14 5l5 5M3 21l5-1L21 7l-5-5L4 15z','#tresci'],
    ['wyglad','Wygląd','Wybierz motyw i kolor przewodni.','M12 3a9 9 0 1 0 0 18c5 0-2-7 4-7h2c6 0 3-11-6-11 M7 12h.2M10 8h.2M15 8h.2','[aria-labelledby="theme-title"]','[aria-labelledby="color-title"]'],
    ['powiadomienia','Powiadomienia','Wyślij wiadomość lub ustaw automatyczne alerty.','M6 9a6 6 0 0 1 12 0q0 6 3 8H3q3-2 3-8 M10 21h4','#powiadomienia'],
    ['discord','Discord','Skonfiguruj ogłoszenia i wyniki ankiet.','M3 4h18v13H9l-6 4z M8 10h.2m4 0h.2m4 0h.2','[aria-labelledby="dc-title"]'],
    ['daj-pupila','Zawlox Pets','Przydziel wybranemu graczowi pupila.','M6 17q6-12 12 0c2 6-4 3-6 3s-8 3-6-3 M4 8a1.5 2 0 1 0 .01 0 M9 3a1.5 2 0 1 0 .01 0 M15 3a1.5 2 0 1 0 .01 0 M20 8a1.5 2 0 1 0 .01 0','#daj-pupila'],
    ['reset-konta','Reset mojego konta','Wyzeruj wybrane dane własnego konta.','M3 4v6h6M3 10a9 9 0 1 1 1 7','#reset-konta'],
    ['reset-pets','Reset gry','Wyzeruj postępy wszystkich graczy Zawlox Pets.','M12 3L2 21h20z M12 9v5m0 3v.2','#reset-pets']
  ];
  const make=(tag,cls,label='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=label;return e};
  const nav=make('nav','owner-nav'),select=make('select','owner-select'),hub=make('div','owner-hub');
  nav.setAttribute('aria-label','Sekcje panelu właściciela');
  select.setAttribute('aria-label','Wybierz sekcję panelu');
  const grid=make('div','owner-grid'),summary=make('div','owner-summary');
  for(const [id,title,href] of [['lb-state','Bonus LIVE','live-bonus'],['pu-total','Zapisane telefony','powiadomienia']]){
    const link=make('a',''),value=make('strong',''),source=document.getElementById(id);
    link.href='#'+href;link.append(make('small','',title),value);summary.append(link);
    const sync=()=>value.textContent=source.textContent.trim()||'—';
    new MutationObserver(sync).observe(source,{childList:true,subtree:true,characterData:true});sync();
  }
  hub.append(summary,make('h2','','Zarządzanie'),grid);
  const links=new Map(), sections=new Map();
  for(const [key,title,desc,path,...selectors] of pages){
    const danger=key.startsWith('reset-');
    const link=make('a',danger?'caution':'');
    link.href='#'+key;
    link.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+path+'"/></svg>';
    link.append(make('span','',title));links.set(key,link);
    if(key==='reset-konta')nav.append(make('small','','Reset danych'));
    nav.append(link);select.add(new Option(title,key));
    sections.set(key,selectors.length?selectors.map(s=>root.querySelector(s)):[hub]);
    if(!desc)continue;
    if(key==='reset-konta')grid.append(make('h2','','Reset danych'));
    const card=link.cloneNode(true);card.append(make('small','',desc));grid.append(card);
  }
  root.prepend(nav,select,hub);
  const aliases={doladuj:'nagrody','theme-title':'wyglad','color-title':'wyglad'};
  function show(){
    const hash=location.hash.slice(1);
    let key=hash.startsWith('tresci-')?'tresci':aliases[hash]||hash;
    if(!links.has(key)){
      const target=document.getElementById(hash);
      key=Array.from(sections).find(([,nodes])=>nodes.some(n=>n?.contains(target)))?.[0]||'pulpit';
    }
    root.dataset.view=key;select.value=key;
    for(const [id,nodes] of sections){
      const a=links.get(id);
      if(id===key)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
      for(const node of nodes)node?.classList.toggle('owner-off',id!==key);
    }
    if(hash.startsWith('tresci-'))Array.from(root.querySelectorAll('[data-ct]')).find(el=>el.dataset.ct===hash.slice(7))?.click();
    window.dispatchEvent(new Event('z-section'));
  }
  function go(hash){
    if(location.hash!==hash)history.pushState(null,'',hash);
    show();root.scrollIntoView({block:'start'});
    if(hub.classList.contains('owner-off'))(nav.offsetWidth?links.get(root.dataset.view):select).focus({preventScroll:true});
  }
  for(const box of [nav,hub])box.addEventListener('click',e=>{
    const a=e.target.closest('a');
    if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    e.preventDefault();go(a.hash);
  });
  select.onchange=()=>go('#'+select.value);
  window.addEventListener('hashchange',show);window.addEventListener('popstate',show);
  root.classList.add('owner-ready');show();
})();