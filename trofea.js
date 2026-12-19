(()=>{
const sets=[["Aktywność","profil.html#zadania",[["ap","Iskra ekipy","Zdobądź AP",1,250,1000,3000],["days","Stały bywalec","Dni z aktywnością",1,7,30,60],["chain","Żelazna seria","Aktywne dni z rzędu",3,7,14,30],["daily","Poranny meldunek","Odbierz dzienny bonus",1,7,21,50],["quest","Łowca zadań","Odbierz nagrody za zadania dnia",1,10,30,90],["quest_bonus","Idealny dzień","Otwórz skrzynkę za komplet zadań",1,3,10,25]]],["Oglądanie","./#teraz",[["watch_stream","Pierwszy rząd","Minuty LIVE z naliczonymi AP",10,60,300,1200],["watch_video","Maraton filmowy","Minuty filmów z naliczonymi AP",10,60,180,600],["live_days","Wierny widz","Dni z oglądaniem LIVE",1,3,7,15],["video_days","Klub kinowy","Dni z oglądaniem filmów",1,3,7,15],["drop","Łapacz niespodzianek","Odbierz skrzynki LIVE",1,3,6,12]]],["Minigry","minigierki.html",[["games","Automat do gier","Zapisane wyniki w minigrach",10,30,100,250],["game_best","Nowy rekord","Pobij rekord z nagrodą AP",1,5,10,20],["aim","Sokole oko","Rozgrywki w celowanie",1,5,15,40],["memory","Pamięć absolutna","Rozgrywki w pamięć",1,5,15,40],["snake","Zaklinacz węży","Rozgrywki w Snake",1,5,15,40],["reflex","Błyskawica","Rozgrywki w refleks",1,5,15,40],["game","Punkt za grę","Ukończ gry nagrodzone AP",1,10,40,100]]],["Arena 1 na 1","arena.html",[["gravity","Siła przyciągania","Mecze Grawitacji online z min. 7 ruchami",1,5,15,30],["grid","Cztery w linii","Mecze Czwórki online z min. 7 ruchami",1,5,15,30],["gw","Władca grawitacji","Wygrane w Grawitacji od 7 ruchów",1,3,7,15],["cw","Strateg planszy","Wygrane w Czwórce od 7 ruchów",1,3,7,15]]],["Sezony","sezony.html",[["pass","Na szczyt","Najwięcej nagród Pass odebranych w jednym miesiącu",1,5,15,30],["weekly","Plan tygodnia","Odbierz misje tygodniowe",1,3,6,12],["monthly","Długi dystans","Odbierz misje miesięczne",1,2,3,6],["goal","Razem po cel","Odbierz nagrody za wspólne cele",1,2,3,5],["picks","Głos eksperta","Weź udział w typowaniu",1,3,6,12],["hit","Wyrocznia","Traf wynik typowania",1,2,4,7]]],["Społeczność","zyczenia.html",[["vote","Głos widowni","Głosy w ankietach nagrodzone AP",1,3,5,10],["wishes","Lista marzeń","Zagłosuj na propozycje gier",1,2,4,6],["wish","Pomysłodawca","Zaproponuj grę",1],["podium","Elita widzów","TOP 3 widzów, medal podium lub status twórcy",1]]],["Śledztwa","detektyw/",[["rooms","Na tropie","Dołącz do pokoi śledczych",1,2,3,5],["detect","Pod lupą","Zapisane działania w Biurze Śledczym",1,5,15,30],["pin","Tablica dowodów","Przypnij wskazówki w śledztwach",1,3,5,10],["note","Notes detektywa","Zapisz notatki w śledztwach",1,2,4,8]]],["Kolekcja","sklep.html#nova",[["nova","Gwiezdny pył","Otwórz skrzynki Nova",1,3,6,12],["kuznia","W ogniu kuźni","Otwórz skrzynki Smoczej Kuźni",1,2,4,8],["glebiny","Na dnie oceanu","Otwórz skrzynki Głębiny",1,2,3,5],["sold","Kupiec","Sprzedaj przedmioty",1,3,7,15],["items","Skarbiec","Różne przedmioty zdobyte lub sprzedane",1,5,15,30],["copies","Podwójne szczęście","Zdobądź kolejne kopie przedmiotów ze skrzynek",1,2,4,7],["style","Sygnatura","Jednocześnie założone elementy profilu",1,2,3,4]]]];
const tiers=['Brąz','Srebro','Złoto','Diament'],colors=['#ffad77','#d8e6ff','#ffd465','#70f6ea'];
const icons=['✦','▶','✜','⚔','★','♛','⌕','◆'];
const svg='<svg aria-hidden="true" viewBox="0 0 120 120"><g fill="none" stroke="currentColor"><circle cx="60" cy="60" r="52" stroke-dasharray="2 6" stroke-width="4"/><path stroke-width="4" d="M37 34H18Q18 66 47 65M83 34H102Q102 66 73 65M60 72V90M40 95H80"/></g><path fill="currentColor" d="M32 25H88C88 90 32 90 32 25M48 85H72L79 93H41Z"/><path fill="#271c47" d="M60 32L65 42 76 43 68 51 70 62 60 56 50 62 52 51 44 43 55 42Z"/></svg>';
let version=0;
window.trophyShow=async function(sb,uid){
 const v=++version,root=document.getElementById('trofea');
 root.textContent='Wczytuję gablotę…';if(!uid)return;
 let result;try{result=await sb.rpc('trophy_cabinet')}catch{}
 if(v!==version)return;
 if(!result?.data){root.innerHTML='<button>Ponów wczytywanie trofeów</button>';root.firstChild.onclick=()=>window.trophyShow(sb,uid);return}
 const stats=result.data,rows=[];
 sets.forEach(([group,url,list],c)=>list.forEach(([key,name,task,...goals])=>goals.forEach((goal,t)=>{
 let value=Number(stats[key]||0),level=goals.length===1?2:t;
 rows.push({c,group,url,name,task,goal,value,level,single:goals.length===1,done:value>=goal,ratio:value/goal})
 })));
 const legacy=[['ap',1],['games',10],['game_best',5],['watch_stream',60],['watch_video',60],['vote',5],['chain',7],['podium',1]];
 const old=document.querySelectorAll('#badges .badge');
 old.forEach((b,i)=>{if(legacy[i]&&stats[legacy[i][0]]>=legacy[i][1]){b.classList.remove('locked');b.title='Zdobyta!'}});
 if(old.length)document.getElementById('badge-count').textContent=document.querySelectorAll('#badges .badge:not(.locked)').length+' / '+old.length;
 const count=rows.filter(r=>r.done).length,total=rows.length,win=count===total;
 root.innerHTML=`<div class="tc-head ${win?'complete':''}"><div class="tc-cup">${svg}</div><div><small>GABLOTA TROFEÓW · ${count} / ${total}</small>
 <h2>Legenda Zawlox</h2><p>${win?'✦ Odblokowano epickie trofeum za komplet osiągnięć!':'Epickie trofeum za zdobycie wszystkich osiągnięć. Pozostało '+(total-count)+'.'}</p>
 <progress aria-label="Postęp do legendy" max="${total}" value="${count}"></progress></div></div>
 <div class="tc-filter"><select aria-label="Kategoria osiągnięć"><option value="-1">Wszystkie kategorie</option>${sets.map(([g],i)=>'<option value="'+i+'">'+g+' · '+rows.filter(r=>r.c===i&&r.done).length+'/'+rows.filter(r=>r.c===i).length+'</option>').join('')}</select>
 <select aria-label="Stan osiągnięć"><option>Wszystkie</option><option>Do zdobycia</option><option>Zdobyte</option></select>
 <input type="search" placeholder="Szukaj osiągnięcia…" aria-label="Szukaj osiągnięcia"></div>
 <div class="tc-list"></div><div class="tc-pages"><button>← Wstecz</button><span aria-live="polite"></span><button>Dalej →</button></div>
 <p class="tc-note">Postęp uwzględnia zapisaną historię. Odwiedź profil po zmianie stylu lub awansie w rankingu, aby zapisać najlepszy wynik. Podglądy skrzynek i gra lokalna nie liczą się do trofeów.</p>`;
 const [cat,status]=root.querySelectorAll('select'),input=root.querySelector('input'),grid=root.querySelector('.tc-list'),[prev,next]=root.querySelectorAll('button');
 let page=0;
 function draw(){
 const list=rows.filter(r=>(cat.value==-1||r.c==cat.value)&&(!status.selectedIndex||r.done===(status.selectedIndex===2))&&(r.name+' '+r.task+' '+tiers[r.level]).toLowerCase().includes(input.value.trim().toLowerCase())).sort((a,b)=>a.done-b.done||(a.done?b.level-a.level:b.ratio-a.ratio));
 grid.innerHTML=list.slice(page*8,page*8+8).map(r=>`<article style="--metal:${colors[r.level]}" class="${r.done?'earned':''}"><small>${icons[r.c]} ${r.group} · ${tiers[r.level]}</small><h3>${r.name} ${r.single?'':['I','II','III','IV'][r.level]}</h3><p>${r.task}</p><progress aria-label="${r.name}" max="${r.goal}" value="${Math.min(r.value,r.goal)}"></progress><div class="tc-bottom"><b>${Math.min(r.value,r.goal)} / ${r.goal}</b>${r.done?'<strong>✓ Zdobyte</strong>':'<a href="'+r.url+'">Przejdź →</a>'}</div></article>`).join('')||'<p>Brak osiągnięć dla tych filtrów.</p>';
 prev.disabled=!page;next.disabled=(page+1)*8>=list.length;root.querySelector('.tc-pages span').textContent=list.length?(page+1)+' / '+Math.ceil(list.length/8):'0 / 0'
 }
 cat.onchange=status.onchange=input.oninput=()=>{page=0;draw()};
 function turn(n){page+=n;draw();root.querySelector('.tc-filter').scrollIntoView({block:'start'})}
 prev.onclick=()=>turn(-1);next.onclick=()=>turn(1);draw();
};
})();