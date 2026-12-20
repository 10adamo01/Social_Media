window.showPlayer=async function(p,db){
const $=id=>document.getElementById(id),root=$('profile'),q=s=>root.querySelector(s);
const el=(tag,cls='',text='')=>{let n=document.createElement(tag);n.className=cls;n.textContent=text;return n};
const button=(text,fn)=>{const a=el('button','vp-btn',text);a.type='button';a.onclick=fn;return a};
const status=el('span','vp-presence');
function presence(o){const live=o?.users?.some(u=>u.uid===p.uid);status.textContent=live?'● Online':'○ Poza siecią lub niewidoczny';status.classList.toggle('vp-live',!!live)}
presence(window.ZawloxNaZywo?.online());document.addEventListener('zawlox-online',e=>presence(e.detail));
const tools=el('div','vp-tools'),bio=el('p','vp-bio'),feedback=el('span');feedback.setAttribute('role','status');
const share=button('Udostępnij profil',async()=>{
 const url=location.origin+location.pathname+'?id='+encodeURIComponent(p.uid);
 try{if(navigator.share)await navigator.share({title:p.name+' | Zawlox',url});else{await navigator.clipboard.writeText(url);feedback.textContent='Link skopiowany'}}catch(e){if(e.name!=='AbortError')prompt('Skopiuj link do profilu',url)}
});
tools.append(status,el('span','','Na stronie od '+$('a-joined').textContent),share,feedback);
window.friendProfile?.(p,db,tools);q('.card-title').after(bio);q('.card').after(tools);
const loading=el('p','','Wczytuję osiągnięcia…');tools.after(loading);
let d;try{d=(await db.rpc('viewer_showcase',{v:p.uid})).data}catch{}
if(!d){loading.textContent='Nie udało się wczytać gabloty. ';loading.append(button('Odśwież',()=>location.reload()));return}
const sets=[["Aktywność","profil.html#zadania",[["ap","Iskra ekipy","Zdobądź AP",1,250,1000,3000],["days","Stały bywalec","Dni z aktywnością",1,7,30,60],["chain","Żelazna seria","Aktywne dni z rzędu",3,7,14,30],["daily","Poranny meldunek","Odbierz dzienny bonus",1,7,21,50],["quest","Łowca zadań","Odbierz nagrody za zadania dnia",1,10,30,90],["quest_bonus","Idealny dzień","Otwórz skrzynkę za komplet zadań",1,3,10,25]]],["Oglądanie","./#teraz",[["watch_stream","Pierwszy rząd","Minuty LIVE z naliczonymi AP",10,60,300,1200],["watch_video","Maraton filmowy","Minuty filmów z naliczonymi AP",10,60,180,600],["live_days","Wierny widz","Dni z oglądaniem LIVE",1,3,7,15],["video_days","Klub kinowy","Dni z oglądaniem filmów",1,3,7,15],["drop","Łapacz niespodzianek","Odbierz skrzynki LIVE",1,3,6,12]]],["Minigry","minigierki.html",[["games","Automat do gier","Zapisane wyniki w minigrach",10,30,100,250],["game_best","Nowy rekord","Pobij rekord z nagrodą AP",1,5,10,20],["aim","Sokole oko","Rozgrywki w celowanie",1,5,15,40],["memory","Pamięć absolutna","Rozgrywki w pamięć",1,5,15,40],["snake","Zaklinacz węży","Rozgrywki w Snake",1,5,15,40],["reflex","Błyskawica","Rozgrywki w refleks",1,5,15,40],["game","Punkt za grę","Ukończ gry nagrodzone AP",1,10,40,100]]],["Arena 1 na 1","arena.html",[["gravity","Siła przyciągania","Mecze Grawitacji online z min. 7 ruchami",1,5,15,30],["grid","Cztery w linii","Mecze Czwórki online z min. 7 ruchami",1,5,15,30],["gw","Władca grawitacji","Wygrane w Grawitacji od 7 ruchów",1,3,7,15],["cw","Strateg planszy","Wygrane w Czwórce od 7 ruchów",1,3,7,15]]],["Sezony","sezony.html",[["pass","Na szczyt","Najwięcej nagród Pass odebranych w jednym miesiącu",1,5,15,30],["weekly","Plan tygodnia","Odbierz misje tygodniowe",1,3,6,12],["monthly","Długi dystans","Odbierz misje miesięczne",1,2,3,6],["goal","Razem po cel","Odbierz nagrody za wspólne cele",1,2,3,5],["picks","Głos eksperta","Weź udział w typowaniu",1,3,6,12],["hit","Wyrocznia","Traf wynik typowania",1,2,4,7]]],["Społeczność","zyczenia.html",[["vote","Głos widowni","Głosy w ankietach nagrodzone AP",1,3,5,10],["wishes","Lista marzeń","Zagłosuj na propozycje gier",1,2,4,6],["wish","Pomysłodawca","Zaproponuj grę",1],["podium","Elita widzów","TOP 3 widzów, medal podium lub status twórcy",1]]],["Śledztwa","detektyw/",[["rooms","Na tropie","Dołącz do pokoi śledczych",1,2,3,5],["detect","Pod lupą","Zapisane działania w Biurze Śledczym",1,5,15,30],["pin","Tablica dowodów","Przypnij wskazówki w śledztwach",1,3,5,10],["note","Notes detektywa","Zapisz notatki w śledztwach",1,2,4,8]]],["Kolekcja","sklep.html#nova",[["nova","Gwiezdny pył","Otwórz skrzynki Nova",1,3,6,12],["kuznia","W ogniu kuźni","Otwórz skrzynki Smoczej Kuźni",1,2,4,8],["glebiny","Na dnie oceanu","Otwórz skrzynki Głębiny",1,2,3,5],["sold","Kupiec","Sprzedaj przedmioty",1,3,7,15],["items","Skarbiec","Różne przedmioty zdobyte lub sprzedane",1,5,15,30],["copies","Podwójne szczęście","Zdobądź kolejne kopie przedmiotów ze skrzynek",1,2,4,7],["style","Sygnatura","Jednocześnie założone elementy profilu",1,2,3,4]]]];
const tiers=['Brąz','Srebro','Złoto','Diament'],colors=['#ffad77','#d8e6ff','#ffd465','#70f6ea'];
const icons=['✦','▶','✜','⚔','★','♛','⌕','◆'];
const svg='<svg aria-hidden="true" viewBox="0 0 120 120"><g fill="none" stroke="currentColor"><circle cx="60" cy="60" r="52" stroke-dasharray="2 6" stroke-width="4"/><path stroke-width="4" d="M37 34H18Q18 66 47 65M83 34H102Q102 66 73 65M60 72V90M40 95H80"/></g><path fill="currentColor" d="M32 25H88C88 90 32 90 32 25M48 85H72L79 93H41Z"/><path fill="#271c47" d="M60 32L65 42 76 43 68 51 70 62 60 56 50 62 52 51 44 43 55 42Z"/></svg>';
const rows=[];sets.forEach(([group,,list],c)=>list.forEach(([key,name,task,...goals])=>goals.forEach((value,i)=>{
 const id=key+':'+value;rows.push({id,group,c,name:name+(goals.length>1?' '+['I','II','III','IV'][i]:''),desc:task+' · '+value,t:goals.length===1?2:i,done:d.earned.includes(id)})
})));
const won=rows.filter(r=>r.done),total=rows.length,pct=Math.floor(100*won.length/total),legend=won.length===total;
const nav=el('nav','vp-nav'),body=el('div','vp-body');nav.setAttribute('aria-label','Zakładki gracza');
loading.replaceWith(nav,body);
const panels={};
for(const [key,title] of Object.entries({przeglad:'Przegląd',statystyki:'Statystyki',trofea:'Osiągnięcia',kolekcja:'Kolekcja',arena:'Arena',sezony:'Sezony'})){
 const a=el('a','vp-btn',title);a.href='#'+key;nav.append(a);
 const section=el('section','vp-section');section.setAttribute('aria-label',title);panels[key]=section;body.append(section)
}
function select(){
 const key=Object.hasOwn(panels,location.hash.slice(1))?location.hash.slice(1):'przeglad';
 for(const [k,n] of Object.entries(panels))n.hidden=k!==key;
 for(const a of nav.children)if(a.hash==='#'+key)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')
}
window.addEventListener('hashchange',select);select();
const {przeglad:overview,statystyki:stats,trofea:awards,kolekcja:collection,arena,sezony:seasons}=panels;
const box=(parent,title)=>{let n=el('div','vp-box');n.append(el('h2','',title));parent.append(n);return n};
const grid=parent=>{const n=el('div','vp-grid');parent.append(n);return n};
const metric=(parent,label,value)=>{const n=el('div','vp-tile');n.append(el('small','',label),el('b','',String(value)));parent.append(n)};
const bar=(parent,n,max,label)=>{let b=el('progress');b.max=max;b.value=n;b.setAttribute('aria-label',label);parent.append(b)};
const hero=box(overview,legend?'Legenda Zawlox':'Postęp osiągnięć');
if(legend){hero.classList.add('vp-legend');let cup=el('div','vp-cup');cup.innerHTML=svg;hero.prepend(cup);q('.card-title').append(el('span','chip creator','✦ Legenda Zawlox'))}
hero.append(el('strong','vp-big',won.length+' / '+total+' · '+pct+'%'));bar(hero,won.length,total,'Zdobyte trofea');
const highlights=box(overview,'Wyróżnione trofea'),pins=grid(highlights);
const best=box(collection,'Gablota przedmiotów'),featured=grid(best);
function medal(r){
 const n=el('div','vp-tile'+(r.done?'':' vp-locked'));n.style.setProperty('--metal',colors[r.t]);
 n.append(el('small','',icons[r.c]+' '+tiers[r.t]+(r.done?' · ✓':' · Do zdobycia')),el('b','',r.name),el('span','',r.desc));return n
}
const N=window.Nova,W=window.ZawloxWyglad;
function showBio(){
 bio.textContent=d.bio;bio.hidden=!d.bio;
 const picked=d.pins.map(id=>won.find(r=>r.id===id)).filter(Boolean);
 pins.replaceChildren(...(picked.length?picked:won.slice().sort((a,b)=>b.t-a.t).slice(0,3)).map(medal));
 if(!pins.children.length)pins.textContent='Pierwsze trofeum jeszcze przed graczem.';
 featured.replaceChildren();
 for(const id of d.featured){
 const x=N?.byId.get(id);if(!x)continue;
 const n=el('div','vp-tile'),art=el('div','vp-art');n.style.setProperty('--metal',N.inks[x.g]);
 if(x.kind==='frame')art.append(W.frame(el('span','vp-avatar',Array.from(p.name)[0]),id));
 if(x.kind==='title')art.append(W.title(id));
 if(x.kind==='name')art.append(W.color(el('b','',p.name),id));
 if(x.kind==='banner')art.append(W.banner(el('span','vp-scene'),id));
 n.append(art,el('b','',x.name),el('small','',N.grades[x.g]));featured.append(n)
 }
 if(!featured.children.length)featured.textContent='Brak wyróżnionych przedmiotów.'
}
showBio();
const a=d.arena,metrics=grid(overview);
metric(metrics,'Zawlox Pass',d.pass+' / 30');metric(metrics,'Wygrane 1 na 1',a.wins);metric(metrics,'Rekordy',p.records);
const move=(parent,sel)=>{const n=q(sel);if(n)parent.append(n)};
move(overview,'[aria-labelledby="acc-title"]');move(stats,'.stats');move(stats,'[aria-labelledby="rec-title"]');move(collection,'#nova-profile');move(seasons,'[aria-labelledby="season-title"]');
const chart=box(stats,'Aktywność · ostatnie 6 miesięcy'),max=Math.max(1,...d.months.map(m=>m.ap));
for(const m of d.months){const line=el('div','vp-line');line.append(el('span','',m.month));bar(line,m.ap,max,m.month);line.append(el('b','',m.ap+' AP'));chart.append(line)}
const aa=grid(box(arena,'Pojedynki online'));metric(aa,'Zakończone',a.games);metric(aa,'Wygrane',a.wins);metric(aa,'Przegrane',a.games-a.wins-a.draws);metric(aa,'Remisy',a.draws);metric(aa,'Skuteczność',a.games?Math.round(a.wins*100/a.games)+'%':'—');
const pass=box(seasons,'Zawlox Pass · bieżący sezon');pass.append(el('b','','Poziom '+d.pass+' / 30'));bar(pass,d.pass,30,'Zawlox Pass');seasons.prepend(pass);
const list=box(awards,'Osiągnięcia · '+won.length+' / '+total),filters=el('div','vp-tools'),cat=el('select','vp-btn'),mode=el('select','vp-btn');
cat.setAttribute('aria-label','Kategoria');mode.setAttribute('aria-label','Stan');
for(const t of ['Wszystkie kategorie',...sets.map(g=>g[0])])cat.add(new Option(t));
for(const t of ['Wszystkie','Zdobyte','Do zdobycia'])mode.add(new Option(t));
filters.append(cat,mode);list.append(filters);const cards=grid(list);let page=0;
const prev=button('← Wstecz',()=>draw(page-1)),next=button('Dalej →',()=>draw(page+1)),pos=el('span'),foot=el('div','vp-tools');foot.append(prev,pos,next);list.append(foot);
function draw(n){
 page=n;const arr=rows.filter(r=>(!cat.selectedIndex||cat.selectedIndex===r.c+1)&&(!mode.selectedIndex||r.done===(mode.selectedIndex===1))).sort((a,b)=>b.done-a.done);
 cards.replaceChildren(...arr.slice(n*9,n*9+9).map(medal));if(!arr.length)cards.textContent='Brak wyników.';
 prev.disabled=!n;next.disabled=(n+1)*9>=arr.length;pos.textContent=arr.length?(n+1)+' / '+Math.ceil(arr.length/9):'0 / 0'
}
cat.onchange=mode.onchange=()=>draw(0);draw(0);move(awards,'[aria-labelledby="ach-title"]');
if(!q('.cols section'))q('.cols')?.remove();

if(p.is_me){
 const edit=button('Edytuj profil publiczny',async()=>{
 edit.disabled=true;
 try{
 const {data:mine}=await db.rpc('my_profile');
 if(mine?.uid!==p.uid)throw Error();
 const dialog=el('dialog','vp-edit'),form=el('form'),about=el('textarea','vp-btn'),msg=el('p');
 about.maxLength=180;about.value=d.bio;about.placeholder='Kilka słów o sobie…';about.setAttribute('aria-label','Opis publiczny');
 form.append(el('h2','','Profil publiczny'),el('p','','Opis do 180 znaków i wybrane wyróżnienia zobaczą inni gracze.'),about);
 function choices(label,options,ids){
 form.append(el('h3','',label));return [0,1,2].map(i=>{
 const select=el('select','vp-btn');select.setAttribute('aria-label',label+' '+(i+1));select.add(new Option('— Puste miejsce —',''));
 for(const [id,title] of options)select.add(new Option(title,id));
 select.value=ids[i]||'';form.append(select);return select})
 }
 const medals=choices('Trofea',won.map(r=>[r.id,r.name]),d.pins);
 form.append(el('small','','Puste miejsca we wszystkich trzech polach włączają automatyczny wybór trofeów.'));
 const owned=(mine.owned||[]).map(id=>N?.byId.get(id)).filter(Boolean).sort((a,b)=>b.g-a.g);
 const displays=choices('Przedmioty ze skrzynek',owned.map(x=>[x.id,N.grades[x.g]+' · '+x.name]),d.featured);
 const save=el('button','vp-btn','Zapisz'),cancel=button('Anuluj',()=>dialog.close());
 msg.setAttribute('role','status');form.append(msg,save,cancel);dialog.append(form);document.body.append(dialog);dialog.onclose=()=>dialog.remove();dialog.showModal();
 form.onsubmit=async e=>{
 e.preventDefault();if(save.disabled)return;
 const read=a=>a.map(x=>x.value).filter(Boolean),stars=read(medals),items=read(displays),txt=about.value.trim();
 if([stars,items].some(a=>new Set(a).size!==a.length)){msg.textContent='Każde wyróżnienie wybierz tylko raz.';return}
 save.disabled=cancel.disabled=true;
 try{
 const {error}=await db.rpc('save_showcase',{v:p.uid,stars,items,about:txt});if(error)throw error;
 Object.assign(d,{pins:stars,featured:items,bio:txt});showBio();dialog.close();feedback.textContent='Zapisano profil'
 }catch{msg.textContent='Nie udało się zapisać. Sprawdź dostępność przedmiotów i spróbuj ponownie.'}
 finally{save.disabled=cancel.disabled=false}
 };
 }catch{feedback.textContent='Nie udało się pobrać kolekcji.'}finally{edit.disabled=false}
 });
 tools.append(edit);
 if(location.hash==='#edycja')edit.click();
}
};