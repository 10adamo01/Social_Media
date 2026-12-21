// Osiągnięcia Zawlox Pets – liczone z liczników zapisanych na serwerze (pet_card → ach)
(function(){
 const LIST=[
  ['krew','🗡️','Pierwsza krew','Pokonaj pierwszego potwora','hunts',1],
  ['lowca','🏹','Łowca','Pokonaj 100 potworów','hunts',100],
  ['pogromca','⚔️','Pogromca','Pokonaj 500 potworów','hunts',500],
  ['legenda','👑','Legenda polowań','Pokonaj 2000 potworów','hunts',2000],
  ['skarb','🧰','Poszukiwacz skarbów','Otwórz 10 skrzyń na mapie','chests',10],
  ['skarb2','💎','Łowca skarbów','Otwórz 50 skrzyń na mapie','chests',50],
  ['kosmos','🌌','Kosmiczne znalezisko','Otwórz kosmiczną skrzynię','cosmic',1],
  ['kowal','🔨','Uczeń kowala','Ulepsz przedmiot do +5','forge',5],
  ['mistrz','⚒️','Mistrz kuźni','Ulepsz przedmiot do +15','forge',15],
  ['swiat','🗺️','Zdobywca','Pokonaj 4 bossów krain','boss',4],
  ['krainy','🌟','Władca krain','Pokonaj wszystkich 8 bossów','boss',8],
  ['kolekcja','🐾','Kolekcjoner','Zdobądź 5 pupili','pets',5],
  ['kolekcja2','🦄','Wielki kolekcjoner','Zdobądź 15 pupili','pets',15],
  ['glebia','🕳️','Głębinowiec','Odblokuj 5. piętro groty','depth',5],
  ['rajd','🐉','Rajdowiec','Pomóż pokonać wspólnego bossa','raids',1],
  ['rajd2','🛡️','Weteran rajdów','Weź udział w 10 wygranych rajdach','raids',10],
  ['arena','🥊','Gladiator','Wygraj 10 pojedynków','duels',10],
  ['zestaw','🧩','Pełen zestaw','Załóż 5 części jednej serii','set',5],
  ['wyprawy','🧭','Podróżnik','Ukończ 50 wypraw','wins',50]
 ].map(([id,icon,name,desc,key,need])=>({id,icon,name,desc,key,need}));
 function compute(a){a=a||{};return LIST.map(x=>{const v=Number(a[x.key])||0;return {...x,value:v,done:v>=x.need}})}
 function css(){if(document.getElementById('zpAchCss'))return;const s=document.createElement('style');s.id='zpAchCss';s.textContent=
 '.zpach{margin-top:12px}.zpach>b{display:block;font-size:13px;margin-bottom:6px;opacity:.85}.zpach-row{display:flex;flex-wrap:wrap;gap:6px}'+
 '.zpach-b{width:38px;height:38px;display:grid;place-items:center;font-size:20px;border-radius:12px;background:linear-gradient(135deg,#ffd36a33,#7af2dc22);border:1px solid #ffd36a88;cursor:default}'+
 '.zpach-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px;margin-top:12px}'+
 '.zpach-c{display:flex;gap:10px;align-items:center;padding:10px 12px;border-radius:14px;background:#0e2236;border:1px solid #8fe9dd26;color:#dfeaf6}'+
 '.zpach-c.on{border-color:#ffd36a;background:linear-gradient(135deg,#33280c,#0e2236)}.zpach-c i{font-style:normal;font-size:26px;filter:grayscale(1);opacity:.45}.zpach-c.on i{filter:none;opacity:1}'+
 '.zpach-c strong{display:block;font-size:14px}.zpach-c small{display:block;font-size:12px;opacity:.75}.zpach-c progress{width:100%;height:5px;margin-top:4px;accent-color:#ffd36a}';
 document.head.append(s)}
 // rząd zdobytych odznak (profil widza)
 function mount(panel,a){if(!panel||!a)return;css();const all=compute(a),got=all.filter(x=>x.done);const box=document.createElement('div');box.className='zpach';
 const t=document.createElement('b');t.textContent='Odznaki · '+got.length+' / '+all.length;box.append(t);const row=document.createElement('div');row.className='zpach-row';
 if(!got.length){const n=document.createElement('small');n.textContent='Jeszcze brak odznak.';row.append(n)}
 got.forEach(x=>{const b=document.createElement('span');b.className='zpach-b';b.textContent=x.icon;b.title=x.name+' – '+x.desc;row.append(b)});box.append(row);panel.append(box)}
 // pełna lista z postępem (w grze)
 function grid(a){css();const wrap=document.createElement('div');wrap.className='zpach-grid';
 compute(a).forEach(x=>{const c=document.createElement('div');c.className='zpach-c'+(x.done?' on':'');const i=document.createElement('i');i.textContent=x.icon;
 const d=document.createElement('div'),s=document.createElement('strong'),m=document.createElement('small');s.textContent=x.name;m.textContent=x.desc+(x.done?' ✓':' · '+Math.min(x.value,x.need)+' / '+x.need);d.append(s,m);
 if(!x.done){const p=document.createElement('progress');p.max=x.need;p.value=Math.min(x.value,x.need);d.append(p)}c.append(i,d);wrap.append(c)});return wrap}
 window.ZP_ACH={list:LIST,compute,mount,grid};
})();
