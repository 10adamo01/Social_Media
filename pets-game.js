(()=>{
'use strict';
if(window.obsstudio||(self!==top&&!(()=>{try{return parent===top&&/^\/zawlox-pets(-nowa)?\.html$/.test(parent.location.pathname)&&frameElement?.id==='storeFrame'}catch{return false}})())||new URLSearchParams(location.search).has('obs'))return;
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
const boxes=['Leśny gaj','Lodowa grań','Mgławica'],prices=[250,600,1100],tones=['#77ebaa','#83dfff','#e297ff'],extras=[["mech","Leśny kot",0,"#83de96"],["paproc","Lis paproci",3,"#40b997"],["gaj","Strażnik gaju",6,"#aadb45"],["szron","Śnieżny królik",2,"#acddff"],["zefir","Wilk polarny",9,"#689dfb"],["zorza","Feniks zorzy",7,"#77f9ed"],["pyl","Gwiezdny duszek",8,"#da9cff"],["kometa","Smok komety",6,"#9659ff"],["kosmos","Kosmiczny lis",3,"#ff77bf"]];
const extraLore=['Chodzi po gałęziach, które ledwo udźwigną ptaka.','Zostawia za sobą ślad z młodych paproci.','Drzewa pochylają się, kiedy przechodzi.','Zamraża kałuże dla czystej zabawy.','Wyje tylko wtedy, gdy na niebie jest zorza.','Jego pióra zmieniają kolor co godzinę.','Zbiera pył z gasnących gwiazd do słoika.','Ląduje rzadko i zawsze z hukiem.','Sypia zwinięty wokół małej planety.'];
extras.forEach(([id,name,base,c],k)=>species.push([id,name,name,c,0,extraLore[k]]));
extras.push(['ember','Lis żaru',3,'#ec633d'],['mokka','Miś kawowy',4,'#c38958'],['luna','Księżycowy królik',2,'#ad8edf'],['jade','Jadeitowy pies',1,'#52dabc'],['onyx','Wilk onyksu',9,'#505478'],['storm','Smok burzy',6,'#4289df'],['sun','Słoneczny feniks',7,'#ffc450'],['void','Widmo otchłani',8,'#7437ab'],['time','Smok czasu',10,'#45eacc'],['prism','Lis pryzmatu',3,'#fa52c5'],['ryszard','Szynszyl Ryszard',2,'#a9b5cb']);
['Podgrzewa łapami zimną kawę.','Pachnie poranną kawą i nigdy się nie spieszy.','Najwyżej skacze podczas pełni.','Znajduje zgubione rzeczy, zanim ktoś zauważy brak.','W ciemności widać tylko jego oczy.','Przed każdą burzą kicha iskrami.','Wstaje pierwszy i budzi całą okolicę.','Przechodzi przez ściany, ale puka z grzeczności.','Pamięta wszystko, co dopiero się wydarzy.','Każde jego futerko świeci innym kolorem.','Kąpie się w gwiezdnym pyle i nikomu nie zdradza, gdzie go trzyma.'].forEach((t,k)=>{const [id,n,,c]=extras[9+k];species.push([id,n,n,c,0,t])});
const order=[0,1,2,3,4,5,12,13,15,21,22,23,24,6,8,16,17,25,7,9,14,18,26,10,19,20,27,28,29,30,31,11],grade=n=>n<7?0:n<13?1:n<18?2:n<23?3:n<27?4:n<30?5:6;
const ranks=['Podstawowy','Niepospolity','Rzadki','Epicki','Legendarny','Mityczny','Nie do zdobycia'],inks=['#c5d5e0','#76eba9','#79beff','#c999ff','#ff7887','#ffd064','#8ffffe'];
// próg XP kolekcji i boss, po którym dołącza gatunek (kolejność jak w order; te same liczby są w bazie: pet_home)
const petXp=[0,0,0,900,1300,1700,2100,2600,3200,3800,4500,5300,6200,7200,8300,9500,10800,12200,14000,16000,18000,20000,22000,25000,28000,31000,34000,38000,43000,49000,55000,60000],petBoss=n=>n<7?-1:n<13?1:n<18?3:n<23?4:n<27?6:7;
const rank=i=>grade(order.indexOf(i)),level=x=>Math.min(100,Math.max(1,Math.floor((Math.sqrt(3025+20*x)-45)/10))),EVO=[1,10,25,50,80],forms=['Maluch','Młody','Dorosły','Czempion','Legenda'],evo=x=>EVO.filter(t=>t<=level(x)).length-1;
// ewolucje: każdy gatunek rośnie w swoim żywiole. [żywioł, jasny kolor, ciemny kolor]; kształt stoi na (0,0) i rośnie w górę
const EVK={
 lisc:['M0 4C-13 -5 -10 -23 0 -32C10 -23 13 -5 0 4Z','M0 0V-24M0 -8L-5 -14M0 -13L5 -19'],
 ogien:['M-9 4C-15 -9 -3 -14 -5 -33C7 -25 15 -11 9 4Z','M-2 0C-5 -8 2 -11 1 -19C6 -11 7 -5 4 0'],
 lod:['M-8 4L-6 -19 0 -34 7 -17 8 4Z','M0 -28L-1 0M-6 -14L0 -9'],
 gwiazda:['M-5 4L-2 -17 -9 -20 -2 -24 0 -34 2 -24 9 -20 2 -17 5 4Z','M0 -29V-3'],
 cien:['M-9 4C-12 -13 -3 -25 11 -32C4 -19 12 -10 9 4Z','M-3 0C-5 -10 0 -18 5 -24'],
 burza:['M-7 4L-2 -12 -9 -11 4 -34 2 -18 9 -19 6 4Z','M2 -26L-2 -15 4 -15 1 -1'],
 pioro:['M-8 4C-13 -12 -8 -29 0 -32C8 -29 13 -12 8 4Z','M0 0V-24M-5 -13L0 -8 5 -13'],
 krysztal:['M-9 4L-9 -15 0 -34 9 -15 9 4Z','M0 -32V0M-9 -15L0 -10 9 -15']};
const EVS={cat:['ogien','#ffd06b','#d9682c'],dog:['pioro','#ffe0a0','#a35f2c'],bunny:['gwiazda','#fff0a8','#9a7be0'],fox:['ogien','#ffe06a','#d63a24'],panda:['lisc','#9be26a','#2f8a52'],penguin:['lod','#d6f6ff','#3f9ad6'],dragon:['ogien','#ffd45e','#e0552c'],phoenix:['pioro','#ffe27a','#e23d3d'],ghost:['cien','#d8ccff','#6b4fd0'],wolf:['gwiazda','#cfe2ff','#3b56b8'],gold:['krysztal','#fff3ae','#d98a12'],avo:['lisc','#d9f07a','#4c8f2e'],
 mech:['lisc','#c8f59a','#2f8f56'],paproc:['lisc','#a8f0c0','#177a5c'],gaj:['lisc','#e6f58a','#5b8f1e'],szron:['lod','#eefcff','#5aa9e6'],zefir:['lod','#dff0ff','#3f74cf'],zorza:['pioro','#c9fff4','#7a5fe0'],pyl:['gwiazda','#ffe0fb','#a55fe0'],kometa:['gwiazda','#ffe27a','#6a35d0'],kosmos:['gwiazda','#ffe0f4','#7a3fc8'],
 ember:['ogien','#ffc24a','#b8281c'],mokka:['pioro','#ffe6c2','#7a4a2a'],luna:['gwiazda','#f3e9ff','#6d50b8'],jade:['krysztal','#c2ffe9','#1f9a7c'],onyx:['cien','#9fb0ff','#23264a'],storm:['burza','#ffef7a','#2f5fd0'],sun:['ogien','#fff2a0','#f08a1c'],void:['cien','#d79bff','#3a1466'],time:['krysztal','#ffe9a0','#1f8fa0'],prism:['krysztal','#a8f6ff','#d63aa8'],ryszard:['pioro','#f4f6ff','#8593b8']};
function art(i,x=0,skin=null,kit={}){
 if(i>=12){
 const k=i-12,t=k===19?2:Math.floor(k/3)%3,c=tones[t],shape=['M0 10Q-21 -6 8 -19Q17 5 0 10ZM0 10L5 -8','M0 -16L11 0 0 16 -11 0ZM0 -16V16M-11 0H11','M0 -17L5 -5 17 0 5 5 0 17 -5 5 -17 0 -5 -5Z'][t];
 return art(extras[k][2],x,i,kit).replace('</svg>', '<g class="zmagic" fill="'+c+'">'+[[24,55],[193,79],[183,174]].map(([a,b],n)=>'<path transform="translate('+a+' '+b+') scale('+(1-n*.21)+')" d="'+shape+'"/>').join('')+'</g></svg>')
 }
 const [id,, ,fur]=species[skin??i],ink='#11192a',cream='#fff0ce',pink='#fb938d',hi=inks[rank(i)],dark='#26334a',a=evo(x);
 const path=(d,c='none',w=3)=>'<path d="'+d+'" fill="'+c+'" stroke-width="'+w+'"/>',o=(cx,cy,rx,ry,c,w=3)=>'<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'" stroke-width="'+w+'"/>',g=(s,cls='')=>'<g class="'+cls+'">'+s+'</g>',pair=s=>s+'<g transform="translate(220 0) scale(-1 1)">'+s+'</g>';
 const rys=species[skin??i][0]==='ryszard',dragon=i===6||i===10,bird=i===5||i===7;
 let ears='',tail='',face='',crest='',feet='',body='',wings='';
 if([0,3,9].includes(i))ears=path('M52 93 Q39 66 44 31 Q55 27 89 60Z',fur)+path('M55 77L53 45 76 63Z',i===9?'#9aeaff':pink,2);
 if(i===1)ears=path('M75 64Q28 29 24 99Q20 137 50 126L66 91Z','#74442e')+path('M32 102Q31 81 42 70',cream,2);
 if(i===2&&!rys)ears=o(80,52,19,46,fur)+o(80,49,10,31,pink,0);
 // Ryszard: wielkie okrągłe uszy, kita zawinięta w górę, jasny pyszczek i potargana grzywka
 if(rys){ears=path('M74 84Q36 90 28 56Q25 22 54 20Q86 22 92 62Z',fur)+path('M72 76Q44 79 38 54Q37 32 55 31Q76 34 81 62Z','#f3a9ad',1.5)+path('M48 38Q46 54 58 68M57 36Q57 50 68 63','#0000',1.5);
 tail=path('M136 188Q160 190 166 172L156 168 167 160 158 151 171 147 165 134 179 135 178 120 191 126 197 113 204 126 215 127 212 139 221 147 213 156 218 167 207 172 208 184 196 186 192 198 180 195 170 205 160 199Q146 204 136 188Z',fur)+path('M184 137L195 132 203 143 200 160 191 175 178 184Q188 164 184 137Z','#7f8ba6',1.5);
 crest=path('M92 57Q88 44 94 36Q99 42 102 43Q103 31 111 25Q113 36 117 41Q122 36 129 35Q129 48 127 57Z',fur)}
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
 body=o(110,153,49,44,fur)+'<!--brzuch-->'+o(110,161,30,30,cream,1.5)+'<!--/brzuch-->';
 feet=o(80,187,23,12,bird?'#ffb434':i===4?dark:cream)+path('M73 198L74 192M81 198L81 192',ink,1.5);
 if(rys)body=path('M110 108Q150 112 162 146L171 153 163 159 168 169 158 173 160 184 148 185Q136 199 110 199Q84 199 72 185L60 184 62 173 52 169 57 159 49 153 58 146Q70 112 110 108Z',fur)+'<!--brzuch-->'+o(110,161,33,32,'#f7f4ee',1.5)+'<!--/brzuch-->';
 let head=path('M44 107C44 69 70 50 110 50S176 69 176 107Q184 152 110 151Q36 152 44 107Z',fur);
 if(i===8){body=path('M44 118Q38 49 112 45Q179 49 176 120Q173 155 195 168Q178 190 152 174Q135 208 108 181Q72 206 62 177Q28 190 25 162Q43 155 44 118Z',fur)+path('M56 93Q61 63 97 59',cream,4);head=feet='';crest=path('M83 47Q78 29 107 17L103 34Q118 25 127 34L116 50',fur)}
 if(i===11){body=path('M110 32Q153 30 163 89C222 229 1 229 57 89Q67 30 110 32Z','#317758')+path('M110 41Q144 41 155 94C208 214 13 214 65 94Q75 41 110 41Z',fur,2)+'<!--brzuch-->'+o(110,156,29,25,'#91452c')+path('M90 154Q95 139 108 139','#ffb16b',3)+'<!--/brzuch-->';crest=path('M109 36Q78 31 77 9Q105 8 109 36Q119 9 143 14Q135 32 109 36Z','#65c683');head=feet=''}
 if([3,5,7,9].includes(i))face=pair(path('M110 101Q94 69 70 92Q61 112 51 115Q62 150 110 149',cream,0));
 if(i===4)face=pair(o(81,106,20,20,dark,0));
 if(rys)face=pair(path('M110 112Q96 108 82 117Q60 122 57 134Q72 150 110 149Z','#f7f4ee',0)+path('M72 86Q80 80 89 84','#0000',2.5));
 if(i===1)face=o(83,100,26,29,'#905133',0)+o(110,129,29,19,cream,0);
 if(i===0)face=path('M92 54L97 73 103 51M108 51L114 69 121 51M46 107L63 112 46 117M175 107L157 112 175 117','#a85a37',0);
 if(i===9)face+=path('M79 72L101 77 114 60 136 74M106 68L109 60','#719aff',1)+o(101,77,3,3,'white',0);
 if(dragon)face=o(110,131,32,16,cream,2)+pair(o(99,128,2,2,ink));
 const eyes=pair(o(83,106,10,13,ink)+o(80,101,4,4,'white',0)+o(86,111,2,2,hi,0));
 const smile=bird?path('M96 118L110 111 124 118 110 130Z','#ffb024'):dragon?path('M103 136Q110 141 117 136'):i===11||i===8?path('M102 116Q110 126 118 116'):path('M104 117Q110 114 116 117L110 122Z',ink)+path('M99 126Q105 132 110 123Q115 132 121 126');
 let detail=pair(o(68,122,8,4,pink,0)+path('M65 121l-2 3M71 121l-2 3',cream,1));
 if([0,2,3].includes(i))detail+=pair(path('M59 120L31 116M59 126L34 132',ink,2));
 const [ek,e1,e2]=EVS[species[skin??i][0]],bit=(x,y,r,z,c=e2)=>'<g transform="translate('+x+' '+y+') rotate('+r+') scale('+z+')">'+path(EVK[ek][0],c,3/Math.max(.7,z))+path(EVK[ek][1].replace('M','M'),'none',1.6).replace('stroke-width','stroke="'+(c===e1?e2:e1)+'" stroke-width')+'</g>';
 const HY=i===8||i===11?108:101,HW=i===8||i===11?55:62,ring=(list,z,c)=>list.map(d=>{const q=d*Math.PI/180;return bit(110-Math.sin(q)*HW,HY-Math.cos(q)*48,-d,z,c)}).join('');
 // 1: znak na czole i pióra przy policzkach, 2: grzywa, 3: skrzydła i pełna grzywa, 4: druga warstwa grzywy, korona i krąg
 const mane=!a?'':(a>=4?pair(ring([22,44,66,88,110],1.35,e1)):'')+pair(ring(a===1?[84,106]:a===2?[62,82,102,122]:[30,50,70,90,110,128],[0,.78,.95,1.1,1.05][a],e2))+(a===1?'':pair(ring(a===2?[72,92,112]:[40,60,80,100,119],[0,0,.62,.72,.72][a],e1))),sign=a?bit(110,86,0,[0,.44,.52,.58,.62][a],e1):'',tuft=a<2?'':pair(bit(94,150,196,.62,e1))+bit(110,153,180,.8,e1);
 if(a>=3){const z=a>=4?1.18:1;wings='<g>'+[[-104,1.45],[-82,1.95],[-60,2.2],[-38,1.9]].map(([r,k],n)=>bit(74,160,r,k*z,n%2?e1:e2)).join('')+'</g>'+wings}
 const badge=a?path('M76 150Q110 163 144 150L142 163Q110 177 78 163Z',a===1?'#e76a4e':a===2?'#7ce9ff':a===3?'#ffb941':'#ffffff')+o(110,166,8,8,'#ffde72',2):'';
 const crown=a>=4?path('M87 54L77 25 97 37 110 14 123 37 143 25 133 54Z','#ffc943')+o(110,42,5,5,'#ff6587',1):'';
 const paint=k=>['#ad9476','#4bd9a7','#53aff3','#bd82ff','#ff6854','#ffcb43'][tier(kit[k])],gem=k=>['#7deaff','#ff763d','#cb9bff','#99ffec','#fff496'][kit[k]%5];
 const shine=k=>tier(kit[k])<4?'':'<animate attributeName="opacity" values=".65;1;.65" dur="1.8s" repeatCount="indefinite"/>';
 const w=i===4||rys?1.09:bird?.91:i===8||i===11?1.16:dragon?1.04:1;
 const fit=s=>'<g transform="translate(110 0) scale('+w+' 1) translate(-110 0)">'+s+'</g>';
 const cuirass=kit[2]==null?'':fit(path('M62 145L81 132Q110 151 139 132L158 145 148 178Q110 205 72 178Z',paint(2))+path('M69 150Q110 177 151 150L145 174 110 190 75 174Z','#0a153570',2)+pair(path('M86 147L62 137 48 147 54 160 77 163Z',paint(2),2)+path('M77 170L100 180 94 169Z',gem(2),1))+'<g>'+shine(2)+path('M110 156l11 12-11 13-11-13Z',gem(2),2)+'</g>');
 const shoes=kit[3]==null?'':path(i===8?'M56 172L100 176 91 188 63 187Z':'M60 177Q81 182 99 174L103 193Q95 204 58 198Q48 194 60 177Z',paint(3),2)+path('M61 181L95 183 94 189 60 187Z',gem(3),1);
 const chain=kit[4]==null?badge:fit(path('M72 141Q110 177 148 141', 'none',5).replace('stroke-width','stroke="'+paint(4)+'" stroke-width')+'<g>'+shine(4)+path('M110 151L121 161 110 173 99 161Z',paint(4),2)+o(110,161,5,6,gem(4),1)+'</g>');
 const blade=kit[0]==null?'':'<g transform="translate(62 156) rotate(-32)">'+path('M-3 15V-20H3V15Z','#824c37',2)+path('M-7-17V-63L0-77 7-63V-17Z',paint(0),2)+path('M0-73L5-61 1-22Z','#fff9',0)+path('M-18-21L0-15 18-21 14-10H-14Z',gem(0),2)+'<g>'+shine(0)+path('M-2-29L0-63 2-29Z',gem(0),0)+'</g></g>';
 const buckler=kit[1]==null?'':'<g transform="translate(164 157) scale(.69)">'+gearArt(kit[1])+'</g>';
 const band=kit[5]==null?'':o(66,160,8,5,paint(5),1.6)+o(66,158,4,4,gem(5),1);
 return '<svg viewBox="0 0 220 213" aria-hidden="true" stroke="'+ink+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">'+o(110,196,74,9,'#06092280',0)+g('<!--ogon-->'+g(tail,'ztail')+'<!--/ogon-->'+pair(g(wings,'zwing'))+body+cuirass+pair(g(feet+shoes,'zfoot'))+g(mane+(i===1?'':pair(g(ears,'zear')))+crest+head+(i===1?pair(g(ears,'zear')):'')+'<!--twarz-->'+g(face+detail+sign+g(eyes,'zeyes')+smile,'zface')+'<!--/twarz-->'+crown,'zhead')+'<!--przod-->'+tuft+chain+'<!--/przod--><!--tyl-->'+blade+pair(g(path('M66 144Q48 146 55 167Q67 178 79 160Z',i===4?dark:fur)+path('M58 157l6 -6M62 162l7 -7',cream,1),'zarm'))+band+buckler,'zbody')+pair(g(path('M24 64L28 76 39 80 28 83 24 94 21 83 10 80 21 76Z',a>=3?'#fff':hi,1.6),'zstar'))+'</svg>';
}


const slots=['Miecz','Tarcza','Zbroja','Buty','Medalion','Pierścień'],icons=['⚔️','🛡️','🦺','🥾','📿','💍'],labels=['Atak','Obrona','Zdrowie','Szybkość','Szczęście','Krytyk'],tier=n=>Math.floor(n/30),slot=n=>Math.floor(n%30/5),val=n=>n==null?0:[1,6,13,26,46,76][tier(n)]+n%5*[1,1,3,4,7,11][tier(n)],item=n=>slots[slot(n)]+' '+['mgły','żaru','nocy','burzy','świtu'][n%5]+' · +'+val(n)+' '+labels[slot(n)],idx=id=>species.findIndex(a=>a[0]===id);
// ile XP trzeba łącznie na poziom i postęp w bieżącym poziomie (te same progi liczy baza: pet_lvl)
const xpAt=l=>50*(l-1)+5*l*(l-1),lvProg=x=>{const l=level(x),a=xpAt(l),need=50+10*l;return l>=100?{max:true,pct:100}:{have:x-a,need,pct:100*(x-a)/need}};
const forgeCache=new Map();
function gearArt(n){
 if(forgeCache.has(n))return forgeCache.get(n);
 const k=slot(n),t=tier(n),v=n%5,ink='#101122';
 const [base,mid,bright,rim]=[
 ['#493832','#92674a','#dac4a1','#adb7bf'],['#173b39','#398469','#9fe8ad','#d5dbaa'],['#163765','#377bcc','#a1edff','#e1faff'],['#39216a','#8753ce','#deafff','#fff1ff'],['#611933','#c83c36','#ff9355','#ffda7a'],['#683411','#da831d','#ffdd67','#fffbd4']][t];
 const accent=t===0?['#a8b8b8','#d19362','#8b8ca6','#9aadb8','#d5b580'][v]:['#68eaff','#ff6746','#b27dff','#3eafff','#fff584'][v];
 const p=(d,f,w=0,s=ink)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>',line=(d,s,w=2)=>p(d,'none',w,s),g=(tr,a)=>'<g transform="'+tr+'">'+a+'</g>',at=(x,y,s,a)=>g('translate('+x+' '+y+') scale('+s+')',a),pair=a=>a+g('scale(-1 1)',a),ring=(r,s,w,f='none')=>'<circle r="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>',star=p('M0 -9L2 -2 7 0 2 2 0 9 -2 2 -7 0 -2 -2Z',rim);
 const sigil=[p('M0 -11Q16 6 0 10Q-15 6 0 -11Z',accent,1.4)+line('M-3 1L-2 5','#fff'),p('M-1 -12Q-1 -6 -6 -4L-6 -8Q-15 7 0 10Q13 7 6 -5L4 0Z',accent,1.4)+p('M0 -1L4 7 0 9 -4 7Z','#ffde79'),p('M5 -10A10 10 0 1 0 9 5Q-6 7 5 -10Z',accent,1.3)+at(5,-2,.47,star),p('M1 -11L-8 2H-1L-4 12 9 -4H2L6 -11Z',accent,1.3),p('M0 -12L3 -4 11 -4 5 2 7 10 0 6 -7 10 -5 2 -11 -4 -3 -4Z',accent,1.3)][v];
 const stone=p('M0 -11L9 -4 7 6 0 11 -7 6 -9 -4Z',accent,2)+p('M0 -10L0 0 -8 -4Z','#fff9')+p('M0 0L8 -4 6 5 0 10 -6 5Z','#17084160')+line('M-5 -4L0 -7','#fff',1.8);
 const crest=t<2?sigil:ring(13,bright,2,base)+sigil;
 const wing=pair(p(t===4?'M-4 8L-26 -21 -24 -8 -41 -23 -33 0 -41 7 -21 8 -14 18Z':'M-6 7L-42 -24 -36 -5 -41 -9 -34 9 -20 16Z',mid,2.4)+p('M-39 -19L-12 6 -33 -7Z',rim)+line('M-34 -1L-16 10 -30 6',bright,2));
 let a='';
 if(k===0){
 const blade=['M-6 14V-26L0 -43 7 -26 6 14Z','M-6 14L-12 -14 -6 -9 -9 -28 0 -44 9 -28 6 -9 12 -14 6 14Z','M-5 14Q-14 -22 11 -43Q1 -22 6 14Z','M-6 14L-4 -9 -10 -6 1 -42 8 -18 5 -19 9 14Z','M-7 14L-11 -24 0 -43 11 -24 7 14Z'][v];
 a=(t>=4?at(0,12,.73,wing):'')+p(blade,t===0?'#8896a6':mid,2.6)+p(v===2?'M-4 11Q-10 -19 8 -37Q-2 -18 0 11Z':'M0 -39L-4 -22 -3 13 0 12Z',rim)+line('M2 -18L3 8',t>=2?accent:bright,2)+p('M-4 14H4V37H-4Z',base,2)+line('M-4 22L4 19M-4 27L4 24M-4 32L4 29',bright)+p(t<2?'M-17 10H17V16H-17Z':'M-23 4L0 11 23 4 18 16 0 21 -18 16Z',t>2?bright:mid,2)+at(0,14,.62,crest)+at(0,38,.51,stone);
 a=g('rotate(35)',a)
 }else if(k===1){
 const shape=['M-31 -26L0 -36 31 -26V-2Q31 24 0 39Q-31 24 -31 -2Z','M0 -39L18 -26 33 -30 28 9 0 40 -28 9 -33 -30 -18 -26Z','M0 -36A35 35 0 1 1 -1 -36Z','M0 -39L32 -17 27 16 0 38 -27 16 -32 -17Z','M-26 -33H26L34 -9 24 21 0 39 -24 21 -34 -9Z'][v];
 a=(t>=4?wing:'')+p(shape,bright,3)+at(0,0,.84,p(shape,base,2))+at(0,0,.7,p(shape,mid))+pair(line('M-14 -16L-13 12 -4 20',bright,2))+at(0,-2,1.25,crest)+pair(at(-20,-20,.32,stone))
 }else if(k===2){
 a=p('M-32 -22L-14 -32Q0 -17 14 -32L32 -22 22 4 23 28 0 37 -23 28 -22 4Z',base,3)+p('M-26 -17L0 -11 26 -17 19 10 0 17 -19 10Z',mid,2)+pair(p(['M-14 -30L-30 -30 -42 -10 -22 -7Z','M-14 -29L-39 -37 -32 -24 -43 -20 -27 -5Z','M-14 -29Q-43 -38 -41 -9L-23 -7Z','M-12 -29L-36 -34 -31 -22 -44 -12 -23 -5Z','M-14 -28L-31 -36 -43 -16 -22 -5Z'][v],mid,2)+line('M-36 -15L-24 -13 -18 -25',bright,3)+line('M-20 12L0 20M-19 21L0 29',bright,3))+line('M-15 -28Q0 -6 15 -28',rim,3)+at(0,0,1,crest)+(t>=4?pair(at(-29,-25,.66,stone)):'')
 }else if(k===3){
 const boot=p('M-11 -28H12L10 6 26 18 26 26H-13Z',base,2.5)+p('M-13 19L27 17 28 26H-13Z',mid,2)+p(['M-14 -29H15L11 -11 -11 -7Z','M-14 -35L15 -22 10 -9 -12 -13Z','M-14 -19Q0 -41 16 -22L9 -10 -12 -10Z','M-14 -32L0 -24 14 -34 10 -8 -13 -13Z','M-17 -31L15 -30 14 -16 0 -7 -12 -16Z'][v],mid,2)+line('M-10 -18L8 -22M-9 4L9 0M-9 10L10 6',bright,3)+at(1,-19,.62,sigil)+(t>=3?p('M-8 -2L-25 -22 -22 -9 -28 -12 -18 2Z',rim,2):'');
 a=at(12,-5,.96,boot)+at(-15,8,1,boot)
 }else if(k===4){
 a=line('M-32 -36Q-25 -6 0 3Q25 -6 32 -36',ink,7)+line('M-32 -36Q-25 -6 0 3Q25 -6 32 -36',bright,4)+(t>=4?at(0,9,.96,wing):'')+at(0,11,1,ring(22,ink,8,base)+ring(22,bright,4)+ring(17,mid,3)+at(0,0,1.4,sigil))+at(0,-11,.56,stone)+(t>=2?at(0,37,.67,stone):'')
 }else{
 a=at(0,8,1,ring(25,ink,15)+ring(25,mid,10)+ring(29,bright,2)+ring(21,rim,1.7))+(t>=4?at(0,-13,.92,wing):'')+pair(at(-21,-10,.58,stone))+at(0,-20,1,ring(14,ink,5,base)+ring(14,bright,3)+at(0,0,1.2,sigil))
 }
 if(t>=3)a=at(-32,26,.7,star)+at(32,-26,.85,star)+a;
 if(t===5)a=ring(43,bright,1)+pair(at(-39,12,.7,stone))+a+at(0,-40,.65,star);
 a='<g stroke-linejoin="round" stroke-linecap="round">'+a+'</g>';forgeCache.set(n,a);return a
}
const iconSources=new Map();
function gearIcon(id,size=84){
 const n=Number(id);
 if(!iconSources.has(n)){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="192" height="192" viewBox="-50 -50 100 100">'+gearArt(n)+'</svg>';
 iconSources.set(n,'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg))
 }
 const icon=new Image(size,size);icon.alt='';icon.src=iconSources.get(n);icon.className='nv-gear nv-tier-'+tier(n);icon.dataset.gearId=n;return icon
}
function metal(n){return '<g transform="scale('+[.8,.66,.72,.69,.34,.32][slot(n)]+')">'+gearArt(n)+'</g>'}
function dressed(i,x=0,g={}){
 const a=evo(x),c=EVS[species[i][0]][1],s=.9; // każdy etap ma tę samą wielkość
 return art(i,x,null,g||{}).replace(/(<svg[^>]*>)/,'$1<g transform="translate(110 198) scale('+s+') translate(-110 -198)">'+(a>=4?'<circle class="orbit" cx="110" cy="106" r="98" stroke="'+c+'" stroke-dasharray="9 12" fill="none"/>':'')).replace('</svg>','</g></svg>')
}
const SERIES=['mgły','żaru','nocy','burzy','świtu'],setOf=g=>{const c=[0,0,0,0,0];for(const n of Object.values(g||{}))if(n!=null&&n>=0)c[n%5]++;const m=Math.max(...c);return {s:c.indexOf(m),n:m,mult:m>=6?1.3:m>=5?1.2:m>=3?1.1:1}};
const gemPrices=[100,250,600,1500,3500,8000];
const gemBook=[
 ['Rubin','#ff365e','#810c42','32,4 57,19 50,45 32,60 14,45 7,19'],
 ['Szafir','#32b2ff','#152c96','32,3 57,13 54,40 32,61 10,40 7,13'],
 ['Szmaragd','#20e398','#005e5c','17,5 47,5 56,15 56,49 47,59 17,59 8,49 8,15'],
 ['Akwamaryn','#63e9ff','#2766b8','32,2 52,33 50,48 32,61 14,48 12,33'],
 ['Topaz','#ffca26','#b04b06','32,2 60,31 32,62 4,31'],
 ['Ametyst','#c583ff','#531592','17,6 47,6 61,24 32,60 3,24']
];
function gemArt(k){
 const [,light,dark,points]=gemBook[k],vertices=points.split(' ').map(s=>s.split(',').map(Number));
 const facets=vertices.map(([x,y],i)=>{
  const [a,b]=vertices[(i+1)%vertices.length];
  return '<path fill="'+[light,dark,'#fff',dark][i%4]+'" opacity="'+(i%4===2?.35:.68)+'" d="M32 29L'+x+' '+y+' '+a+' '+b+'Z"/>'
 }).join('');
 return '<polygon points="'+points+'" fill="'+light+'" stroke="#15112d" stroke-width="4"/>'+facets+'<polygon points="'+points+'" fill="none" stroke="#fff" stroke-opacity=".65"/><polygon transform="translate(16 14) scale(.5)" points="'+points+'" fill="'+light+'" stroke="white" stroke-width="2"/><path fill="#fff" d="M21 9l2 9 9 2-9 2-2 9-2-9-9-2 9-2Z"/>'
}
function stats(x,g={},forge={},gems={},badges=gems,trained={}){
 const M=setOf(g).mult,v=slots.map((_,k)=>Math.round((val(g[k])+(forge?.[g[k]]||0)+(gems?.[g[k]]||0))*M)+(trained?.[k]||0)),l=level(x);
 return '<div class="pzstats"><b>Moc '+(50+(l-1)*90+v.reduce((a,b)=>a+b)*12)+'</b>'+v.map((a,k)=>'<span>'+(badges?.[g[k]]?'<svg width="20" height="20" viewBox="0 0 64 64" style="vertical-align:middle" aria-label="'+gemBook[k][0]+' +'+badges[g[k]]+'">'+gemArt(k)+'</svg>':'')+labels[k]+' +'+a+'</span>').join('')+'</div>'
}
function safe(s){const a=document.createElement('span');a.textContent=s;return a.innerHTML}
window.showCompanion=async(sb,id)=>{
 const panel=document.querySelector('#petPanel');if(!panel||!id)return;panel.dataset.uid=id;panel.replaceChildren();
 const {data:r}=await sb.rpc('pet_card',{owner_id:id});if(panel.dataset.uid!==id)return;
 if(!r){panel.textContent='Brak aktywnego pupila';return}
 const i=idx(r.active);if(i<0)return;
 panel.innerHTML=dressed(i,r.pet.xp,r.gear)+'<div><small>AKTYWNY PUPIL · '+ranks[rank(i)]+'</small><h3>'+safe(r.pet.name)+' · Poz. '+level(r.pet.xp)+'</h3>'+stats(r.pet.xp,r.gear,r.forge,{},r.gems,r.training)+'<small>'+r.pet.xp+' XP · Wyprawy: '+(r.wins||0)+'</small></div>'
 if(location.pathname.endsWith('widz.html')&&(await sb.auth.getSession()).data.session?.user.id!==id){
 const challenge=document.createElement('button');challenge.className='btn btn-primary';challenge.textContent='Wyzwij pupila · 1 vs 1';panel.append(challenge);
 challenge.onclick=async()=>{challenge.disabled=true;const {error}=await sb.rpc('pet_duel',{cmd:'invite',ref:id});challenge.textContent=error?({limit:'Zaproszenie już wysłane lub limit wyzwań',pets:'Najpierw adoptuj pupila'}[error.message]||'Zaloguj się i spróbuj ponownie'):'Wysłano z ostatnim planem. Ruchy zmienisz w Arenie.'}
 }
};
if(document.getElementById('shop')){
 window.petLoot={slots,inks,icon:gearIcon,metal:gearArt,stock:k=>Array.from({length:90},(_,i)=>{
 const n=k*30+i;
 return {id:'gear:'+n,n,g:tier(n),kind:slot(n),label:'Wyposażenie',name:item(n)}
 })};return
}
if(!document.getElementById('zoo'))return;
const $=id=>document.getElementById(id),root=$('zoo'),hero=$('petHero'),grid=$('petGrid'),msg=$('petStatus');
const cfg=window.ZAWLOX_CONFIG,sb=cfg&&window.supabase?.createClient(cfg.supabaseUrl,cfg.supabaseAnonKey);
let innTab=0,smithItem=null,smithMessage='',reopenSmith=false;

const gemRank=n=>n==null?0:Number(home.game?.gems?.[n]||0);
function gemPicture(k,size=30){
 const p=el('span');p.title=gemBook[k][0];p.style.cssText='display:inline-flex;vertical-align:middle;flex:none';
 p.innerHTML='<svg role="img" aria-label="'+p.title+'" width="'+size+'" height="'+size+'" viewBox="0 0 64 64">'+gemArt(k)+'</svg>';return p
}
function gearWithGem(n,size){
 const icon=gearIcon(n,size);
 if(!gemRank(n))return icon;
 const k=slot(n),key=n+'-socket';
 if(!iconSources.has(key)){
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="192" height="192" viewBox="-50 -50 100 100">'+gearArt(n)+'<g transform="translate(9 9) scale(.62)">'+gemArt(k)+'</g></svg>';
  iconSources.set(key,'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg))
 }
 icon.src=iconSources.get(key);icon.alt=gemBook[k][0]+' +'+gemRank(n);return icon
}
function gemControl(card,n,send,draw){
 const k=slot(n),rank=gemRank(n),price=gemPrices[rank],name=gemBook[k][0],box=el('div'),line=el('div');
 box.style.cssText='padding:10px;border:1px solid '+gemBook[k][1]+'77;border-radius:12px;background:#121b30;color:white;margin:8px 0';
 line.style.cssText='display:flex;align-items:center;gap:8px;color:'+gemBook[k][1];
 line.append(gemPicture(k,36),el('b',name+' +'+rank+' / 6'));box.append(line,el('div',labels[k]+'  '+value(n)+(price?' → '+(value(n)+1):' • maksimum')),el('small','Gniazdo jest wspólne dla kopii tego przedmiotu na Twoim koncie. Saldo: '+home.balance+' ZC.'));
 if(price){
  const buy=btn(home.balance<price?'Brakuje '+(price-home.balance)+' ZC':(rank?'Wzmocnij':'Osadź')+' · '+price+' ZC',()=>{
   const yes=btn('Potwierdź −'+price+' ZC',()=>send('gem'),'primary');
   buy.replaceWith(yes);yes.after(btn('Anuluj',draw))
  });
  buy.disabled=home.balance<price||!!home.game?.trip;box.append(buy)
 }
 card.append(box)
}
function gemSummary(gear,mult){
 const box=el('details');box.append(el('summary','Źródła atrybutów i klejnoty'));
 slots.forEach((s,k)=>{
  const n=gear[k],v=value(n),row=el('div');
  row.style.cssText='display:flex;align-items:center;gap:8px;padding:6px 0';
  row.append(gemPicture(k),el('span',labels[k]+' · '+gemBook[k][0]+' · '+(n==null?'Brak sprzętu':'Baza '+val(n)+' + kuźnia '+bonus(n)+' + kamień '+gemRank(n)+' + zestaw '+(Math.round(v*mult)-v)+'')+' + trening '+training(k)+' + kolekcja '+collectionPoints(k)+' = '+trainedStat(n,k,mult)));
  box.append(row)
 });return box
}
const bonus=n=>home.game?.forge?.[n]||0,value=n=>val(n)+bonus(n)+gemRank(n),label=n=>item(n).replace('+'+val(n)+' ','+'+value(n)+' ')+(bonus(n)?' [+'+bonus(n)+']':'');
let user=null,home={pets:{},total:0},selected=0,busy=false,ready=false,filter='all';
// ewolucja: stary wygląd rozbłyska i zmienia się w nowy
function evolveShow(i,from,to,gear,name){
 const d=duelBox('evolve24'),old=el('div','','ev24 old'),fresh=el('div','','ev24 new'),n=evo(to),stage=el('div','','evs24');stage.style.setProperty('--beam',EVS[species[i][0]][1]);
 old.innerHTML=dressed(i,from,gear);fresh.innerHTML=dressed(i,to,gear);stage.append(old,fresh);
 d.append(el('small','Ewolucja'),el('h3',name+' to teraz '+forms[n]),stage,el('p',n<4?'Następna ewolucja na poziomie '+EVO[n+1]+'.':'To ostatnia ewolucja. Wyżej już tylko siła.'),btn('Super!',()=>d.close(),'primary'));
 d.showModal();sfx('win')
}
// pokazuje ewolucję raz, gdy aktywny pupil przekroczy próg; czeka na koniec walki i zamknięcie okien
const evoSeen=new Map();
function evoCheck(){
 const id=home.active,p=home.pets[id];if(!user||!p)return false;
 const now=evo(p.xp),was=evoSeen.get(id);evoSeen.set(id,now);if(was==null||now<=was)return false;
 let tries=0;const wait=setInterval(()=>{if(home.active!==id||++tries>240){clearInterval(wait);return}if(document.hidden||document.querySelector('dialog[open],.beat')||!root.querySelector('.screen9'))return;clearInterval(wait);evolveShow(idx(id),xpAt(EVO[was]),home.pets[id].xp,home.game?.gear,p.name)},700);
 return true
}
// moc gatunku (klawisz R na mapie, ruch R w pojedynku)
const PS=[['Ognisty oddech','🔥','Potężny cios ogniem (×3,4).'],['Lodowy pancerz','❄️','Tarcza na 5 s – obrażenia ×0,25.'],['Cień','🌑','Unikasz ataków przez 3 s.'],['Leśne zioła','🌿','Leczy 25% HP teraz i 25% po 2 s.'],['Burza','⚡','Trzy szybkie ciosy błyskawicą.'],['Gwiezdny pył','✨','Cios ×2 i +30 MP.']];
 const PSMAP={dragon:0,ember:0,phoenix:0,sun:0,fox:0,szron:1,zefir:1,penguin:1,panda:1,ghost:2,void:2,onyx:2,luna:2,cat:2,gaj:3,paproc:3,mech:3,avo:3,jade:3,bunny:3,mokka:3,storm:4,wolf:4,time:4,dog:4,kometa:5,kosmos:5,pyl:5,prism:5,zorza:5,gold:5,ryszard:5};
// cecha gatunku: [mocna, słaba] strona; te same pary i liczby są w bazie (nova_internal.pet_trait)
const TRAITS=[['Siłacz','ciosy mocniejsze o 12%','ciosy słabsze o 5%'],['Twardziel','zdrowie większe o 14%','zdrowie mniejsze o 5%'],['Szybki','ciosy szybsze o 10%','ciosy wolniejsze o 5%'],['Pancerny','otrzymuje obrażenia mniejsze o 12%','otrzymuje obrażenia większe o 6%'],['Celny','znacznie częściej trafia ciosem ×1,8','rzadziej trafia ciosem ×1,8'],['Zwinny','znacznie częściej unika ciosów','rzadziej unika ciosów']];
const TRAITOF={dragon:[0,5],ember:[0,1],sun:[0,3],storm:[0,2],wolf:[0,4],panda:[1,2],mokka:[1,5],gaj:[1,0],dog:[1,4],jade:[1,3],bunny:[2,1],kometa:[2,3],fox:[2,0],zefir:[2,4],time:[2,5],penguin:[3,2],gold:[3,5],szron:[3,0],mech:[3,1],onyx:[3,4],cat:[4,1],phoenix:[4,3],zorza:[4,2],pyl:[4,0],prism:[4,5],ghost:[5,1],void:[5,3],luna:[5,0],paproc:[5,2],kosmos:[5,4]};
const traitText=id=>id==='avo'?['Wszechstronny','po trochu lepszy we wszystkim']:id==='ryszard'?['Puszysty','częściej unika ciosów i otrzymuje obrażenia mniejsze o 4%']:TRAITOF[id]?[TRAITS[TRAITOF[id][0]][0],TRAITS[TRAITOF[id][0]][1]+'. Słaba strona: '+TRAITS[TRAITOF[id][1]][2]]:null;
// mnożniki: cios, zdrowie, czas ciosu, otrzymane obrażenia; dodatki: krytyk, unik
function trait(id){if(id==='avo')return [1.02,1.02,.985,.985,.02,.01];if(id==='ryszard')return [1,1,1,.96,0,.04];const t=[1,1,1,1,0,0],p=TRAITOF[id];if(p){t[p[0]]=[1.12,1.14,.9,.88,.14,.1][p[0]];t[p[1]]=[.95,.95,1.05,1.06,-.05,-.04][p[1]]}return t}
const petKind=id=>PSMAP[id]??Math.max(0,idx(id))%6;
// ---- pojedynek 1 vs 1: pięć tajnych ruchów; walkę liczy baza (nova_internal.duel_fight) ----
const DUEL={C:['⚔','Cięcie','Najmocniejszy cios. Przebija barierę, ale unik go omija.'],B:['◈','Bariera','Osłabia zwykły cios i odbija unik. Przegrywa z cięciem.'],U:['➤','Unik','Omija całe cięcie i oddaje cios. Słaby na barierę.'],L:['✚','Leczenie','Odzyskujesz jedną czwartą zdrowia. Najwyżej 2 razy.'],R:['','','']};
const duelR=['Mocny ogień, którego nic nie zatrzyma.','Rywal prawie nic ci nie robi, a ty trafiasz.','Rywal nie może cię trafić, a ty trafiasz.','Duże leczenie i lekki cios.','Mocny cios. Przerywa leczenie rywala.','Cios i trochę leczenia.'];
const duelMove=(m,kind)=>m==='R'?[PS[kind][1],PS[kind][0],duelR[kind]+' Raz na walkę.']:DUEL[m];
function duelBox(cls){const d=el('dialog','','talk10 '+cls);d.addEventListener('close',()=>d.remove());d.addEventListener('keydown',e=>e.stopPropagation());root.append(d);return d}
// wybór pięciu ruchów; run(plan) zwraca treść błędu albo nic
function duelPlan(rival,cta,run,start){
 const kind=petKind(home.active||'cat'),d=duelBox('plan22'),plan=(/^[CBULR]{5}$/.test(start||'')?start:/^[CBULR]{5}$/.test(home.game?.duel||'')?home.game.duel:'').split('');
 const row=el('ol','','moves22'),pick=el('div','','pick22'),note=el('p','','note22'),count=m=>plan.filter(x=>x===m).length,full=m=>plan.length>=5||m==='L'&&count('L')>=2||m==='R'&&count('R')>=1;
 const go=btn(cta,async()=>{go.disabled=true;note.textContent='Wysyłam…';const bad=await run(plan.join(''));if(bad){note.textContent=bad;go.disabled=false;return}if(home.game)home.game.duel=plan.join('');d.close()},'primary');
 function draw(){
 row.replaceChildren(...[0,1,2,3,4].map(i=>{const m=plan[i],li=el('li'),b=btn('',()=>{plan.splice(i,1);draw()},'slot22'+(m?' on':''));b.append(el('i',m?duelMove(m,kind)[0]:String(i+1)),el('span',m?duelMove(m,kind)[1]:'Runda '+(i+1)));b.disabled=!m;b.setAttribute('aria-label',m?'Runda '+(i+1)+': '+duelMove(m,kind)[1]+', usuń':'Runda '+(i+1)+', pusta');li.append(b);return li}));
 pick.replaceChildren(...Object.keys(DUEL).map(m=>{const [ic,name,text]=duelMove(m,kind),b=btn('',()=>{plan.push(m);sfx('pop');draw()},'move22');b.append(el('i',ic),el('b',name),el('small',text));b.disabled=full(m);return b}));
 go.disabled=plan.length<5;note.textContent=plan.length<5?'Wybierz jeszcze '+(5-plan.length)+'.':'Gotowe. Kliknij ruch u góry, żeby go zmienić.'}
 draw();d.append(el('small','Pojedynek z '+rival),el('h3','Ułóż pięć ruchów'),el('p','Rywal zobaczy je dopiero w walce. Poziom i sprzęt dają przewagę, ale dobry plan potrafi ją odrobić.'),row,pick,note,go,btn('Anuluj',()=>d.close()));d.showModal()
}
// powtórka walki runda po rundzie
function duelShow(row){
 const F=row?.fight;if(!row?.cards||row.cards.length<2||!F?.log)return;
 const me=row.sent?0:1,d=duelBox('duel14d'),title=el('h3','Runda 1'),ring=el('div','','ring14'),log=el('ol','','log22'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const side=(n,name)=>{const c=row.cards[n],x=el('div','','fighter14'),a=el('span','','art22'),bar=el('div','','hp22'),v=el('em'),i=el('u'),mv=el('strong','','mv22');a.innerHTML=dressed(Math.max(0,idx(c.active)),c.pet?.xp||0,c.gear||{});bar.append(i,v);x.append(a,el('b',name),el('small',(c.pet?.name||'Pupil')+' · poziom '+level(c.pet?.xp||0)),bar,mv);
 const max=F.hp[n];return{x,a,mv,c,n,set(h){v.textContent=h+' / '+max;i.style.width=100*h/max+'%'}}};
 const L=side(me,'Ty'),R=side(1-me,row.rival);L.set(F.hp[me]);R.set(F.hp[1-me]);ring.append(L.x,el('strong','VS','vs14'),R.x);
 const edge=me?1/F.edge:F.edge,p=Math.round(edge*100-100);
 log.append(el('li','','top22'));log.firstChild.append(el('span','Ty'),el('b','cios'),el('b','cios'),el('span',row.rival));
 let i=0,timer=0;const end=btn('Pomiń',()=>i<F.log.length?skip():d.close());
 const pop=(s,t,c)=>{const e=el('strong',t,'pop22 '+c);s.x.append(e);setTimeout(()=>e.remove(),1000)};
 function round(quiet){
 const r=F.log[i],k=me?[1,0]:[0,1],mv=[r[0],r[1]],hit=[r[2],r[3]],heal=[r[4],r[5]],hp=[r[6],r[7]];
 [L,R].forEach((s,j)=>{const n=k[j],m=duelMove(mv[n],F.kind[n]);s.mv.textContent=m[0]+' '+m[1];s.set(hp[n]);
 if(quiet)return;if(hit[1-n])pop(s,'−'+hit[1-n],'bad');else if('CBUR'.includes(mv[1-n]))pop(s,'Pudło!','miss');if(heal[n])pop(s,'+'+heal[n],'good');
 if(!calm&&hit[n])s.a.animate([{transform:'none'},{transform:'translateX('+(j?-34:34)+'px) rotate('+(j?-6:6)+'deg)'},{transform:'none'}],{duration:420,easing:'ease-out'})});
 if(!quiet)sfx(hit[k[0]]>hit[k[1]]?'crit':'hit');
 const a=duelMove(mv[k[0]],F.kind[k[0]]),b=duelMove(mv[k[1]],F.kind[k[1]]),li=el('li');li.append(el('span',a[0]+' '+a[1]),el('b',(hit[k[0]]?'−'+hit[k[0]]:'0')+(heal[k[0]]?' / +'+heal[k[0]]:'')),el('b',(hit[k[1]]?'−'+hit[k[1]]:'0')+(heal[k[1]]?' / +'+heal[k[1]]:'')),el('span',b[1]+' '+b[0]));log.append(li);
 title.textContent='Runda '+(++i)}
 function done(){title.textContent=row.draw?'Remis':row.won?'Wygrana!':'Przegrana';if(!row.draw){(row.won?L:R).x.classList.add('won14');(row.won?R:L).x.classList.add('lost14')}sfx(row.won?'win':'lose');end.textContent='Zamknij';
 log.before(el('p',Math.abs(p)<3?'Pupile były równie silne. Zdecydował plan.':p>0?'Poziom i sprzęt dały ci '+p+'% mocniejsze ciosy.':'Poziom i sprzęt dały rywalowi '+Math.round(100/edge-100)+'% mocniejsze ciosy.','edge22'))}
 function next(){if(!d.isConnected||!d.open)return;if(i>=F.log.length)return done();round();timer=setTimeout(next,1350)}
 function skip(){clearTimeout(timer);while(i<F.log.length)round(true);done()}
 d.append(el('small','Pojedynek 1 vs 1 · '+row.rival),title,ring,log,end);d.showModal();timer=setTimeout(next,700)
}
const threshold=i=>i<3?300*[0,1,2].filter(j=>home.pets[species[j][0]]).length:petXp[order.indexOf(i)],bossOf=i=>petBoss(order.indexOf(i)),bossDone=i=>bossOf(i)<0||!!home.game?.boss?.[bossOf(i)];
const canAdopt=i=>!home.pets[species[i][0]]&&(home.active?home.total>=threshold(i)&&bossDone(i):i<3);
function el(tag,txt='',cls=''){let e=document.createElement(tag);e.className=cls;e.textContent=txt;return e}
function setT(e,t){if(e&&e.textContent!==t)e.textContent=t}function setH(e,h){if(e&&e.hidden!==h)e.hidden=h}
function btn(txt,run,cls=''){let b=el('button',txt,cls);b.type='button';b.onclick=run;return b}
// dźwięki gry – miękkie, drewniane i strunowe, składane w przeglądarce; wyłącznik zapamiętany w localStorage
const sound={on:(()=>{try{return localStorage.getItem('zpSound')!=='0'}catch{return true}})(),ctx:null};
// instrumenty; at to chwila startu w sekundach zegara dźwięku
function band(a,at){
 if(!a.__bus){
 const main=a.createGain(),soft=a.createDynamicsCompressor(),echo=a.createConvolver(),wet=a.createGain(),n=Math.floor(a.sampleRate*1.3),ir=a.createBuffer(2,n,a.sampleRate);
 // krótki pogłos jak na leśnej polanie
 for(let c=0;c<2;c++){const d=ir.getChannelData(c);let y=0;for(let i=0;i<n;i++){y+=((Math.random()*2-1)-y)*.35;d[i]=y*Math.pow(1-i/n,3.2)}}
 echo.buffer=ir;wet.gain.value=.5;main.gain.value=.42;soft.threshold.value=-16;soft.ratio.value=4;soft.attack.value=.004;soft.release.value=.16;
 main.connect(soft);main.connect(echo);echo.connect(wet);wet.connect(soft);soft.connect(a.destination);
 const hiss=a.createBuffer(1,a.sampleRate,a.sampleRate),h=hiss.getChannelData(0);for(let i=0;i<h.length;i++)h[i]=Math.random()*2-1;a.__bus={main,hiss}}
 const {main,hiss}=a.__bus,t=at,R=.97+Math.random()*.06;
 const env=(st,d,v,up=.004)=>{const g=a.createGain();g.gain.setValueAtTime(.0001,t+st);g.gain.exponentialRampToValueAtTime(Math.max(.0002,v),t+st+up);g.gain.exponentialRampToValueAtTime(.0001,t+st+d);g.connect(main);return g};
 const osc=(f,st,d,v,type='sine',f2,up,cut)=>{const o=a.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t+st);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+st+d*.7);let to=env(st,d,v,up);if(cut){const q=a.createBiquadFilter();q.type='lowpass';q.frequency.value=cut;q.connect(to);to=q}o.connect(to);o.start(t+st);o.stop(t+st+d+.03)};
 const air=(st,d,v,f1,f2=f1,q=.8,type='bandpass',up=.01)=>{const n=a.createBufferSource(),b=a.createBiquadFilter();n.buffer=hiss;n.loop=true;b.type=type;b.Q.value=q;b.frequency.setValueAtTime(f1,t+st);b.frequency.exponentialRampToValueAtTime(f2,t+st+d);n.connect(b);b.connect(env(st,d,v,up));n.start(t+st,Math.random()*.8);n.stop(t+st+d+.03)};
 return {R,osc,air,
 // kalimba: ciepły dźwięk z krótkim metalicznym początkiem
 kal:(f,st=0,v=.5,d=.75)=>{osc(f,st,d,v);osc(f*2.01,st,d*.4,v*.22);osc(f*5.4,st,.07,v*.14)},
 // harfa: delikatna struna
 harp:(f,st=0,v=.4,d=1)=>{osc(f,st,d,v,'triangle',0,.006,f*3.2);osc(f*2,st,d*.45,v*.2)},
 bell:(f,st=0,v=.25,d=1.1)=>{osc(f,st,d,v);osc(f*2.76,st,d*.5,v*.35);osc(f*5.2,st,d*.22,v*.14)},
 wood:(f,st=0,v=.7)=>{osc(f*1.7,st,.11,v,'sine',f,.002);air(st,.035,v*.5,f*4,f*3,1.2,'bandpass',.002)},
 drum:(f,st=0,v=1,d=.34)=>{osc(f*2.1,st,d,v,'sine',f,.003);air(st,.06,v*.35,420,160,.7,'lowpass',.002)},
 horn:(f,st=0,v=.3,d=.9)=>{osc(f,st,d,v,'sawtooth',0,.12,f*3);osc(f*1.005,st,d,v*.7,'sawtooth',0,.14,f*2.4)}}
}
const TUNES={
 hit:b=>{b.air(0,.11,.5,2600*b.R,700,.9);b.drum(92*b.R,.03,.85,.2);b.wood(240*b.R,.035,.35)},
 crit:b=>{b.air(0,.13,.6,3400,600,.8);b.drum(70*b.R,.035,1,.32);b.wood(190*b.R,.04,.5);[1175,1568,2349].forEach((f,i)=>b.bell(f,.06+i*.045,.13,.6))},
 hurt:b=>{b.drum(78*b.R,0,.8,.22);b.osc(330*b.R,.015,.2,.3,'triangle',185,.01,900)},
 coin:b=>{b.bell(1319,0,.3,.45);b.bell(1976,.07,.28,.7);b.wood(620,0,.16)},
 chest:b=>{b.wood(170,0,.6);b.air(.02,.2,.16,380,950,6);[392,494,587,784,988,1175].forEach((f,i)=>b.harp(f,.13+i*.055,.32,1));b.bell(2349,.5,.1,1)},
 level:b=>{[392,494,587,784].forEach((f,i)=>b.kal(f,i*.095,.42,.8));[784,988,1175].forEach(f=>b.harp(f,.4,.24,1.5));b.osc(196,.38,1.3,.24,'triangle',0,.12,600);b.bell(1568,.46,.12,1.3)},
 pop:b=>b.osc(430*b.R,0,.11,.5,'sine',860,.006),
 win:b=>{[[523,0],[659,.13],[784,.26],[1047,.44]].forEach(([f,s])=>{b.kal(f,s,.45,.9);b.harp(f/2,s,.24,.9)});[523,659,784].forEach(f=>b.harp(f,.62,.22,1.7));b.drum(98,.44,.5,.4);b.bell(2093,.62,.12,1.4)},
 lose:b=>{[[440,0],[392,.19],[330,.38],[262,.6]].forEach(([f,s])=>b.kal(f,s,.38,1));b.osc(131,.55,1.2,.26,'triangle',0,.15,500)},
 boss:b=>{b.drum(52,0,1,.5);b.drum(52,.24,.75,.5);b.horn(98,.08,.26,1.3);b.horn(147,.3,.2,1.1);b.air(0,.9,.2,140,70,.6,'lowpass',.08)}
};
// minigierki: łowienie, kopanie, rąbanie, zielarstwo, mikstury, gotowanie, kucie
const CRAFT=[
 (b,f)=>{b.osc(f*1.1,0,.13,.42,'sine',f*2,.006);b.osc(f*1.9,.07,.1,.2,'sine',f*2.8,.006)},
 (b,f)=>{b.wood(f*1.2,0,.5);b.bell(f*3,.01,.12,.4)},
 (b,f)=>{b.wood(f*.6,0,.8);b.drum(110*b.R,0,.4,.14)},
 (b,f)=>{b.air(0,.07,.18,3200,1800,1.4);b.harp(f*1.5,.01,.34,.6)},
 (b,f)=>{b.osc(f,0,.12,.36,'sine',f*1.7,.006);b.bell(f*2.5,.05,.09,.5)},
 (b,f)=>{b.air(0,.12,.2,5200,3000,.8);b.kal(f*1.3,.01,.32,.4)},
 (b,f)=>{b.bell(f*1.8,0,.26,.5);b.drum(130*b.R,0,.45,.12)}
];
function play(make){if(!sound.on)return;try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const a=sound.ctx||(sound.ctx=new C());if(a.state==='suspended')a.resume();make(band(a,a.currentTime+.005))}catch{}}
let sfxAt={};function sfx(kind){const t=performance.now();if(t-(sfxAt[kind]||-99)<45)return;sfxAt[kind]=t;if(TUNES[kind])play(TUNES[kind])}

function renderCollection(){
 const i=selected,[id,title,suggest,,gate,story]=species[i],pet=home.pets[id],active=id===home.active,x=pet?.xp||0,l=level(x),missing=threshold(i)-home.total;
 const scene=el('div','','zscene'),info=el('div','','zinfo');
 hero.style.setProperty('--tone',inks[rank(i)]);scene.innerHTML=dressed(i,x,active?home.game?.gear:{});if(active)info.innerHTML=stats(x,home.game?.gear,home.game?.forge,home.game?.gems,home.game?.gems,slots.map((_,k)=>training(k)+collectionPoints(k)));
 info.append(el('small',ranks[rank(i)]+' / '+title+(active?' · Aktywny':'')),el('h2',pet?.name||title),el('p',story));
 {const T=traitText(id),P=PS[petKind(id)],ul=el('ul','','trait22');for(const [ic,n,t] of [['◆',T[0],T[1]+'.'],[P[1],P[0],P[2].replace(/^./,c=>c.toUpperCase())+' Klawisz R.']]){const li=el('li');li.append(el('i',ic),el('b',n),el('span',t.replace(/^./,c=>c.toUpperCase())));ul.append(li)}info.append(ul)}
 if(pet){
  const prog=el('progress');const P=lvProg(x);prog.max=100;prog.value=P.pct;prog.setAttribute('aria-label','Postęp poziomu');
  info.append(el('strong','Poziom '+l+' · '+(P.max?'Najwyższy poziom':P.have+' / '+P.need+' XP')),prog,el('p',forms[evo(x)]+' · '+x+' XP'));
 }
 {const at=evo(x),box=el('div','','evo24'),line=el('ol');box.append(el('small',at>=4?'To już ostatnia ewolucja':pet?'Następna ewolucja na poziomie '+EVO[at+1]:'Tak będzie rósł'));
 EVO.forEach((t,n)=>{const li=el('li','',(pet&&n<=at?'has':'')+(pet&&n===at?' now':'')),pic=el('span');pic.innerHTML=dressed(i,xpAt(t));li.append(pic,el('b',forms[n]),el('small','poz. '+t));line.append(li)});box.append(line);info.append(box)}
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
 else if(canAdopt(i))row.append(form(false));
 if(!active)info.append(row);
 if(!pet){if(canAdopt(i))info.append(el('p',home.active?'Możesz już dodać tego pupila do kolekcji. Zacznie z poziomem równym 80% poziomu twojego najsilniejszego pupila.':'Pierwszy pupil jest za darmo. Następne odblokujesz, zdobywając XP.'));
 else{const list=el('ul','','req19'),q=(ok,t)=>list.append(el('li',(ok?'✓ ':'')+t,ok?'ok':''));
 if(home.active){q(missing<=0,'XP kolekcji: '+Math.min(home.total,threshold(i))+' / '+threshold(i));if(bossOf(i)>=0)q(bossDone(i),'Pokonaj: '+bosses[bossOf(i)]+' (świat '+(bossOf(i)+1)+')')}else q(false,'Najpierw wybierz kota, psa albo królika.');
 info.append(el('p','Aby dołączył do ciebie:'),list)}}
 hero.replaceChildren(scene,info);
 $('zcount').textContent=Object.keys(home.pets).length+' / 32 · '+home.total+' XP kolekcji';
 $('zmine').hidden=!home.active;
 $('zmine').setAttribute('aria-pressed',String(filter==='mine'));
 grid.replaceChildren();
 order.forEach(j=>{const [key,label]=species[j];
  const mine=home.pets[key];if(filter==='mine'&&!mine)return;
  const b=btn('',()=>{selected=j;msg.textContent='';renderCollection();hero.scrollIntoView({block:'nearest'});hero.focus({preventScroll:true})},'zcard');
  b.style.setProperty('--tone',inks[rank(j)]);b.setAttribute('aria-pressed',String(i===j));b.innerHTML=dressed(j,mine?.xp);
  b.append(el('small',ranks[rank(j)]),el('strong',mine?.name||label),el('span',mine?(key===home.active?'Aktywny · ':'')+'Poz. '+level(mine.xp):canAdopt(j)?'Dostępny':home.active&&home.total>=threshold(j)?'Pokonaj bossa '+(bossOf(j)+1):threshold(j)?threshold(j)+' XP':'Dostępny'));grid.append(b)
 });achRender()
}
// osiągnięcia: liczniki z danych gry (pojedynki z pet_card)
let achDuels=0,achSeen=null;
function localAch(){const g=home.game||{},mx=o=>Math.max(0,...Object.values(o||{}).map(Number).filter(Number.isFinite));
 return {hunts:g.huntCount||0,wins:g.wins||0,boss:Object.keys(g.boss||{}).length,pets:Object.keys(home.pets||{}).length,chests:g.chests||0,cosmic:g.cosmic||0,depth:Math.max(1,mx(g.depth)),raids:g.raids||0,forge:mx(g.forge),duels:achDuels,set:setOf(g.gear).n}}
function achRender(){if(!window.ZP_ACH||!user||!home.active)return;const host=$('kolekcja');if(!host)return;
 let box=$('achBox');if(!box){box=el('section','','ach14');box.id='achBox';host.append(box)}
 const a=localAch(),all=ZP_ACH.compute(a),done=all.filter(x=>x.done);
 box.replaceChildren(el('h2','Osiągnięcia · '+done.length+' / '+all.length),ZP_ACH.grid(a));
 const ids=new Set(done.map(x=>x.id));
 if(achSeen){for(const x of done)if(!achSeen.has(x.id)){const t=el('div','','achtoast14');t.append(el('i',x.icon),el('div','')),t.lastChild.append(el('small','Nowe osiągnięcie!'),el('strong',x.name));document.body.append(t);sfx('level');setTimeout(()=>t.remove(),4200)}}
 achSeen=ids}
// wymiany przedmiotów i drużyny (panel Areny)
let myGuild=null;
// łupy zbierane w tle, po kolei: serwer zna jedną walkę naraz i wydaje łup po najkrótszym możliwym czasie walki
const spoils=(()=>{let tail=Promise.resolve(),n=0;return {get n(){return n},wait:()=>tail,add(job){n++;const p=tail.then(job);tail=p.catch(()=>{}).then(()=>{n--});return p}}})(),nap=ms=>new Promise(r=>setTimeout(r,Math.max(0,ms)));
const nickOf=u=>{const m=u?.user_metadata||{};return String(m.custom_claims?.global_name||m.full_name||m.name||'Widz').slice(0,18)};
// serwer rozłącza kanał, gdy gracz zgłosi obecność więcej niż 5 razy w 30 s, więc zgłaszamy ją najwyżej co 10 s
const TRACK26=10000,live26=c=>c.state===undefined||c.state==='joined',last26=arr=>(arr||[]).reduce((a,m)=>!a||(m.at||0)>=(a.at||0)?m:a,null);
// gracze online we wszystkich krainach (Supabase Realtime presence, bez zapisu w bazie); lista żyje dłużej niż pojedyncza mapa
const online=(()=>{let ch=null,uid=null,on=false,mine='',sent=0,bad=0,place=[0,0],shown=()=>{},open=false;
 const card=()=>({n:nickOf(user),g:myGuild?.tag||'',sp:home.active||'',lv:level(home.pets[home.active]?.xp||0),k:place[0],c:place[1]});
 const share=()=>{if(!ch||!on||user?.id!==uid)return;const c=card(),s=JSON.stringify(c);if(s===mine||Date.now()-sent<TRACK26)return;mine=s;sent=Date.now();Promise.resolve(ch.track({...c,at:sent})).then(x=>{if(x&&x!=='ok')mine=''},()=>{mine=''})};
 const open26=()=>{if(ch)try{sb.removeChannel(ch)}catch{}on=false;try{const c=ch=sb.channel('zp-gracze',{config:{presence:{key:uid}}});
  c.on('presence',{event:'sync'},()=>{if(c===ch)shown()}).subscribe(st=>{if(c!==ch)return;on=st==='SUBSCRIBED';if(on){mine='';sent=0;share()}shown()})}catch{stop()}};
 const stop=()=>{if(ch)try{sb.removeChannel(ch)}catch{}ch=null;uid=null;on=false;mine='';bad=0};
 // dane wpisuje przeglądarka gracza, więc przycinamy i sprawdzamy każde pole
 const read=()=>{if(!ch||!on)return null;const out=[];for(const [id,arr] of Object.entries(ch.presenceState())){const m=last26(arr);if(!m)continue;const k=Number.isInteger(m.k)&&realms[m.k]?m.k:0;
  out.push({id,me:id===uid,n:String(m.n||'Widz').slice(0,18),g:/^[A-Z0-9]{2,4}$/.test(m.g||'')?m.g:'',sp:m.sp,lv:Math.max(1,Math.min(100,Math.floor(Number(m.lv))||1)),k,c:!!m.c})}
  return out.sort((a,b)=>b.me-a.me||(b.k===place[0])-(a.k===place[0])||b.lv-a.lv||a.n.localeCompare(b.n,'pl'))};
 setInterval(()=>{if(ch&&uid&&user?.id===uid&&!live26(ch)){if(++bad>=5){bad=0;open26()}}else bad=0;share()},3000);
 return {read,get open(){return open},set open(v){open=v},
 enter(k,cave,fn){shown=fn;place=[k,cave?1:0];if(!user||!sb?.channel)return stop();if(uid===user.id){share();return}
  stop();uid=user.id;open26()},
 leave(fn){if(shown===fn)shown=()=>{}},stop}})();
const freeItems=g=>{const worn=new Set(Object.values(g?.gear||{}).map(Number));return Object.entries(g?.bag||{}).map(([n,c])=>[+n,c-(worn.has(+n)?1:0)]).filter(([,c])=>c>0).map(([n])=>n).sort((a,b)=>b-a)};
const itemName=n=>n==null?'nic (prezent)':ranks[tier(n)]+' · '+item(n);
function itemTile(n,on,pick){const b=btn('',pick,'titem14'+(on?' on':''));b.style.setProperty('--q',inks[tier(n)]);b.append(gearIcon(n,40));b.title=itemName(n);return b}
async function reloadHome(){try{const r=await sb.rpc('pet_quest');if(r.data){home=r.data;renderLazy();hudRefresh()}}catch{}}
async function tradeList(){const box=$('tradeBox');if(!box||!user)return;box.replaceChildren(el('h3','Wymiany przedmiotów'),el('small','Kliknij innego gracza na mapie i wybierz „Wymiana”. Ulepszenia u Kowala zostają u poprzedniego właściciela.'));
 const {data,error}=await sb.rpc('pet_trade',{cmd:'list'});if(error){box.append(el('p','Nie udało się wczytać wymian.'));return}
 if(!data?.length){box.append(el('p','Brak ofert wymiany.'));return}
 for(const r of data){const row=el('div','','trow14');row.append(el('span',(r.sent?'Ty → '+r.rival:r.rival+' → Ty')+': daje '+itemName(r.sent?r.give:r.give)+' · chce '+itemName(r.want)));
 if(r.status==='open'){if(!r.sent)row.append(btn('Akceptuj',async()=>{const {error}=await sb.rpc('pet_trade',{cmd:'accept',ref:r.id});row.lastChild.textContent=error?({missing:'Ten gracz nie ma już przedmiotu',want:'Nie masz już tego przedmiotu',expired:'Oferta wygasła'}[error.message]||'Nie udało się'):'Wymieniono ✓';if(!error){sfx('chest');reloadHome()}},'primary'));
 row.append(btn(r.sent?'Wycofaj':'Odrzuć',async()=>{await sb.rpc('pet_trade',{cmd:'cancel',ref:r.id});tradeList()}))}else row.append(el('em',r.status==='done'?'✓ wymieniono':'zamknięta'));box.append(row)}}
// cel drużyny na tydzień; liczy go baza (pet_guild_goal)
const GOALS=[['Wielkie polowanie','pokonanych potworów','Pokonujcie potwory na mapie i w grotach.'],['Szturm na bossa rajdu','ciosów w rajdzie','Bijcie bossa rajdu w osadzie.'],['Łowcy bossów','pokonanych bossów','Wygrywajcie walki z bossami światów. Powtórki też się liczą.'],['Pomocna dłoń','ukończonych misji','Kończcie misje mieszkańców.']];
function goalCard(d,again){
 const [name,unit,how]=GOALS[d.kind]||GOALS[0],ok=d.team&&d.have>=d.need,box=el('section','','goal23'),bar=el('div','','bar23'),fill=el('u'),days=Math.max(0,d.ends-Date.now()/1000),note=el('small');
 fill.style.width=Math.min(100,100*d.have/d.need)+'%';bar.append(fill,el('em',Math.min(d.have,d.need)+' / '+d.need));
 box.append(el('small','Zadanie drużyny na ten tydzień'),el('h4',name),el('p',how+' Cel: '+d.need+' '+unit+' razem.'),bar,el('p','Twój wkład: '+d.mine+(d.mine<d.low?' z '+d.low+' potrzebnych do nagrody':' ✓')+' · zostało '+(days>=86400?Math.floor(days/86400)+' dni':Math.ceil(days/3600)+' godz.'),'mine23'),el('p','Nagroda dla każdego: 200 ZC, 5 rudy i przedmiot.'));
 if(!d.team)note.textContent='Zadanie ruszy, gdy w drużynie będą co najmniej 2 osoby.';
 const b=btn(d.claimed?'Nagroda odebrana ✓':'Odbierz nagrodę',async()=>{b.disabled=true;note.textContent='Odbieram…';const {data,error}=await sb.rpc('pet_guild_goal',{cmd:'claim'});
 if(error){note.textContent={low:'Zrób jeszcze trochę dla drużyny, żeby odebrać nagrodę.',wait:'Cel nie jest jeszcze osiągnięty.',done:'Nagroda jest już odebrana.',pets:'Najpierw przygarnij pupila.'}[error.message]||'Nie udało się. Spróbuj ponownie.';b.disabled=error.message==='done';return}
 sfx('win');reloadHome();again(data)},'primary');b.disabled=d.claimed||!ok||d.mine<d.low;box.append(b,note);
 if(d.loot!=null){const l=el('div','','loot14');l.style.setProperty('--q',inks[tier(d.loot)]);const ic=el('span');ic.append(gearIcon(d.loot,54));l.append(ic,el('b',ranks[tier(d.loot)]),el('p',item(d.loot)+' · +'+d.coins+' ZC · +'+d.oreGain+' rudy'));box.append(l)}
 return box
}
async function guildView(){const box=$('guildBox');if(!box||!user)return;box.replaceChildren(el('h3','Drużyny'));
 try{const {data}=await sb.rpc('pet_guild',{cmd:'mine'});myGuild=data||null}catch{}
 if(myGuild){const c=el('div','','gcard14');c.append(el('strong','['+myGuild.tag+'] '+myGuild.name),el('small',(myGuild.members||[]).length+' / 20 członków · gdy 3+ osoby z drużyny biją dziś rajd, ciosy +15%'));
 const slot=el('div');c.append(slot);const put=d=>d&&slot.replaceChildren(goalCard(d,put));sb.rpc('pet_guild_goal',{cmd:'read'}).then(({data})=>put(data)).catch(()=>{});
 const ul=el('ol');(myGuild.members||[]).forEach(m=>ul.append(el('li',m.nick+' · '+m.xp+' XP')));c.append(ul,btn('Opuść drużynę',async()=>{if(!confirm('Na pewno opuścić drużynę?'))return;await sb.rpc('pet_guild',{cmd:'leave'});guildView()}));box.append(c);return}
 const f=el('form','','gform14'),nm=el('input'),tg=el('input');nm.placeholder='Nazwa drużyny (3–24 znaki)';nm.maxLength=24;tg.placeholder='Znacznik, np. ZAW';tg.maxLength=4;const note=el('small');
 f.append(nm,tg,el('button','Załóż drużynę','primary'),note);f.onsubmit=async e=>{e.preventDefault();const {error}=await sb.rpc('pet_guild',{cmd:'create',p_name:nm.value,p_tag:tg.value});if(error){note.textContent=({taken:'Ta nazwa lub znacznik są zajęte.',invalid:'Nazwa: 3–24 znaki (litery, cyfry, spacje). Znacznik: 2–4 litery lub cyfry.',member:'Jesteś już w drużynie.'}[error.message]||'Nie udało się założyć drużyny.');return}guildView()};box.append(f);
 const {data:list}=await sb.rpc('pet_guild',{cmd:'list'});const ol=el('div','','glist14');(list||[]).forEach(g=>{const r=el('div','','trow14');r.append(el('span','['+g.tag+'] '+g.name+' · '+g.members+'/20 · '+g.xp+' XP'),btn('Dołącz',async()=>{const {error}=await sb.rpc('pet_guild',{cmd:'join',p_id:g.id});if(error){r.lastChild.textContent=error.message==='full'?'Pełna':'Nie udało się';return}guildView()}));ol.append(r)});
 if(!list?.length)ol.append(el('p','Nie ma jeszcze żadnej drużyny – załóż pierwszą!'));box.append(ol)}
async function achLoad(){if(!user||!sb)return;try{const {data}=await sb.rpc('pet_card',{owner_id:user.id});if(data?.ach){achDuels=Number(data.ach.duels)||0;achRender()}}catch{}}
let colDirty=false;function renderLazy(){if($('drawer')?.open)renderCollection();else colDirty=true}
function render(){renderCollection();panels()}
let hudRefresh=()=>{};

// pozy pupila na mapę: oddech (i), mrugnięcie (s), chód w bok (r), w dół (d) i w górę tyłem do gracza (u)
function petPoses(src){
 if(!src.includes('class="zfoot"'))return null;
 const n=x=>Math.round(x*100)/100,cut=(s,k)=>s.replace(new RegExp('<!--'+k+'-->[\\s\\S]*?<!--/'+k+'-->'),'');
 // t: przekształcenia części; stopy i łapki występują parami (druga jest lustrzana)
 const pose=(s,t)=>{const seen={};return s.replace(/<g class="(zbody|zhead|zface|zfoot|zarm|ztail|zwing|zear|zeyes)">/g,(m,c)=>{const j=seen[c]=(seen[c]??-1)+1,v=Array.isArray(t[c])?t[c][j]:t[c];return v?'<g class="'+c+'" transform="'+v+'">':m})};
 const list=[],add=(k,s,t)=>list.push([k,pose(s,t)]),TAU=Math.PI*2,squash=q=>'translate(110 198) scale('+n(1+q)+' '+n(1-q)+') translate(-110 -198)';
 const calm=a=>({zbody:squash(.018*Math.sin(a)),zhead:'rotate('+n(1.6*Math.sin(a))+' 110 150)',ztail:'rotate('+n(7*Math.sin(a*2))+' 145 183)',zwing:['rotate('+n(9*Math.sin(a*2))+' 76 160)','rotate('+n(9*Math.sin(a*2))+' 76 160)']});
 for(let j=0;j<8;j++)add('i'+j,src,calm(j/8*TAU));
 add('s',src,{zeyes:'translate(0 97) scale(1 .08)'});
 const back=cut(cut(cut(src,'brzuch'),'przod').replace('<!--/twarz-->','<!--/twarz--><path d="M88 78q4 7 2 14M132 78q-4 7-2 14M92 139q18 7 36 0" fill="none" opacity=".35"/>'),'twarz'),tail=/<!--ogon-->([\s\S]*?)<!--\/ogon-->/.exec(src)?.[1]||'',rear=cut(back,'ogon').replace('<!--tyl-->',tail);
 for(let j=0;j<8;j++){const a=j/8*TAU,c=Math.cos(a),up=x=>n(-17*Math.max(0,Math.sin(x))),bob=n(-5*Math.abs(Math.sin(a))),flap=n(16*Math.sin(a*2)),arm=n(20*c);
 // stopa w powietrzu idzie w stronę ruchu, a stojąca na ziemi zostaje z tyłu
 const wings=['rotate('+flap+' 76 160)','rotate('+flap+' 76 160)'],ears=['rotate('+n(-5+5*Math.sin(a*2))+' 75 90)','rotate('+n(5*Math.sin(a*2+.6))+' 75 90)'];
 add('r'+j,src,{zbody:'translate(0 '+bob+') rotate(4 110 196)',zhead:'translate(7 '+n(2*Math.sin(a*2))+') rotate('+n(1.5*Math.sin(a*2))+' 110 150)',zface:'translate(10 0)',ztail:'translate(220 0) scale(-1 1) rotate('+n(9*Math.sin(a*2))+' 145 183)',
 zfoot:['translate('+n(24*c+6)+' '+up(a+Math.PI)+')','translate('+n(24*c-6)+' '+up(a)+')'],zarm:['rotate('+-arm+' 68 146)','rotate('+-arm+' 68 146)'],zwing:wings,zear:ears});
 const front={zbody:'translate('+n(4*c)+' '+bob+') rotate('+n(3*c)+' 110 196)',zhead:'translate(0 '+n(2*Math.sin(a*2))+') rotate('+n(-3.5*c)+' 110 150)',ztail:'rotate('+n(12*Math.sin(a))+' 145 183)',zfoot:['translate(0 '+n(up(a)+5*c)+')','translate(0 '+n(up(a+Math.PI)-5*c)+')'],zarm:['translate(0 '+n(-7*c)+') rotate('+n(arm*.5)+' 68 146)','translate(0 '+n(7*c)+') rotate('+n(-arm*.5)+' 68 146)'],zwing:wings,zear:ears};
 add('d'+j,src,{...front,zfoot:['translate(0 '+n(up(a+Math.PI)+5*c)+')','translate(0 '+n(up(a)-5*c)+')']});add('u'+j,rear,{...front,ztail:'translate(-34 4) '+front.ztail})}
 return list}
const bosses=['Król mchów','Strażnik korzeni','Wąż piasków','Lodowy golem','Smok popiołu','Cień twierdzy','Pożeracz gwiazd','Król Awokado'],colors=['#88ed80','#3ee0ae','#ffbf6a','#85eaff','#ff7149','#bf96ff','#879cff','#bdf651'];
// statystyki bossów; te same liczby są w bazie (pet_quest: start i strike). moc i poz to poziom, przy którym walka jest wyrównana
const BOSS={hp:[1550,2550,3150,4500,5800,8100,9850,15500],arm:[11,16,20,26,31,40,46,59],atk:[11,16,19,26,33,45,55,82],moc:[1920,3330,4390,6040,7570,9770,11480,14810],poz:[13,19,26,34,43,53,64,77]},ALL=15;
const realms=['Zielona polana','Zaczarowany las','Pustynia','Lodowa kraina','Wulkan','Mroczna twierdza','Kosmos','Kraina Awokado'];
const spells=['Deszcz zarodników','Ciernisty splot','Jadowity kolec','Lodowa iglica','Ognisty oddech','Widmowe ostrze','Puls supernowej','Pestka zagłady'];
function foe(k){
 const c=colors[k],dark='#101529',gold='#ffd76b',white='#fffee3';
 const p=(d,f=c)=>'<path d="'+d+'" fill="'+f+'"/>',o=(x,y,r,s,f)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+s+'" fill="'+f+'"/>',pair=s=>s+'<g transform="translate(220 0) scale(-1 1)">'+s+'</g>',gem=(x,y,r,f)=>p('M'+x+' '+(y-r)+'l'+r*.7+' '+r+' -'+r*.7+' '+r+' -'+r*.7+' -'+r+'Z',f);
 const crown='<g class="fcrown">'+p('M69 62L59 20 90 38 110 6 130 38 161 20 151 62Z',gold)+gem(110,40,13,'#ff5770')+'</g>';
 const hands='<g class="fhands">'+pair('<g class="fhand">'+p('M42 110L12 123 4 160 31 182 59 164 65 130Z',k===3?'#5496da':'#886041')+p('M12 127L42 116 54 133 25 144Z',c)+'</g>')+'</g>';
 let body=[
 pair(o(54,182,32,18,'#39774c'))+p('M21 164Q13 84 68 64Q129 20 179 89Q202 133 196 168Q178 198 110 185Q30 201 21 164Z','#3c9964')+pair('<g class="fhand">'+o(44,119,30,30,'#69cc65')+'</g>'+o(62,88,31,29,'#7be474'))+o(110,84,46,37,c)+pair(p('M32 85L38 53H48L51 85Z',white)+p('M14 57Q42 8 68 58Z','#ff6644')+o(39,44,5,4,white))+crown,
 pair('<g class="fwing">'+p('M93 112L36 68 10 54 32 54 15 13 43 43 53 7 61 54 86 66 78 22 107 85Z','#955139')+p('M41 43Q0 41 6 17Q30 13 41 43Z')+'</g>')+p('M48 193L69 137 52 68 110 48 168 68 151 137 172 193 122 174 110 206 96 174Z','#945738')+pair(p('M65 70L99 89 91 161 74 174 85 143Z','#ce8650'))+hands+gem(110,75,24,c),
 o(109,178,89,24,'#ba663d')+o(110,165,73,18,gold)+p('M96 175Q4 116 35 58Q110 4 185 58Q216 116 124 175Z','#d58e38')+pair(p('M83 146L47 109 40 77 69 60 59 89 85 123Z',dark))+p('M60 99Q78 52 110 53Q142 52 160 99L132 150H88Z',gold)+gem(110,65,21,'#35ede3')+pair(p('M79 132L92 160 98 133Z',white))+p('M107 139H113V158L126 168 110 164 94 168 107 158Z','#ff5065'),
 pair(p('M82 103L5 55 38 52 44 14 92 70Z','#a0f4ff'))+p('M34 157L43 92 70 61 94 13 110 53 140 8 149 64 178 82 187 162 150 196H70Z','#4384be')+p('M48 87L78 48 115 73 145 38 169 89 110 100Z',white)+hands+gem(110,158,30,c),
 pair('<g class="fwing">'+p('M99 130Q67 7 3 39L25 66 4 104 42 100 26 146Z','#b73336')+p('M60 85L19 9 81 59Z',gold)+'</g>')+p('M41 188L64 134 49 75 94 61 110 18 126 61 171 75 156 134 179 188 110 206Z','#87243c')+p('M55 80L110 103 165 80 149 132 110 162 71 132Z','#ed5334')+pair(p('M66 141L84 167 90 140Z',white))+gem(110,69,17,gold),
 p('M14 196L43 123 60 56 110 5 160 56 177 123 206 196 145 175 110 206 83 172Z','#4a337f')+pair('<g class="fwing">'+p('M73 87L28 21 29 92 58 122 16 109 68 168Z','#9160cd')+'</g>')+p('M64 74L110 48 156 74 143 139 110 177 77 139Z',dark)+gem(110,68,16,c)+p('M99 132L110 153 121 132Z',white),
 pair('<g class="fwing">'+p('M92 124L4 57 43 61 26 15 102 73Z','#7157cc')+'</g>')+o(110,115,81,79,'#28205b')+o(110,115,64,62,dark)+'<g class="starwheel">'+Array.from({length:8},(_,n)=>'<g transform="rotate('+45*n+' 110 115)">'+gem(110,39,16,c)+'</g>').join('')+'</g>'+o(110,114,52,29,'#b79fff')+o(110,114,27,27,'#fdf6cf')+gem(110,114,23,dark),
 p('M40 190Q23 169 46 118L63 79Q110 0 157 79L174 118Q197 169 180 190L162 175 154 201 66 201 58 175Z','#469436')+p('M54 142Q86 -3 110 53Q145 16 166 142Q180 194 110 194Q40 194 54 142Z','#d2f477')+o(110,159,32,31,'#af5a31')+o(101,151,9,7,'#ffbf68')+pair('<g class="fhand">'+p('M43 149L7 121 2 153 29 179 63 170Z',gold)+'</g>')+crown
 ][k];
 if(k!==6)body+='<g class="feyes">'+pair(p('M63 93L102 104 98 122 76 117Z',dark)+p('M75 101L96 108 93 115 81 112Z',k===7?'#ff525a':white))+'</g>';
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
 s.innerHTML=landscape(k)+'<div class="fighter ally">'+dressed(idx(id),home.pets[id]?.xp||0,kit)+'</div><div class="fighter enemy">'+foe(k)+'</div><i class="bolt"></i><i class="counter">'+['✿','⌁','◆','❄','☄','⚔','✦','●'][k]+'</i><i class="burst">✷</i><div class="caption" aria-live="polite"><strong>'+bosses[k]+'</strong><span>'+spells[k]+'</span></div>';
 return s
}
let areaId=0;
const chapters=[
 ['Ślady w popiele','O świcie wszystkie gwiazdy zniknęły. Na polanie leży pęknięta łupina, a z łapy Króla mchów wystaje drzazga, która świeci jak słońce.','Zaczynaj spokojnie. Przepuszczaj czerwone pułapki.','Król otwiera łapę. „To kawałek Pestki Świtu. Ktoś rozbił ją na osiem części”. Drzazga wskazuje w głąb lasu.'],
 ['Las, który pamięta','Na korze każdego drzewa widnieje ten sam napis: „Nie pozwól mu wrócić”. Strażnik korzeni zastępuje wam drogę.','Korzenie uderzają parami w ten sam tor.','Z korzeni wysuwa się drugi odłamek i list z królewską pieczęcią. Ktoś wysłał stąd karawanę na pustynię.'],
 ['Fałszywy horyzont','Na piasku widać ślady kół. Urwają się tuż przed złotym miastem, które znika, gdy Wąż piasków podnosi głowę.','Wąż atakuje na zmianę z lewej i prawej. Co trzeci pocisk leci środkiem.','Miasto było mirażem. W skrzyni z karawany ocalały odłamek i lodowy kompas. Igła obraca się ku północy.'],
 ['Głos pod lodem','Pod taflą jeziora ktoś woła twojego pupila po imieniu. Lodowy golem unosi pięść. W jego piersi zamarzł kolejny odłamek.','Lodowe iglice na przemian zwalniają i przyspieszają.','Lód pęka. „Król rozbił Pestkę, żeby ukryć ją przed Pożeraczem” – szepcze głos. Na kompasie pojawia się płomień.'],
 ['Cena ognia','Smok popiołu ogrzewa piąty odłamek własnym oddechem. „Jeśli go zabierzesz, coś na niebie poczuje jego zapach”.','Po dwóch szybkich pociskach nadlatuje wolniejsza iskra.','Smok oddaje odłamek. W chmurze popiołu widać cień rycerza, który niesie klucz do bramy między światami.'],
 ['Rycerz bez twarzy','Na murach czeka ostatni obrońca króla. Zdejmuje hełm. W środku widać tylko nocne niebo i dwie zgaszone gwiazdy.','Cień odwraca kierunek ataku w drugiej fazie.','Rycerz klęka i przekręca klucz. Przez bramę wpada szósty odłamek. Za nim otwiera się ogromne oko.'],
 ['Ostatnia gwiazda','Pożeracz połknął siódmy odłamek. W jego oku odbija się wasz dom. Jeszcze chwila i on też zniknie.','Pociski krążą po torach. Złote gwiazdy pojawiają się częściej.','Pożeracz rozpada się na tysiące świateł. Siedem odłamków układa się w koronę. Brakuje jej serca.'],
 ['Serce korony','Król Awokado trzyma ostatni odłamek. „Chcesz przywrócić świt? Pokaż, że potrafisz obronić to, co obudzisz”.','Król łączy ataki poprzednich strażników. W finale zmienia rytm.','Pupil składa Pestkę Świtu i zakopuje ją na polanie. O poranku wyrasta z niej drzewo, na którego gałęziach świecą wszystkie zaginione gwiazdy.']
];
function pattern(k,n,rage){
 const cycle=[0,1,2,1],i=n-1;
 const type=k===7?(rage?6-i%6:i%7):k;
 const lane=[Math.floor(Math.random()*3),Math.floor(i/2)%3,[0,2,1][i%3],cycle[i%4],[2,1,0][i%3],rage?2-i%3:i%3,[1,2,0][i%3]][type];
 const trap=n>2&&(n%5===0||(k>=4&&n%5===2));
 return {lane,trap,gold:!trap&&n%(type===6?3:4)===0,travel:Math.max(800,1650-k*65-(rage?240:0)+(type===3?(i%2?-170:270):type===4?(n%3===0?390:-140):0))}
}
let demoChapter=0,chosenTarget='',recap=null;
const vitals=new Map();let zoneOverride=null;
let underworld=null,landing=null,caveFloor=1;const fires=new Set();const revealed=new Set();
const titles=['Wędkarstwo','Górnictwo','Drwalnictwo','Zielarstwo','Alchemia','Gotowanie','Rzemiosło'],tints=['#6aeaff','#b5a2ff','#ffbf71','#91ef98','#e699ff','#ff9b72','#ffd968'];
const fauna=['Płoć','Okoń','Lin','Karaś','Leszcz','Ukleja','Pstrąg','Szczupak','Karp','Sandacz','Węgorz','Sum','Brzana','Kleń','Miętus','Lipień','Palia','Jesiotr','Troć','Łosoś','Boleń','Sielawa','Sieja','Głowacica','Neonowy karp','Lodowy lin','Lunarny wąż','Złoty okoń','Amur widmo','Bursztynowy sum','Rubinowy płaszcz','Władca jeziora','Pustodźwięk','Lustrzana manta','Słoneczny karp','Smok głębin','Księżycowa płetwa','Pływająca gwiazda','Prastary sum','Lewiatan'];
const collections=[fauna,['Kamień','Węgiel','Miedź','Żelazo','Srebro','Złoto','Rubin','Szmaragd','Diament','Kryształ pustki'],['Sosna','Olcha','Dąb','Klon','Cis','Wiąz','Cedr','Heban'],['Mięta','Rumianek','Szałwia','Lawenda','Wrzos','Piołun','Tymianek','Kwiat świtu']];
const items17=['Ryba','Kryształ','Drewno','Zioło','Eliksir many','Pieczona ryba','Eliksir życia','Eliksir wiatru','Eliksir szczęścia','Eliksir ognia','Eliksir wiedzy'];
const gearNames=['Wędka','Kilof','Siekiera','Sierp'],methods=['Zarzuć na rybę, zatnij i holuj w zielonej strefie. Puść, gdy szarpie.','Kop po żyłach i skrzyniach, omijaj gaz, a dynamit odpalaj w najlepszym miejscu.','14 uderzeń w coraz szybszym tempie. Celuj w zielone pole, po stronie bez gałęzi.','Znajdź roślinę z tabliczki i wyrwij korzeń. Każdy ma inną długość.','Zapamiętaj recepturę, pilnuj ognia, mieszaj za błyskiem i nalej do kreski.','Krój równo, odwracaj porcje, dopraw według zamówienia i złap porcje na talerz.','Dmuchaj miechem, wykuj ostrze, zahartuj je i osadź klejnoty.'];
const recipes17=[[0,1,0,2],[2,0,0,1],[0,3,2,0],[0,4,1,1],[0,2,4,0],[0,2,2,1],[1,0,0,2],[0,1,1,1],[1,2,0,1],[0,2,1,2],[1,2,1,2]];
const products17=[...titles.slice(0,4),'Eliksir many','Pieczona ryba','Miecz','Zbroja','Tarcza','Buty',...items17.slice(6),...gearNames,'Smoczy miecz'];
// ikonki przedmiotów: 0–10 jak items17, 11 kieł bossa, 12 ruda, 13–16 narzędzia
const goods=[...items17,'Kieł bossa','Ruda'],goodInk=['#6aeaff','#b5a2ff','#ffbf71','#91ef98','#5aa6ff','#ff9b72','#ff6f86','#8ff0e0','#ffd968','#ff8a3c','#c58bff','#f4e6c4','#b9c6d8'];
const goodInfo=['Ze Łowiska. Na pieczoną rybę i do zamówień.','Z Żyły. Na sprzęt, narzędzia i eliksir szczęścia.','Z Wyrębu. Na opał, tarcze i narzędzia.','Z polany Zioła. Na eliksiry i jako przynęta.','Napełnia całą manę.','Przywraca pełne zdrowie.','Przywraca pełne zdrowie.','Szybszy ruch przez 3 minuty.','+10 p.p. szansy na łup przez 3 minuty.','+25% obrażeń przez 3 minuty.','+25% XP z potworów przez 3 minuty.','Za pokonanie bossa. Potrzebny do smoczego miecza.','Kowal ulepsza za nią sprzęt do +15.'];
const goodCache=new Map();
function goodArt(n){
 if(goodCache.has(n))return goodCache.get(n);
 const p=(d,f='none',x='')=>'<path d="'+d+'" fill="'+f+'" '+x+'/>',o=(x,y,r,s,f,e='')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+s+'" fill="'+f+'" '+e+'/>',ns='stroke="none"';
 // butelka: kolor płynu i znak na etykiecie
 const flask=(a,b,sign)=>p('M25 9H39V23Q55 31 54 45Q53 59 32 59T10 45Q9 31 25 23Z','#e6f5ff')+p('M13.500 40Q23 35 32 40T50.500 40Q53 56 32 56T13.500 40',a,ns)+p('M13.500 40Q23 35 32 40T50.500 40','none','stroke="'+b+'" stroke-width="2.500"')+o(22,50,2.6,2.6,b,ns)+o(43,47,1.800,1.800,b,ns)+p('M17 33Q20 28 25 26','none','stroke="#fff" stroke-width="3"')+p('M22 4H42V12H22Z','#b9793f')+sign;
 const tool=h=>'<g transform="rotate(38 32 32)">'+p('M29 12H35V60H29Z','#a9673a')+h+'</g>';
 const a=[
 ()=>p('M42 32L59 19Q55 32 60 45Z','#3b9ec4')+p('M24 18Q32 8 40 20Z','#3b9ec4')+p('M4 34Q14 16 31 17Q45 19 49 32Q44 48 29 49Q13 49 4 34Z','#6fd6ee')+p('M9 38Q22 48 42 40Q36 48 29 47Q17 47 9 38Z','#d9f7ff',ns)+p('M21 21Q27 33 21 45','none','stroke-width="2.500"')+o(14,31,3,3.500,'#fff','stroke-width="2"')+o(13.500,31.500,1.400,1.800,'#16213a',ns)+p('M31 27q4 3 0 6M38 27q4 3 0 6M34 35q4 3 0 6','none','stroke="#3b9ec4" stroke-width="2.500"'),
 ()=>p('M8 56L5 38 14 27 23 38 24 56Z','#8f79ea')+p('M41 56L43 34 52 24 60 36 56 56Z','#8f79ea')+p('M18 58L15 22 31 4 47 22 45 58Z','#b9a6ff')+p('M31 4L15 22 30 27Z','#e9e2ff',ns)+p('M30 27L31 58H18L15 22Z','#cbbcff',ns)+p('M31 4L15 22 18 58H45L47 22Z')+p('M15 22L30 27 47 22M30 27L31 58','none','stroke-width="2"'),
 ()=>p('M10 34L44 17 58 25 58 38 24 56 10 47Z','#a5663a')+p('M24 43L58 25V38L24 56Z','#8a5230')+o(17,41,9.500,11,'#f0c98b','transform="rotate(-14 17 41)"')+o(17,41,5,6,'none','stroke="#b9743f" stroke-width="2.500" transform="rotate(-14 17 41)"')+p('M34 38l9-5M38 45l12-7','none','stroke="#5f3820" stroke-width="2.500"')+p('M42 18Q39 6 50 5Q55 13 46 19Z','#7ed069'),
 ()=>p('M32 60Q31 42 32 24','none','stroke="#2c7343" stroke-width="5"')+p('M31 44Q12 45 7 28Q26 24 32 42Z','#5cc46f')+p('M33 40Q52 40 57 22Q38 19 32 37Z','#7ee08a')+p('M32 27Q20 18 31 4Q44 17 32 27Z','#a5f0a4')+p('M12 31Q22 33 28 41M52 26Q42 28 36 36M32 9V22','none','stroke="#2c7343" stroke-width="2"')+o(20,54,3,3,'#ff8fb1')+o(45,52,3,3,'#ffe066'),
 ()=>flask('#3f8cff','#a9d4ff',p('M32 28Q40 38 32 42Q24 38 32 28Z','#fff','stroke-width="2"')),
 ()=>o(32,46,28,12,'#dbe6f4')+o(32,44,20,7,'#aebfd4',ns)+p('M44 36L59 26Q56 37 58 46Z','#a5562c')+p('M7 37Q16 23 32 24Q46 25 50 36Q44 48 31 48Q15 48 7 37Z','#d98445')+p('M20 29l5 12M28 27l5 14M36 28l4 11','none','stroke="#7c3a1b" stroke-width="3"')+p('M13 36l3 3M16 36l-3 3','none','stroke-width="2.200"')+p('M22 17q-4-5 0-9M33 16q-4-5 0-10M43 18q-3-5 0-9','none','stroke="#fff" stroke-width="2.500" opacity=".8"'),
 ()=>flask('#ef3f5c','#ffb0ba',p('M32 43Q21 35 26 29Q30 26 32 31Q34 26 38 29Q43 35 32 43Z','#fff','stroke-width="2"')),
 ()=>flask('#35cdb8','#c0fff2',p('M20 31H35Q40 31 39 27M22 36H42Q47 37 44 42M24 41H33','none','stroke="#fff" stroke-width="3"')),
 ()=>flask('#f2b51f','#fff0a6',p('M32 26l3 6 6 1-4.500 4.500 1 6.500-5.500-3-5.500 3 1-6.500L23 33l6-1Z','#fff','stroke-width="2"')),
 ()=>flask('#ff6a24','#ffd28a',p('M32 25Q42 34 38 41Q32 46 26 41Q24 36 28 33Q30 36 31 34Q30 29 32 25Z','#fff','stroke-width="2"')),
 ()=>flask('#9a55ee','#e3c4ff',p('M20 29Q27 27 32 31Q37 27 44 29V41Q37 39 32 43Q27 39 20 41ZM32 31V43','#fff','stroke-width="2"')),
 ()=>p('M14 9Q30 3 45 11Q50 40 30 60Q19 40 14 9Z','#f6ead0')+p('M20 14Q24 38 30 52','none','stroke="#fff" stroke-width="4"')+p('M11 7Q29-1 48 9L46 18Q30 11 14 17Z','#e2486b')+p('M38 24Q38 36 33 46','none','stroke="#cbb58a" stroke-width="3"'),
 ()=>p('M7 45L13 26 29 15 47 20 58 38 52 53 24 57Z','#8794a8')+p('M13 26L29 15 47 20 37 31 20 34Z','#b9c6d8')+p('M37 31L58 38 52 53 36 45Z','#6b788d')+p('M24 39l5-3 5 3-2 6h-6ZM43 27l5-2 3 4-4 3ZM15 38l4-2 1 5-4 2Z','#ffc14a','stroke-width="2"'),
 ()=>p('M10 58L48 8','none','stroke="#a9673a" stroke-width="6"')+p('M48 8Q58 24 50 40','none','stroke="#e6f5ff" stroke-width="2.500"')+p('M50 40q5 8-2 9-5 0-4-5','none','stroke="#c6d0dd" stroke-width="3.500"')+o(23,41,6,6,'#5fd6ee'),
 ()=>tool(p('M4 22Q32-4 60 22L57 27Q32 11 7 27Z','#c6d0dd')),
 ()=>tool(p('M35 6Q56 6 58 24Q46 30 35 28L29 28V8Z','#d9e2ec')+p('M54 10Q59 18 57 25','none','stroke="#fff" stroke-width="2.500"')),
 ()=>tool(p('M29 24Q18 2 44 1Q60 3 62 22Q52 8 41 10Q33 13 35 24Z','#d9e2ec'))
 ,()=>p('M8 58L14 46M56 58L50 46','none','stroke-width="5"')+p('M20 60q4-9 12-10 8 1 12 10Z','#ff8a3c')+p('M8 24H56Q60 50 32 52Q4 50 8 24Z','#4b5870')+o(32,24,26,8,'#67758f')+o(32,24,20,5,'#a86bf0')+o(26,14,4,4,'#d3a8ff')+o(37,9,3,3,'#d3a8ff')+o(39,21,3,2.5,'#e6ccff',ns)+p('M14 34q2 8 8 11','none','stroke="#ffffff70"'),
 ()=>p('M42 36L60 50','none','stroke-width="11"')+p('M42 36L60 50','none','stroke="#a9673a" stroke-width="6"')+o(26,31,23,21,'#55627a')+o(26,30,17,15,'#2c3750')+p('M14 31Q15 20 25 20Q29 24 35 22Q41 29 36 37Q28 42 21 38Q14 39 14 31Z','#fff')+o(25,30,6,5.5,'#ffc83d')+p('M20 11q-4-4 0-8M31 11q-4-4 0-8','none','stroke="#fff" stroke-width="2.5" opacity=".8"'),
 ()=>p('M6 34H46L60 30Q58 43 42 44L40 50 48 58H16L24 50 22 44Q9 44 6 34Z','#65738c')+p('M8 35H46','none','stroke="#c6d0dd"')+p('M22 30L42 10','none','stroke="#a9673a" stroke-width="6"')+p('M33 3L52 20 45 28 26 11Z','#c6d0dd')+p('M55 6l2 5M59 14l4 1M47 2l1-2','none','stroke="#ffd968"')
 ][n]();
 const r='<svg viewBox="0 0 64 64" stroke="#16213a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+a+'</svg>';goodCache.set(n,r);return r
}
// ---- rysunki okazów do Kolekcji ----
// ryby: [kształt, grzbiet, brzuch, płetwy, wzór, dodatek]
const FISH=[['oval','#8fa9bd','#eaf3f7','#e8604c'],['oval','#7fae4c','#f0eeb0','#f0713a','bars'],['deep','#6c8a3d','#c9c56a','#4f6a30','dots'],['deep','#c9962f','#f5dc8b','#d9652f','scales'],['deep','#a08a63','#e9dcb8','#6d5f4a'],['slim','#6fb6d8','#f2fbff','#a8d4e6'],['slim','#8a8f4f','#f3d9b0','#c9853f','dots'],['pike','#5f8a3a','#e4e8a8','#c46a35','dots'],['deep','#b0772c','#f2cf7d','#8a4f24','scales'],['pike','#8b9159','#f0ecd0','#6f7a4a','bars'],['eel','#4b5a3c','#d8cf8a','#3b4730'],['cat','#55606e','#c9ccd0','#3f4854'],['slim','#a98a4a','#f3e3b5','#d97a45','','beard'],['oval','#7a8c99','#f0f0e0','#d9674a','scales'],['cat','#8a7038','#efe0a0','#6b5528','dots'],['slim','#7d8fb0','#e4eaf5','#9a5fc0','','sail'],['slim','#4f7a80','#ffb27a','#f0713a','dots'],['pike','#6f7480','#eceae0','#565c68','','plates'],['slim','#9aa7b5','#f7f7f2','#6f7c8a','dots'],['slim','#e8806a','#ffe3d3','#b9523f','dots'],['slim','#7aa7b0','#f5fbfa','#d86a4a','','sail'],['slim','#a9d3e2','#ffffff','#7fb2c6'],['oval','#a7b9c9','#fbfdff','#73879a','line'],['pike','#a9694a','#f3d7bd','#d9553a','dots'],['deep','#25e0c0','#caffe9','#ff5fd0','line','glow'],['deep','#9fdcff','#ffffff','#5fb4f0','scales','ice'],['eel','#8f8fe8','#e8e6ff','#c9b8ff','dots','moon'],['oval','#ffc93a','#fff2b0','#ff9d2e','bars','spark'],['oval','#7fb8a5','#dffaf0','#a8ead6','','ghost'],['cat','#e8952e','#ffe0a0','#b86518','dots','glow'],['manta','#d8344f','#ff9aa8','#a01c38','dots'],['pike','#3f7fc0','#d5ecff','#ffc93a','scales','crown'],['oval','#3a2f63','#8f7fd0','#6a50c8','line','void'],['manta','#b9d8e8','#ffffff','#8fb8d0','line','spark'],['deep','#ff9a2e','#ffe58a','#ff5f3a','scales','sun'],['dragon','#2f9f8a','#c8f5c0','#ffb03a','scales'],['slim','#6f7fd8','#eef0ff','#d8dcff','','moonfin'],['star','#ffd34d','#fff3b5','#ff9d3a'],['cat','#6a7a5a','#c8c09a','#48553c','scales','moss'],['dragon','#4a3f9f','#a8b8ff','#e0506a','bars','crown']];
const TREE=[['pine','#4f9a52'],['round','#6fb05a'],['oak','#5a9a3f'],['round','#f08a3a'],['yew','#2f6f4a'],['vase','#8cc25a'],['cedar','#3f8a80'],['round','#5a4a78']];
const HERB=[['mint','#5fd08a'],['daisy','#ffffff'],['sage','#a9c9a0'],['spike','#a78bff'],['spike','#e07ac0'],['fern','#c8d8b0'],['mint','#7fae5a'],['sun','#ffc84d']];
const specCache=new Map();
function specArt(k,i){
 const key=k+':'+i;if(specCache.has(key))return specCache.get(key);
 const p=(d,f='none',x='')=>'<path d="'+d+'" fill="'+f+'" '+x+'/>',o=(x,y,r,s,f,e='')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+s+'" fill="'+f+'" '+e+'/>',ns='stroke="none"',ln=(d,c,w=2)=>p(d,'none','stroke="'+c+'" stroke-width="'+w+'"'),id='sp'+k+'x'+i;
 const spark=(x,y,r,c='#fff')=>p('M'+x+' '+(y-r)+'l'+r*.3+' '+r*.7+' '+r*.7+' '+r*.3+' '+-r*.7+' '+r*.3+' '+-r*.3+' '+r*.7+' '+-r*.3+' '+-r*.7+' '+-r*.7+' '+-r*.3+' '+r*.7+' '+-r*.3+'Z',c,ns);
 const crown=(x,y)=>p('M'+x+' '+y+'l-2-10 6 4 4-7 4 7 6-4-2 10Z','#ffd34d','stroke-width="2"');
 let a='';
 if(k===0){
 const [shape,c,b,f,pat,ex]=FISH[i];
 // tułów, linia brzucha, płetwy i oko dla każdego kształtu
 const S={
 oval:['M4 34Q16 17 32 19Q45 21 50 32Q45 46 32 48Q14 49 4 34Z','M4 34Q20 40 50 32Q45 46 32 48Q14 49 4 34Z',p('M44 32L60 20Q56 32 60 45Z',f)+p('M23 20Q32 8 42 23Z',f)+p('M26 47L34 57 38 46Z',f),13,31],
 deep:['M4 35Q15 11 32 12Q46 15 50 33Q45 50 32 53Q14 54 4 35Z','M4 35Q20 43 50 33Q45 50 32 53Q14 54 4 35Z',p('M45 33L61 20Q56 33 61 47Z',f)+p('M20 16Q33 2 45 21Z',f)+p('M25 52L33 62 40 50Z',f),13,31],
 slim:['M3 34Q16 22 32 23Q46 25 51 32Q45 42 32 44Q15 45 3 34Z','M3 34Q22 38 51 32Q45 42 32 44Q15 45 3 34Z',p('M47 32L61 21Q57 32 61 44Z',f)+p('M25 24Q30 13 38 25Z',f)+p('M42 25l4-5 2 7Z',f)+p('M24 43L30 52 35 43Z',f),12,31],
 pike:['M2 35L15 27Q32 21 48 28L52 33 47 40Q30 46 14 41Z','M2 35Q24 38 52 33L47 40Q30 46 14 41Z',p('M48 33L62 22Q58 33 62 44Z',f)+p('M36 25L45 14 49 28Z',f)+p('M37 42L45 52 47 39Z',f)+p('M20 42L26 50 29 43Z',f),16,31],
 cat:['M4 32Q8 19 24 20Q42 22 55 33Q40 44 24 46Q7 46 4 32Z','M4 34Q22 40 55 33Q40 44 24 46Q7 46 4 34Z',p('M50 33L61 24Q59 34 61 43Z',f)+p('M26 21Q30 10 36 23Z',f)+p('M22 45L30 54 33 44Z',f),13,29]}[shape];
 if(S){const [body,belly,fins,ex0,ey]=S;
 a='<clipPath id="'+id+'"><path d="'+body+'"/></clipPath>'+fins+p(body,c)+p(belly,b,ns+' opacity=".9"');
 const marks={bars:[22,29,36,43].map(x=>ln('M'+x+' 12q3 12-1 24','#16213a66',3.5)).join(''),dots:[[22,27],[28,24],[33,29],[39,27],[25,33],[43,31],[35,35]].map(([x,y])=>o(x,y,1.7,1.7,'#16213a88',ns)).join(''),scales:[0,1,2,3].flatMap(x=>[0,1,2].map(y=>ln('M'+(23+x*6)+' '+(23+y*7)+'q4 3.5 0 7','#16213a55',1.8))).join(''),line:ln('M20 33Q34 29 50 32','#ffffffcc',2.5)}[pat]||'';
 a+='<g clip-path="url(#'+id+')">'+marks+'</g>'+p(body)+ln('M'+(ex0+7)+' '+(ey-7)+'q4 8 0 14','#16213a',2.2)+o(ex0,ey,3,3.3,'#fff','stroke-width="1.8"')+o(ex0-.4,ey+.4,1.4,1.7,'#16213a',ns);
 if(shape==='cat')a+=ln('M6 37Q0 43 3 50M10 40Q8 48 13 53M6 28Q-1 24 3 17','#16213a',2.2);
 }else if(shape==='eel'){
 a=ln('M9 24Q22 12 34 25T50 42Q56 50 60 40','#16213a',15)+ln('M9 24Q22 12 34 25T50 42Q56 50 60 40',c,9.5)+ln('M11 27Q23 17 33 29T49 45',b,3)+p('M24 13Q33 10 40 24','none','stroke="'+f+'" stroke-width="3.5"')+(pat?[[20,18],[28,20],[35,28],[41,36]].map(([x,y])=>o(x,y,1.5,1.5,'#fff',ns)).join(''):'')+o(10,23,2.6,2.9,'#fff','stroke-width="1.6"')+o(9.6,23.4,1.2,1.5,'#16213a',ns);
 }else if(shape==='manta'){
 a=ln('M32 46Q34 58 44 61','#16213a',4)+p('M32 10Q38 14 40 20Q56 22 62 40Q48 36 42 44L32 50 22 44Q16 36 2 40Q8 22 24 20Q26 14 32 10Z',c)+p('M32 24Q42 28 40 40L32 47 24 40Q22 28 32 24Z',b,ns)+p('M25 14L22 5 29 11M39 14L42 5 35 11',f,'stroke-width="2.5"')+(pat==='dots'?[[14,31],[20,27],[50,31],[44,27]]:[[18,30],[46,30]]).map(([x,y])=>p('M'+x+' '+(y-4)+'l3 4-3 4-3-4Z',f,'stroke-width="1.5"')).join('')+[27,37].map(x=>o(x,22,2.3,2.6,'#fff','stroke-width="1.5"')+o(x,22.5,1,1.2,'#16213a',ns)).join('');
 }else if(shape==='star'){
 a=p('M38 30L62 14 54 32 62 48Z',f)+p('M26 8L33 23 49 25 37 36 41 53 26 44 11 53 15 36 3 25 19 23Z',c)+p('M26 16L30 27 26 40 14 46 18 34 10 27 21 26Z',b,ns+' opacity=".8"')+o(20,29,2.6,3,'#16213a',ns)+o(31,29,2.6,3,'#16213a',ns)+ln('M22 36q4 3 8 0','#16213a')+spark(56,8,5);
 }else{
 a=p('M44 44L60 34 57 50 62 60 46 55Z',f)+p('M28 20L34 6 39 18 47 11 47 25 56 24 50 36Z',f)+ln('M20 24Q46 16 47 34Q46 48 28 46','#16213a',19)+ln('M20 24Q46 16 47 34Q46 48 28 46',c,13.5)+ln('M22 29Q40 24 41 34Q40 41 28 42',b,4.5)+(pat==='bars'?ln('M34 17l-1 6M45 22l-5 5M53 34h-6M48 46l-5-4','#16213a77',3):ln('M34 18q3 3 0 6M44 22q0 4-4 5M52 35q-3-2-6 0','#16213a66',2))+p('M4 27Q6 14 20 14Q30 16 29 27Q26 36 15 35L4 33Z',c)+p('M4 31H16L13 35 4 33Z',b,'stroke-width="1.8"')+p('M20 15L24 3 28 17Z','#f6ead0','stroke-width="2.3"')+o(15,22,3,3.3,'#fff3a8','stroke-width="1.8"')+o(14.5,22.4,1.2,2,'#16213a',ns)+ln('M7 26l1 1','#16213a',2.2)+p('M28 46L18 52 30 52Z',f,'stroke-width="2.3"');
 }
 a+={beard:ln('M5 36l-2 7M9 38l0 7','#16213a',2.2),sail:p('M20 24Q24 5 42 10L40 25Z',f,'opacity=".9"')+ln('M27 12l1 11M34 11l0 12','#16213a88',1.6),plates:[18,25,32,39].map(x=>p('M'+x+' 26l3.5-5 3.5 5Z','#dfe3ea','stroke-width="1.8"')).join(''),glow:[[8,14],[55,56],[14,56]].map(([x,y])=>o(x,y,2.5,2.5,f,ns)).join(''),ice:spark(10,13,6)+spark(54,55,5)+spark(12,56,4),moon:p('M50 5A10 10 0 1 0 60 19A8 8 0 0 1 50 5Z','#fff2b0','stroke-width="2"'),moonfin:p('M34 2A13 13 0 1 0 46 19A10 10 0 0 1 34 2Z','#fff2b0','stroke-width="2.3"'),spark:spark(9,14,6,'#fff3b0')+spark(55,55,5,'#fff3b0'),ghost:o(12,14,2.5,2.5,'#dffaf0','opacity=".7"')+o(18,8,1.8,1.8,'#dffaf0','opacity=".7"')+o(52,54,2.5,2.5,'#dffaf0','opacity=".7"'),void:p('M10 8l3 5-3 5-3-5Z','#b79fff','stroke-width="1.8"')+p('M54 50l3 5-3 5-3-5Z','#b79fff','stroke-width="1.8"'),crown:shape==='dragon'?crown(12,14):crown(14,27),sun:[0,1,2,3,4].map(n=>ln('M'+(14+n*8)+' '+(8-Math.abs(2-n)*-2)+'l'+(n-2)*1.5+' -6','#ffd34d',3)).join(''),moss:p('M24 22q4-6 8-1 5-5 8 2','#6fbf5a','stroke-width="2"')+ln('M29 18v-7M37 19l3-6','#6fbf5a',2.5)}[ex]||'';
 if(ex==='ghost')a='<g opacity=".82">'+a+'</g>';
 }else if(k===1){
 const lump=(m,l,d)=>p('M6 46L11 26 27 13 47 18 59 37 52 54 23 58Z',m)+p('M11 26L27 13 47 18 37 31 19 34Z',l)+p('M37 31L59 37 52 54 36 46Z',d),ore=(c,h)=>lump('#8794a8','#b3bfce','#69758a')+p('M22 40l7-4 6 5-3 8h-8Z',c,'stroke-width="2"')+p('M42 24l6-1 3 5-6 3-4-3Z',c,'stroke-width="2"')+p('M44 42l6-2 3 6-6 3Z',c,'stroke-width="2"')+p('M13 36l5-2 1 5-5 2Z',c,'stroke-width="2"')+ln('M25 40l4-2M44 26l3-1',h,2.2),gem=(m,l,d)=>p('M16 12H48L60 28 32 60 4 28Z',m)+p('M16 12L22 28 32 12 42 28 48 12M4 28H60M22 28L32 60 42 28',l,'fill-opacity=".45" stroke-width="2"')+p('M42 28H60L32 60Z',d,ns+' opacity=".5"')+p('M16 12H48L60 28 32 60 4 28Z')+spark(53,10,6);
 a=[()=>lump('#8f959f','#b9bec6','#70767f')+ln('M22 42l6 3M44 26l4 2','#5c626b',2.2),()=>lump('#333a48','#566074','#20252f')+spark(27,24,4,'#c6d0dd')+spark(46,42,3,'#c6d0dd'),()=>ore('#e8804a','#ffd0ac'),()=>ore('#b86a55','#f0c2b0'),()=>ore('#e6eef7','#ffffff'),()=>ore('#ffc93a','#fff6c8'),()=>gem('#ef3f5c','#ffb3c0','#9f1836'),()=>p('M20 6H44L56 20V44L44 58H20L8 44V20Z','#2fbf7a')+p('M24 16H40L46 24V40L40 48H24L18 40V24Z','#8ff0bd','stroke-width="2"')+ln('M20 6l4 10M44 6l-4 10M56 20l-10 4M56 44l-10-4M44 58l-4-10M20 58l4-10M8 44l10-4M8 20l10 4','#16213a',2)+spark(52,9,6),()=>gem('#a8ecff','#ffffff','#5fb8e8'),()=>p('M32 3L46 20 42 52 32 61 22 52 18 20Z','#5a35a8')+p('M32 3L18 20 30 25Z','#b79fff',ns)+p('M32 3L18 20 30 25 32 61M30 25L46 20','none','stroke-width="2"')+p('M12 34L18 40 16 56 8 48Z','#8f6ae8')+p('M52 32L58 44 50 58 46 44Z','#8f6ae8')+spark(10,14,6,'#d9c8ff')+spark(55,16,5,'#d9c8ff')][i]();
 }else if(k===2){
 const [t,c]=TREE[i],trunk=i===7?'#3a3040':'#9a633a',tr=p('M27 36H37L40 60H24Z',trunk),hi='#ffffff44',sh='#16213a2e';
 a=({pine:()=>p('M29 26H35L37 60H27Z','#c07a48')+p('M32 2L46 19H40L52 33H12L24 19H18Z',c)+p('M32 2L18 19H24L12 33H24Z',hi,ns)+ln('M29 45l6 2','#7c4726'),
 round:()=>tr+p('M32 4Q45 3 47 14Q60 18 56 31Q53 43 40 41Q32 47 24 41Q11 43 8 31Q4 18 17 14Q19 3 32 4Z',c)+o(23,17,8,6,hi,ns)+p('M56 31Q53 43 40 41Q32 47 24 41Q34 40 44 34Q52 30 56 24Z',sh,ns)+(i===1?o(20,30,2.5,3.5,'#7a5230','stroke-width="1.5"')+o(41,24,2.5,3.5,'#7a5230','stroke-width="1.5"'):i===3?p('M41 20l2 4 5-1-2 4 3 3-5 1-3 4-2-4-5 0 3-4-2-4 5 1Z','#ffd06a','stroke-width="1.8"'):ln('M22 30q4-4 8 0M36 22q4-4 8 0','#c9b0ff',2.2)),
 oak:()=>p('M25 34H39L44 60H20Z',trunk)+p('M32 5Q43 1 48 11Q61 13 59 26Q62 38 49 40Q41 46 32 41Q23 46 15 40Q2 38 5 26Q3 13 16 11Q21 1 32 5Z',c)+o(21,17,9,6,hi,ns)+[[22,31],[43,28],[33,20]].map(([x,y])=>o(x,y,2.8,3.6,'#d9a050','stroke-width="1.5"')+p('M'+(x-3.5)+' '+(y-2)+'q3.5-4 7 0Z','#7c4726','stroke-width="1.5"')).join(''),
 yew:()=>tr+p('M32 2Q50 22 55 48Q32 56 9 48Q14 22 32 2Z',c)+p('M32 2Q14 22 9 48L21 51Q20 24 32 2Z',hi,ns)+[[24,30],[38,26],[31,42],[44,41],[18,43]].map(([x,y])=>o(x,y,2.6,2.6,'#ff5468','stroke-width="1.5"')).join(''),
 vase:()=>p('M28 38L17 22M36 38L47 22M32 40V20','none','stroke-width="7"')+p('M28 38L17 22M36 38L47 22M32 40V20','none','stroke="'+trunk+'" stroke-width="3.5"')+tr+p('M8 25Q3 10 19 9Q32-1 45 9Q61 10 56 25Q47 32 39 26Q32 32 25 26Q17 32 8 25Z',c)+o(21,14,8,4.5,hi,ns),
 cedar:()=>p('M29 12H35L38 60H26Z',trunk)+[[7,44,25],[16,37,21],[25,30,16],[34,22,10]].reverse().map(([u,y,w])=>p('M'+(32-w)+' '+(y+4)+'Q'+(32-w*.6)+' '+(y-7)+' 32 '+(y-7)+'T'+(32+w)+' '+(y+4)+'Q32 '+(y+9)+' '+(32-w)+' '+(y+4)+'Z',c)).join('')+ln('M20 40q8-3 15-2M24 25q5-3 9-2',hi,2.5)})[t]();
 }else{
 const [t,c]=HERB[i],stem=(d='M32 61Q31 44 32 26')=>ln(d,'#16213a',7)+ln(d,'#4fa35a',3),leaf=(x,y,q,f='#6fcf7a',l=15)=>'<g transform="translate('+x+' '+y+') rotate('+q+')">'+p('M0 0Q'+l*.5+' '+-l*.55+' '+l+' 0Q'+l*.5+' '+l*.55+' 0 0Z',f,'stroke-width="2.3"')+ln('M3 0H'+l*.7,'#16213a66',1.5)+'</g>',petals=(x,y,n,r,w,f)=>Array.from({length:n},(_,j)=>'<g transform="translate('+x+' '+y+') rotate('+j*360/n+')">'+o(0,-r,w,r*.72,f,'stroke-width="2"')+'</g>').join('');
 a=({mint:()=>stem('M32 61V14')+(i===0?[[50,17],[38,16],[26,13]]:[[53,10],[46,11],[39,11],[32,10],[25,9]]).map(([y,l])=>leaf(32,y,-24,c,l)+leaf(32,y,204,c,l)).join('')+leaf(32,17,-90,c,i===0?14:10)+(i===6?o(27,8,2.6,2.6,'#e8a8e0','stroke-width="1.5"')+o(37,8,2.6,2.6,'#e8a8e0','stroke-width="1.5"')+o(32,5,2.6,2.6,'#e8a8e0','stroke-width="1.5"'):''),
 daisy:()=>stem()+ln('M32 48Q42 44 47 34','#16213a',6)+ln('M32 48Q42 44 47 34','#4fa35a',2.6)+leaf(32,54,200)+petals(27,20,10,11,3.6,c)+o(27,20,6,6,'#ffc93a')+petals(49,30,8,7,2.6,c)+o(49,30,3.8,3.8,'#ffc93a','stroke-width="2"'),
 sage:()=>stem('M32 61V18')+[[54,19],[43,18],[32,15]].map(([y,l])=>leaf(32,y,-38,c,l)+leaf(32,y,218,c,l)).join('')+leaf(32,24,-90,c,18)+o(32,5,2.8,2.8,'#8f9bff','stroke-width="1.5"'),
 spike:()=>[[32,61,32,14],[24,61,14,22],[40,61,50,22]].map(([x,y,u,v])=>ln('M'+x+' '+y+'L'+u+' '+v,'#16213a',6)+ln('M'+x+' '+y+'L'+u+' '+v,'#4fa35a',2.6)+[0,1,2,3].map(j=>{const f=j*.17,X=u+(x-u)*f,Y=v+(y-v)*f;return o(X-3.5,Y,3.6,3,c,'stroke-width="1.6"')+o(X+3.5,Y,3.6,3,c,'stroke-width="1.6"')}).join('')+o(u,v-4,3,3.6,c,'stroke-width="1.6"')).join('')+(i===3?leaf(32,58,-20,'#8fc9a0',12)+leaf(32,58,200,'#8fc9a0',12):''),
 fern:()=>stem('M32 61V10')+[[52,18],[43,17],[34,14],[25,11],[17,8]].map(([y,l])=>[[-30,1],[210,-1]].map(([q])=>leaf(32,y,q,c,l)).join('')).join('')+[[20,36],[44,36],[24,20],[41,20],[32,7]].map(([x,y])=>o(x,y,2.8,2.8,'#ffe066','stroke-width="1.5"')).join(''),
 sun:()=>stem()+leaf(32,54,-28)+leaf(32,50,208)+petals(32,22,12,15,3.6,'#ff8f5a')+petals(32,22,12,11,3.4,c)+o(32,22,7.5,7.5,'#fff3b5')+spark(32,22,6,'#ff9d3a')+spark(9,9,5,'#fff3b0')+spark(56,46,5,'#fff3b0')})[t]();
 }
 const r='<svg viewBox="0 0 64 64" stroke="#16213a" stroke-width="2.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+a+'</svg>';specCache.set(key,r);return r
}
// znak profesji: narzędzie albo stanowisko
const craftArt=i=>goodArt(13+i);
// kafelek z ikonką i liczbą sztuk
function goodTile(n,count,run,on){const b=btn('',run,'good20'+(on?' on':'')+(count?'':' none'));b.style.setProperty('--q',goodInk[n]);b.insertAdjacentHTML('beforeend',goodArt(n));b.append(el('b',goods[n]),el('i','×'+count));b.setAttribute('aria-pressed',String(!!on));b.setAttribute('aria-label',goods[n]+', sztuk: '+count);return b}
// mała ikonka składnika: ile masz / ile trzeba
function goodNeed(n,have,need){const e=el('span','','need20'+(have>=need?'':' lack'));e.title=goods[n]+': masz '+have+', potrzeba '+need;e.insertAdjacentHTML('beforeend',goodArt(n));e.append(el('b',have+' / '+need));return e}
const haveGood=n=>n===11?home.game?.fangs||0:n===12?home.game?.ore||0:Number(home.game?.work?.inv?.[n])||0;
const prof17=n=>n<4?n:n===4||n>=10&&n<=14?4:n===5?5:6;
const grade17=p=>p===100?'S+':p>=90?'S':p>=75?'A':p>=60?'B':p>=40?'C':'D';
// wnętrze karczmy; barwy okna, dywanu i zasłon biorą się z krainy
function innArt([leaf,shade,roof],keeper,pet){
 const ink='#1d120c',st=' stroke="'+ink+'" stroke-width="3" stroke-linejoin="round"',box=(x,y,w,h,c,r=3)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"'+st+'/>',many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const bottle=(x,y,c)=>'<path d="M'+(x-6)+' '+y+'V'+(y-16)+'Q'+(x-6)+' '+(y-21)+' '+(x-2.5)+' '+(y-23)+'V'+(y-30)+'H'+(x+2.5)+'V'+(y-23)+'Q'+(x+6)+' '+(y-21)+' '+(x+6)+' '+(y-16)+'V'+y+'Z" fill="'+c+'"'+st.replace('3"','2.4"')+'/><path d="M'+(x-2.5)+' '+(y-15)+'v10" stroke="#fff9" stroke-width="2.4"/>';
 const mug=(x,y)=>'<path d="M'+(x+9)+' '+(y-15)+'q11 1 0 12" fill="none" stroke="'+ink+'" stroke-width="5"/>'+box(x-10,y-19,20,20,'#c98a4c',3)+'<path d="M'+(x-12)+' '+(y-18)+'q0-9 8-8 4-5 9-1 8-1 7 9Z" fill="#fff8e4"'+st.replace('3"','2.4"')+'/>';
 const barrel=(x,y,z)=>'<g transform="translate('+x+' '+y+') scale('+z+')"><path d="M-27-60Q-37-30-27 0H27Q37-30 27-60Z" fill="#a4683a"'+st+'/><path d="M-10-60Q-14-30-10 0M10-60Q14-30 10 0" fill="none" stroke="#5a3218" stroke-width="2.4"/><path d="M-31-46H31V-38H-32ZM-32-20H32V-12H-31Z" fill="#8b93a4"'+st.replace('3"','2.4"')+'/></g>';
 const lamp=x=>'<path d="M'+x+' 0V42" stroke="'+ink+'" stroke-width="4"/><circle cx="'+x+'" cy="62" r="62" fill="#ffd97a" opacity=".16"/><path d="M'+(x-15)+' 50L'+(x-8)+' 40H'+(x+8)+'L'+(x+15)+' 50V74H'+(x-15)+'Z" fill="#ffdf85"'+st+'/><path d="M'+(x-18)+' 50H'+(x+18)+'M'+(x-15)+' 74H'+(x+15)+'" stroke="'+ink+'" stroke-width="5"/>';
 return '<svg viewBox="0 0 800 380" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Wnętrze gospody"><defs><linearGradient id="inW" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#5a3823"/><stop offset="1" stop-color="#8a5a36"/></linearGradient><linearGradient id="inF" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#a26a3e"/><stop offset="1" stop-color="#6b4125"/></linearGradient><radialGradient id="inG"><stop stop-color="#ffb44d" stop-opacity=".75"/><stop offset="1" stop-color="#ff8a2a" stop-opacity="0"/></radialGradient></defs>'+
 '<path fill="url(#inW)" d="M0 0H800V272H0Z"/>'+many(11,i=>'<path d="M'+(i*76+20)+' 26V270" stroke="#3b2214" stroke-width="3" opacity=".55"/>')+'<path fill="url(#inF)" d="M0 268H800V380H0Z"/>'+many(4,j=>'<path d="M0 '+(290+j*25)+'H800" stroke="#4b2b17" stroke-width="2.4" opacity=".6"/>'+many(7,i=>'<path d="M'+(i*130+(j%2)*64+20)+' '+(290+j*25)+'v25" stroke="#4b2b17" stroke-width="2.4" opacity=".6"/>'))+
 box(-6,-6,812,30,'#6d4225')+box(-6,262,812,11,'#6d4225')+box(8,20,24,250,'#7b4c2b')+box(768,20,24,250,'#7b4c2b')+
 // okno krainy
 box(372,62,104,100,'#4b2c18',8)+'<path d="M382 152V92Q382 72 424 72T466 92V152Z" fill="#9fdcf2"'+st+'/><path d="M383 151V126Q402 104 420 124 440 98 465 120V151Z" fill="'+leaf+'"/><path d="M383 151V138Q412 122 436 140 452 128 465 138V151Z" fill="'+shade+'"/><circle cx="448" cy="92" r="8" fill="#fff2b0"/><path d="M424 72V152M382 112H466" stroke="'+ink+'" stroke-width="4"/><path d="M364 58H484L480 70H368ZM368 68Q392 104 372 158L364 158ZM480 68Q456 104 476 158L484 158Z" fill="'+roof+'"'+st+'/>'+
 // kominek
 '<path d="M150 20V106H290V20Z" fill="#8d8590"'+st+'/><path d="M118 272V126Q118 104 140 104H300Q322 104 322 126V272Z" fill="#a39aa4"'+st+'/>'+[[128,150,30,18],[132,178,26,18],[126,208,30,20],[286,146,28,18],[282,176,32,18],[288,208,26,20],[162,34,40,18],[214,56,44,18],[166,78,38,18]].map(([x,y,w,h],i)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="5" fill="'+(i%2?'#b9b0b8':'#8a828e')+'" stroke="#5b525e" stroke-width="2.4"/>').join('')+box(106,96,228,18,'#8a5530',5)+
 '<g class="hearth24"><path d="M164 272V174Q164 134 220 134T276 174V272Z" fill="#2a1712"'+st+'/><g class="fire24"><path d="M184 264Q166 226 196 192L200 214Q226 186 214 158 262 188 242 226L258 206Q272 250 254 264Z" fill="#ff7a2c"/><path d="M200 264Q190 236 208 218L214 232Q230 214 226 198 246 226 234 246L244 238Q250 256 242 264Z" fill="#ffd65a"/></g><path d="M178 270L258 254 262 264 184 280ZM262 270L182 254 178 264 256 280Z" fill="#8b5230"'+st+'/><circle class="glow24" cx="220" cy="230" r="150" fill="url(#inG)"/></g>'+bottle(130,96,'#5cc07a')+mug(160,97)+box(284,62,26,34,'#e3b04a',4)+'<path d="M290 88l7-12 7 12" fill="#6aa0d8"/>'+
 // półki i bar
 box(500,104,226,9,'#7a4a29')+box(500,60,226,9,'#7a4a29')+[['#d2513f',518],['#4aa6c8',542],['#e3b04a',566],['#8a5fc0',662],['#5cc07a',686],['#d2513f',708]].map(([c,x])=>bottle(x,60,c)).join('')+[['#e3b04a',522],['#8a5fc0',548],['#4aa6c8',680],['#5cc07a',706]].map(([c,x])=>bottle(x,104,c)).join('')+
 keeper+'<path d="M462 214H740V286H462Z" fill="#8a5532"'+st+'/>'+many(8,i=>'<path d="M'+(497+i*35)+' 226V284" stroke="#54301b" stroke-width="2.6"/>')+box(450,202,302,18,'#c08450',6)+mug(492,202)+mug(716,202)+'<path d="M664 202h34l-5-12h-24Z" fill="#e9d9c0"'+st.replace('3"','2.4"')+'/><path d="M668 190q13-17 26 0Z" fill="#d9924e"'+st.replace('3"','2.4"')+'/>'+
 // beczki, dywan, stolik
 barrel(66,300,.95)+barrel(98,318,.8)+'<ellipse cx="328" cy="340" rx="128" ry="27" fill="'+roof+'"'+st+'/><ellipse cx="328" cy="340" rx="104" ry="19" fill="none" stroke="#ffe3ab" stroke-width="3" stroke-dasharray="10 8"/>'+
 '<path d="M596 352V318M664 352V318" stroke="'+ink+'" stroke-width="11"/><path d="M596 350V318M664 350V318" stroke="#7a4a29" stroke-width="6"/><ellipse cx="630" cy="316" rx="78" ry="17" fill="#b87b48"'+st+'/>'+mug(604,314)+'<path d="M634 312h40l-7 9h-26Z" fill="#7a4a29"'+st.replace('3"','2.4"')+'/><path d="M638 312q3-13 15-11 14 1 16 11Z" fill="#c8693a"/>'+
 lamp(352)+lamp(610)+'<g class="pet24">'+pet+'</g><g class="zzz24" fill="#fff4cf" stroke="'+ink+'" stroke-width="4" paint-order="stroke" font-family="Inter,system-ui,sans-serif" font-weight="900"><text x="372" y="244" font-size="26">Z</text><text x="392" y="220" font-size="20">z</text><text x="407" y="202" font-size="15">z</text></g></svg>'
}
function jobScene(i){
const c=tints[i],a=Array.from({length:18},(_,k)=>'<circle cx="'+(k*97%394)+'" cy="'+(k*67%173)+'" r="'+(k%3+1)+'" fill="'+c+'" opacity=".65"/>').join('');
const group=(x,y,s,body)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+body+'</g>';
const fish='<path fill="currentColor" d="M-23 0Q-5-23 19-4L32-13 30 12 18 5Q-4 22-23 0"/><path fill="#ffffff85" d="M-18 2Q-8 13 14 4L-3 3Z"/><circle cx="-11" cy="-2" r="2" fill="#16293a"/>';
const jewel='<path fill="currentColor" d="M-20 0L-23-46-5-73 16-58 17-11Z"/><path fill="#fff9" d="M-19-45L-5-69-9-33-14-6Z"/><path fill="#20164777" d="M-9-33L14-56 14-13-15-2Z"/>';
const plant='<path d="M0 0Q-40-18-32-37Q-8-35 0 0Q3-45 30-40Q27-5 0 0M0 0Q-22-47 0-65Q18-38 0 0" fill="currentColor"/><circle cy="-46" r="11" fill="#ffb5a6"/><circle cy="-46" r="5" fill="#ffdc70"/>';
const trees=Array.from({length:14},(_,k)=>group(k*32,152,1+k%4*.26,'<path fill="'+(k%2?'#123b39':'#225441')+'" d="M0-87L-16-50H-9L-25-24H-17L-34 0H34L17-24H25L9-50H16Z"/>')).join('');
const glow='<circle cx="200" cy="85" r="67" fill="'+c+'" opacity=".1"/><circle cx="200" cy="85" r="50" fill="'+c+'" opacity=".13"/>';
const fire='<path fill="#f46235" d="M151 158Q130 130 168 90L170 122Q203 83 188 52Q249 81 220 124L244 95Q272 147 231 158Z"/><path fill="#ffe080" d="M174 158L192 112 202 135 222 98 228 158Z"/>';
const pics=[
'<path fill="#4aafc9" d="M0 32Q100 19 200 32T400 30V42H0Z"/><path d="M0 36H400L400 190H0Z" fill="#0c5772"/><path d="M100 36L40 190H98L149 36H175L130 190H160L195 36Z" fill="#76ffff22"/><path stroke="#dbfaff" fill="none" d="M246 0V94q0 17-11 0"/>'+group(165,98,1.3,fish)+group(270,131,.8,fish)+group(82,73,.57,fish),
'<path fill="#312e52" d="M0 0H400L350 65 321 27 259 48 239 14 138 43 90 18 64 79 0 105ZM0 94L105 134 187 155 323 110 400 74V190H0Z"/>'+group(190,157,1.65,jewel)+group(247,153,.96,jewel)+group(128,142,.76,jewel),
'<circle cx="262" cy="61" r="46" fill="#ffdc86"/>'+trees+'<path d="M108 0H165L152 122 210 166 121 151 64 173 121 115Z" fill="#854729"/><path d="M121 71L160 83 119 95Z" fill="#ffcc84"/><path stroke="#ffdda5" stroke-width="9" d="M163 74L277 119"/><path fill="#d9e7ef" d="M178 50L159 110 203 107 212 63Z"/>',
trees+group(200,165,1.8,plant)+group(117,154,1,plant)+group(293,155,.85,plant),
'<path fill="#7038a1" stroke="#dac6ff" stroke-width="5" d="M179 22H221L216 73Q297 156 203 164Q104 154 184 73Z"/><path d="M164 109Q191 95 241 108Q266 168 190 156Q148 146 164 109" fill="#f191ff"/><path stroke="#ffe0a2" stroke-width="12" d="M172 23H228"/><circle cx="197" cy="124" r="10" fill="#ffffff99"/>',
fire+'<path stroke="#cab797" stroke-width="13" d="M258 83L365 44"/><path d="M105 81Q116 168 249 134L286 80Z" fill="#2a293c" stroke="#8c8897" stroke-width="5"/><ellipse cx="195" cy="80" rx="90" ry="20" fill="#ef955a"/>'+group(184,75,1,fish),
fire+'<path d="M78 86H267L314 75Q290 117 242 114L232 139 260 155H107L144 139 135 113Z" fill="#565673" stroke="#182338" stroke-width="5"/><path d="M82 88H267" stroke="#eee0bf" stroke-width="7"/><g transform="rotate(25 211 44)"><path d="M210 45H328" stroke="#de9663" stroke-width="12"/><path fill="#c6d6e5" d="M172 13H229V74H172Z"/></g>'
];
return '<svg class="art17" viewBox="0 0 400 184" aria-hidden="true" style="color:'+c+';background:'+['#113449','#201e3c','#ab623a','#346664','#341e50','#562c36','#3a2a3e'][i]+'">'+glow+pics[i]+'<g class="specks17">'+a+'</g></svg>'
}
// Ta sama funkcja liczy próbę w przeglądarce i na serwerze: równy krok czasu, losowanie z ziarna i zapis ruchów gracza.
// Z podanym zapisem (tape) odtwarza próbę bez rysowania i zwraca wynik. Zmiana zasad wymaga też nowej wersji funkcji serwera.
function play17(root,n,tool,depth,sound,finish,seed=Math.floor(Math.random()*2147483647),tape=null){
const STEP=1/120,TAU=Math.PI*2;
let dice=seed>>>0,ticks=0,lag=0,log=[];
const rnd=()=>{dice=dice+0x6D2B79F5>>>0;let v=dice;v=Math.imul(v^v>>>15,v|1);v^=v+Math.imul(v^v>>>7,v|61);return((v^v>>>14)>>>0)/4294967296};
// własny sinus: w każdej przeglądarce i na serwerze wychodzi dokładnie to samo
const sin=x=>{x-=TAU*Math.floor(x/TAU+.5);if(x>TAU/4)x=TAU/2-x;else if(x<-TAU/4)x=-TAU/2-x;const v=x*x;return x*(1-v/6*(1-v/20*(1-v/42*(1-v/72*(1-v/110*(1-v/156*(1-v/210)))))))},cos=x=>sin(x+TAU/4);
const s=prof17(n),accent=tints[s],stage=document.createElement('canvas'),info=el('strong','','tip17'),timer=el('b'),meter=el('progress'),controls=el('div','','keys17'),counter=el('span'),live=el('span','','live17'),head=el('div','','clock17');
stage.width=800;stage.height=440;stage.className='stage17';stage.tabIndex=0;stage.setAttribute('role','img');meter.max=100;meter.setAttribute('aria-label','Skuteczność w procentach');live.setAttribute('aria-live','polite');head.append(timer,counter);root.append(head,meter,stage,info,controls,live);
const c=stage.getContext('2d');c.scale(2,2);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,touch=matchMedia('(pointer:coarse)').matches,LIMIT=32,born=performance.now(),MIN=s===2?9.4:s<4?31.4:15.4,seenKey='zpGra18.'+s;
let first=false;try{first=!localStorage.getItem(seenKey);localStorage.setItem(seenKey,'1')}catch{}
// t = czas gry liczony z klatek; pre = odliczanie, które go nie zużywa
let last=0,t=0,frame,closed=false,hidden=false,pre=first?6.5:3.2,beat=4,ending=0,points=0,combo=0,top=0,band=0,step=0,flash=0,until=0,quake=0,tip='',noteEnd=0,floats=[],hold=[],buttons=[],codes={},game=null;
let phase=-1,part=0,intro=0,left=0,partPlus=0;
const rand=n=>Math.floor(rnd()*n),cap=x=>Math.min(100,Math.max(0,x)),q=()=>Math.min(1,t/LIMIT),text=(str,x,y,size=16,color='#fff')=>{c.font='bold '+size+'px system-ui';c.fillStyle=color;c.textAlign='center';c.fillText(str,x,y)},box=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)},disc=(x,y,r,color)=>{c.fillStyle=color;c.beginPath();c.arc(x,y,Math.max(0,r),0,Math.PI*2);c.fill()};
const active=()=>!ending&&intro<=0;
// ruchy gracza: 0 naciśnij, 1 puść, 2 puść wszystko, 3 dotknij planszy, 4 przesuń, 5 podnieś palec, 6 klawisz dodatkowy
function act(k,a,b){
 if(k===0)press(a);else if(k===1)release(a);else if(k===2)drop();else if(k===5)game.up?.();
 else if(active())if(k===4)game.move?.(a,b);else if(t>=until)k===3?game.down?.(a,b):Object.values(game.extra||{})[a]?.()
}
function put(k,a=0,b=0){
 if(closed||ending)return;
 if((k===0||k===3||k===4||k===6)&&(hidden||pre>0||!active()||k!==4&&t<until))return;
 if(k===4&&!game.move||k===1&&!hold[a])return;
 if(k>2){a=Math.round(a*10)/10;b=Math.round(b*10)/10}
 const prev=log.at(-1);if(k===4&&prev?.[0]===ticks&&prev[1]===4){prev[2]=a;prev[3]=b}else log.push([ticks,k,a,b]);
 act(k,a,b)
}
function tone(ok,f){play(ok?b=>CRAFT[s](b,f||300+s*18+[0,33,75,150,204,300][Math.min(combo,10)%6]):b=>{b.drum(f||84,0,.6,.2);b.osc(210,.02,.16,.2,'triangle',130,.01,600)})}
function buzz(p){if(touch&&!calm)try{navigator.vibrate?.(p)}catch{}}
function float(str,a,b,color){floats.push({str,a:Math.min(340,Math.max(60,a)),b:Math.min(160,Math.max(44,b)),color,at:t});if(floats.length>4)floats.shift()}
function setTip(v){tip=v;info.textContent=v;noteEnd=0;info.classList.remove('bad17')}
function say(v,bad=false){info.textContent=live.textContent=v;noteEnd=t+1.7;info.classList.toggle('bad17',bad)}
const boost=()=>1+Math.min(.5,Math.floor(combo/3)*.1);
function win(v,a=200,b=90,word=''){
 combo++;top=Math.max(top,combo);if(s>=4){v=Math.min(v,25-part);part+=v;v*=.74}
 v*=boost();points=cap(points+v);step++;tone(true);buzz(12);flash=t+.25;
 float((word?word+' ':'')+'+'+Math.max(1,Math.round(v)),a,b,'#a5ffc0');if(combo>2&&combo%3===0&&combo<16)float('Seria ×'+combo+' • +'+combo/3*10+'%',200,62,'#ffe07a')
}
// zdobyte 20% zostaje, dalszy błąd nie cofa poniżej progu nagrody
function fail(why,a=200,b=110,cost=3.5){combo=0;const was=points;points=Math.max(Math.min(points,20),points-cost);tone(false);buzz([35,30,35]);until=t+.3;quake=t+.25;float(why+(was-points>=1?' −'+Math.round(was-points):''),a,b,'#ff9c97');say(why,true)}
function flow(v){v=Math.min(v,25-part);part+=v;points=cap(points+v*.74);partPlus+=v;if(partPlus>=5){partPlus-=5;combo++;top=Math.max(top,combo);float('+5',200,64,'#a5ffc0');tone(true);step++}}
function press(i){if(!(i in buttons))return;if(!active()||t<until)return;hold[i]=true;game.press?.(i)}
function release(i){const was=hold[i];hold[i]=false;if(was&&active())game.release?.(i)}
const letGo=()=>put(2);
function drop(){hold.fill(false);game?.cancel?.();for(const b of buttons)b.classList.remove('down17')}
// [podpis, klawisz na etykiecie, kody klawiszy, czy trzymać]
function keys(list){
 controls.replaceChildren();buttons=[];codes={};hold=list.map(()=>false);
 list.forEach(([label,hint,code,long],i)=>{
 const b=btn('',e=>{if(e.detail)return;if(long&&hold[i])put(1,i);else{put(0,i);if(!long)put(1,i)}});
 b.append(el('span',label),el('kbd',hint));b.setAttribute('aria-label',label+(long?', przytrzymaj':''));b.style.touchAction='none';
 const off=()=>{b.classList.remove('down17');if(buttons[i]===b)put(1,i)};
 b.addEventListener('touchstart',e=>{if(e.cancelable)e.preventDefault()},{passive:false});
 b.onpointerdown=e=>{if(e.button)return;e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch{}b.classList.add('down17');put(0,i)};
 b.onpointerup=b.onpointercancel=b.onlostpointercapture=off;b.oncontextmenu=e=>e.preventDefault();
 for(const k of code)codes[k]=i;buttons.push(b);controls.append(b)})
}
function onKey(e){
 if(closed)return;if(e.key!=='Escape')e.stopPropagation();
 if(e.altKey||e.ctrlKey||e.metaKey)return;
 const b=e.target.closest?.('button'),own=b?buttons.indexOf(b):-1,confirmKey=e.code==='Space'||e.code==='Enter';
 if(b&&own<0&&confirmKey)return;
 const i=own>=0&&confirmKey?own:codes[e.code],extra=Object.keys(game?.extra||{}).indexOf(e.code);
 if(i==null&&extra<0)return;
 e.preventDefault();if(e.repeat)return;
 if(i!=null){buttons[i]?.classList.add('down17');put(0,i)}else put(6,extra)
}
function onKeyUp(e){if(closed)return;const b=e.target.closest?.('button'),own=b?buttons.indexOf(b):-1,confirmKey=e.code==='Space'||e.code==='Enter';if(b&&own<0&&confirmKey)return;const i=own>=0&&confirmKey?own:codes[e.code];if(i==null)return;e.preventDefault();buttons[i]?.classList.remove('down17');put(1,i)}
function onHide(){if(document.hidden){letGo();hidden=true}else if(hidden){hidden=false;last=0;if(!ending&&pre<2)pre=2.2;beat=4;cancelAnimationFrame(frame);if(!closed)frame=requestAnimationFrame(run)}}
function stop(){if(closed)return;closed=true;cancelAnimationFrame(frame);window.removeEventListener('keydown',onKey,true);window.removeEventListener('keyup',onKeyUp,true);window.removeEventListener('blur',letGo);document.removeEventListener('visibilitychange',onHide)}
const at=e=>{const r=stage.getBoundingClientRect();return[(e.clientX-r.left)*400/r.width,(e.clientY-r.top)*220/r.height]};
stage.onpointerdown=e=>{if(e.button)return;try{stage.setPointerCapture(e.pointerId)}catch{}put(3,...at(e))};
stage.onpointermove=e=>put(4,...at(e));
stage.onpointerup=stage.onpointercancel=()=>put(5);
stage.oncontextmenu=e=>e.preventDefault();

function gradient(y,h,...colors){const g=c.createLinearGradient(0,y,0,y+h);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
function shape(fill,...p){c.fillStyle=fill;c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.fill()}
function oval(a,b,w,h,color,r=0){c.beginPath();c.ellipse(a,b,Math.max(0,w),Math.max(0,h),r,0,7);c.fillStyle=color;c.fill()}
function pill(a,b,w,h,r,color){c.beginPath();c.roundRect(a,b,w,h,r);c.fillStyle=color;c.fill()}
function local(a,b,r,z,fn){c.save();c.translate(a,b);c.rotate(r);c.scale(z,z);fn();c.restore()}
function ring(a,b,r,from,to,color,w=5){c.beginPath();c.arc(a,b,Math.max(0,r),from,to);c.strokeStyle=color;c.lineWidth=w;c.stroke()}
function star(a,b,z,color){shape(color,a-z,b,a-z*.18,b-z*.2,a,b-z*1.35,a+z*.17,b-z*.2,a+z,b,a+z*.17,b+z*.2,a,b+z*1.35,a-z*.18,b+z*.2)}
function gem(a,b,z,color){local(a,b,0,z,()=>{shape(color,-14,-4,-7,-12,7,-12,14,-4,0,14);shape('#ffffff95',-14,-4,-7,-12,7,-12,3,-4);shape('#180e5055',3,-4,14,-4,0,14);shape('#ffffff55',-7,-4,3,-4,0,14)})}
// pasek 0..100 ze strefą od lo do hi
function gauge(value,lo,hi,low='',high=''){
 const hit=value>=lo&&value<=hi,X=50+value*3;
 pill(39,176,322,27,13,'#030d1de8');pill(48,183,304,13,6,'#4e4253');
 if(high)pill(50+hi*3,183,302-hi*3,13,6,'#a8323f');
 pill(50+lo*3,181,(hi-lo)*3,17,5,gradient(181,17,'#b3ffaf','#15b983'));
 for(let j=1;j<20;j++)box(50+j*15,187,1,6,'#07193355');
 if(low)text(low,50+lo*1.5,193,10,'#e4d8ea');if(high)text(high,201+hi*1.5,193,10,'#ffe1dd');
 pill(X-5,175,10,29,5,'#141b2e');pill(X-3,177,6,25,3,hit?'#fff':'#ffce87');shape('#fff',X-6,169,X+6,169,X,175)
}
function herb(g,a,b,z){local(a,b,0,z,()=>{
 if(g===3){for(let j=0;j<4;j++)local(0,0,j*1.57,1,()=>{disc(-4,-9,6,'#48d476');disc(3,-9,6,'#90ef83');shape('#70df6c',-9,-6,9,-6,0,3)});disc(0,0,3,'#ecffad');return}
 box(-1,-10,2,26,'#d7f499');
 for(let i=0;i<4;i++){let d=i%2?1:-1;oval(d*6,9-i*4,8,3.8,g===2?'#ffcd58':d>0?'#64eeae':'#32bd91',-d*.6)}
 if(g===4){for(let i=0;i<10;i++)local(0,-6,i*.628,1,()=>oval(0,-7,3,6,'#ffb631'));disc(0,-6,6,'#8e421c');disc(-2,-8,2,'#ffc347')}
 else if(g===1){oval(0,-9,9,8,'#da417d');for(let j=-1;j<2;j++)oval(j*5,-11,4,8,j?'#ff77ad':'#ffb1d5',j*.38)}
 else oval(0,-10,4,8,g===2?'#fff1a0':'#b0ff97',.3)
})}
function backdrop(){
 const colors=[['#4be2df','#167aa1','#072342'],['#21182e','#51344c','#180f28'],['#ffcd79','#76aba0','#15382e'],['#7cba90','#28645f','#112f36'],['#38285e','#523677','#17172d'],['#9b5032','#df8955','#4f2724'],['#281832','#9e4031','#29162a']][s];
 box(0,0,400,220,gradient(0,220,...colors));
 if(!s){for(let j=0;j<8;j++)shape('#cbffff18',j*68,0,j*68+32,0,j*68-38,192,j*68-132,192);
 for(let i=0;i<22;i++){let a=i*20;oval(a,220,29,10+i%4*4,'#0c3948');for(let k=-1;k<=1;k++)oval(a+k*7,210,4,11+i%5*3,'#238875',k*.52)}}
 if(s===2||s===3){disc(84,39,26,'#fff6bc');disc(84,39,38,'#fff6bc44');
 for(let i=0;i<18;i++){let a=i*28-20,b=40+i*59%88;shape('#27555288',a,b,a-60,172,a+60,172)}
 for(let i=0;i<13;i++){let a=i*37-20,b=i*53%70;box(a,0,6,184,'#203f4977');disc(a,b-35,40,'#24564399');disc(a,182,32+i%4*6,'#18443c');disc(a,209,36,'#102e31')}
 for(let j=0;j<45;j++)oval(j*43%408,183+j*31%44,10,4,j%2?'#246452':'#458060',j)}
 if(s>=4){for(let i=0;i<6;i++)for(let j=-1;j<9;j++)pill(j*53+(i%2)*26,i*25,51,23,4,'#180f2d55');
 for(let a of [34,366]){box(a-30,0,60,131,'#1a102f77');for(let i=0;i<3;i++){box(a-34,41+i*41,68,6,'#21172e');for(let j=-1;j<=1;j++){let v=38+i*41;box(a+j*18-4,v-23,8,12,'#ffc882');pill(a+j*18-7,v-16,14,18,4,['#56bdaa','#b35981','#e89444'][j+1]);box(a+j*18-4,v-13,2,7,'#ffffff77')}}}
 for(let i=0;i<5;i++){box(0,130+i*19,400,19,'#211628');box(0,130+i*19,400,17,gradient(130+i*19,17,'#73423f','#3a2231'));for(let j=0;j<9;j++)box((j*79+i*31)%400,134+i*19+j%6,32,1,'#ffca8326')}}
}
const scenery=document.createElement('canvas');scenery.width=800;scenery.height=440;backdrop();scenery.getContext('2d').drawImage(stage,0,0);

// ---- wędkarstwo: zarzut, zacięcie, hol z szarpnięciami ----
const fishNames=['Płoć','Okoń','Szczupak','Jesiotr','Złoty karp'];
function fishing(){
 const pos=[0,1,2,3,4].map(i=>({w:rnd()*6,x:200})),deep=i=>40+i*30;
 let mode='idle',id=-1,ten=40,haul=0,wait=0,tug=2,rest=0,slack=0,out=0,gold=0,goldAt=5;
 const lose=(why,cost)=>{mode='idle';rest=.35;fail(why,pos[id].x,deep(id)+4,cost);id=-1};
 const cast=i=>{if(mode!=='idle'||rest>0)return;if(i>tool){say(fishNames[i]+' • potrzebna wędka +'+i);return}id=i;mode='sink';wait=.3+i*.07+rnd()*.35;tone(true,240)};
 keys([['Zarzuć / zwijaj','Spacja',['Space','Enter','ArrowDown'],true]]);
 setTip(touch?'Dotknij ryby albo przycisku. Trzymaj, by zwijać.':'Spacja lub kliknięcie ryby. Trzymaj, by zwijać.');
 return{lines:['Zarzuć na rybę i zatnij, gdy bierze.','Trzymaj – napięcie rośnie. Puść – spada.','Zielona strefa przyciąga rybę. Szarpie? Puść!'],
 extra:Object.fromEntries([0,1,2,3,4].map(i=>['Digit'+(i+1),()=>cast(i)])),
 press(){if(mode==='idle'){let b=0;for(let i=1;i<=Math.min(4,tool);i++)if(Math.abs(pos[i].x-200)<Math.abs(pos[b].x-200))b=i;cast(b)}
 else if(mode==='bite'){const quick=wait>.45;mode='reel';ten=42;haul=quick?.18:0;slack=out=0;tug=1.3+rnd()*.6;float(quick?'Szybkie zacięcie!':'Zacięta!',pos[id].x,deep(id)-14,'#ffe07a');tone(true,520);say('Holuj w zielonym polu')}},
 down(a,b){if(mode==='idle'){let best=-1,d=34;pos.forEach((p,i)=>{const u=(a-p.x)*.8,h=b-deep(i),e=Math.sqrt(u*u+h*h);if(e<d){d=e;best=i}});if(best>=0)cast(best)}else{press(0)}},
 up(){release(0)},
 step(dt){
 rest-=dt;goldAt-=dt;if(goldAt<0){gold=rand(Math.min(4,tool)+1);goldAt=6}
 pos.forEach((p,i)=>{if(i===id&&mode!=='idle')return;p.w+=dt*(.5+i*.07)*(1+q()*.5);p.x=196+140*sin(p.w+i*1.3)});
 if(mode==='sink'){wait-=dt;if(wait<=0){mode='bite';wait=.95;tone(true,760);buzz(25);say('Bierze! Zatnij!')}}
 else if(mode==='bite'){wait-=dt;if(wait<=0)lose('Za późno – zjadła przynętę',0)}
 else if(mode==='reel'){
 tug-=dt;const pull=tug<0;if(tug<-.55)tug=1.35+rnd()*.8-q()*.3;
 ten=cap(ten+dt*((hold[0]?44:-36)+(pull?46+id*2:0)));
 const [lo,hi]=this.zone();if(ten>=lo&&ten<=hi)haul+=dt*(.35-id*.005);else{out+=dt;if(ten<lo)haul=Math.max(0,haul-dt*.08)}
 slack=ten<=0?slack+dt:0;
 if(haul>=1){band=Math.max(band,id);const g=id===gold,clean=out<.45;win(6.5+id*1.4+(g?3.5:0)+(clean?5:0),pos[id].x,60,(g?'Złota! ':clean?'Czysty hol! ':'')+fishNames[id]);if(g)gold=-1;pos[id].w+=2;mode='idle';rest=.3;id=-1}
 else if(ten>=100)lose('Żyłka pękła – puszczaj przy szarpnięciu',3);else if(slack>.7)lose('Za luźno – ryba uciekła',2)}
 },
 zone(){const m=52+9*sin(t*1.3),w=18-q()*4+(tool-id)*.8;return[m-w,m+w]},
 state:()=>({mode,ten,haul,tug,id,wait,rest,zone:id<0?null:game.zone(),pos,gold}),
 draw(){
 for(let i=0;i<5;i++){const on=i===id,p=pos[i],v=on&&mode==='reel'?deep(i)-(deep(i)-34)*haul:deep(i),u=p.x+(on&&mode==='reel'?sin(t*22)*(tug<0?5:1):0);
 if(on&&mode!=='idle'){c.strokeStyle='#ffffffcc';c.lineWidth=1.3;c.beginPath();c.moveTo(200,0);const hook=mode==='sink'?v*Math.max(.1,1-wait):v;c.quadraticCurveTo(mode==='reel'&&hold[0]?(200+u)/2:200,hook*.6,u+(p.flip?-14:14),hook);c.stroke()}
 c.globalAlpha=i<=tool?1:.3;if(i===gold&&i<=tool)disc(u,v,24+2*sin(t*6),'#ffe27a55');swim(i,u,v,p);pill(3,deep(i)-10,31,20,8,'#02213fa6');text(i<=tool?touch?(i+1)*5+' m':i+1:'+'+i,18,deep(i)+4,12);c.globalAlpha=1}
 if(mode==='bite'){pill(pos[id].x-14,deep(id)-42,28,26,9,'#ffd54f');text('!',pos[id].x,deep(id)-22,22,'#4b2500');ring(pos[id].x,deep(id),18+wait*22,0,7,'#ffe07a',3)}
 if(mode==='reel'){const warn=tug<.38;gauge(ten,...this.zone(),'luz','zerwie');pill(100,6,200,19,9,'#041a30d8');pill(104,10,192*Math.min(1,haul),11,5,'#6effb8');text('Hol '+Math.floor(haul*100)+'%',340,20,13);
 if(warn){pill(130,146,140,24,11,tug<0?'#e2404f':'#e09422');text(tug<0?'SZARPIE – PUŚĆ!':'Zaraz szarpnie…',200,163,14)}}
 else if(mode==='idle'){pill(80,180,240,24,11,'#041a30c8');text('Wybierz rybę • głębsza daje więcej',200,196,12)}
 }}
}
function swim(i,a,b,p){
 const back=p.flip=cos(p.w+i*1.3)<0;
 local(a,b,sin(t*4+i)*.08,1,()=>{if(back)c.scale(-1,1);
 const hue=['#68edff','#6dffa0','#849bff','#ff8bdf','#ffbf44'][i],h=8+i%3*1.5;
 local(-15,0,sin(t*8+i)*.27,1,()=>shape(hue,2,0,-15,-11,-12,0,-15,11));
 shape(hue,-12,-4,-8,-14,5,-7);oval(0,0,21,h,gradient(-h,2*h,hue,hue,'#fff5ce'));
 for(let j=0;j<=i;j++)oval(-12+j*4,-2,1.3,4,'#172a614f',.28);
 oval(-2,3,6,3,'#18749a99',-.45);disc(12,-2,4,'#fff');disc(13,-2,2.7,'#102038');disc(14,-3,1,'white');
 if(i===4)star(-7,-8,5,'white')})
}

// ---- górnictwo: żyły, gaz i dynamit. 0 pusto, 1 ziemia, 2 skała, 3 pęknięta, 4 żyła, 5 skrzynia, 6 gaz ----
function mining(){
 const W=7,H=4;let deep=0,row=0,col=3,lock=0,bombs=2,slide=0,blast=0,grid=[];
 const line=above=>{const d=Math.min(1,deep/22),r=Array.from({length:W},(_,x)=>{const near=above&&(above[x]===4||above[x-1]===4),v=rnd();return near&&v<.42?4:v<.035?5:v<.11+d*.04?4:v<.18+d*.14?6:v<.36+d*.2?2:1});if(!r.some(v=>v!==6&&v!==2))r[rand(W)]=1;return r};
 for(let i=0;i<H;i++)grid.push(line(grid[i-1]));grid[0][3]=0;grid[1][3]=1;
 const X=a=>19+a*52,Y=b=>28+b*47+slide*47,value={4:1.55,5:3.3};
 const sink=()=>{while(row>=2){grid.shift();deep++;grid.push(line(grid[H-2]));row--;if(!calm)slide=1}};
 const go=(a,b)=>{if(t<lock)return;const x=col+a,y=row+b;if(x<0||y<0||x>=W||y>=H)return;const o=grid[y][x],u=X(x)+24,v=Y(y);
 if(o===2){grid[y][x]=3;lock=t+.16;tone(true,190);buzz(10);return}
 if(o===6){grid[y][x]=0;lock=t+.55;fail('Gaz! Omijaj go lub wysadź',u,v,4)}
 else{lock=t+(o?.14:.08);if(o>=4){win(value[o],u,v,o===5?'Skrzynia':'Żyła');if(o===5&&bombs<3){bombs++;say('W skrzyni był też dynamit!')}}else if(o)points=cap(points+.25),tone(true,230)}
 grid[y][x]=0;col=x;row=y;sink()};
 const boom=()=>{if(t<lock)return;if(!bombs){say('Brak dynamitu • szukaj skrzyń');return}
 bombs--;lock=t+.4;blast=t+.4;if(!calm)quake=t+.4;let sum=0,hits=0;
 for(let y=row-1;y<=row+1;y++)for(let x=col-1;x<=col+1;x++){const o=grid[y]?.[x];if(!o)continue;if(o>3){sum+=o===6?2:value[o];hits++}grid[y][x]=0}
 tone(false,70);buzz(70);if(hits)win(sum,200,80,'Wybuch! '+hits+'×');else{combo=0;say('Pusty wybuch – odpalaj przy żyłach i gazie',true)}};
 const drag=touch?[['◀','A',['ArrowLeft','KeyA']],['▼','S',['ArrowDown','KeyS']],['▲','W',['ArrowUp','KeyW']],['▶','D',['ArrowRight','KeyD']],['Dynamit','Spacja',['Space','Enter']]]:[['◀ Lewo','A',['ArrowLeft','KeyA']],['▼ Dół','S',['ArrowDown','KeyS']],['▲ Góra','W',['ArrowUp','KeyW']],['▶ Prawo','D',['ArrowRight','KeyD']],['Dynamit','Spacja',['Space','Enter']]];
 keys(drag);['Kop w lewo','Kop w dół','Kop w górę','Kop w prawo','Odpal dynamit'].forEach((v,i)=>buttons[i].setAttribute('aria-label',v));buttons[4].classList.add('big17');
 setTip('Kop po żyłach. Dynamit zbiera wszystko dookoła, także gaz.');
 return{lines:['Kop w sąsiednie pola: niebieskie żyły i skrzynie.','Zielony gaz zabiera punkty. Skała = 2 uderzenia.','Dynamit czyści 3×3 – odpal go przy żyłach i gazie.'],
 press(i){i===4?boom():go(...[[-1,0],[0,1],[0,-1],[1,0]][i])},
 down(a,b){const x=Math.floor((a-17)/52),y=Math.floor((b-26)/47);if(x===col&&y===row)boom();else if(Math.abs(x-col)+Math.abs(y-row)===1)go(x-col,y-row);else say('Możesz kopać tylko sąsiednie pola')},
 step(dt){slide=Math.max(0,slide-dt*7)},
 state:()=>({grid,row,col,bombs,lock,deep}),
 draw(){
 c.save();c.beginPath();c.rect(0,25,400,195);c.clip();
 grid.forEach((r,y)=>r.forEach((o,x)=>block(o,X(x),Y(y),x===col&&y===row,Math.abs(x-col)+Math.abs(y-row)===1)));
 if(blast>t){const z=(blast-t)*2.5;disc(X(col)+24,Y(row)+22,95-45*z,'rgba(255,190,80,'+z*.7+')')}
 c.restore();pill(8,3,384,21,9,'#0b0818d8');
 const all=depth+deep;text('Szyb '+all+' m • '+(all>=400?'Kryształ pustki':all>=200?'Diament':all>=100?'Rubiny':all>=50?'Złoto':all>=20?'Żelazo':'Węgiel'),130,18,13);
 text('Dynamit',285,18,13,'#ffcf9b');for(let i=0;i<3;i++)pill(321+i*20,7,14,13,3,i<bombs?'#ff5b4d':'#ffffff22')
 }}
}
function block(o,u,v,me,near){
 pill(u,v,49,44,7,near&&o!==6?'#7dffce':near?'#ff9a6a':'#100f21');
 pill(u+2,v+2,45,40,5,!o?'#151627':o===6?'#38452a':o===2||o===3?'#5a5873':o===4?'#3b4f7e':'#8a6a74');
 if(o){shape('#ffffff22',u+4,v+5,u+37,v+3,u+10,v+16);shape('#120f2544',u+4,v+38,u+45,v+24,u+45,v+40)}
 if(o===1)for(let j=0;j<4;j++)oval(u+10+j*9,v+13+(j*13)%20,4,2,'#241d3766',j);
 if(o===2||o===3){shape('#8886a6',u+9,v+32,u+15,v+13,u+31,v+10,u+40,v+31);shape('#b3b2cc',u+15,v+13,u+31,v+10,u+25,v+20);
 if(o===3){c.strokeStyle='#14121f';c.lineWidth=2.5;c.beginPath();c.moveTo(u+24,v+8);c.lineTo(u+20,v+20);c.lineTo(u+29,v+25);c.lineTo(u+23,v+36);c.stroke()}}
 if(o===4){gem(u+17,v+26,.75,'#3eccff');gem(u+32,v+19,.95,'#54e4ff');if(sin(t*3+u)>.4)star(u+36,v+11,4,'#fff')}
 if(o===5){pill(u+9,v+10,31,24,5,'#ffb945');box(u+11,v+13,27,18,'#af4b27');box(u+9,v+20,31,3,'#ffcb71');box(u+22,v+18,6,8,'#fff9a7')}
 if(o===6){for(let j=0;j<3;j++)disc(u+14+j*10,v+26-(j%2)*7+(calm?0:sin(t*3+j)*2),8,'#a3e635aa');text('☠',u+24,v+31,20,'#1a2410')}
 if(me)local(u+24,v+22,calm?0:-.3+.25*sin(t*7),1.15,()=>{pill(-3,-8,6,25,2,'#ffb754');shape('#c8f8ff',-18,0,-12,-10,0,-14,12,-10,18,0,9,-5,0,-7,-9,-5);disc(0,-10,3,'#f1a344')})
}

// ---- drwalnictwo: 14 uderzeń, tempo rośnie, zielone pole wędruje ----
function chopping(){
 const ALL=14;let turn=0,hits=0,used=-1,mid=50,down=0,chopAt=-9,seq=[];const side=()=>{const a=seq.length;return a>2&&seq[a-1]===seq[a-2]?1-seq[a-1]:rand(2)};while(seq.length<6)seq.push(side());
 const half=()=>16-hits*.4,mark=()=>50+48*sin(turn),pass=()=>Math.floor((turn+Math.PI/2)/Math.PI);
 const chop=i=>{if(down||used===pass())return;const v=mark(),d=Math.abs(v-mid),h=half(),u=i?290:110;
 if(i===seq[0]){used=pass();fail('Gałąź! Uderz z drugiej strony',u,120,4);return}
 if(d>h*1.6){used=pass();fail('Pudło – celuj w zielone pole',u,120,2);return}
 used=pass();hits++;chopAt=t;const w=d<h*.4?2:d<=h?1:0;if(!w)combo=0;win([2,5.4,8][w],u,96,['Draśnięte','Dobrze','Idealnie!'][w]);
 seq.shift();seq.push(side());if(hits>4)mid=30+rand(41);
 if(hits>=ALL||points>=100){down=t;tone(true,140);buzz(60);say('Drzewo ścięte!')}else setTip('Uderzenie '+(hits+1)+' z '+ALL+' • wybierz stronę bez gałęzi')};
 keys([['◀ Lewa','← A',['ArrowLeft','KeyA']],['Prawa ▶','→ D',['ArrowRight','KeyD']]]);setTip('Uderz w zielonym polu, po stronie bez gałęzi.');
 return{lines:['Uderz, gdy znacznik jest w zielonym polu.','Wybierz stronę BEZ gałęzi przy toporze.','14 uderzeń. Tempo rośnie, liczy się celność!'],
 press:chop,down(a){chop(a<200?0:1)},
 step(dt){if(!down)turn+=dt*(2.7+hits*.17)},over:()=>down&&t>down+(calm?.5:1),
 state:()=>({turn,v:mark(),mid,half:half(),side:seq[0],hits,used:used===pass(),down,w:2.7+hits*.17}),
 draw(){
 if(down&&!calm){c.save();c.translate(160,165);c.rotate(-1.3*Math.min(1,(t-down)*1.4)**2);c.translate(-160,-165)}
 trunk(seq,chopAt);if(down){if(!calm)c.restore();text('Ścięte!',200,100,26);return}
 const warn=seq[0]?300:100;text('✕',warn,152,22,'#ff7a6b');text('✓',400-warn,152,22,'#8dffb1');
 gauge(mark(),mid-half(),mid+half());pill(150,4,100,20,9,'#0b1f22cc');text(hits+' / '+ALL,200,19,14)
 }}
}
function trunk(seq,chopAt){
 const drop=calm?0:Math.max(0,.14-(t-chopAt))*7*26;
 box(162,0,76,167,'#48262b');
 for(let i=0;i<8;i++){let a=165+i*9;box(a,0,9,166,['#d48b52','#ae5b39','#87432e','#6e3228'][Math.floor(i/2)]);for(let j=0;j<3;j++)pill(a,7+(i*19+j*59)%138,3,14,1,'#481c2355')}
 for(let i=0;i<6;i++)local(200,140-i*27-drop,0,1,()=>{if(!seq[i])c.scale(-1,1);c.globalAlpha=i?.72:1;shape('#573026',26,10,26,-6,105,-13,106,0);shape('#dc9552',31,3,30,-5,101,-12,101,-6);oval(103,-7,4,7,'#ffce87');oval(89,-15,11,5,'#93cb62',-.5);c.globalAlpha=1});
 local(seq[0]?123:277,128,-.4+.55*Math.max(0,.25-(t-chopAt))*4,1,()=>{if(!seq[0])c.scale(-1,1);pill(-4,-17,8,47,4,'#f3ac53');shape('#80accb',-9,-22,5,-22,22,-29,22,1,6,-6,-9,-6);shape('#ecffff',16,-26,22,-29,22,1,16,-2);box(-5,-19,8,8,'#ffbc52')})
}

// ---- zielarstwo: każda roślina ma własny korzeń (strefę) ----
const herbNames=['Mięta','Malwa','Arnika','Koniczyna','Słonecznik'],roots=[[42,'średni korzeń'],[60,'długi korzeń'],[50,'średni korzeń'],[28,'krótki korzeń'],[76,'najdłuższy']];
function picking(){
 let seq=Array.from({length:10},()=>rand(5)),goal=seq[rand(10)],next=0,cur=0,picked=-1,pull=0,grown=[];
 const other=()=>{let v;do v=seq[rand(10)];while(v===goal&&seq.some(x=>x!==goal));return v};next=other();
 const X=i=>56+i%5*72,Y=i=>70+Math.floor(i/5)*60,half=()=>13-q()*3.5,speed=()=>56+q()*26;
 const grab=i=>{if(picked>=0||t<until)return;cur=i;if(seq[i]!==goal){fail('To '+herbNames[seq[i]]+', szukasz: '+herbNames[goal],X(i),Y(i));return}picked=i;pull=0;tone(true,260)};
 const pluck=()=>{if(picked<0)return;const i=picked,d=pull-roots[goal][0],h=half();picked=-1;if(pull<7)return;
 if(Math.abs(d)<=h){win(Math.abs(d)<h*.4?5.4:3.6,X(i),Y(i)-8,Math.abs(d)<h*.4?'Idealnie':'Zebrane');do seq[i]=rand(5);while(seq[i]===goal);grown[i]=t;goal=next;if(!seq.includes(goal)){let j;do j=rand(10);while(j===i);seq[j]=goal;grown[j]=t}next=other()}
 else fail(d<0?'Za wcześnie – trzymaj dłużej':'Za późno – korzeń pękł',X(i),Y(i))};
 const walk=d=>{if(picked<0)cur=(cur+d+10)%10};
 keys([['◀','←',['ArrowLeft','KeyA']],['Trzymaj i wyrwij','Spacja',['Space','Enter'],true],['▶','→',['ArrowRight','KeyD']]]);buttons[0].setAttribute('aria-label','Poprzednia roślina');buttons[2].setAttribute('aria-label','Następna roślina');buttons[1].classList.add('big17');
 setTip(touch?'Przytrzymaj szukaną roślinę, puść w zielonym polu.':'Przytrzymaj roślinę myszą lub wybierz strzałkami i trzymaj spację.');
 return{lines:['Znajdź roślinę z tabliczki u góry.','Przytrzymaj ją i puść w zielonym polu.','Każda roślina ma korzeń innej długości.'],
 extra:{ArrowUp:()=>walk(-5),ArrowDown:()=>walk(5),KeyW:()=>walk(-5),KeyS:()=>walk(5)},
 press(i){i===1?grab(cur):walk(i?1:-1)},release(i){if(i===1)pluck()},
 down(a,b){const x=Math.floor((a-20)/72),y=Math.floor((b-40)/60);if(x>=0&&y>=0&&x<5&&y<2)grab(x+y*5)},up:pluck,cancel(){picked=-1},
 step(dt){if(picked>=0){pull+=dt*speed();if(pull>=100){const i=picked;picked=-1;fail('Za późno – korzeń pękł',X(i),Y(i))}}},
 state:()=>({seq,goal,picked,pull,mid:roots[goal][0],half:half(),speed:speed()}),
 draw(){
 pill(60,2,280,34,14,'#081e2fe0');text('Szukaj:',96,24,13,'#b8d9d3');herb(goal,138,22,.85);text(herbNames[goal],192,17,13);text(roots[goal][1],192,31,11,'#9fe8bf');text('potem',274,24,12,'#8fb0ad');herb(next,314,22,.62);
 seq.forEach((g,i)=>{const a=X(i),b=Y(i),on=picked===i,z=Math.min(1,(t-(grown[i]??-9))*4),up=on?pull*.12:0;if(cur===i&&!touch||on)disc(a,b,29,on?'#fbce73':'#ffffffaa');disc(a,b,26,'#7dc1a9');disc(a,b,24,'#102a32');oval(a,b+17,13,4,'#4b3222');if(on)box(a-1,b+17-up,2,up,'#e8caa0');herb(g,a+(on&&!calm?sin(t*40)*1.2:0),b+1-up,1.08*z)});
 gauge(pull,roots[goal][0]-half(),roots[goal][0]+half())
 }}
}

// ---- warsztat: 4 różne etapy na profesję; po zaliczeniu od razu następny ----
function glowFire(h){for(let j=0;j<13;j++){const v=10+h*.23+(calm?0:5*sin(t*9+j));oval(146+j*9,140-v/2,6,v/2,j%2?'#ff7737':'#ffc645',.2*sin(t*6+j))}}
function kettle(){oval(200,96,66,41,gradient(55,81,'#756797','#211b40'));oval(200,77,73,21,'#b4a1d1');oval(200,77,67,16,'#3c2362');oval(200,80,62,12,'#50edc3');star(200,111,12,'#ffda78');if(!calm)for(let j=0;j<8;j++)disc(154+j*13,82-(j*19+t*33)%39,2+j%3,'#bcffdaaa')}
function bladeArt(color,edge,y=81){local(200,y,0,1,()=>{shape(color,-60,-10,57,-10,84,0,57,9,-60,9);shape(edge,-60,0,84,0,57,9,-60,9);pill(-97,-5,37,10,4,'#7d4242');pill(-64,-19,9,38,3,'#ffbc57')})}
function anvil(){pill(142,125,116,14,4,'#191933');shape('#43405c',118,93,285,93,255,110,229,110,247,128,154,128,172,109,143,109);pill(120,90,166,9,3,'#888aa6')}
const heatColor=h=>h<35?'#8b3b46':h<55?'#e14a30':h<78?'#ff8a35':h<92?'#ffd873':'#fffbe6';
const icons=[a=>herb(0,a[0],a[1],a[2]),a=>star(a[0],a[1],12*a[2],'#ffcb55'),a=>herb(1,a[0],a[1],a[2])];
const spice=(k,a,b,z=1)=>k===2?herb(0,a,b,z):local(a,b,0,z,()=>{pill(-12,-14,24,30,6,k?'#98674b':'#dfedff');pill(-11,-19,22,9,3,'#9babc7');box(-6,-7,3,16,'#ffffff66')});
const stages={
recipe(){
 const names=['Liść','Pył','Kwiat'],seq=Array.from({length:6},()=>rand(3));let show=2,at=0;
 keys(names.map((a,i)=>[a,String(i+1),['Digit'+(i+1),'Numpad'+(i+1),['ArrowLeft','ArrowDown','ArrowRight'][i]]]));
 return{name:'Receptura',tip:'Zapamiętaj kolejność i dodaj składniki',
 press(i){if(i===seq[at]){win(4.17,60+at*56,50,names[i]);at++}else{fail('Zły składnik – spójrz jeszcze raz',200,56);show=1}},
 step(dt){show-=dt},state:()=>({kind:'recipe',seq,at,show}),
 draw(){seq.forEach((a,i)=>{const u=60+i*56,on=i===at,seen=show>0||i<at;pill(u-26,64,52,82,13,on?'#ffcf74':i<at?'#4ed5ba':'#696080');pill(u-24,66,48,78,11,i<at?'#15554c':'#17182e');if(seen)icons[a]([u,96,1.15]);else text('?',u,112,34,'#a994d6');text(i<at?'✓':seen?names[a]:'',u,137,13);if(on)shape('#fff7b9',u-7,50,u+7,50,u,60)});
 if(show>0){pill(130,155,140,8,4,'#ffffff22');pill(130,155,70*Math.min(2,show),8,4,'#ffcf74');text('Zapamiętaj!',200,182,14,'#ffe9b8')}else text('Dodaj z pamięci',200,182,14,'#d7c6ff')}}
},
heat(){
 let v=20,mid=52,jump=3;keys([['Trzymaj – podkręć ogień','Spacja',['Space','Enter','ArrowUp'],true]]);
 return{name:'Podgrzewanie',tip:'Trzymaj ogień w zielonym. Strefa się przesuwa!',down(){press(0)},up(){release(0)},
 step(dt){jump-=dt;if(jump<0){jump=2.4;mid=mid>52?38+rand(8):62+rand(10);say('Zmiana temperatury!')}v=cap(v+dt*(hold[0]?40:-28));if(Math.abs(v-mid)<=11.5)flow(dt*6.2);if(v>=100){v=62;fail('Kipi! Puszczaj wcześniej',200,70)}},
 state:()=>({kind:'heat',v,lo:mid-11.5,hi:mid+11.5}),
 draw(){oval(200,144,95,11,'#160d2888');glowFire(v);kettle();gauge(v,mid-11.5,mid+11.5,'zimno','kipi')}}
},
stir(){
 let x=0,aim=.4,w=rnd()*6;keys([['◀ Lewo','← A',['ArrowLeft','KeyA'],true],['Prawo ▶','→ D',['ArrowRight','KeyD'],true]]);
 return{name:'Mieszanie',tip:'Prowadź łyżkę za złotym błyskiem',move(a){if(this.drag)this.to=(a-200)/125},down(a){this.drag=true;this.to=(a-200)/125},up(){this.drag=false},cancel(){this.drag=false},
 step(dt){w+=dt*1.35;aim=.62*sin(w)+.26*sin(w*1.9+1);const d=this.drag?Math.max(-1,Math.min(1,(this.to-x)*8)):(hold[1]?1:0)-(hold[0]?1:0);x=Math.max(-1,Math.min(1,x+d*dt*1.75));if(Math.abs(x-aim)<.24)flow(dt*6)},
 state:()=>({kind:'stir',x,aim}),
 draw(){const hit=Math.abs(x-aim)<.24;oval(200,118,172,68,'#211b40');oval(200,113,165,62,'#8876ad');oval(200,113,150,53,'#3c2362');oval(200,116,144,48,hit?'#3fd9b0':'#2f9d8c');for(let j=0;j<5;j++){c.beginPath();c.ellipse(200,116,28+j*24,9+j*8,0,t*(calm?0:1.5)+j,t*(calm?0:1.5)+j+2.2);c.strokeStyle='#ffffff30';c.lineWidth=3;c.stroke()}
 const u=200+aim*125,k=200+x*125;disc(u,116,30,hit?'#fff3a866':'#ffd54f44');star(u,116,13,'#ffe27a');local(k,116,.25,1,()=>{pill(-5,-86,10,82,4,'#c98a4b');oval(0,2,14,10,'#e8b06d');oval(0,1,9,6,'#a4683a')});text(hit?'Świetnie!':x<aim?'W prawo →':'← W lewo',200,196,15,hit?'#a5ffc0':'#ffe0a0')}}
},
pour(){
 let lvl=0,mark=55+rand(20),pouring=false,no=1,gone=0;keys([['Trzymaj – nalewaj','Spacja',['Space','Enter','ArrowDown'],true]]);
 const end=()=>{if(!pouring)return;pouring=false;const d=lvl-mark;if(lvl<5)return;if(Math.abs(d)<=11){win(Math.abs(d)<=4.5?8.4:5.4,200,70,Math.abs(d)<=4.5?'Co do kropli!':'Dobrze');gone=.3;no++}else{fail(d<0?'Za mało – lej do kreski':'Za dużo – puść wcześniej',200,70);gone=.3}};
 return{name:'Nalewanie',tip:'Nalej do złotej kreski i puść. Leje się coraz szybciej!',press(){if(gone<=0)pouring=true},release:end,down(){press(0)},up(){release(0)},cancel(){pouring=false},
 step(dt){if(gone>0){gone-=dt;if(gone<=0){lvl=0;mark=38+rand(50)}}if(pouring){lvl+=dt*(34+lvl*.75);if(lvl>=100){pouring=false;fail('Przelane!',200,70);gone=.35}}},
 state:()=>({kind:'pour',lvl,mark,pouring,gone}),
 draw(){const Y=v=>166-v*1.05;pill(150,54,100,116,20,'#c7ffff');pill(154,58,92,108,17,'#2a1c4b');c.save();c.beginPath();c.roundRect(154,58,92,108,17);c.clip();box(154,Y(lvl),92,120,'#c45cff');oval(200,Y(lvl),46,4,'#f0b0ff');c.restore();pill(178,40,44,18,5,'#c7ffff');
 if(pouring)box(196,18,8,Y(lvl)-18,'#e39bff');local(232,20,pouring?-.5:-.15,1,()=>{pill(-30,-14,60,26,10,'#756797');oval(-28,-2,8,9,'#e39bff')});
 box(140,Y(mark)-11.5,10,23,'#5de0a3');box(250,Y(mark)-11.5,10,23,'#5de0a3');box(140,Y(mark)-1.5,120,3,'#ffd54f');text('▶',130,Y(mark)+5,14,'#ffd54f');pill(290,176,92,24,11,'#100c20dd');text('Flakon '+no,336,193,14)}}
},
slice(){
 const V=105;let clock=0,at=1,marks=[],cut=-9;for(let i=0;i<13;i++){marks.push({at,s:0});at+=[.62,.62,.5,.44,.78,.5][rand(6)]-(i>6?.05:0)}
 keys([['Tnij','Spacja',['Space','Enter','ArrowDown']]]);
 return{name:'Krojenie',tip:'Tnij, gdy kreska mija ostrze noża',down(){press(0);release(0)},
 press(){cut=t;let m=null,d=9;for(const o of marks)if(!o.s&&Math.abs(o.at-clock)<d){d=Math.abs(o.at-clock);m=o}if(d<.145){m.s=1;win(d<.06?3.4:2,130,60,d<.06?'Równo!':'Ciach')}else fail(m&&m.at>clock?'Za wcześnie':'Za późno',130,60)},
 step(dt){clock+=dt;for(const o of marks)if(!o.s&&o.at<clock-.145){o.s=2;combo=0}},
 state:()=>({kind:'slice',clock,marks}),
 draw(){pill(20,92,360,62,14,'#daa060');for(let i=0;i<5;i++)box(32,103+i*10,336,2,'#ae6a4055');c.save();c.beginPath();c.rect(22,80,356,80);c.clip();
 const a=130-clock*V+45,b=130+(marks.at(-1).at+.5-clock)*V;pill(a,104,b-a,38,17,'#fb7355');pill(a,107,b-a,9,5,'#ffffff33');for(const o of marks){const u=130+(o.at-clock)*V;if(u<10||u>390)continue;if(o.s===1)box(u-3,101,6,44,'#daa060');else for(let j=0;j<4;j++)box(u-1.5,106+j*9,3,6,o.s?'#00000044':'#fff')}c.restore();
 box(128.5,84,3,72,'#fff8');const y=t-cut<.12?40:12;local(130,60+y,0,1,()=>{pill(-6,-52,13,30,5,'#402433');shape('#e1faff',-7,-24,9,-24,9,28,-7,20);box(5,-22,3,46,'#9fc6d6')});text('Kreski płyną w lewo',290,180,13,'#ffe3c4')}}
},
fry(){
 const X=[90,200,310],pan=[.3,.05,.18].map(v=>({v,r:.36+rnd()*.1,f:-9}));
 const names=['Lewa','Środkowa','Prawa'];keys(names.map((a,i)=>[a,String(i+1),['Digit'+(i+1),'Numpad'+(i+1),['ArrowLeft','ArrowDown','ArrowRight'][i]]]));
 return{name:'Smażenie',tip:'Odwróć porcję, gdy pierścień jest zielony',down(a,b){const i=X.findIndex(x=>Math.abs(x-a)<54);if(i>=0){press(i);release(i)}},
 press(i){const p=pan[i];if(p.v<.63)fail('Jeszcze surowa',X[i],56);else{win(p.v>.68&&p.v<.8?4.2:3,X[i],56,p.v>.68&&p.v<.8?'Złocisty!':'Hop!');p.v=0;p.r=.4+rnd()*.12;p.f=t}},
 step(dt){pan.forEach((p,i)=>{p.v+=dt*p.r;if(p.v>1){p.v=0;p.f=t;fail('Spalona! Odwracaj na zielonym',X[i],56)}})},
 state:()=>({kind:'fry',pan}),
 draw(){pan.forEach((p,i)=>{const u=X[i],fly=calm?0:Math.max(0,.25-(t-p.f))*4,S=-1.57;oval(u,122,50,20,'#171b2d');oval(u,114,51,21,'#98a3b4');oval(u,114,46,18,'#303245');local(u,110-sin(fly*3.14)*30,fly*3,1,()=>{oval(0,0,32,14,p.v<.63?'#ffc6a0':p.v<.88?'#e08a3c':'#5a2c1e');oval(0,-3,30,11,p.v<.63?'#ffb08c':p.v<.88?'#c96a26':'#3d1c14')});
 ring(u,110,41,S,S+6.283,'#0d0f1c99',7);ring(u,110,41,S+6.283*.63,S+6.283*.88,'#3be08a77',7);ring(u,110,41,S,S+6.283*Math.min(1,p.v),p.v<.63?'#ffd08a':p.v<.88?'#5dffa3':'#ff4f4f',7);if(!touch)text(String(i+1),u,113,16,'#fff8');text(p.v<.63?'surowa':p.v<.88?'ODWRÓĆ!':'PALI SIĘ!',u,176,14,p.v<.63?'#ffe3c4':p.v<.88?'#a5ffc0':'#ff9c97')})}}
},
season(){
 const names=['Sól','Pieprz','Zioła'];let order=[],have=[0,0,0],mix=[],guest=1,fresh=0;
 const make=()=>{const sum=guest===1?4:5+rand(2);mix=Array.from({length:sum},()=>rand(3));order=[0,1,2].map(i=>mix.filter(v=>v===i).length);have=[0,0,0];fresh=t};make();
 keys(names.map((a,i)=>[a,String(i+1),['Digit'+(i+1),'Numpad'+(i+1),['ArrowLeft','ArrowDown','ArrowRight'][i]]]));
 return{name:'Przyprawy',tip:'Policz przyprawy z zamówienia i dodaj tyle samo',
 press(i){if(have[i]>=order[i]){fail('Za dużo: '+names[i],200,130);return}have[i]++;win(1.4,90+i*110,130);if(have.every((v,j)=>v===order[j])){guest++;float('Zamówienie gotowe!',200,70,'#ffe07a');make()}},
 state:()=>({kind:'season',order,have,fresh}),
 draw(){pill(48,38,304,56,16,'#fff4df');shape('#fff4df',90,90,116,90,92,108);text('Gość '+guest+':',88,71,13,'#6b3a22');mix.forEach((k,i)=>spice(k,142+i*36,68,.95));
 [0,1,2].forEach(i=>{const u=90+i*110;pill(u-46,114,92,58,13,have[i]===order[i]&&order[i]?'#1f6b50':'#2a1a26');spice(i,u-22,144,.95);text('× '+have[i],u+18,150,21)})}}
},
serve(){
 let x=200,to=null,next=.1,items=[],n=0,lastX=200;keys([['◀ Lewo','← A',['ArrowLeft','KeyA'],true],['Prawo ▶','→ D',['ArrowRight','KeyD'],true]]);
 return{name:'Podanie',tip:touch?'Łap porcje: przeciągaj talerz lub trzymaj strzałki. Omijaj spalone!':'Łap porcje na talerz, omijaj spalone',down(a){to=a},move(a){if(to!=null)to=a},up(){to=null},cancel(){to=null},
 step(dt){next-=dt;if(next<0){n++;next=.6;const bad=n%4===3,u=Math.min(345,Math.max(55,lastX+(rand(2)?1:-1)*(bad?20:45+rand(75))));if(!bad)lastX=u;items.push({u,v:20,bad,k:rand(3)})}
 const d=to!=null?Math.max(-1,Math.min(1,(to-x)/9)):(hold[1]?1:0)-(hold[0]?1:0);x=Math.min(350,Math.max(50,x+d*dt*290));
 items=items.filter(o=>{o.v+=dt*98;if(o.v>=150&&o.v<166&&Math.abs(o.u-x)<37){o.bad?fail('Spalona porcja!',o.u,110,3):win(3.2,o.u,110);return false}if(o.v>185){if(!o.bad)combo=0;return false}return true})},
 state:()=>({kind:'serve',x,items}),
 draw(){for(const o of items)local(o.u,o.v,calm?0:sin(t*3+o.u)*.3,1,()=>{if(o.bad){oval(0,0,17,12,'#1d1517');oval(-3,-3,9,4,'#4a3532');text('✕',0,6,16,'#ff5b5b')}else if(o.k===0){oval(0,0,18,11,'#e08a3c');oval(0,-3,15,7,'#ffc070')}else if(o.k===1){pill(-15,-9,30,18,8,'#fb7355');pill(-11,-6,22,5,3,'#ffffff55')}else herb(0,0,0,1.05)});
 oval(x,170,42,9,'#00000055');oval(x,164,42,11,'#e9f2ff');oval(x,162,31,7,'#b8c8dd')}}
},
pump(){
 let v=25,mid=48,time=0,puff=-9;keys([['Dmuchaj miechem','Spacja',['Space','Enter','ArrowDown']]]);
 return{name:'Miech',tip:'Dmuchaj raz po raz i trzymaj żar w zielonym',down(){press(0);release(0)},
 press(){v=cap(v+9);puff=t;tone(true,150+v*2);if(v>=98){v=25;fail('Metal się przypala – wolniej!',200,60)}},
 step(dt){time+=dt;mid=48+22*Math.min(1,time/5.5);v=cap(v-dt*(15+v*.17));if(Math.abs(v-mid)<=13)flow(dt*5.6)},
 state:()=>({kind:'pump',v,lo:mid-13,hi:mid+13}),
 draw(){oval(200,144,95,11,'#160d2888');glowFire(v*1.3);bladeArt(heatColor(v),heatColor(v+18),92);const z=t-puff<.12?.7:1;local(66,128,0,1,()=>{shape('#7d4242',-34,-26*z,26,-5,26,5,-34,26*z);shape('#b06a4a',-34,-26*z,26,-5,-34,-10*z);pill(24,-4,26,8,3,'#888aa6')});gauge(v,mid-13,mid+13,'zimny','spali')}}
},
forge(){
 let goal=rand(5),life=1.3,hits=0,full=1.3;keys([1,2,3,4,5].map(i=>[String(i),String(i),['Digit'+i,'Numpad'+i]]));buttons.forEach((b,i)=>{b.classList.add('num17');b.setAttribute('aria-label','Uderz w punkt '+(i+1))});
 const X=i=>76+i*61,move=()=>{goal=(goal+1+rand(4))%5;life=full=Math.max(.72,1.3-hits*.06)};
 return{name:'Kucie',tip:'Uderz w świecący punkt, zanim zgaśnie',down(a,b){const i=X2(a);if(i>=0){press(i);release(i)}},
 press(i){if(i===goal){win(life>full*.55?3.2:2.3,X(i),66,life>full*.55?'Mocno!':'');hits++;move()}else fail('Uderz w jasny punkt',X(i),66)},
 step(dt){life-=dt;if(life<=0){combo=0;say('Za wolno – punkt ostygł',true);move()}},
 state:()=>({kind:'forge',goal,life,hits}),
 draw(){anvil();shape('#ffab4a',42,84,330,84,368,106,330,128,42,128);shape('#ff6028',42,106,368,106,330,128,42,128);for(let i=0;i<5;i++){disc(X(i),106,11,'#932e25');text(String(i+1),X(i),159,15,i===goal?'#fff1c4':'#ffffff88')}disc(X(goal),106,21,'#fff1c4');ring(X(goal),106,25,-1.57,-1.57+6.283*Math.max(0,life/full),'#ffe27a',5);star(X(goal),106,12,'#e6421e')}};
 function X2(a){const i=Math.round((a-76)/61);return i<0||i>4?-1:i}
},
quench(){
 let v=100,mid=48,dip=false,gone=0,no=1;keys([['Trzymaj – zanurz ostrze','Spacja',['Space','Enter','ArrowDown'],true]]);
 const end=()=>{if(!dip)return;dip=false;const d=v-mid;if(v>94)return;if(Math.abs(d)<=8){win(Math.abs(d)<=3.6?8.4:5.4,200,60,Math.abs(d)<=3.6?'Hartowane idealnie!':'Dobrze');no++}else fail(d>0?'Za gorące – trzymaj dłużej':'Za zimne – puść wcześniej',200,60);gone=.35};
 return{name:'Hartowanie',tip:'Zanurz, a potem puść, gdy żar spadnie do zielonego',press(){if(gone<=0)dip=true},release:end,down(){press(0)},up(){release(0)},cancel(){dip=false},
 step(dt){if(gone>0){gone-=dt;if(gone<=0){v=100;mid=28+rand(34)}}if(dip){v-=dt*(v*.72+12);if(v<=2){v=2;dip=false;fail('Ostrze pękło z zimna',200,60);gone=.35}}},
 state:()=>({kind:'quench',v,mid,dip,gone}),
 draw(){pill(112,112,176,56,12,'#5b3a2c');pill(118,108,164,20,9,'#8a5a40');oval(200,117,76,9,'#3fa7d6');bladeArt(heatColor(v),heatColor(v-12),dip?112:74);if(dip&&!calm)for(let j=0;j<8;j++)disc(140+j*17,100-(t*60+j*23)%60,5+j%3*3,'#ffffff33');if(dip)oval(200,122,76,9,'#3fa7d6bb');gauge(v,mid-8,mid+8);pill(14,34,84,24,11,'#100c20dd');text('Ostrze '+no,56,51,14)}}
},
jewel(){
 const hue=['#ff465b','#ffa324','#388aff','#4be08b','#c86bff'];let no=0,dir=1,gap=0,ang=-3.4;
 keys([['Osadź klejnot','Spacja',['Space','Enter','ArrowDown']]]);const speed=()=>2.9+no*.4,off=()=>ang-TAU*Math.floor(ang/TAU+.5);
 return{name:'Klejnoty',tip:'Osadź kamień, gdy grot trafi na szczyt oprawy',down(){press(0);release(0)},
 press(){if(gap>0)return;const d=Math.abs(off());if(d<=.31){win(d<=.15?7:4.6,200,52,d<=.15?'Idealnie!':'Osadzony');no++;dir*=-1;ang=-dir*(2.6+rnd()*1.4);gap=.18}else fail('Krzywo – grot musi być u góry',200,52)},
 step(dt){if(gap>0)gap-=dt;else ang+=dir*speed()*dt},
 state:()=>({kind:'jewel',off:off(),dir,w:speed(),gap}),
 draw(){for(let i=0;i<5;i++){disc(60,54+i*26,11,'#ffbc57');disc(60,54+i*26,8,'#17182e');if(i<no)gem(60,54+i*26,.6,hue[i%5])}
 disc(200,112,62,'#ffbc57');disc(200,112,55,'#2a1c33');ring(200,112,58,-1.57-.31,-1.57+.31,'#4dffa1',9);ring(200,112,58,-1.57-.15,-1.57+.15,'#fff',9);shape('#fff',192,38,208,38,200,49);local(200,112,ang,1,()=>{shape('#fff',-8,-36,8,-36,0,-52);gem(0,4,2.3,hue[no%5])})}}
}};
const kits={4:['recipe','heat','stir','pour'],5:['slice','fry','season','serve'],6:['pump','forge','quench','jewel']}[s];
function nextStage(){
 if(phase>=0){if(part>=24.99){const v=Math.min(5,left*2);if(v>=.5){points=cap(points+v);float('Szybko! +'+Math.max(1,Math.round(v)),200,132,'#ffe07a')}tone(true,660)}}
 drop();if(++phase>3){ending=1;return}
 part=0;partPlus=0;until=0;intro=1;left=7;game=stages[kits[phase]]();setTip(game.tip);live.textContent='Etap '+(phase+1)+' z 4: '+game.name+'. '+game.tip
}
game=[fishing,mining,chopping,picking][s]?.();
if(s>=4){nextStage();pre+=.1}
stage.setAttribute('aria-label',titles[s]+'. '+(game.lines||[]).join(' ')+methods[s]);
const card=game.lines||['Cztery krótkie etapy po 7 sekund.','Zalicz etap szybciej, a dostaniesz premię.','Trafienia z rzędu zwiększają punkty.'];

function overlay(){
 if(pre>0){box(0,0,400,220,'#050b1ab8');pill(26,16,348,t===0?112:60,16,'#0f1c33f5');
 if(t===0){text(titles[s],200,41,19,accent);card.forEach((v,i)=>text(v,200,66+i*21,14))}else text('Wracamy do gry…',200,52,18);
 if(pre<=3){const k=Math.ceil(pre),z=calm?1:1+.25*(pre-Math.floor(pre));disc(200,170,32,accent);text(String(k),200,170+13*z,Math.round(38*z),'#0c1626')}else text('Przygotuj się…',200,176,18,'#ffe7ad')}
 else if(intro>0&&!ending){pill(70,78,260,62,16,'#0e1731f2');text('Etap '+(phase+1)+' z 4',200,100,14,accent);text(game.name,200,127,23)}
 if(ending){box(0,0,400,220,'#050b1a99');pill(80,66,240,90,18,'#0f1c33f5');text(points>=100?'Perfekcyjnie!':'Koniec!',200,96,22,accent);text(Math.round(points)+'%  •  '+grade17(Math.round(points)),200,122,20);text('Najdłuższa seria: '+top,200,144,13,'#c5d3e6')}
}
// jeden równy krok gry, bez rysowania
function tick(){
 ticks++;t+=STEP;
 if(noteEnd&&t>noteEnd){info.textContent=tip;info.classList.remove('bad17');noteEnd=0}
 if(intro>0)intro-=STEP;
 else{game.step?.(STEP);if(s>=4){left-=STEP;if(left<=0||part>=24.99)nextStage()}}
 if(!ending&&(s<4&&t>=LIMIT||game.over?.()||(points>=100&&s!==2&&s<4&&t>=MIN-3.2))){drop();ending=1}
}
const total=()=>points>0?Math.max(1,Math.round(points)):0;
if(tape){
 let i=0;const enough=(LIMIT+2)/STEP;
 while(!ending&&ticks<enough){for(;i<tape.length&&tape[i][0]===ticks&&!ending;i++)act(tape[i][1],tape[i][2],tape[i][3]);if(!ending)tick()}
 return{p:total(),band,ticks,done:!!ending}
}
function run(now){
 if(closed||hidden)return;if(!stage.isConnected){stop();return}
 frame=requestAnimationFrame(run);
 const dt=Math.min(.1,last?Math.max(0,(now-last)/1000):0);last=now;
 if(pre>0){pre-=dt;const k=Math.ceil(pre);if(k<beat&&k<=3){beat=k;tone(true,k>0?440:880)}}
 else if(!ending){
 lag+=dt;while(lag>=STEP&&!ending){lag-=STEP;tick()}
 if(ending)ending=now
 }
 c.save();if(quake>t&&!calm)c.translate(sin(t*90)*3,0);
 c.drawImage(scenery,0,0,400,220);if(!calm)for(let i=0;i<16;i++)disc((i*37+5*t)%400,220-(i*47+t*9)%220,1+i%3,'#ffffff25');
 if(pre<=0||t>0)game.draw();
 if(s>=4&&t>0){pill(82,4,236,25,12,'#100c20dd');text('Etap '+(phase+1)+'/4 • '+Math.ceil(Math.max(0,left))+' s',148,21,13,accent);pill(218,11,90,11,5,'#ffffff26');pill(218,11,90*Math.min(1,part/25),11,5,'#5dffa3')}
 c.restore();
 floats=floats.filter(f=>t-f.at<1.1);floats.forEach((f,i)=>{const k=t-f.at,z=16;c.font='bold '+z+'px system-ui';const w=c.measureText(f.str).width/2,a=Math.max(w+8,Math.min(392-w,f.a)),b=f.b-(calm?0:k*22)-(floats.filter((o,j)=>j>i&&Math.abs(o.b-f.b)<14&&Math.abs(o.a-f.a)<90).length*19);c.globalAlpha=Math.min(1,(1.1-k)*3);c.lineWidth=4;c.strokeStyle='#061020';c.textAlign='center';c.strokeText(f.str,a,b);text(f.str,a,b,z,f.color);c.globalAlpha=1});
 if(until>t&&!calm)box(0,0,400,220,'#ff334526');
 overlay();
 const clock=(s<4?Math.ceil(Math.max(0,LIMIT-t)):Math.ceil(Math.max(0,left+Math.max(0,intro)+(3-Math.min(3,phase))*8)))+' s';
 const shown=Math.round(points),score=(combo>1?'Seria ×'+combo+(combo>2?' (+'+Math.round(boost()*100-100)+'%)':'')+'  ·  ':'')+shown+'%  ·  '+grade17(shown);
 if(timer.textContent!==clock)timer.textContent=clock;if(counter.textContent!==score){counter.textContent=score;meter.value=shown}
 if(ending&&now-ending>1000&&performance.now()-born>=MIN*1000){stop();finish(total(),band,log)}
}
window.addEventListener('keydown',onKey,true);window.addEventListener('keyup',onKeyUp,true);window.addEventListener('blur',letGo);document.addEventListener('visibilitychange',onHide);
try{stage.focus({preventScroll:true})}catch{}
frame=requestAnimationFrame(run);return stop
}
// Układ osady w każdym świecie, w polach od środka mapy: domy (kowal, Mira, gospoda), warsztat i stragan z miejscem klienta,
// budowla-znak, krąg rajdu, środek placu [x,y,promień x,promień y], latarnie i staw. Rząd y=0 to droga: nie stawiać tam ścian.
const TOWNS=[
 {npc:[[-4,-1],[0,-1],[4,-1]],work:[-6,2,-4,2],stall:[6,2,4,2],mark:[0,4],ring:[5,7],core:[0,0,6,3],lamps:[[-6,-1],[6,-1],[-3,2],[3,2]]},
 {npc:[[-5,-2],[-5,4],[5,-2]],work:[5,3,3,3],stall:[4,6,2,6],mark:[0,-2],ring:[-6,8],core:[0,1,6.6,5.4],lamps:[[-2,-2],[2,-2],[-2,4],[2,3]]},
 {npc:[[-6,-1],[-2,-2],[3,-2]],work:[-6,4,-4,5],stall:[6,3,4,3],mark:[7,-2],ring:[6,8],core:[0,2,6.4,4.6],pond:[0,4,2.7,1.4],lamps:[[-4,2],[4,1],[-3,6],[3,6]]},
 {npc:[[-4,-2],[5,-2],[5,3]],work:[-5,3,-3,3],stall:[1,4,1,5],mark:[8,6],ring:[-4,8],core:[1,1,6.2,3.6],lamps:[[-2,-2],[2,-2],[7,0],[-2,3]]},
 {npc:[[0,-2],[-5,4],[5,4]],work:[-5,-1,-3,-1],stall:[5,-1,3,-1],mark:[0,5],ring:[0,10],core:[0,1,6,4.6],lamps:[[-2,-1],[2,-1],[-2,3],[2,3]]},
 {npc:[[-4,-2],[-4,3],[4,-2]],work:[5,6,3,6],stall:[5,2,3,2],mark:[0,7],ring:[-6,8],core:[0,1.5,3.6,6],lamps:[[-2,-3],[2,-3],[-2,2],[2,2]]},
 {npc:[[-6,3],[-3,7],[3,7]],work:[6,2,4,2],stall:[-5,-2,-3,-2],mark:[4,-2],ring:[0,12],core:[0,2,5.4,5],lamps:[[-2,-2],[2,-1],[-4,4],[4,4]]},
 {npc:[[-6,-1],[4,-2],[-4,5]],work:[7,3,5,3],stall:[2,4,0,5],mark:[-1,-2],ring:[5,9],core:[0,1,5.6,3.4],lamps:[[-4,2],[1,-2],[4,2],[-1,3]]}];
// iPhone: podwójne dotknięcie i gest dwoma palcami nie powiększają strony, gdy otwarta jest mapa
if(matchMedia('(pointer:coarse)').matches){let last=0,lx=0,ly=0;const playing=()=>document.querySelector('.screen9')&&!document.body.classList.contains('reading9');
 document.addEventListener('gesturestart',e=>{if(playing())e.preventDefault()},{passive:false});
 document.addEventListener('dblclick',e=>{if(playing())e.preventDefault()},{passive:false});
 document.addEventListener('touchend',e=>{const t=e.changedTouches[0],n=e.timeStamp;if(!t)return;const twice=n-last<350&&Math.hypot(t.clientX-lx,t.clientY-ly)<40;last=n;lx=t.clientX;ly=t.clientY;
 // przyciski i pola działają dalej przy szybkim stukaniu; blokada dotyczy tła i mapy
 if(twice&&e.cancelable&&playing()&&!e.target.closest?.('button,a,input,select,textarea,label,summary,.wildmap'))e.preventDefault()},{passive:false})}
const seenBook=new Map(),mapZoom=[1,1];let workOpen=()=>{};function explore(story,a,k,gear,power,guest){
 endBattle();
 const view=el('div','','wildmap'),land=el('div','','terrain'),bar=el('div','','radar'),action=btn('Szukaj bossa',()=>{},'primary'),log=el('div','','log'),hp=el('progress');
 const cave=underworld===k;
 // M: nowy układ świata z pets-mapy.js (własny kształt, drogi i osada); bez niego zostaje kwadrat 61×61
 const M=cave?null:window.ZPM?.make(k)||null;
 const size=54,N=cave?27:M?M.N:61,H=cave?21:M?M.H:61,CX=cave?13:M?M.CX:30,CY=cave?11:M?M.CY:30,[GX,GY]=M?M.gate:cave?[13,5]:[30,24],key='zp23.'+(user?.id||'demo')+'.'+k+(window.ZPM?.has(k)?'.m':'')+'.'+Math.floor(Date.now()/86400000);
 const surfaceKey=key;let seed=underworld===k?813+(caveFloor-1)*131:123;for(const c of key)seed=(seed*31+c.charCodeAt(0))>>>0;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const [grass,leaf,shade,path]=['588f58 9bc747 236454 d9b470','28665e 4cb691 15354a 9f8976','d49150 91bd55 996044 ffda85','79b2cf edffff 4476aa cce9ef','633944 f87435 3a2337 d96a46','403760 9671c1 251e40 80719b','252d62 70e1ff 181741 7464bc','629044 d3e94d 245842 eac361'][k].split(' ').map(x=>'#'+x);
 const blocked=new Set(),spots=[],nests=[],id=(x,y)=>y*N+x,X=p=>p%N,Y=p=>Math.floor(p/N),dist=(p,q)=>Math.abs(X(p)-X(q))+Math.abs(Y(p)-Y(q));

 const villages=['Brzozowy Bród','Osada Świetlików','Oaza Bursztynu','Port Szronu','Kuźnie Ignis','Bastion Kruków','Stacja Lyra','Sady Avo'];
 const caverns=['Grota Korzeni','Pieczara Zarodników','Grobowiec Słońca','Kryształowa Szczelina','Serce Magmy','Krypty Straży','Tunel Meteorytów','Kolebka Pestki'];
 const region=cave?caverns[k]+(caveFloor>1?' · piętro '+caveFloor:''):villages[k],ore=['#84f1ac','#82f4ed','#ffcc57','#97eaff','#ff733c','#cb96ff','#84a4ff','#dcfb44'][k];
 const [ground,crown,shadow,road]=cave?['#293043',ore,'#151931','#474559']:[grass,leaf,shade,path];
 const roof=['#bc5038','#327675','#d78946','#4977ac','#822939','#59416e','#324f97','#66a042'][k];
 const TOWN=cave?null:M?M.town:TOWNS[k],inTown=(x,y)=>{const a=x-CX,b=y-CY;return !k?Math.abs(a)<=6&&b>=-3&&b<=2:(a/TOWN.core[2])**2+((b-TOWN.core[1])/TOWN.core[3])**2<=1||[...TOWN.npc,TOWN.work,TOWN.stall].some(([u,v])=>Math.abs(a-u)<=2&&b>=v-1&&b<=v+1)};
 const sites=cave?[[13,17,'Wyjście','exit'],[13,3,'Relikt','relic'],[5,5,'Ognisko','fire'],...(caveFloor<5?[[21,11,'Schody ↓','down']]:[]),...(caveFloor>1?[[5,11,'Schody ↑','up']]:[])]:[...TOWN.npc.map(([x,y],i)=>[CX+x,CY+y,['Kowal','Mira','Gospoda'][i],['smith','guide','inn'][i]]),[GX,GY,'Grota','gate']];
 const places=sites.map(([x,y,name,type])=>({x,y,p:id(x,y),name,type}));
 const base=cave?id(13,16):id(CX,CY);
 const tile=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>';
 const group=(x,y,art)=>'<g transform="translate('+x+' '+y+')">'+art+'</g>';
 const water=k===4?'#d44527':k===6?'#352977':k===3?'#4798b8':'#216c92',glint=k===4?'#ffcd56':k===6?'#bc9fff':'#82e8ff';
 const crystal='<path fill="'+ore+'" stroke="#152336" stroke-width="3" d="M-12 0l-9-24 8-7 8 12 4-28 9-9 5 31 11-2-9 27Z"/><path fill="#ffffff85" d="M-6-4L-1-45 7-51 1-13ZM8-7l6-14 6-2Z"/>';
 const stone='<path fill="'+shadow+'" stroke="#172134" stroke-width="3" d="M-25 0v-18h7v-11H8v6h12v10h6V0Z"/><path fill="#ffffff40" d="M-18-18v-9H7v6h10v5H-5v5h-13Z"/>';
 const pine='<path fill="'+shadow+'" stroke="#102838" stroke-width="3" d="M-25-10v-8l9-10h-5l12-20h-4L0-71 15-48H9l13 20h-5l9 18Z"/><path fill="'+crown+'" d="M-13-47L0-68 8-50 0-54-4-47ZM-18-28l13-18L9-32 0-35-5-29ZM-22-15l11-11 11 6 8-5 11 10-19-3-7 5Z"/>';
 const oak='<path fill="'+shadow+'" stroke="#142b30" stroke-width="3" d="M-29-20v-24h8v-12h11v-9h22v8h10v12h7v24H18v8h-36v-7Z"/><path fill="'+crown+'" d="M-26-26v-16h8v-12h10v-8h18v8h10v14h-9v7H-3v-6h-8v13Z"/><path fill="#fff5" d="M-13-49h9v-8h10v5H0v7h-13Z"/>';
 const palm='<path fill="'+crown+'" stroke="'+shadow+'" stroke-width="3" d="M0-38Q-20-45-28-28Q-30-53-5-50Q-15-65-33-58Q-13-80 2-54Q18-78 32-59Q14-62 7-49Q32-54 30-28Q18-44 0-38"/>';
 const tree=tile(-5,-44,11,45,'#573933')+tile(-4,-38,4,36,'#986342')+(k===2?palm:k===3||k===5?pine:oak)+(k===7?tile(-15,-36,8,10,'#fadb5e')+tile(6,-29,7,9,'#fdac46'):'');
 const pillar='<path fill="#8d8a96" stroke="#1c2030" stroke-width="3" d="M-15 0v-8h4v-44h-5v-8h32v8h-5v44h4v8Z"/><path fill="#ffffff38" d="M-11-52h6v44h-6Z"/><path fill="'+crown+'" d="M-16-60h10v5h-10ZM6-31h9v7H6Z"/>';
  const cells=[],signs3=[];let zoneOf=()=>'';
 let svg='<svg width="'+N*54+'" height="'+H*54+'" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges"><defs><g id="tr10">'+tree+'</g><g id="cr10">'+crystal+'</g><g id="st10">'+stone+'</g><g id="pl10">'+pillar+'</g><radialGradient id="fire10"><stop stop-color="#ffdc75" stop-opacity=".55"/><stop offset="1" stop-color="#ffac29" stop-opacity="0"/></radialGradient></defs>'+tile(0,0,N*54,H*54,ground);
 let props='';
 if(cave){
 for(let y=0;y<H;y++)for(let x=0;x<N;x++){
 const p=id(x,y),u=x*54,v=y*54,edge=!x||!y||x===26||y===20;
 const plaza=!cave&&x>=7&&x<=19&&y>=8&&y<=13;
 const lane=[5,11,17].includes(y)||[5,13,21].includes(x);
 const river=x===6||x===20;
 const wall=(!cave&&y===9&&[9,13,17].some(n=>Math.abs(n-x)<=1))||(x===13&&y===(cave?2:4));
 const solid=edge||wall||(river&&![5,11,17].includes(y))||(!river&&!lane&&!plaza&&!(x===12&&y<=3)&&x%2===0&&rand()<(cave?.84:.68));
 cells[p]=edge?'e':wall?'h':river?(solid?'r':'b'):lane?'l':'g';
 if(solid)blocked.add(p);
 else if(x%2&&y%2&&!plaza&&dist(base,p)>2&&places.every(s=>dist(s.p,p)>2))spots.push(p);
 if(lane||plaza){
 svg+=tile(u,v,54,54,road);
 for(let r=0;r<3;r++)for(let b=0;b<2;b++)svg+=tile(u+2+25*b+r%2*4,v+2+17*r,22,14,rand()<.5?'#ffffff10':'#39232710');
 }else{
 svg+=tile(u,v,54,54,rand()>.5?'#00000006':'#ffffff05');
 for(let n=0;n<4;n++){let px=u+Math.floor(rand()*43),py=v+Math.floor(rand()*43);svg+=tile(px,py,7,3,'#08112626')+tile(px+4,py-4,3,4,'#ffffff25')}
 if(!solid&&rand()<.27)svg+=tile(u+18,v+24,12,4,ore)+tile(u+22,v+20,4,12,ore)+tile(u+22,v+24,4,4,'#fff1c8');
 }
 if(river){
 svg+=tile(u,v,54,54,water)+tile(u,v,5,54,'#131d3344')+tile(u+48,v,5,54,'#131d3344')+'<path stroke="'+glint+'" stroke-width="3" d="M'+(u+8)+' '+(v+15)+'h22m-8 22h22"><animate attributeName="stroke-dasharray" values="4 6;14 3;4 6" dur="3s" repeatCount="indefinite"/></path>';
 if(!solid){for(let n=0;n<6;n++)svg+=tile(u-5+11*n,v+3,10,48,n%2?'#a3633e':'#bf8852');for(let dy of [3,45])svg+=tile(u-7,v+dy,68,6,'#513335')+tile(u-7,v+dy,68,2,'#e3b46b')}
 }else if(solid&&!wall){
 const kind=cave||k===6||k===4?(rand()<.35?'cr':'st'):rand()<.78?'tr':'st';cells[p]=kind==='cr'?'x':'s';
 props+='<ellipse cx="'+(u+26)+'" cy="'+(v+44)+'" rx="26" ry="10" fill="#12152242"/><use href="#'+kind+'10" x="'+(u+27)+'" y="'+(v+46)+'"/>';
 }
 }
 }else{
 // ===== powierzchnia 45×45: drogi, kręte rzeki, jezioro i cztery strefy =====
 const rs=(()=>{let q=9871+k*7919;return()=>((q=Math.imul(q,1664525)+1013904223>>>0)/4294967296)})();
 const roadsY=[13,CY,47],roadsX=[13,CX,47],riverAt=[20,41].map((b,j)=>y=>b+Math.round(Math.sin(y/4.5+k*1.7+j*2)*1.2));
 const linked=new Set(M?[base]:[]);if(M)for(const p of linked)for(const d of [1,-1,N,-N])if(!'vehHrwc#'.includes(M.cells[p+d]))linked.add(p+d);
 const quad=(x,y)=>(x<CX?0:1)+(y<CY?0:2),zones=['las','ruiny','laka','jezioro'],zone=q=>zones[(q+k)%4];
 const lq=[0,1,2,3].find(q=>zone(q)==='jezioro'),lc=[[8.5,7],[52.5,7],[8.5,53],[52.5,53]][lq];
 zoneOf=M?M.zone:(x,y)=>zone(quad(x,y));
 const inLake=(x,y,m=1)=>!M&&((x-lc[0])/(5.2*m))**2+((y-lc[1])/(3.8*m))**2<=1;
 const dens={las:.74,ruiny:.4,laka:.2,jezioro:.42},bloom=['#ff8fb1','#ffe066','#8fd3ff','#ffffff','#c99bff'];
 for(let y=0;y<H;y++)for(let x=0;x<N;x++){
 const p=id(x,y),u=x*54,v=y*54,sq=M?M.cells[p]:'',edge=M?sq==='e'||sq==='v':!x||!y||x===N-1||y===H-1;
 const plaza=M?sq==='p':inTown(x,y),pond=!M&&!!TOWN.pond&&((x-CX-TOWN.pond[0])/TOWN.pond[2])**2+((y-CY-TOWN.pond[1])/TOWN.pond[3])**2<=1;
 const lane=M?sq==='l':roadsY.includes(y)||roadsX.includes(x);
 const river=M?sq==='r'||sq==='b':riverAt.some(f=>x>=Math.min(f(y),f(Math.max(0,y-1)))&&x<=Math.max(f(y),f(Math.max(0,y-1))));
 const lake=M?sq==='w':pond||(!plaza&&!lane&&!river&&inLake(x,y));
 const wall=M?sq==='H'||sq==='h':TOWN.npc.some(([a,b])=>y===CY+b-1&&Math.abs(CX+a-x)<=1)||(x===GX&&y===GY-1);
 const zn=zoneOf(x,y);
 const col=M?sq==='c':zn==='ruiny'&&!lane&&!plaza&&!river&&!edge&&x%4===2&&y%4===2&&rs()<.6;
 const solid=M?'vehHrwc#'.includes(sq):edge||wall||lake||col||(river&&!roadsY.includes(y))||(!river&&!lane&&!plaza&&x%2===0&&rand()<dens[zn]);
 cells[p]=M&&edge?sq:edge?'e':wall?(M?sq:y===GY-1?'h':'H'):river?(solid?'r':'b'):lake?'w':col?'c':plaza?'p':lane?'l':'g';
 if(solid)blocked.add(p);
 else if(x%2&&y%2&&!plaza&&(!M||linked.has(p))&&dist(base,p)>4&&places.every(s=>dist(s.p,p)>2))spots.push(p);
 if((lane||plaza)&&!pond){
 svg+=tile(u,v,54,54,road);
 for(let r=0;r<2;r++)svg+=tile(u+3+r*25,v+6+r*22,22,14,rand()<.5?'#ffffff10':'#39232710');
 if(!M&&lane&&roadsX.includes(x)&&roadsY.includes(y)&&!plaza)signs3.push([u+44,v+20]),svg+=group(u+44,v+14,tile(-2,-2,4,22,'#5b3b2c')+tile(-12,-4,24,9,'#c08a52')+tile(-12,-4,24,2,'#ffe2a0'));
 }else if(lake){
 svg+=tile(u,v,54,54,water)+(rs()<.5?tile(u+10,v+20,18,3,glint+'88'):'')+(rs()<.12?'<ellipse cx="'+(u+30)+'" cy="'+(v+30)+'" rx="9" ry="6" fill="#4fae5a"/>':'');
 }else{
 svg+=tile(u,v,54,54,zn==='ruiny'&&rs()<.35?'#8d8a9622':rand()>.5?'#00000006':'#ffffff05');
 if(!lane&&!plaza&&!river&&inLake(x,y,1.32))svg+=tile(u,v,54,54,'#e8cf8a55')+tile(u+8+Math.floor(rs()*30),v+10+Math.floor(rs()*30),6,4,'#fff3c855');
 for(let n=0;n<2;n++){let px=u+Math.floor(rand()*43),py=v+Math.floor(rand()*43);svg+=tile(px,py,7,3,'#08112626')+tile(px+4,py-4,3,4,'#ffffff25')}
 if(!solid){
 if(zn==='laka'&&rs()<.38){const c=bloom[Math.floor(rs()*bloom.length)];svg+=tile(u+14,v+30,3,9,'#3d7a3a')+tile(u+11,v+26,9,6,c)+tile(u+33,v+18,3,9,'#3d7a3a')+tile(u+30,v+14,9,6,bloom[(bloom.indexOf(c)+2)%5])}
 else if(zn==='las'&&rs()<.07)svg+=tile(u+22,v+30,5,10,'#efe6d2')+tile(u+16,v+24,17,8,'#d8452f')+tile(u+20,v+25,4,3,'#fff');
 else if(zn==='ruiny'&&rs()<.18)svg+=tile(u+8,v+30,16,10,'#77748a')+tile(u+28,v+12,12,8,'#8d8a96');
 else if(rand()<.12)svg+=tile(u+18,v+24,12,4,ore)+tile(u+22,v+20,4,12,ore)+tile(u+22,v+24,4,4,'#fff1c8');
 }
 }
 if(river){
 svg+=tile(u,v,54,54,water)+tile(u,v,5,54,'#131d3344')+tile(u+48,v,5,54,'#131d3344')+'<path stroke="'+glint+'" stroke-width="3" d="M'+(u+8)+' '+(v+15)+'h22m-8 22h22"/>';
 if(!solid){for(let n=0;n<6;n++)svg+=tile(u-5+11*n,v+3,10,48,n%2?'#a3633e':'#bf8852');for(let dy of [3,45])svg+=tile(u-7,v+dy,68,6,'#513335')+tile(u-7,v+dy,68,2,'#e3b46b')}
 }else if(col){
 props+='<ellipse cx="'+(u+26)+'" cy="'+(v+46)+'" rx="20" ry="8" fill="#12152242"/><use href="#pl10" x="'+(u+27)+'" y="'+(v+48)+'"/>';
 }else if(solid&&!wall&&!lake&&!edge){
 const kind=k===6||k===4?(rand()<.35?'cr':'st'):zn==='ruiny'?(rand()<.55?'st':'tr'):rand()<.85?'tr':'st';cells[p]=kind==='tr'?'t':kind==='cr'?'x':'s';
 props+='<ellipse cx="'+(u+26)+'" cy="'+(v+44)+'" rx="26" ry="10" fill="#12152242"/><use href="#'+kind+'10" x="'+(u+27)+'" y="'+(v+46)+'"/>';
 }else if(edge){svg+=tile(u,v,54,54,shadow)}
 }
 }
 svg+=props;
if(!cave){
 const blade=tile(-4,-61,8,66,'#553c32')+tile(-10,-65,20,26,'#ffecb9');
 const landmarks=[
 tile(-24,-62,48,62,'#f5d69c')+'<path d="M-34-60L0-95 34-60Z" fill="#ad4537"/>'+tile(-10,-23,20,23,'#613a2d')+group(0,-51,'<g><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="14s" repeatCount="indefinite"/>'+[0,90,180,270].map(a=>'<g transform="rotate('+a+')">'+blade+'</g>').join('')+'</g>'),
 tile(-12,-47,24,47,'#d7c8ac')+'<path fill="#9d54bd" d="M-46-37Q0-138 46-37Z"/>'+tile(-12,-66,10,10,ore)+tile(12,-54,8,8,ore),
 Array.from({length:9},(_,i)=>tile(-54+i*6,-8-i*8,108-i*12,8,i%2?'#f8cb74':'#cb8e43')).join('')+tile(-9,-25,18,25,'#4e3027'),
 group(-19,0,crystal)+group(18,0,crystal)+'<g transform="scale(1.7)">'+crystal+'</g>',
 '<path fill="#2d263c" d="M-57 0L-15-76H15L57 0Z"/><path fill="#ff643e" d="M-18-76H17L32-37 12-51 8-24-4-62-23-50Z"/>',
 tile(-27,-72,54,72,'#151931')+[-27,-5,17].map(x=>tile(x,-85,11,15,'#151931')).join('')+tile(-5,-52,10,22,ore),
 '<circle cy="-44" r="37" fill="#9552c1"/><ellipse cy="-44" rx="60" ry="12" stroke="'+ore+'" stroke-width="7" fill="none" transform="rotate(-24 0 -44)"/>',
 '<path fill="#96cc37" stroke="#275430" stroke-width="7" d="M-30-15Q-45-38-11-83Q8-105 29-46Q51 2 0 0Z"/><circle cy="-29" r="19" fill="#a45728"/>'
 ];
 const [mx,my]=TOWN.mark,mp=id(CX+mx,CY+my);svg+=group((CX+mx)*54+27,(CY+my)*54+66,landmarks[k]);
 blocked.add(mp);if('tsx'.includes(cells[mp]))cells[mp]='g';const index=spots.indexOf(mp);if(index>=0)spots.splice(index,1)
}
function lodge(n){
 let art=tile(-76,-8,152,16,'#111a3055')+tile(-68,-67,136,68,'#482b2c')+tile(-62,-60,124,53,'#e7b87a')+tile(-16,-42,32,42,'#543337')+tile(-11,-37,22,37,'#82513b')+tile(4,-20,5,5,'#ffec93');
 for(const x of [-55,25])art+=tile(x,-41,30,26,'#593637')+tile(x+4,-37,22,18,'#ffde81')+tile(x+13,-38,4,22,'#895132')+tile(x+2,-30,26,3,'#905435');
 art+=tile(34,-114,21,52,'#51424a')+tile(30,-117,29,8,'#97655b');
 for(let i=0;i<6;i++){let w=41+i*7,y=-103+i*9;art+=tile(-w,y,w*2,13,'#392734')+tile(-w+3,y,w*2-6,9,roof)+tile(-w+3,y,w*2-6,3,'#fff3');for(let x=6-w;x<w-5;x+=16)art+=tile(x,y+3,2,6,'#22142a44')}
 art+=tile(-19,-77,38,33,'#472e30')+tile(-16,-74,32,27,'#916043')+'<text x="0" y="-53" font-size="21" fill="#ffe489" text-anchor="middle">'+['⚒','✦','☾'][n]+'</text>';
 if(!n)for(let i=0;i<3;i++)art+='<circle cx="44" cy="-119" r="8" fill="#eee7d0"><animate attributeName="cy" values="-119;-161" dur="3s" begin="-'+i+'s" repeatCount="indefinite"/><animate attributeName="opacity" values=".65;0" dur="3s" begin="-'+i+'s" repeatCount="indefinite"/></circle>';
 return art
}
if(!cave)TOWN.npc.forEach(([x,y],i)=>svg+=group((CX+x)*54+27,(CY+y)*54-2,lodge(i)));
const arch='<path fill="#495061" stroke="#1b2533" stroke-width="5" d="M-65 0v-32h10v-20h16v-14h20v-12h38v12h19v12h14v22h12V0Z"/><path fill="#111526" d="M-32 0v-31l15-18h34l15 18V0Z"/>'+tile(-18,-69,36,9,ore)+tile(-52,-37,10,26,ore)+tile(42,-37,10,26,ore);
if(M){signs3.push(...M.signs);M.homes.forEach(([x,y],i)=>svg+=group((CX+x)*54+27,(CY+y)*54-2,lodge(i%3)))}
svg+=group(GX*54+27,cave?929:GY*54-1,arch);
if(cave)svg+=group(729,157,crystal);
for(const [x,y] of cave?[[7,10],[7,12],[19,10],[19,12]]:TOWN.lamps.map(([a,b])=>[CX+a,CY+b])){
 svg+=group(x*54+27,y*54+30,tile(-3,-34,6,36,'#653e32')+tile(-9,-47,18,18,'#482934')+tile(-6,-44,12,12,'#ffda67')+'<circle cy="-38" r="47" fill="url(#fire10)"/>')
}
function face(i){
 const tint=['#bd5636','#428b83','#8d59b5'][i];
 return '<svg viewBox="0 0 52 60" shape-rendering="crispEdges"><ellipse cx="26" cy="55" rx="20" ry="4" fill="#17172366"/>'+tile(13,40,11,15,'#272233')+tile(28,40,11,15,'#272233')+tile(8,25,36,21,'#221f34')+tile(11,26,30,16,tint)+tile(17,30,17,14,'#713e30')+tile(11,5,30,24,'#252137')+tile(14,10,24,16,'#ffc384')+tile(17,15,4,5,'#251b34')+tile(30,15,4,5,'#251b34')+tile(8,5,36,7,tint)+tile(14,0,24,6,tint)+(i===0?tile(15,22,22,10,'#923e25')+tile(43,19,4,24,'#512632')+tile(38,17,15,10,'#445069'):tile(11,2,11,4,'#ffd57b'))+'</svg>'
}
if(!cave){
 const reach=new Set([base]);for(const p of reach)for(const d of [1,-1,N,-N])if(!blocked.has(p+d))reach.add(p+d);
 const beaches=[[9,12],[52,12],[9,48],[52,48]];
 const locate=type=>[0,1,2,3].find(q=>['las','ruiny','laka','jezioro'][(q+k)%4]===type);
 const point=type=>{if(M)return M.jobs[type];const q=locate(type);return [q%2?46:15,q<2?17:44]};
 [M?M.jobs.jezioro:beaches[locate('jezioro')],point('ruiny'),point('las'),point('laka'),[CX+TOWN.work[2],CY+TOWN.work[3]],[CX+TOWN.stall[2],CY+TOWN.stall[3]]].forEach(([x,y],skill)=>{
 const dest=id(x,y),p=[...reach].filter(n=>places.every(s=>dist(s.p,n)>2)&&dist(base,n)>2).sort((a,b)=>dist(a,dest)-dist(b,dest))[0];
 if(p==null)return;
 places.push({x:X(p),y:Y(p),p,skill,type:'work',name:['🎣 Łowisko','⛏ Żyła','🪓 Wyrąb','🌿 Zioła','⚒ Warsztat','⚖ Kupiec'][skill]});
 for(let i=spots.length-1;i>=0;i--)if(dist(spots[i],p)<=1)spots.splice(i,1)
 });
 // postacie z misjami: każda w swojej strefie mapy
 const claim=(dest,gap)=>[...reach].filter(n=>X(n)%2&&X(n)>2&&Y(n)>2&&X(n)<N-3&&Y(n)<H-3&&places.every(s=>dist(s.p,n)>gap)&&nests.every(g=>dist(g,n)>gap+3)&&dist(base,n)>8).sort((a,b)=>dist(a,dest)-dist(b,dest))[0];
 const clear=(p,d)=>{for(let i=spots.length-1;i>=0;i--)if(dist(spots[i],p)<=d)spots.splice(i,1)};
 (window.ZPF?.npcs?.[k]||[]).forEach((o,n)=>{const q=locate(o.strefa),p=claim(M?id(...M.people[o.strefa]):id(q%2?51:9,q<2?21:39),3);if(p==null)return;places.push({x:X(p),y:Y(p),p,type:'npc',n,name:o.name});clear(p,2)});
 // gniazda: trzy na świat, na obrzeżach, każde z czterema strażnikami
 (M?M.nests:[[25,7],[54,35],[28,54]]).forEach(([x,y],j)=>{if(!M&&k%2)x=N-1-x;const p=claim(id(x,y),4);if(p!=null){nests[j]=p;clear(p,1)}})
}
// nowa grafika 2,5D (pets-3d.js); bez tego pliku zostaje mapa z kafli
 const with3=!!(window.ZP3&&window.Phaser&&(cave?window.ZP3.caves:window.ZP3.worlds.includes(k)));
 // warsztat i stragan stoją przy swoich punktach, po zewnętrznej stronie placu
 const stalls3=with3&&!cave?['work','stall'].map(name=>{const x=CX+TOWN[name][0],y=CY+TOWN[name][1];for(const d of [-1,0,1]){const p=id(x+d,y);blocked.add(p);cells[p]='H'}for(const b of [1,2])for(let d=-2;d<=2;d++){const p=id(x+d,y+b);if('tsx'.includes(cells[p])){blocked.delete(p);cells[p]='g'}}return{name,x:x*54+27,y:y*54+44}}):[];
 // przed domami i przed budowlą-znakiem też nic nie rośnie
 if(with3&&!cave&&(k||M))for(const [x,y] of [...TOWN.npc,[TOWN.mark[0],TOWN.mark[1]+1]])for(let b=0;b<=2;b++)for(let d=-2;d<=2;d++){const p=id(CX+x+d,CY+y+b);if('tsx'.includes(cells[p])){blocked.delete(p);cells[p]='g'}}
 // krąg bossa rajdu: osobne miejsce na południowy wschód od placu, ze ścieżką
 const ring3=with3&&!cave?[CX+TOWN.ring[0],CY+TOWN.ring[1]]:null;
 if(ring3){const [rx,ry]=ring3,open=(x,y,c)=>{const p=id(x,y);if(c||'tsxc'.includes(cells[p])){blocked.delete(p);cells[p]=c||'g'}};
 for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++)if(a*a+b*b<6)open(rx+a,ry+b,'a');if(!M){const lx=!k?rx-2:rx+(rx<CX?2:rx>CX?-2:0);for(let y=CY+3;y<ry-1;y++)if(!k||'gtsxc'.includes(cells[id(lx,y)]))open(lx,y,'l')}for(const b of [3,4])for(let a=-2;a<=2;a++)open(rx+a,ry+b);
 for(let i=spots.length-1;i>=0;i--)if(dist(spots[i],id(rx,ry))<=4)spots.splice(i,1)}
 // Wieża bez końca stoi na Zielonej polanie, z wolnym miejscem przed drzwiami
 let tower3=null;
 if(with3&&!cave&&!k){const dest=M?id(...M.tower):id(CX-9,CY-6),free=(x,y)=>'gtsx'.includes(cells[id(x,y)]||'?');
 const near=new Set([base]);for(const p of near)for(const d of [1,-1,N,-N])if(!blocked.has(p+d))near.add(p+d);
 const p=[...near].filter(n=>{const x=X(n),y=Y(n);if(x<6||y<8||x>N-7||y>H-6||blocked.has(n)||dist(base,n)<7||places.some(s=>dist(s.p,n)<6)||nests.some(g=>dist(g,n)<7))return false;for(let b=-2;b<=1;b++)for(let a=-2;a<=2;a++)if(!free(x+a,y+b))return false;return true}).sort((a,b)=>dist(a,dest)-dist(b,dest))[0];
 if(p!=null){const x=X(p),y=Y(p);for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++){const q=id(x+a,y+b);if('tsx'.includes(cells[q])){blocked.delete(q);cells[q]='g'}}
 for(let a=-1;a<=1;a++){const q=id(x+a,y-1);blocked.add(q);cells[q]='H'}
 tower3={name:'tower',x:x*54+27,y:(y-1)*54+46};places.push({x,y,p,type:'tower',name:'Wieża bez końca'});for(let i=spots.length-1;i>=0;i--)if(dist(spots[i],p)<=3)spots.splice(i,1)}}
 // przed postaciami i miejscami pracy nie rosną drzewa, żeby ich nie zasłaniać
 if(with3&&!cave)for(const o of places)if(o.type==='npc'||o.type==='work')for(let b=1;b<=2;b++)for(let d=-1;d<=1;d++){const p=id(o.x+d,o.y+b);if(cells[p]&&'tsx'.includes(cells[p])){blocked.delete(p);cells[p]='g'}}
 const D3=with3?window.ZP3.build(cave?{N,H,cells,theme:8+k,seed:9001+k*37+caveFloor*131,zones:[],lanterns:[7,19].flatMap(x=>[10,12].map(y=>[x*54+27,y*54+30])),exit:[13*54+27,17*54+30],relic:[13*54+27,157]}
 :{N,H,cells,theme:k,seed:7001+k*37,zones:Array.from({length:N*H},(_,p)=>zoneOf(X(p),Y(p))),
 houses:[...TOWN.npc.map(([x,y],i)=>[x,y,i]),...(M?.homes||[])].map(([x,y,v])=>({v,x:(CX+x)*54+27,y:(CY+y)*54-2})),stalls:tower3?[...stalls3,tower3]:stalls3,arena:[ring3[0]*54+27,ring3[1]*54+27,134,112],props:[['pillar',0,ring3[0]*54-88,ring3[1]*54-70],['pillar',1,ring3[0]*54+142,ring3[1]*54-70]],lanterns:[...TOWN.lamps.map(([x,y])=>[(CX+x)*54+27,(CY+y)*54+30]),[ring3[0]*54-104,ring3[1]*54+116],[ring3[0]*54+158,ring3[1]*54+116]],
 signs:signs3,gate:[GX*54+27,GY*54-1],mill:[(CX+TOWN.mark[0])*54+27,(CY+TOWN.mark[1])*54+66,id(CX+TOWN.mark[0],CY+TOWN.mark[1])]}):null;
if(D3)view.classList.add('d3');
const mapSvg=svg+'</svg>';land.style.width=N*size+'px';land.style.height=H*size+'px';
 const stage=el('div','','pstage14');view.append(stage,land);
 // na telefonie mapa jest pomniejszona w CSS (dalsza kamera); cz to skala między ekranem a mapą
 const cz=()=>{const w=view.offsetWidth;return w&&view.getBoundingClientRect().width/w||1};
 const PH={game:null,cam:null,cur:null,from:[0,0],to:[0,0],t0:0,url:null,idle:0,scene:null,dpr:1};
 const CALM=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const SPR=new Map(),texWait=new Map();let sprObs=null;
 // ---- mapa w kawałkach: niska rozdzielczość od razu, ostre kafle 512 px ładowane wokół kamery ----
 const CH=512,CHK=new Map();let chBusy=0,chLast='',chAt=0;
 function svgTex(txt,key,pw,ph){return new Promise((ok,bad)=>{const img=new Image(),url=URL.createObjectURL(new Blob([txt],{type:'image/svg+xml'}));img.onload=()=>{try{const cv=document.createElement('canvas');cv.width=pw;cv.height=ph;cv.getContext('2d').drawImage(img,0,0,pw,ph);if(!PH.scene.textures.exists(key))PH.scene.textures.addImage(key,cv);ok()}catch(e){bad(e)}URL.revokeObjectURL(url)};img.onerror=e=>{URL.revokeObjectURL(url);bad(e)};img.src=url})}
 let MIDX=null;
 function mapIndex(){if(MIDX)return MIDX;const d=mapSvg.indexOf('</defs>'),head=mapSvg.slice(0,d+7),body=mapSvg.slice(d+7,mapSvg.lastIndexOf('</svg>')),W=N*size,T=H*size,cols=Math.ceil(W/CH),rows=Math.ceil(T/CH);
 const bins=Array.from({length:cols*rows},()=>[]),num=(t,a)=>{const m=new RegExp('\\s'+a+'="(-?[\\d.]+)"').exec(t);return m?+m[1]:null};
 let i=0;const n=body.length;
 while(i<n){const st=body.indexOf('<',i);if(st<0)break;let depth=0,j=st,ok=true;do{const lt=body.indexOf('<',j),gt=body.indexOf('>',lt);if(lt<0||gt<0){ok=false;break}if(body[lt+1]==='/')depth--;else if(body[gt-1]!=='/')depth++;j=gt+1}while(depth>0);if(!ok)break;
 const el=body.slice(st,j);i=j;const open=el.slice(0,el.indexOf('>')+1),tag=(/^<(\w+)/.exec(open)||[])[1];let x0=0,y0=0,x1=W,y1=T;
 const tm=/transform="translate\((-?[\d.]+)[ ,]+(-?[\d.]+)\)"/.exec(open),ox=tm?+tm[1]:0,oy=tm?+tm[2]:0,M=70;
 if(tag==='rect'){const x=num(open,'x')||0,y=num(open,'y')||0,w=num(open,'width')||0,h=num(open,'height')||0;x0=x;y0=y;x1=x+w;y1=y+h}
 else if(tag==='use'&&!/transform=/.test(open)){const x=num(open,'x')||0,y=num(open,'y')||0;x0=x-M;y0=y-M;x1=x+120+M;y1=y+120+M}
 else if(tag==='ellipse'||tag==='circle'){const cx=num(open,'cx')||0,cy=num(open,'cy')||0,rx=num(open,'rx')??num(open,'r')??0,ry=num(open,'ry')??num(open,'r')??0;x0=cx-rx;y0=cy-ry;x1=cx+rx;y1=cy+ry}
 else if(tag==='text'){const x=num(open,'x')||0,y=num(open,'y')||0;x0=x-200;y0=y-60;x1=x+200;y1=y+30}
 if(tm&&tag!=='rect'&&tag!=='ellipse'&&tag!=='circle'){x0=0;y0=0;x1=W;y1=T}
 if(tag==='rect'&&tm){x0+=ox;x1+=ox;y0+=oy;y1+=oy}
 const c0=Math.max(0,Math.floor((x0-2)/CH)),c1=Math.min(cols-1,Math.floor((x1+2)/CH)),r0=Math.max(0,Math.floor((y0-2)/CH)),r1=Math.min(rows-1,Math.floor((y1+2)/CH));
 for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++)bins[r*cols+c].push(el)}
 if(i<n)return MIDX={fail:true};return MIDX={head,bins,cols}}
 function chunkSvg(cx,cy,pw,ph,vb){const m=mapIndex();if(m.fail)return sized(pw,ph,vb);return m.head.replace(/^<svg width="[\d.]+" height="[\d.]+"/,'<svg width="'+pw+'" height="'+ph+'" viewBox="'+vb+'"')+m.bins[cy*m.cols+cx].join('')+'</svg>'}
 const sized=(pw,ph,vb)=>mapSvg.replace(/^<svg width="[\d.]+" height="[\d.]+"/,'<svg width="'+pw+'" height="'+ph+'"'+(vb?' viewBox="'+vb+'"':' viewBox="0 0 '+N*size+' '+H*size+'"'));
 function chunks(force){if(!PH.scene||!PH.cur||dead)return;const t=performance.now(),W=N*size,T=H*size,vw=VW0||view.clientWidth,vh=VH0||view.clientHeight,l=-PH.cur[0],tp=-PH.cur[1];
 const k=Math.floor(l/(CH/4))+','+Math.floor(tp/(CH/4))+','+vw+','+vh;if(!force&&k===chLast&&t-chAt<400)return;chLast=k;chAt=t;
 const M=CH*.4,x0=Math.max(0,Math.floor((l-M)/CH)),x1=Math.min(Math.ceil(W/CH)-1,Math.floor((l+vw+M)/CH)),y0=Math.max(0,Math.floor((tp-M)/CH)),y1=Math.min(Math.ceil(T/CH)-1,Math.floor((tp+vh+M)/CH));
 for(const [key,c] of CHK)if(c.cx<x0-1||c.cx>x1+1||c.cy<y0-1||c.cy>y1+1){if(c.img){c.img.destroy();PH.scene.textures.remove(key)}c.gone=true;CHK.delete(key)}
 const want=[];for(let cy=y0;cy<=y1;cy++)for(let cx=x0;cx<=x1;cx++){const key='ch'+PH.tag+'_'+cx+'_'+cy;if(!CHK.has(key))want.push([Math.hypot((cx+.5)*CH-(l+vw/2),(cy+.5)*CH-(tp+vh/2)),cx,cy,key])}
 want.sort((a,b)=>a[0]-b[0]);
 for(const [,cx,cy,key] of want){if(chBusy>=2)break;const c={cx,cy,img:null,gone:false};CHK.set(key,c);chBusy++;
 const x=cx*CH,y=cy*CH,w=Math.min(CH,W-x),h=Math.min(CH,T-y),r=PH.ras,pw=Math.ceil((w+2)*r),ph=Math.ceil((h+2)*r);
 (D3?D3.paint(x-1,y-1,w+2,h+2,pw,ph).then(cv=>{if(!dead&&!c.gone&&!PH.scene.textures.exists(key))PH.scene.textures.addImage(key,cv)}):svgTex(chunkSvg(cx,cy,pw,ph,(x-1)+' '+(y-1)+' '+(w+2)+' '+(h+2)),key,pw,ph)).then(()=>{if(c.gone||dead){try{PH.scene?.textures.remove(key)}catch{}return}c.img=PH.scene.add.image(x-1,y-1,key).setOrigin(0).setDisplaySize(w+2,h+2).setDepth(-1e6+1);wake()}).catch(()=>{CHK.delete(key)}).finally(()=>{chBusy--;if(!dead)chunks(true)})}}
 let VW0=0,VH0=0;
 if(window.Phaser){try{
 // mapy nie ma jeszcze na stronie, więc jej skalę na telefonie (0.66 w pets-ui.css) podajemy tu wprost
 const zoom0=view.isConnected?cz():matchMedia('(max-width:760px),(max-height:520px)').matches?.66:1,dpr=Math.min(zoom0<1?2.3:2,window.devicePixelRatio||1)*zoom0,W=N*size,Hh=H*size,low=Math.min(.5,(M?2400:4096)/Math.max(W,Hh));PH.dpr=dpr;PH.ras=Math.min(dpr,2);PH.idx=()=>{const m=mapIndex();return m.fail?'fail':m.bins.map(b=>b.join('').length)};PH.tag=Date.now().toString(36);
 land.classList.add('phaser14');VW0=view.clientWidth||360;VH0=view.clientHeight||640;
 PH.game=new Phaser.Game({type:(/[?&]render=canvas/.test(location.search)?Phaser.CANVAS:Phaser.AUTO),parent:stage,transparent:true,antialias:true,powerPreference:matchMedia('(pointer:coarse)').matches?'default':'high-performance',banner:false,audio:{noAudio:true},
 scale:{mode:Phaser.Scale.NONE,width:Math.max(1,Math.round(VW0*dpr)),height:Math.max(1,Math.round(VH0*dpr)),zoom:1/dpr},
 scene:{create(){const sc=this;PH.scene=sc;const vw0=view.clientWidth,vh0=view.clientHeight;if(vw0&&vh0&&(vw0!==sc.scale.width/dpr||vh0!==sc.scale.height/dpr)){VW0=vw0;VH0=vh0;sc.scale.resize(Math.round(vw0*dpr),Math.round(vh0*dpr));sc.scale.setZoom(1/dpr)}PH.cam=sc.cameras.main;PH.cam.setOrigin(0,0);PH.cam.setZoom(dpr);if(PH.cur)PH.cam.setScroll(-PH.cur[0],-PH.cur[1]);window.__zpPH=PH;
 const key='zpmap'+PH.tag,pw=Math.round(W*low),ph=Math.round(Hh*low);
 (D3?D3.paint(0,0,W,Hh,pw,ph,.11).then(cv=>{if(!dead)sc.textures.addImage(key,cv)}):svgTex(sized(pw,ph),key,pw,ph)).then(()=>{if(dead)return;PH.base=sc.add.image(0,0,key).setOrigin(0).setDisplaySize(W,Hh).setDepth(-1e6);
 // za brzegiem świata: przyciemnione odbicie terenu
 for(let j=-1;j<2;j++)for(let i=-1;i<2;i++)if(i||j)sc.add.image(i*W,j*Hh,key).setOrigin(0).setDisplaySize(W,Hh).setFlip(!!i,!!j).setTint(0x4a5f66).setDepth(-1e6-1);
 view.classList.add('ready14');wake();spritesOn();nightSet();chunks(true)}).catch(fallback)},
 update(time,delta){frame(Math.min(delta||16,250))}}});
 }catch(e){PH.game=null}}
 function wake(){PH.idle=0;if(!PH.game?.loop?.running)PH.last=0;try{PH.game?.loop.wake()}catch{}}
 // bryły mapy (drzewa, domy, skały): tylko te w pobliżu kadru; zasłaniające pupila robią się przezroczyste
 const BODY=new Map();let bodyKey='';
 function bodies(now,delta){if(!D3||!PH.cur)return false;const l=-PH.cur[0],t=-PH.cur[1],bk=Math.floor(l/80)+','+Math.floor(t/80)+','+VW0+','+VH0;let spin=false,busy=false;
 if(bk!==bodyKey){bodyKey=bk;for(const o of D3.objs){const inside=o.x>l-o.w*.6&&o.x<l+VW0+o.w*.6&&o.y>t-24&&o.y-o.h<t+VH0+150,im=BODY.get(o);
 if(inside&&!im){const key='d3'+D3.theme+o.name+o.v;if(!PH.scene.textures.exists(key))PH.scene.textures.addImage(key,window.ZP3.tex(o.name,o.v,D3.theme));BODY.set(o,PH.scene.add.image(o.x,o.y,key).setOrigin(o.ox,o.oy).setDisplaySize(o.w,o.h).setDepth(o.z));busy=true}
 else if(!inside&&im){im.destroy();BODY.delete(o)}}}
 const mx=meEnt?meEnt.rx-meEnt.dx+27:-999,my=meEnt?meEnt.ry-meEnt.dy:0;
 // potwory, skrzynie i ślady też nie mogą ginąć za koroną drzewa
 const low3=[];for(const e of SPR.values())if(e!==meEnt&&e.img?.visible&&!e.node.classList.contains('peer12')&&Math.abs(e.rx-mx)<VW0&&Math.abs(e.ry-my)<VH0)low3.push([e.rx-e.dx+27,e.ry-e.dy]);
 for(const [o,im] of BODY){if(o.spin){if(!CALM){im.setRotation(now/2600);spin=true}}
 else if(!CALM&&SWAY[o.name]){im.setRotation(SWAY[o.name]*(Math.sin(now/1500+o.x*.011+o.y*.007)+.4*Math.sin(now/610+o.x*.05)));spin=true}
 if(o.tall){let want=my<o.z&&o.y-my-20<o.h*.98&&Math.abs(mx-o.x)<o.w*.42?.42:1;if(want===1)for(const [sx,sy] of low3)if(sy<o.z&&o.y-sy-20<o.h*.92&&Math.abs(sx-o.x)<o.w*.4){want='house work stall mark'.includes(o.name)?.8:.55;break}if(im.alpha!==want){const a=im.alpha+(want-im.alpha)*Math.min(1,delta/110);im.setAlpha(Math.abs(a-want)<.02?want:a);busy=true}}}
 return busy?2:spin?1:0}
 // ---- żywa mapa: płynąca woda, dym z kominów, świetliki i błysk sprzętu; wszystko liczone z zegara, bez pamięci stanu ----
 const SWAY={oak:.013,fruit:.013,birch:.02,pine:.011,palm:.028,bush:.026,dead:.008,shroom:.01};
 const wet3=D3?cells.flatMap((c,p)=>c==='r'||c==='w'?[p]:[]):[],smoke3=!D3||cave?[]:D3.objs.flatMap(o=>(o.name==='work'?[[51,-140]]:o.name==='mark'&&k===4?[[2,-114,1.7]]:o.name!=='house'?[]:k===0?[[44,-138]]:k===3?[[43,-135]]:k===4?[[[37,-138],[-41,-112]],[[-39,-126]],[[41,-122]]][o.v%3]:[]).map(([x,y,z=1])=>({x:o.x+x*(o.v>2?.86:1),y:o.y+y*(o.v>2?.86:1),z,d:o.z+.6})));
 const GEAR3=[[-23,-34],[23,-28],[0,-24],[8,-7],[0,-38],[-16,-16]],LIVE={};
 const hash3=n=>{const q=Math.sin(n*127.1+31.7)*43758.5453;return q-Math.floor(q)};
 function livePool(kind){if(!LIVE[kind]){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');
 if(kind==='wave'){g.strokeStyle='#fff';g.lineCap='round';g.lineWidth=5;g.beginPath();g.moveTo(6,26);g.quadraticCurveTo(20,17,32,26);g.quadraticCurveTo(44,35,58,26);g.stroke();g.lineWidth=3.5;g.beginPath();g.moveTo(20,43);g.quadraticCurveTo(29,37,38,43);g.stroke()}
 else if(kind==='star'){g.fillStyle='#fff';g.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,q=i%2?5:31;g.lineTo(32+Math.sin(a)*q,32-Math.cos(a)*q)}g.fill()}
 else{const hard=kind==='puff',a=g.createRadialGradient(32,32,hard?6:1,32,32,31);a.addColorStop(0,'#fff');a.addColorStop(hard?.6:.16,hard?'#ffffffcc':'#ffffffee');a.addColorStop(hard?1:.4,hard?'#ffffff00':'#ffffff44');if(!hard)a.addColorStop(1,'#ffffff00');g.fillStyle=a;g.fillRect(0,0,64,64)}
 if(!PH.scene.textures.exists('zy'+kind))PH.scene.textures.addImage('zy'+kind,c);LIVE[kind]={list:[],n:0}}return LIVE[kind]}
 function livePic(kind,x,y,size,alpha,tint,depth,rot=0,wide=1){const q=livePool(kind);let im=q.list[q.n++];if(!im){im=PH.scene.add.image(0,0,'zy'+kind);if(kind==='glow'||kind==='star')im.setBlendMode('ADD');q.list.push(im)}
 im.setVisible(true).setPosition(x,y).setDisplaySize(size*wide,size).setAlpha(alpha).setTint(tint).setDepth(depth).setRotation(rot)}
 function alive(now){if(!D3||!PH.cur||CALM)return false;for(const q of Object.values(LIVE))q.n=0;const l=-PH.cur[0],t=-PH.cur[1],r=l+VW0,b=t+VH0,tint=k===4?0xfff3a0:k===6?0xe6d8ff:0xf2ffff;
 for(const p of wet3){const x=X(p)*size,y=Y(p)*size;if(x<l-size||x>r||y<t-size||y>b)continue;const h=hash3(p),u=(now/(2600+h*1500)+h)%1,flow=cells[p]==='r';livePic('wave',x+27+(hash3(p+.5)-.5)*20+(flow?0:(u-.5)*16),y+(flow?u*58:14+h*26),19+h*9,Math.sin(u*Math.PI)*.62,tint,-1e6+2)}
 for(const [n,s] of smoke3.entries())if(s.x>l-60&&s.x<r+60&&s.y>t-20&&s.y<b+120)for(let j=0;j<5;j++){const u=(now/4200+j/5+hash3(n))%1;livePic('puff',s.x+u*u*26+Math.sin(u*6+j)*4,s.y-u*66*s.z,(13+u*30)*s.z,.85*(1-u)*Math.min(1,u*7),k===4?0x8f8088:0xe9e6e6,s.d)}
 if(!cave&&(k===1||NIGHT.on))for(let i=0;i<(NIGHT.on?22:14);i++){const w=VW0+120,h=VH0+120,x=l-60+(((hash3(i)*w-l)%w)+w)%w+Math.sin(now/1900+i*2)*22,y=t-60+(((hash3(i+.3)*h-t)%h)+h)%h+Math.sin(now/1400+i*3)*16,a=.5+.5*Math.sin(now/(620+hash3(i+.7)*500)+i);livePic('glow',x,y,NIGHT.on?34:38,.15+.85*a*a,k===1?[0x9dffe0,0xfff08a][i%2]:0xffef7a,FXD-9)}
 if(meEnt?.img?.visible&&meEnt.placed){const x=meEnt.rx-meEnt.dx+27,y=meEnt.ry-meEnt.dy+47,own=Object.entries(gear).filter(([i,n])=>n!=null&&tier(n)>=3&&GEAR3[i]),top=own.reduce((m,[,n])=>Math.max(m,tier(n)),0),ink=n=>parseInt(inks[tier(n)].slice(1),16);
 if(top>=4)livePic('glow',x,y-30,116,.34+.12*Math.sin(now/480),parseInt(inks[top].slice(1),16),meEnt.img.depth-.02);
 for(const [i,n] of own){const u=(now/2700+i*.37)%1;if(u<.3){const v=Math.sin(u/.3*Math.PI);livePic('star',x+GEAR3[i][0],y+GEAR3[i][1],12+v*24,v,ink(n),meEnt.img.depth+.02,u*2.4);livePic('star',x+GEAR3[i][0],y+GEAR3[i][1],5+v*10,v,0xffffff,meEnt.img.depth+.03,u*2.4)}}}
 let any=false;for(const q of Object.values(LIVE)){any=any||q.n>0;for(let i=q.n;i<q.list.length;i++)q.list[i].setVisible(false)}return any}
 // ---- klatka: płynny ruch postaci + kamera przyklejona do pupila ----
 let meEnt=null;
 function frame(delta){if(!PH.cam||dead)return;let busy=false,idleAnim=false,going=false;const now14=performance.now();
 // własny pomiar czasu klatki: Phaser uśrednia deltę, co po przycięciu dawało zwalnianie
 // na komputerze czas bierzemy z odświeżenia ekranu, więc każda klatka przesuwa mapę o równy odcinek
 const pc=!small(),beat14=pc&&document.timeline?.currentTime||now14;delta=Math.max(0,Math.min(120,beat14-(PH.last||beat14-16)));PH.last=beat14;if(freeOn())freeMove(delta);else stepMove(Date.now());
 for(const e of SPR.values()){if(!e.img)continue;
 // oddychanie i mruganie tylko u postaci widocznych na ekranie
 const seen14=!!PH.cur&&e.img.visible&&e.rx>-PH.cur[0]-90&&e.rx<-PH.cur[0]+VW0+90&&e.ry>-PH.cur[1]-90&&e.ry<-PH.cur[1]+VH0+90;
 e.seen=seen14;if(seen14&&!CALM&&(e.amp||e.blink||e.set||e.sq)){idleAnim=true;e.by=e.amp?-e.amp*(.5-.5*Math.cos(now14/e.per*Math.PI+e.off)):0;
 if(e.sq&&!PH.scene.tweens.isTweening(e.img)){const q=e.sq*Math.sin(now14/420+e.off);e.img.setDisplaySize(e.w*(1+q),e.h*(1-q))}
 if(e.blink){const shut=(now14+e.off*900)%4700<140;if(shut!==e.shut){e.shut=shut;skin(e,shut?e.blink:e.key)}}
 if(e.set&&!e.act)pose(e,now14)}
 if(moveEnt(e,delta)){busy=true;if(e===meEnt)going=true}}
 let x,y;const vw=VW0,vh=VH0,W=N*size,T=H*size;
 if(meEnt?.img&&meEnt.placed){x=vw/2-(meEnt.rx-meEnt.dx)-27;y=vh/2-(meEnt.ry-meEnt.dy)-27}
 else if(PH.cur){const k=Math.min(1,(performance.now()-PH.t0)/130);x=PH.from[0]+(PH.to[0]-PH.from[0])*k;y=PH.from[1]+(PH.to[1]-PH.from[1])*k;if(k<1)busy=true}
 else return;
 x=edge26(x,vw,W,rim26[3],rim26[1]);y=edge26(y,vh,T,rim26[0],rim26[2]);
 // w ruchu bez zaokrąglania do pikseli (na zwykłym monitorze dawało to drganie); po zatrzymaniu wracamy na równy piksel, żeby obraz był ostry
 const d=PH.dpr;if(!pc||!going){x=Math.round(x*d)/d;y=Math.round(y*d)/d}
 if(!PH.cur||PH.cur[0]!==x||PH.cur[1]!==y){PH.cur=[x,y];PH.cam.setScroll(-x,-y);land.style.transform='translate3d('+x+'px,'+y+'px,0)';busy=true}
 if((going||Date.now()-peerGo<400)&&!paused()&&now14-glideAt>(pc?7:30)){glideAt=now14;map(false,true)}
 chunks(false);const bd=bodies(now14,delta);if(bd===2)busy=true;else if(bd)idleAnim=true;if(PH.base&&alive(now14))idleAnim=true;
 const clock14=PH.scene.time,work14=PH.scene.tweens.getTweens().length||clock14._active?.length||clock14._pendingInsertion?.length;
 if(chBusy||(!PH.zz&&(busy||work14||pc&&idleAnim)))PH.idle=0;
 else if(++PH.idle>4)try{PH.game.loop.sleep();clearTimeout(PH.nap);
 // na telefonie, gdy tylko oddychają: ok. 20 klatek na sekundę zamiast pełnej prędkości (bateria); pod otwartym panelem pełny postój
 if(idleAnim&&!PH.zz)PH.nap=setTimeout(()=>{if(dead||document.hidden)return;PH.idle=4;try{PH.game?.loop.wake()}catch{}},45)}catch{}}
 function skin(e,key){if(e.set||!PH.scene?.textures.exists(key))return;const fl=e.img.flipX;e.img.setTexture(key).setDisplaySize(e.w,e.h).setFlipX(fl)}
 // zmiana wyglądu postaci bez budowania mapy od nowa
 function reskin(node,html){const old=node.querySelector(':scope>svg'),ent=SPR.get(node);
 if(!ent){if(old)old.outerHTML=html;return}
 if(!ent.img){setTimeout(()=>{if(!dead&&SPR.has(node))reskin(node,html)},150);return}
 dress(ent,html).then(()=>{if(dead||!SPR.has(node)||!ent.img)return;ent.shut=false;skin(ent,ent.key);wake()}).catch(()=>{})}
 function dress(ent,src){const id=hashS(src)+'_'+Math.round(ent.w)+'x'+Math.round(ent.h),key='sp'+id,jobs=[rasterize(src,ent.w,ent.h,key)];
 const lid=src.replace(/<g class="zeyes">/,'<g class="zeyes" transform="translate(0 97) scale(1 .08)">'),bk='bl'+id;if(lid!==src&&!CALM)jobs.push(rasterize(lid,ent.w,ent.h,bk));
 return Promise.all(jobs).then(()=>{ent.key=key;ent.blink=jobs.length>1?bk:null;ent.set=null;ent.fr='';if(ent.img)ent.img.setOrigin(.5,1);sheet(ent,src,id)})}
 // ---- arkusz póz: wszystkie klatki postaci w jednej teksturze ----
 const POSES=new Map(),PADX=.2,PADT=.34,PADB=.08;let poseLine=Promise.resolve();
 function sheet(ent,src,id){if(CALM)return;const mon=/data-mon="(\d+)-(\d+)"/.exec(src),key='po'+id;
 let job=POSES.get(key);
 if(!job){job=poseLine=poseLine.catch(()=>{}).then(()=>new Promise(r=>setTimeout(r,20))).then(()=>{if(dead||!PH.scene)return null;
 const list=mon?window.ZPF?.monsterPoses?.(+mon[1],+mon[2]):petPoses(src);if(!list)return null;
 const r=Math.min(2,window.devicePixelRatio||1),cw=Math.ceil(ent.w*(1+2*PADX)*r),ch=Math.ceil(ent.h*(1+PADT+PADB)*r),cols=Math.ceil(Math.sqrt(list.length*ch/cw)),rows=Math.ceil(list.length/cols);
 const iw=ent.w*r,ih=ent.h*r,ix=(cw-iw)/2,iy=ent.h*PADT*r;
 const txt='<svg xmlns="http://www.w3.org/2000/svg" width="'+cols*cw+'" height="'+rows*ch+'">'+list.map(([n,q],i)=>'<svg x="'+i%cols*cw+'" y="'+Math.floor(i/cols)*ch+'" width="'+cw+'" height="'+ch+'">'+q.replace('<svg','<svg overflow="visible" x="'+ix+'" y="'+iy+'" width="'+iw+'" height="'+ih+'"')+'</svg>').join('')+'</svg>';
 return svgTex(txt,key,cols*cw,rows*ch).then(()=>{const t=PH.scene?.textures.get(key);if(!t||dead)return null;const names=new Set();list.forEach(([n],i)=>{t.add(n,0,i%cols*cw,Math.floor(i/cols)*ch,cw,ch);names.add(n)});return {key,names,mon:!!mon,w:cw/r,h:ch/r,oy:(iy+ih)/ch}})}).catch(()=>null);POSES.set(key,job)}
 ent.want=key;const put=set=>{if(!set||dead||ent.want!==key||SPR.get(ent.node)!==ent)return;if(!ent.img){setTimeout(put,60,set);return}ent.set=set;ent.fr='';if(set.mon)ent.amp=0;ent.img.setOrigin(.5,set.oy);pose(ent,performance.now());wake()};job.then(put)}
 function show(e,n){if(e.fr===n||!e.set.names.has(n))return;e.fr=n;const fl=e.img.flipX;e.img.setTexture(e.set.key,n).setDisplaySize(e.set.w,e.set.h).setFlipX(fl)}
 // wybór klatki: ruch liczony z przebytej drogi, więc łapy nie ślizgają się po ziemi
 function pose(e,t){const s=e.set;if(!s||!e.img)return;
 if(e.act){const q=(t-e.act.t0)/e.act.d;if(q>=1){e.act=null;e.ax=e.ay=0}else{if(e.act.k==='h'){show(e,'h');return}const n=Math.min(3,Math.floor(q*4)),m=[-.25,.8,1,.35][n];e.ax=e.act.x*m;e.ay=e.act.y*m;show(e,'a'+n);return}}
 if(e.gait){const j=Math.floor(e.dist/(s.mon?46:e.w*1.9)*8)%8;show(e,(s.mon?'w':e.gait)+j);return}
 if((t+e.off*900)%4700<140){show(e,'s');return}
 const n=s.mon?10:8;show(e,'i'+Math.floor(((t+e.off*400)%(s.mon?1100:1700))/(s.mon?1100:1700)*n))}
 // pokonany potwór podskakuje, spłaszcza się i znika w chmurce iskier
 land.__die=node=>{const e=SPR.get(node);if(!e?.img||!e.img.visible||CALM||dead)return;const sc=PH.scene,i=e.img,g=sc.add.image(i.x,i.y,i.texture.key,i.frame.name).setOrigin(.5,i.originY).setFlipX(i.flipX).setDisplaySize(i.displayWidth,i.displayHeight).setDepth(i.depth+.1);e.wx=e.wy=e.gx=e.gy=0;
 if(e.set?.mon)g.setTexture(e.set.key,'h').setDisplaySize(e.set.w,e.set.h);wake();sc.tweens.chain({targets:g,tweens:[{y:g.y-16,duration:130,ease:'Quad.out'},{y:g.y,duration:120,ease:'Quad.in'},{scaleX:g.scaleX*1.45,scaleY:g.scaleY*.12,alpha:0,duration:210,ease:'Quad.in'}],onComplete:()=>{g.destroy();sparks(i.x,i.y-12,0xfff1c4,10,40,4)}})}
 // atak i trafienie; x, y to kierunek skoku w pikselach
 land.__act=(node,k,x=0,y=0)=>{const e=SPR.get(node);if(!e?.set?.mon||!e.img||dead)return;if(e.act?.k==='a'&&k==='h')return;e.act={k,t0:performance.now(),d:k==='h'?190:430,x,y};if(k==='a'&&Math.abs(x)>2)e.img.setFlipX(x<0);wake()}
 function moveEnt(e,delta){let moving=false;
 // stałe tempo po kolejnych polach; gdy postać zostanie w tyle, łagodnie przyspiesza zamiast przeskakiwać
 if(e.path.length){let left=0,px=e.rx,py=e.ry;for(const [x,y] of e.path){left+=Math.hypot(x-px,y-py);px=x;py=y}
 let st=size/(e.walkMs()*1.08)*Math.min(3,Math.max(1,1+(left/size-1)*.6))*delta;moving=true;e.ph+=delta;
 while(e.path.length){const [x,y]=e.path[0],dx=x-e.rx,dy=y-e.ry,d=Math.hypot(dx,dy);if(Math.abs(dx)>.5&&e.walker)e.img.setFlipX(dx<0);
 if(st>=d){e.rx=x;e.ry=y;st-=d;e.path.shift()}else{e.rx+=dx/d*st;e.ry+=dy/d*st;break}}}
 else if(e.go){moving=true;e.ph+=delta}
 else if(e.ph){e.ph=0}
 // przechadzka: potwór bez celu drepcze w obrębie swojego pola (tylko obraz, pozycja w grze się nie zmienia)
 if(e.set?.mon&&e.roam&&e.seen){const t=performance.now(),hold=moving||e.node.classList.contains('hit')||e.node.classList.contains('dead14');if(hold){e.gx=e.gy=0}else if(t>e.nextGo){e.nextGo=t+2600+Math.random()*5200;const a=Math.random()*6.283,l=Math.random()*15;e.gx=Math.cos(a)*l;e.gy=Math.sin(a)*l*.7}
 const dx=e.gx-e.wx,dy=e.gy-e.wy,d=Math.hypot(dx,dy);if(d>.6){const q=Math.min(d,delta*(hold?.09:.022));e.wx+=dx/d*q;e.wy+=dy/d*q;if(!moving&&!hold&&Math.abs(dx)>1)e.img.setFlipX(dx<0);if(!hold)e.roll=true;moving=moving||hold}else e.roll=false}
 const px=e.rx+(e.wx||0),py=e.ry+(e.wy||0),mx=px-(e.px??px),my=py-(e.py??py),ml=Math.hypot(mx,my);e.px=px;e.py=py;
 if(e.set){if(ml>.05&&ml<size){e.dist+=ml;const up=Math.abs(my)>Math.abs(mx)*(e.gait==='r'?1.6:1.1);e.gait=e.set.mon?'w':up?(my<0?'u':'d'):'r';e.still=0}else if(e.gait&&(e.still+=delta)>70)e.gait='';if(e.act||e.gait||moving)pose(e,performance.now());if(e.act)moving=true}
 const cyc=moving&&e.walker&&!CALM&&!e.set?Math.sin(e.ph/140*Math.PI):0,bob=Math.abs(cyc)*4;
 e.img.setPosition(px+e.w/2+e.ox+(e.ax||0),py+e.h+e.oy+(e.by||0)-bob+(e.ay||0));e.img.setRotation(cyc*.07);
 const base=e.ry-e.dy;e.img.setDepth(base+e.bonus);
 const ox=Math.round((e.rx-e.tx)*10)/10,oy=Math.round((e.ry-e.ty)*10)/10,tr=(ox||oy)?ox+'px '+oy+'px':'';if(tr!==e.trs){e.trs=tr;e.node.style.translate=tr}
 if(e.ring){const r=e.ringSpec;e.ring.setPosition(e.rx-e.dx+r.cx,e.ry-e.dy+r.cy);e.ring.setVisible(e.img.visible);e.ring.setDepth(base+e.bonus-.01)}
 return moving}
 const hashS=t=>{let h=2166136261;for(let i=0;i<t.length;i++)h=Math.imul(h^t.charCodeAt(i),16777619);return (h>>>0).toString(36)};
 function rasterize(src,w,h,key){if(texWait.has(key))return texWait.get(key);const r=Math.min(2,window.devicePixelRatio||1);
 let svgTxt=src.replace(/^<svg/,'<svg width="'+Math.round(w*r)+'" height="'+Math.round(h*r)+'"');if(!/xmlns=/.test(svgTxt.slice(0,300)))svgTxt=svgTxt.replace(/^<svg/,'<svg xmlns="http://www.w3.org/2000/svg"');
 const pr=svgTex(svgTxt,key,Math.round(w*r),Math.round(h*r));texWait.set(key,pr);return pr}
 function col(c){const m=/rgba?\(([^)]+)\)/.exec(c||'');if(!m)return [0xffffff,0];const p=m[1].split(/[ ,\/]+/).filter(Boolean).map(Number);return [(p[0]<<16)|(p[1]<<8)|p[2],p.length>3?p[3]:1]}
 function posOf(node){const m=/translate\(\s*(-?[\d.]+)px\s*,\s*(-?[\d.]+)px/.exec(node.style.transform||'');return m?[+m[1],+m[2]]:[0,0]}
 function fx(ent,frames,opts){const img=ent.img;if(!img||!PH.scene)return;const d=typeof opts==='number'?opts:(opts?.duration||200),t=JSON.stringify(frames||'');wake();
 if(/brightness|drop-shadow/.test(t)){const TM=Phaser.TintModes;img.setTint(/ff4d4d/.test(t)?0xff6060:0xffffff);if(TM)img.setTintMode(TM.FILL);PH.scene.time.delayedCall(Math.min(140,d*.5),()=>{if(TM)img.setTintMode(TM.MULTIPLY);img.clearTint();applyLook(ent)})}
 if(/translateX/.test(t))PH.scene.tweens.add({targets:ent,ox:5,duration:Math.max(30,d/4),yoyo:true,repeat:1,onComplete:()=>{ent.ox=0}});
 if(/translateY/.test(t))PH.scene.tweens.add({targets:ent,oy:ent.oy-10,duration:Math.max(40,d/2),yoyo:true})}
 function applyLook(ent){const n=ent.node,img=ent.img;if(!img||img.tintMode===Phaser.TintModes?.FILL)return;
 if(n.classList.contains('dead14')){img.setTint(0x777777);img.setAlpha(.55)}else if(view.classList.contains('night14')&&n.classList.contains('monster'))img.setTint(0x9fb6ff);else img.clearTint();
 if(!n.classList.contains('dead14')&&!ent.opened)img.setAlpha(1)}
 function sync(node,instant){const ent=SPR.get(node);if(!ent?.img)return;const img=ent.img;
 const st=node.className+'|'+node.hidden+'|'+node.isConnected;
 if(st!==ent.st){ent.st=st;const vis=!node.hidden&&node.isConnected&&!node.classList.contains('snapgone');if(img.visible!==vis)img.setVisible(vis);
 if(node.classList.contains('open14')&&!ent.opened){ent.opened=true;PH.scene.tweens.add({targets:img,alpha:0,scaleX:img.scaleX*1.25,scaleY:img.scaleY*1.25,duration:600})}
 applyLook(ent);wake()}
 const tf=node.style.transform;if(tf===ent.tf&&!instant)return;ent.tf=tf;
 const [px,py]=posOf(node),tx=px+ent.dx,ty=py+ent.dy;
 // przeskok tylko przy prawdziwym przeniesieniu (np. powrót do obozu), liczonym od poprzedniego pola
 if(instant||!ent.placed||node.classList.contains('snap12')||Math.hypot(tx-ent.tx,ty-ent.ty)>size*2.6){ent.rx=tx;ent.ry=ty;ent.path=[]}
 else if(tx!==ent.tx||ty!==ent.ty)ent.path.push([tx,ty]);
 if(ent===meEnt&&freeOn()&&ent.path.length){ent.rx=tx;ent.ry=ty;ent.path=[]}
 ent.tx=tx;ent.ty=ty;ent.placed=true;wake()}
 function adopt(node){if(!PH.scene||SPR.has(node)||!node.isConnected||!node.classList.contains('sprite'))return;const svg=node.querySelector(':scope>svg');if(!svg)return;
 const wasH=node.hidden;if(wasH)node.hidden=false;const nr=node.getBoundingClientRect(),sr=svg.getBoundingClientRect(),z=cz();if(wasH)node.hidden=true;
 if(!sr.width||!sr.height)return;const dx=(sr.left-nr.left)/z,dy=(sr.top-nr.top)/z,w=sr.width/z,h=sr.height/z,src=svg.outerHTML;
 const cl=node.classList,isMe=node===me,peer=cl.contains('peer12'),mon=cl.contains('monster');
 const ent={node,img:null,dx,dy,w,h,placed:false,ring:null,rx:0,ry:0,tx:0,ty:0,path:[],ph:0,ox:0,oy:0,trs:'',tf:null,st:'',set:null,fr:'',act:null,gait:'',dist:Math.random()*40,still:0,ax:0,ay:0,wx:0,wy:0,gx:0,gy:0,nextGo:performance.now()+Math.random()*5000,roam:mon||cl.contains('gold14'),off:Math.random()*6.28,
 walkMs:isMe?stepMs:()=>peer?138:mon?600:200,walker:isMe||peer||mon,bonus:(cl.contains('player')?.5:0)+(cl.contains('raidboss14')?.3:0)};SPR.set(node,ent);
 const bs=getComputedStyle(node,'::before');if(bs.content&&bs.content!=='none'&&parseFloat(bs.borderTopWidth)>0&&parseFloat(bs.width)>0){const bw=parseFloat(bs.borderTopWidth),bb=bs.boxSizing==='border-box',ow=parseFloat(bs.width)+(bb?0:2*bw),oh=parseFloat(bs.height)+(bb?0:2*bw),bot=parseFloat(bs.bottom)||0;
 ent.ringSpec={cx:node.offsetWidth/2,cy:node.offsetHeight-bot-oh/2,w:ow-bw,h:oh-bw,bw,stroke:col(bs.borderTopColor),fill:col(bs.backgroundColor)};node.classList.add('ring14')}
 const art=document.createElement('i');art.className='art14';art.style.cssText='position:absolute;left:'+dx+'px;top:'+dy+'px;width:'+w+'px;height:'+h+'px;display:block';
 art.animate=(f,o)=>{fx(ent,f,o);return {finished:Promise.resolve(),cancel(){},addEventListener(){}}};
 dress(ent,src).then(()=>{if(SPR.get(node)!==ent||dead)return;ent.img=PH.scene.add.image(0,0,ent.key).setOrigin(.5,1).setDisplaySize(w,h);svg.replaceWith(art);if(isMe){meEnt=ent;PH.me=ent}
 if(ent.ringSpec){const r=ent.ringSpec;ent.ring=PH.scene.add.ellipse(0,0,r.w,r.h,r.fill[0],r.fill[1]).setStrokeStyle(r.bw,r.stroke[0],r.stroke[1])}
 const float14=cl.contains('chest14')||cl.contains('gold14')||cl.contains('raidboss14');if(cl.contains('chief'))ent.sq=.028;if(float14&&!ent.set){ent.amp=5;ent.per=1100}else if(mon&&!ent.set){ent.amp=3;ent.per=800}
 sync(node,true);moveEnt(ent,0)}).catch(()=>{SPR.delete(node)})}
 function drop(node){const ent=SPR.get(node);if(!ent)return;SPR.delete(node);if(ent===meEnt)meEnt=null;PH.scene?.tweens.killTweensOf(ent);node.style.translate='';if(ent.img){PH.scene?.tweens.killTweensOf(ent.img);ent.img.destroy()}if(ent.ring)ent.ring.destroy()}
 function adoptPin(pin){const sp=pin.querySelector(':scope>span'),svg=sp?.querySelector('svg');if(!svg||!PH.scene)return;const lr=land.getBoundingClientRect(),r=svg.getBoundingClientRect();if(!r.width)return;
 const z=cz(),x=(r.left-lr.left)/z,y=(r.top-lr.top)/z,w=r.width/z,h=r.height/z,src=svg.outerHTML,key='pn'+hashS(src)+'_'+Math.round(w)+'x'+Math.round(h);
 rasterize(src,w,h,key).then(()=>{if(dead||!pin.isConnected)return;const im=PH.scene.add.image(x,y,key).setOrigin(0).setDisplaySize(w,h).setDepth(parseFloat(pin.style.top)-27+.4);svg.remove();pin.__img=im;wake()}).catch(()=>{})}
 function spritesOn(){if(!PH.scene||sprObs)return;land.querySelectorAll(':scope>.sprite').forEach(adopt);land.querySelectorAll(':scope>.pin10').forEach(adoptPin);
 sprObs=new MutationObserver(list=>{for(const m of list){if(m.type==='childList'){
 if(m.target===land){m.addedNodes.forEach(n=>n.nodeType===1&&adopt(n));m.removedNodes.forEach(n=>n.nodeType===1&&drop(n))}
 else{const sp=m.target.closest?.('.sprite');if(sp&&[...m.addedNodes].some(n=>n.nodeName==='svg'||n.nodeName==='SVG')){drop(sp);adopt(sp)}}}
 else{const sp=m.target.classList?.contains('sprite')?m.target:null;if(sp)sync(sp)}}});
 sprObs.observe(land,{childList:true,subtree:true,attributes:true,attributeFilter:['style','hidden','class']});
 new MutationObserver(()=>SPR.forEach(applyLook)).observe(view,{attributes:true,attributeFilter:['class']})}
 // ---- etap 3: efekty walki w Phaserze (liczby obrażeń, czary, iskry) ----
 const FXF=getComputedStyle(document.body).fontFamily||'sans-serif',FXD=1e6;
 function cen(node){const e=SPR.get(node);const [tx,ty]=posOf(node);return e?.img?[e.rx+e.w/2,e.ry+e.h/2,e.ry]:[tx+27,ty+27,ty]}
 function follow(obj,node,ox=0,oy=0){const f=()=>{if(!obj.active)return PH.scene.events.off('update',f);const c=cen(node);obj.setPosition(c[0]+ox,c[1]+oy)};PH.scene.events.on('update',f);return f}
 function sparks(x,y,col,n=8,spd=46,sz=3){if(CALM)return;for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,r=spd*(.5+Math.random()*.7),d=PH.scene.add.circle(x,y,sz*(.6+Math.random()*.6),col).setDepth(FXD);PH.scene.tweens.add({targets:d,x:x+Math.cos(a)*r,y:y+Math.sin(a)*r,alpha:0,scale:.2,duration:380+Math.random()*220,ease:'Cubic.out',onComplete:()=>d.destroy()})}}
 function ring(x,y,col,r0=14,r1=58,dur=520,w=4){if(CALM)return;const g=PH.scene.add.circle(x,y,r0).setStrokeStyle(w,col).setDepth(FXD);g.setFillStyle?.();PH.scene.tweens.add({targets:g,scale:r1/r0,alpha:0,duration:dur,ease:'Cubic.out',onComplete:()=>g.destroy()});return g}
 land.__pop=(node,txt,c,cls)=>{if(!PH.scene||dead||!SPR.has(node)||!node.isConnected)return false;wake();
 const [x,,top]=cen(node),big=cls==='crit14',size=big?34:cls==='dmg14'?24:cls==='hurt14'?22:18,dx=Math.random()*36-18;
 const t=PH.scene.add.text(x+dx,top-2,txt,{fontFamily:FXF,fontSize:size+'px',fontStyle:'900',color:c||'#fff',stroke:'#0b1426',strokeThickness:big?6:5,align:'center'}).setOrigin(.5,1).setDepth(FXD+1);
 try{t.setResolution(Math.min(3,window.devicePixelRatio||1))}catch{}
 if(big&&!CALM){t.setScale(.3);PH.scene.tweens.chain({targets:t,tweens:[{scale:1.35,y:top-12,duration:170,ease:'Back.out'},{scale:1,duration:150},{y:top-58,alpha:0,duration:630,ease:'Cubic.in'}],onComplete:()=>t.destroy()})}
 else PH.scene.tweens.add({targets:t,y:top-48,alpha:{from:1,to:0},duration:850,ease:'Cubic.out',onComplete:()=>t.destroy()});
 const [cx,cy]=cen(node);
 if(cls==='dmg14')sparks(cx,cy,0xffffff,7,40);
 else if(big&&/−/.test(txt)){sparks(cx,cy,0xffe370,14,70,3.4);ring(cx,cy,0xffe370,10,50,420,3)}
 else if(cls==='hurt14')sparks(cx,cy,0xff6f6f,6,34);
 else if(big)ring(cx,cy,0xffd36a,16,74,700,4);
 return true};
 land.__fx=(i,meNode,foeNode)=>{if(!PH.scene||dead||!SPR.has(meNode))return;wake();const sc=PH.scene,[mx,my]=cen(meNode);
 if(i===0&&!CALM){const tg=foeNode&&SPR.has(foeNode)?foeNode:meNode,[x,y]=cen(tg),g=sc.add.graphics().setDepth(FXD).setPosition(x,y);
  g.lineStyle(6,0xffffff,1).beginPath().arc(0,0,34,-2.4,-.5).strokePath();g.lineStyle(3,0x96f4ff,1).beginPath().arc(0,0,40,-2.3,-.6).strokePath();g.setRotation(-.4);g.setScale(.6);
  sc.tweens.add({targets:g,rotation:.9,scale:1.15,alpha:0,duration:300,ease:'Cubic.out',onComplete:()=>g.destroy()})}
 if(i===1){const b=sc.add.circle(mx,my,40,0x7fe6ff,.16).setStrokeStyle(3,0x96f4ff,.9).setDepth(FXD-1);b.setScale(.4);follow(b,meNode);
  sc.tweens.add({targets:b,scale:1,duration:220,ease:'Back.out'});sc.tweens.add({targets:b,alpha:.55,duration:500,yoyo:true,repeat:-1,delay:220});
  sc.time.delayedCall(3200,()=>sc.tweens.add({targets:b,alpha:0,scale:1.3,duration:260,onComplete:()=>{sc.tweens.killTweensOf(b);b.destroy()}}))}
 if(i===2){const e=SPR.get(meNode);if(e?.img&&!CALM)for(let k=0;k<4;k++)sc.time.delayedCall(k*70,()=>{const gh=sc.add.image(e.img.x,e.img.y,e.img.texture.key,e.img.frame.name).setOrigin(.5,e.img.originY).setFlipX(e.img.flipX).setDisplaySize(e.img.displayWidth,e.img.displayHeight).setDepth(e.img.depth-.1).setAlpha(.5).setTint(0x96f4ff);sc.tweens.add({targets:gh,alpha:0,duration:420,onComplete:()=>gh.destroy()})});ring(mx,my,0x96f4ff,12,46,380,2)}
 if(i===3){for(let k=0;k<10;k++){const p=sc.add.text(mx+(Math.random()*56-28),my+18,'✚',{fontFamily:FXF,fontSize:(12+Math.random()*8|0)+'px',color:'#98ffb8',stroke:'#0b3a22',strokeThickness:3}).setOrigin(.5).setDepth(FXD).setAlpha(0);
  sc.tweens.add({targets:p,y:my-40-Math.random()*20,alpha:{from:1,to:0},duration:700+Math.random()*300,delay:k*45,ease:'Sine.out',onComplete:()=>p.destroy()})}ring(mx,my,0x98ffb8,14,52,600,3)}};
 // ---- noc: ciemność przyklejona do ekranu, krąg światła wokół pupila ----
 const NIGHT={on:false,objs:null};
 function nightBuild(){const sc=PH.scene;if(NIGHT.objs)return;const R0=520,cv=document.createElement('canvas');cv.width=cv.height=R0*2;const g=cv.getContext('2d'),gr=g.createRadialGradient(R0,R0,0,R0,R0,R0);
 gr.addColorStop(0,'rgba(3,11,31,0)');gr.addColorStop(120/R0,'rgba(3,11,31,0)');gr.addColorStop(260/R0,'rgba(3,11,31,.6)');gr.addColorStop(1,'rgba(2,8,24,.816)');g.fillStyle=gr;g.fillRect(0,0,R0*2,R0*2);
 if(!sc.textures.exists('night14'))sc.textures.addImage('night14',cv);const D=FXD-10,big=40000,c=0x020818,a=.816;
 const hole=sc.add.image(0,0,'night14').setDepth(D),rs=[0,1,2,3].map(()=>sc.add.rectangle(0,0,big,big,c,a).setOrigin(0).setDepth(D));NIGHT.objs={hole,rs,R0};
 sc.events.on('update',()=>{if(!NIGHT.on)return;const p=cen(me),cx=p[0],cy=p[1];
 const r=R0,o=NIGHT.objs;o.hole.setPosition(cx,cy);o.rs[0].setPosition(cx-r-big,cy-big/2);o.rs[1].setPosition(cx+r,cy-big/2);o.rs[2].setPosition(cx-r,cy-r-big).setSize(2*r,big);o.rs[3].setPosition(cx-r,cy+r).setSize(2*r,big)})}
 function nightSet(){if(!PH.scene)return;const on=view.classList.contains('night14');if(on)nightBuild();NIGHT.on=on;if(NIGHT.objs){NIGHT.objs.hole.setVisible(on);NIGHT.objs.rs.forEach(r=>r.setVisible(on))}wake()}
 new MutationObserver(nightSet).observe(view,{attributes:true,attributeFilter:['class']});
 function fallback(){if(PH.game){clearTimeout(PH.nap);try{PH.game.destroy(true);PH.game.loop.wake()}catch{}PH.game=null}land.classList.remove('phaser14');if(!land.querySelector(':scope>svg'))land.insertAdjacentHTML('afterbegin',mapSvg)}
 if(!PH.game)fallback();view.style.background='radial-gradient(ellipse at center,'+shade+',#071726)';
 let ux=0,uy=0,vec=[0,0],spot=null,stuck=0;
 const start=base;const saveKey=key+(cave?".cave"+(caveFloor>1?caveFloor:''):"");let pos=start,queue=[],dead=false,fighting=false,focus=null,step=0,until=0;
 try{const p=Number(localStorage.getItem(saveKey));if(Number.isInteger(p)&&p>0&&p<N*H&&!blocked.has(p))pos=p}catch{}
 if(landing!==null){pos=Array.isArray(landing)?id(landing[0],landing[1]):landing;landing=null;try{localStorage.setItem(saveKey,pos)}catch{}}try{if(localStorage.getItem(surfaceKey+".r"))revealed.add(surfaceKey)}catch{}
 function actor(p,html,cls){const node=el('div','','sprite '+cls);node.innerHTML=html;land.append(node);place(node,p);return node}
 function place(node,p){if(node.classList.contains('player')){ux=X(p)*size+27;uy=Y(p)*size+27}node.style.transform='translate('+X(p)*size+'px,'+Y(p)*size+'px)'}
 const far=spots.filter(p=>dist(p,start)>19&&nests.every(g=>dist(g,p)>6)),den=far[Math.floor(rand()*far.length)],boss=actor(den,foe(k),'chief'),me=actor(pos,dressed(idx(home.active||'cat'),home.pets[home.active]?.xp||0,gear),'player');
 const mobs=[],names=window.ZPF?.monsters?.[k]?.map(m=>m.name)||['Galaretka','Nietoperz','Kolczak'],now=()=>Date.now()/1000+offset;
 for(let i=0;i<(cave?16:48);i++){
 let p=!cave&&!M&&i===0?id(38,30):!cave&&!M&&i===1?id(22,30):spots[Math.floor(rand()*spots.length)];
 if(dist(p,den)<2||p===start||mobs.some(m=>m.p===p)||cave&&places.some(s=>s.p===p)||nests.some(g=>dist(g,p)<4)){i--;continue}
 let type=(i+k)%3;
 let art=window.ZPF?.monsterArt(k,type)||'<svg viewBox="0 0 64 64" stroke="#151a31" stroke-width="3" stroke-linejoin="round"><path fill="'+['#6ee9dc','#cc95ff','#ff9367'][type]+'" d="'+['M7 45Q8 12 32 12T57 45Q52 56 32 52Q10 57 7 45','M20 24L3 12 7 39 15 34 22 48Q32 57 42 48L49 34 57 39 61 12 44 24 40 9 32 19 24 9Z','M6 48L11 35 3 24 19 24 18 8 32 18 46 8 45 24 61 24 53 35 58 48 32 55Z'][type]+'"/><path d="M18 28l9 5m10 0 9-5M28 42h8" stroke-linecap="round"/><circle cx="23" cy="21" r="3" fill="white" stroke="none"/></svg>';
 mobs.push({p,i,type,node:actor(p,art,'monster'),back:home.game?.respawn?.[k+':'+i+(cave?'@'+caveFloor:'')]||0})
 }
 // gniazda i ich strażnicy (numery 48–59); strażnik nie odchodzi od gniazda
 nests.forEach((g,j)=>{
 const ring=[];for(let y=-3;y<=3;y++)for(let x=-3;x<=3;x++){const p=g+y*N+x,d=Math.abs(x)+Math.abs(y);if(d>=2&&d<=4&&X(p)>0&&!blocked.has(p)&&!mobs.some(m=>m.p===p)&&!places.some(s=>s.p===p))ring.push(p)}
 ring.sort((a,b)=>(a*7919+j*31)%97-(b*7919+j*31)%97);
 for(let n=0;n<4;n++){const i=48+4*j+n,type=(i+k)%3,p=ring[n]??g;mobs.push({p,i,type,home:g,node:actor(p,window.ZPF?.monsterArt(k,type)||foe(k),'monster guard18'),back:home.game?.respawn?.[k+':'+i]||0})}
 const node=actor(g,window.ZPF?.nestArt(k)||foe(k),'nestart18'),tag=el('div','','nest18'),nm=el('b');tag.append(nm,el('i'));node.append(tag);
 mobs.push({p:g,i:'g'+j,j,type:2,nest:true,node,tag,nm,back:home.game?.respawn?.[k+':g'+j]||0});
 node.onclick=e=>{e.stopPropagation();if(!fighting&&dist(pos,g)>1){const t=[g+N,g-1,g+1,g-N].find(p=>!blocked.has(p));if(t!=null)route(t)}}
 });
 const foeName=m=>m.nest?nestName:m.elite?m.name:names[m.type],guards=m=>mobs.filter(o=>o.home===m.p&&o.back<=now()).length,nestName=window.ZPF?.nestNames?.[k]||'Gniazdo potworów';
 // skrzynie z wyposażeniem pupila – 4 na świat, odnowienie co 30 min, losowe miejsca
 const chestNames=['Drewniana skrzynia','Starożytna skrzynia','Smoczy skarbiec','Kosmiczna skrzynia'],chestInk=['#c98a4b','#5fd6c4','#ff7a59','#b98cff'];
 const chestArt=t=>'<svg viewBox="0 0 64 64" stroke="#1a1426" stroke-width="3" stroke-linejoin="round"><path d="M9 30h46v22H9z" fill="'+chestInk[t]+'"/><path d="M9 30Q9 13 32 13T55 30z" fill="'+chestInk[t]+'"/><path d="M9 30h46M20 15v37M44 15v37" stroke-width="2.5" opacity=".55"/><rect x="27" y="26" width="10" height="12" rx="2" fill="#ffd766"/>'+(t?'<path d="M32 4l2 5 5 1-5 2-2 5-2-5-5-2 5-1z" fill="#fff6c8" stroke="none" opacity=".9"/>':'')+'</svg>';
 const heatEl=el('em','','heat24');heatEl.hidden=true;let hint24=null,hintTxt='';const traces=[],dz=home.game?.dz||{},chests=[];let chestBusy=false;
 if(!cave&&!guest&&Array.isArray(dz.ch)){
 let cseed=7;for(const c of String(dz.d)+':'+k+':'+(user?.id||''))cseed=(cseed*33+c.charCodeAt(0))>>>0;
 const crand=()=>((cseed=Math.imul(cseed,1664525)+1013904223>>>0)/4294967296);
 for(let i=0;i<4;i++){
 const ready=Number(dz.ready?.[k+':'+i]||0);
 let p,tries=0;do{p=spots[Math.floor(crand()*spots.length)];tries++}while(tries<200&&(X(p)<3||Y(p)<3||X(p)>N-4||Y(p)>H-4||dist(p,start)<4||dist(p,den)<3||mobs.some(m=>m.p===p||m.nest&&dist(m.p,p)<3)||chests.some(c=>c.p===p)||places.some(s=>dist(s.p,p)<2)));
 const t=Number(dz.ch[k*4+i])||0,node=actor(p,chestArt(t),'chest14 tier'+t);node.title=chestNames[t];
 node.hidden=ready>now();chests.push({p,i,t,node,done:node.hidden,ready,next:t})}
 }
 // wspólny boss (rajd) – jeden dziennie, wspólne HP w bazie, widoczny w każdym świecie obok osady
 const raid={p:null,node:null,st:null,auto:false,next:0,poll:0,busy:false,panel:null};
 if(!cave&&sb&&user&&!guest){
 const want=[...(ring3?[id(...ring3)]:[]),id(CX,CY+6),id(CX+1,CY+6),id(CX-1,CY+6),id(CX,CY+7),id(CX+2,CY+6),id(CX-2,CY+6),id(CX,CY+5)];
 raid.p=want.find(p=>!blocked.has(p)&&!places.some(s=>s.p===p)&&!mobs.some(m=>m.p===p))??null;
 if(raid.p!=null){
 raid.node=actor(raid.p,window.ZPF.monsterArt(8,0),'raidboss14');
 const bar=el('i','','rbar14'),tag=el('b','Rajd','rtag14');raid.node.append(tag,bar);raid.bar=bar;raid.tag=tag;
 raid.node.onclick=e=>{e.stopPropagation();if(fighting)return;if(dist(pos,raid.p)>2){const t=[raid.p+N,raid.p-1,raid.p+1,raid.p-N].find(p=>!blocked.has(p));route(t??raid.p)}else raidPanel(true)};
 }}
 async function raidCall(cmd){const {data,error}=await sb.rpc('pet_raid',{cmd});if(error)throw error;return data}
 function raidPaint(){const st=raid.st;if(!raid.node||!st||!st.max)return;const pct=Math.max(0,100*st.hp/st.max);raid.bar.style.setProperty('--pct',pct+'%');raid.tag.textContent=(st.killed?'✓ ':'')+st.name;raid.node.classList.toggle('dead14',!!st.killed);
 const P=raid.panel;if(!P)return;P.querySelector('.rhp14').style.setProperty('--pct',pct+'%');P.querySelector('.rhp14 span').textContent=st.killed?'POKONANY':st.hp+' / '+st.max+' HP';
 P.querySelector('.rme14').textContent='Twoje obrażenia: '+st.my.dmg+' · ciosy: '+st.my.hits+(st.my.hits<5&&!st.killed?' (min. 5 do nagrody)':'')+' · uczestnicy: '+st.n;
 const top=P.querySelector('.rtop14');top.replaceChildren();(st.top||[]).slice(0,3).forEach((t,i)=>top.append(el('span',['🥇','🥈','🥉'][i]+' '+t.nick+' · '+t.dmg)));
 const go=P.querySelector('.rgo14');
 if(guest||!user){go.textContent='Adoptuj pupila, by walczyć';go.disabled=true}
 else if(st.killed){if(st.my.claimed){go.textContent='Nagroda odebrana ✓';go.disabled=true}else if(st.my.hits>=5){go.textContent='🎁 Odbierz nagrodę';go.disabled=false}else{go.textContent='Za mało ciosów na nagrodę';go.disabled=true}}
 else{go.textContent=raid.auto?'⏸ Przestań bić':'⚔ Bij bossa!';go.disabled=false}}
 function raidPanel(show){if(!raid.node)return;if(!raid.panel){const P=el('div','','raid14');P.append(el('strong','','rname14'),el('div','','rhp14'),el('small','','rme14'),el('div','','rtop14'));P.querySelector('.rhp14').append(el('span'));
 P.append(btn('',async()=>{if(!raid.st)return;if(raid.st.killed){if(raid.busy)return;raid.busy=true;try{const r=await raidCall('claim');raid.st=r;sfx('chest');const fresh=await sb.rpc('pet_quest');if(fresh.data){home=fresh.data;renderLazy();hudRefresh()}
 talk.className='talk10 chest14d';talk.replaceChildren(el('small','Rajd · '+r.name),el('h3','Nagroda za rajd!'));const card=el('div','','loot14');card.style.setProperty('--q',inks[tier(r.loot)]);const ic=el('span');ic.append(gearIcon(r.loot,64));card.append(ic,el('b',ranks[tier(r.loot)]),el('p',label(r.loot)),el('p','+'+r.coins+' ZC · +'+r.gain+' XP'));talk.append(card,btn('Zamknij',()=>talk.close()));talk.showModal()}catch(e){log.textContent='Nie udało się odebrać nagrody.'}raid.busy=false;raidPaint();return}
 raid.auto=!raid.auto;raid.next=0;raidPaint()},'primary rgo14'));
 P.querySelector('.rname14').textContent='';screen.append(P);raid.panel=P}
 raid.panel.hidden=!show;if(raid.st)raid.panel.querySelector('.rname14').textContent='🐉 '+raid.st.name+' · wspólny boss dnia';raidPaint()}
 async function raidTick(t){if(!raid.node||dead)return;const near=dist(pos,raid.p)<=2,close=dist(pos,raid.p)<=9;
 if(raid.panel&&!raid.panel.hidden&&!near){raid.panel.hidden=true;raid.auto=false}
 if(near&&raid.panel?.hidden!==false&&raid.st?.max)raidPanel(true);
 if(t>=raid.poll&&(close||!raid.st)){raid.poll=t+4000;raid.last=t;try{const r=await raidCall('read');if(!r?.max)throw 0;raid.st=r;if(near)raidPanel(true);raidPaint()}catch{raid.poll=t+15000}}
 if(raid.auto&&near&&!fighting&&!raid.busy&&t>=raid.next&&raid.st&&!raid.st.killed){raid.busy=true;raid.next=t+1850;
 try{const r=await raidCall('hit');raid.st=r;pop(raid.node,(r.crit?'✦ ':'')+'−'+r.dmg,r.crit?'#ffe370':'#fff',r.crit?'crit14':'dmg14');sfx(r.crit?'crit':'hit');raid.node.firstElementChild?.animate([{filter:'brightness(2.4)'},{filter:'none'}],200);raid.beat=(raid.beat||0)+1;raid.beat%3?land.__act?.(raid.node,'h'):land.__act?.(raid.node,'a',(X(pos)-X(raid.p))*12,(Y(pos)-Y(raid.p))*12);me.firstElementChild?.animate([{transform:'translateY(0)'},{transform:'translateY(-10px)'},{transform:'none'}],220);sendRaid(r);if(r.killed){raid.auto=false;sfx('win');log.textContent='Boss rajdu pokonany! Odbierz nagrodę.'}}
 catch(e){const m=String(e?.message||'');if(m==='killed'){raid.auto=false;raid.poll=0}else if(m==='limit'){raid.auto=false;log.textContent='Limit 150 ciosów w rajdzie na dziś.'}else if(m!=='wait'){raid.auto=false;log.textContent='Nie udało się zaatakować bossa.'}}
 raid.busy=false;raidPaint()}}
 let sendRaid=()=>{};
 // bonus „na żywo” i noc (stan z serwera), złoty potwór (raz na godzinę w świecie)
 const liveBar=el('div','','live14');liveBar.hidden=true;let liveAt=0;
 async function liveTick(t){if(t<liveAt||!sb)return;liveAt=t+60000;try{const {data}=await sb.rpc('live_state');if(!data||dead)return;
 view.classList.toggle('night14',!!data.night&&!cave);liveBar.hidden=!data.live&&!data.night;liveBar.className='live14'+(data.live?' on':'');
 liveBar.textContent=small()?(data.live?'🔴 Na żywo ×2'+(data.night?' · 🌙 ×1,25':''):'🌙 Noc · łup ×1,25'):(data.live?'🔴 Zawlox na żywo – bonus ×2 XP i ZC'+(data.night?' · 🌙 noc ×1,25':''):'🌙 Noc – nocne potwory, łup ×1,25 i częstsze przedmioty')}catch{liveAt=t+120000}}
 const gold={node:null,p:null,st:null,at:0,busy:false};
 async function goldTick(t){if(cave||guest||!user||!sb||dead)return;
 if(t>=gold.at){gold.at=t+30000;gold.last=t;try{const {data}=await sb.rpc('pet_golden',{cmd:'read',k});if(dead||!data)return;gold.st=data;
 if(data.active&&!data.claimed){if(!gold.node){const free=spots.filter(p=>!mobs.some(m=>m.p===p)&&!chests.some(c=>c.p===p)&&dist(p,start)>5&&X(p)>2&&Y(p)>2&&X(p)<N-3&&Y(p)<H-3);if(free.length){gold.p=free[data.spot%free.length];
 gold.node=actor(gold.p,window.ZPF.monsterArt(8,1),'gold14');gold.node.title='Złoty potwór';
 log.textContent='✨ W okolicy pojawił się złoty potwór! Pierwszy, kto go dopadnie, dostaje 60 ZC.';sfx('chest')}}}
 else if(gold.node){gold.node.remove();gold.node=null;if(data.claimed&&!data.mine)log.textContent='Złotego potwora złapał '+(data.by||'inny gracz')+'.'}}catch{gold.at=t+60000}}
 if(gold.node&&!gold.busy&&!fighting&&dist(pos,gold.p)<=1){gold.busy=true;try{const {data,error}=await sb.rpc('pet_golden',{cmd:'hit',k});if(error)throw error;
 const gn=gold.node;gold.node=null;pop(gn,'+60 ZC','#ffe370','crit14');gn.classList.add('open14');setTimeout(()=>gn.remove(),700);sfx('win');sendGold();const fresh=await sb.rpc('pet_quest');if(fresh.data){home=fresh.data;renderLazy();hudRefresh()}log.textContent='Złapałeś złotego potwora! +60 ZC · +40 XP'}
 catch(e){log.textContent=e?.message==='taken'?'Ktoś był szybszy – złoty potwór już złapany.':'Złoty potwór uciekł.';gold.node?.remove();gold.node=null}gold.busy=false}}
 let sendGold=()=>{};
 // ---- sekrety i zakątki z dala od dróg; widać je dopiero z bliska (pets-sekrety.js, nagrody w pet_swiat) ----
 const S30=!cave&&M&&window.ZPS?window.ZPS.make(k,{N,H,cells,spots,start,places:places.map(s=>s.p),nests},(user?.id||'')+':'+dz.d):null,finds=[],matName=['Ławica w zatoczce','Kryształowa żyła','Omszały pień','Kwitnąca polanka'];
 const world=(cmd,n=0)=>sb.rpc('pet_swiat',{cmd,k,n}).then(({data,error})=>{if(error)throw error;return data});
 let findBusy=false,findAt=0;
 if(S30&&user&&!guest&&dz.d){
 const day=(Number(String(dz.d).slice(8,10))+k)%2,got=dz.se||[],nooks=home.game?.kat?.[k]||[];
 S30.secret.forEach((p,n)=>{if(got.includes(k+':'+n))return;const mat=n===1?1:2+day;finds.push({p,n,cmd:'secret',name:n?matName[mat]:'Ukryta skrzynia',node:actor(p,n?window.ZPS.rareArt(mat):window.ZPS.hiddenArt,'find30')})});
 S30.nook.forEach((p,n)=>{const node=actor(p,window.ZPS.nookArt(k,n),'find30 nook30');node.append(el('b',window.ZPS.nooks[k][n][0]));node.title=window.ZPS.nooks[k][n][0];finds.push({p,n,cmd:'nook',name:window.ZPS.nooks[k][n][0],node,done:nooks.includes(n)})});
 finds.forEach(o=>o.node.hidden=true)}
 const findNote=el('small','','find30n');
 function findCount(){if(!finds.length){findNote.hidden=true;return}findNote.textContent='Zakątki '+(home.game?.kat?.[k]||[]).length+'/3 · sekrety dziś '+(home.game?.dz?.se||[]).filter(s=>s.startsWith(k+':')).length+'/3'}
 function takeHome(r){home=r.home;offset=r.clock-Date.now()/1000;renderLazy();hudRefresh();findCount()}
 const gains=r=>[r.coins>0&&'+'+r.coins+' ZC',r.gain&&'+'+r.gain+' XP',r.oreGain&&'+'+r.oreGain+' rudy',r.qty&&items17[r.mat]+' ×'+r.qty,r.points&&'+'+r.points+' XP profesji'].filter(Boolean).join(' · ');
 const lootCard=id=>{const card=el('div','','loot14');card.style.setProperty('--q',inks[tier(id)]);const ic=el('span');ic.append(gearIcon(id,64));card.append(ic,el('b',ranks[tier(id)]),el('p',label(id)));return card};
 function findTick(){for(const o of finds){if(o.gone)continue;const d=dist(o.p,pos);if(!o.seen&&d<=4)o.seen=true;const hide=!o.seen&&d>4;if(o.node.hidden!==hide)o.node.hidden=hide;
 // z kilku kroków słychać tylko, w którą stronę zboczyć
 if(!o.told&&!o.seen&&!o.done&&d<=9){o.told=true;sfx('pop');pop(me,'✨','#fff176','crit14');log.textContent='Coś tu jest. Rozejrzyj się '+way24(X(o.p),Y(o.p))+'.'}}
 const o=finds.find(o=>!o.gone&&!o.done&&dist(o.p,pos)<=1);if(o&&!fighting&&!queue.length&&!talk.open&&!findBusy&&Date.now()>=findAt)takeFind(o)}
 async function takeFind(o){findBusy=true;try{const r=await world(o.cmd,o.n);if(dead)return;takeHome(r);sfx('chest');pop(o.node,o.cmd==='nook'?'Odkryto!':'Znaleziono!','#fff176','crit14');
 if(o.cmd==='nook'){o.done=true;release();queue=[];talk.className='talk10';talk.replaceChildren(el('small','Zakątek · '+region),el('h3',o.name));const pic=el('div','','nookpic30');pic.innerHTML=window.ZPS.nookArt(k,o.n);talk.append(pic,el('p',window.ZPS.nooks[k][o.n][1]),el('strong',gains(r),'ok14'));
 if(r.all)talk.append(el('p','Znasz już wszystkie zakątki tego świata. Oto nagroda dla odkrywcy:'),lootCard(r.loot));talk.append(btn('Idę dalej',()=>talk.close(),'primary'));talk.showModal()}
 else{o.gone=true;o.node.classList.add('open14');setTimeout(()=>o.node.hidden=true,700);log.textContent=o.name+': '+[r.loot!=null&&ranks[tier(r.loot)]+' • '+label(r.loot),gains(r)].filter(Boolean).join(' · ');if(r.loot!=null)pop(me,label(r.loot),inks[tier(r.loot)],'crit14')}}
 catch(e){const m=String(e?.message||'');findAt=Date.now()+(m==='wait'?1500:6000);if(m==='done'){o.cmd==='nook'?o.done=true:(o.gone=true,o.node.hidden=true)}else if(m!=='wait')log.textContent=m==='locked'?'Najpierw ukończ wcześniejsze światy.':'Nie udało się zapisać znaleziska. Podejdź jeszcze raz.'}finally{findBusy=false}}
 // ---- wydarzenia: o :05 kupiec na 15 minut, o :35 bestia na 15 minut; godzina i miejsce są wspólne dla wszystkich ----
 const ev30={key:'',kind:'',p:null,node:null,st:null,busy:false,auto:false,next:0,poll:0,last:0,wave:0,beat:0,panel:null,near:false},ready30=S30&&user&&!guest&&sb;
 const chip30=btn('',()=>{if(ev30.p!=null&&!fighting){hint(ev30.p,ev30.kind==='kupiec'?'Wędrowny kupiec':'Bestia');questBox.classList.remove('qopen')}},'chip30');chip30.hidden=true;
 const span30=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'),beast30=()=>window.ZPS.beasts[Math.floor(now()/3600)%8];
 function evClear(){ev30.node?.remove();ev30.node=null;ev30.p=null;ev30.kind='';ev30.st=null;ev30.auto=false;if(ev30.panel)ev30.panel.hidden=true}
 function evTick(t){if(!ready30||dead)return;const s=Math.floor(now()),slot=Math.floor(s/3600),sec=s%3600,won=ev30.kind==='bestia'&&ev30.st?.killed&&!ev30.st.my.claimed&&ev30.st.my.hits>=10;
 const kind=sec>=300&&sec<1200?'kupiec':sec>=2100&&(sec<3000||won)?'bestia':'',key=kind&&kind+slot;
 if(key!==ev30.key){const was=ev30.kind;evClear();ev30.key=key;ev30.kind=kind;if(!kind){if(was)log.textContent=was==='kupiec'?'Wędrowny kupiec ruszył w dalszą drogę.':'Bestia zniknęła w dziczy.'}
 else{ev30.p=S30.event(kind,slot);ev30.near=false;ev30.poll=0;
 if(kind==='kupiec'){ev30.node=actor(ev30.p,window.ZPS.merchantArt,'kupiec30');ev30.node.append(el('b','Wędrowny kupiec'));log.textContent='🛒 Na mapie stanął wędrowny kupiec. Odjedzie za '+span30(1200-sec)+'.'}
 else{ev30.node=actor(ev30.p,window.ZPF.monsterArt(slot%8,2),'raidboss14 bestia30');ev30.bar=el('i','','rbar14');ev30.tag=el('b',beast30(),'rtag14');ev30.node.append(el('u','','stomp30'),ev30.tag,ev30.bar);log.textContent='🐾 '+beast30()+' grasuje w okolicy! Zbierzcie się i pokonajcie bestię razem.'}
 sfx('chest');const p=ev30.p;ev30.node.onclick=e=>{e.stopPropagation();if(fighting)return;if(dist(pos,p)>1){beside({p})}else if(kind==='kupiec')shop30();else beastPanel(true)}}map(true)}
 const left=3000-sec,soon=sec>=1800&&sec<2100?2100-sec:0;
 const hide=kind!=='bestia'&&!soon;if(chip30.hidden!==hide)chip30.hidden=hide;chip30.disabled=!kind;setT(chip30,kind==='bestia'?'🐾 '+beast30()+(ev30.st?.killed?' · pokonany':' · '+span30(left)):soon?'🐾 Bestia za '+span30(soon):'');
 if(!kind)return;const d=dist(pos,ev30.p),near=d<=(kind==='bestia'?2:1);
 if(near&&!ev30.near&&!queue.length&&!fighting&&!talk.open){ev30.near=true;if(kind==='kupiec')shop30();else beastPanel(true)}if(d>2){ev30.near=false;if(ev30.panel&&!ev30.panel.hidden){ev30.panel.hidden=true}}
 if(kind==='bestia')beastTick(t,s,sec,d)}
 // bestia: wspólne życie we wszystkich światach, co 9 sekund tupnięcie, przed którym trzeba odskoczyć albo się osłonić
 function beastPaint(){const st=ev30.st;if(!ev30.node||!st)return;const pct=100*st.hp/st.max;ev30.bar.style.setProperty('--pct',pct+'%');setT(ev30.tag,(st.killed?'✓ ':'')+beast30());ev30.node.classList.toggle('dead14',!!st.killed);const P=ev30.panel;if(!P)return;
 P.querySelector('.rname14').textContent='🐾 '+beast30()+' · bestia godziny';P.querySelector('.rhp14').style.setProperty('--pct',pct+'%');P.querySelector('.rhp14 span').textContent=st.killed?'POKONANA':st.hp+' / '+st.max+' HP';
 P.querySelector('.rme14').textContent=st.killed?'Twoje obrażenia: '+st.my.dmg+' · uczestnicy: '+st.n:'Odskocz z czerwonego kręgu. W grupie bijecie o 25% mocniej. Ciosy: '+st.my.hits+(st.my.hits<10?' (min. 10 do nagrody)':'')+' · uczestnicy: '+st.n;
 P.querySelector('.rtop14').replaceChildren(...(st.top||[]).map((x,i)=>el('span',['🥇','🥈','🥉'][i]+' '+x.nick+' · '+x.dmg)));
 const go=P.querySelector('.rgo14'),full=(home.game?.dz?.be||0)>=3;go.disabled=st.killed&&(st.my.claimed||st.my.hits<10||full);go.textContent=st.killed?st.my.claimed?'Nagroda odebrana ✓':st.my.hits<10?'Za mało ciosów na nagrodę':full?'Masz już 3 nagrody za dzisiaj':'🎁 Odbierz nagrodę':ev30.auto?'⏸ Przestań bić':'⚔ Bij bestię!'}
 function beastPanel(show){if(!ev30.panel){const P=el('div','','raid14');P.append(el('strong','','rname14'),el('div','','rhp14'),el('small','','rme14'),el('div','','rtop14'));P.querySelector('.rhp14').append(el('span'));
 P.append(btn('',()=>{if(!ev30.st)return;if(ev30.st.killed){beastPrize();return}ev30.auto=!ev30.auto;ev30.next=0;beastPaint()},'primary rgo14'));screen.append(P);ev30.panel=P}
 ev30.panel.hidden=!show||!ev30.st;beastPaint()}
 async function beastPrize(){if(ev30.busy)return;ev30.busy=true;try{const r=await world('claim');if(dead)return;ev30.st=r;takeHome(r);sfx('win');talk.className='talk10 chest14d';talk.replaceChildren(el('small','Bestia · '+beast30()),el('h3','Bestia pokonana!'),lootCard(r.loot),el('p',gains(r)),btn('Zamknij',()=>talk.close()));talk.showModal()}
 catch(e){log.textContent=e?.message==='limit'?'Masz już 3 nagrody za bestie na dziś.':'Nie udało się odebrać nagrody.'}ev30.busy=false;beastPaint()}
 async function beastTick(t,s,sec,d){const near=d<=2;
 if(t>=ev30.poll&&(d<=12||!ev30.st)&&!ev30.busy){ev30.poll=t+4000;ev30.last=t;const key=ev30.key;try{const r=await world('read');if(dead||ev30.key!==key)return;if(!ev30.busy)ev30.st=r;if(near)beastPanel(true);beastPaint()}catch{ev30.poll=t+15000}}
 if(!ev30.st||ev30.st.killed||sec>=3000){ev30.node?.classList.remove('warn30');return}
 // fala co 9 s, przez ostatnie 2 s widać krąg
 const beat=Math.floor(s/9),warn=s%9>=7&&d<=9;if(ev30.node.classList.contains('warn30')!==warn){ev30.node.classList.toggle('warn30',warn);if(warn&&near)sfx('pop')}
 if(ev30.wave!==beat){const first=!ev30.wave;ev30.wave=beat;if(!first&&d<=9){land.__act?.(ev30.node,'a',0,8);if(near&&(ev30.auto||ev30.st.my.hits)){const t0=Date.now(),miss=t0<evade,dmg=miss?0:Math.round(max*.6*(t0<shield?.25:1));v.hp=Math.max(0,v.hp-dmg);pop(me,miss?'Unik!':'−'+dmg,miss?'#96f4ff':'#ff948a',miss?'':'hurt14');if(!miss)sfx('hurt');paint();
 if(!v.hp){ev30.auto=false;ev30.panel&&(ev30.panel.hidden=true);queue=[];release();pos=start;save();place(me,pos);camera();v.hp=Math.ceil(max*.5);paint();log.textContent='Bestia cię powaliła. Odskakuj, gdy ziemia robi się czerwona.';return}}}}
 if(ev30.auto&&near&&!fighting&&!ev30.busy&&t>=ev30.next){ev30.busy=true;ev30.next=t+1850;const key=ev30.key;
 try{const r=await world('hit');if(dead||ev30.key!==key)return;ev30.st=r;pop(ev30.node,(r.crit?'✦ ':'')+'−'+r.dmg,r.crit?'#ffe370':'#fff',r.crit?'crit14':'dmg14');sfx(r.crit?'crit':'hit');land.__act?.(ev30.node,'h');me.firstElementChild?.animate([{transform:'translateY(0)'},{transform:'translateY(-10px)'},{transform:'none'}],220);sendBeast(r);if(r.killed){ev30.auto=false;sfx('win');log.textContent=beast30()+' pokonany! Odbierz nagrodę.'}}
 catch(e){const m=String(e?.message||'');if(m==='killed')ev30.poll=0;if(m!=='wait'){ev30.auto=false;if(m!=='killed')log.textContent=m==='gone'?'Bestia zniknęła w dziczy.':'Nie udało się zaatakować bestii.'}}finally{ev30.busy=false}beastPaint()}}
 let sendBeast=()=>{};
 // kupiec: cztery towary na godzinę, każdy do kupienia raz
 async function shop30(){release();queue=[];talk.className='talk10 shop30';const close=btn('Zamknij',()=>talk.close());talk.replaceChildren(el('small','Tylko przez chwilę'),el('h3','Wędrowny kupiec'),el('p','Patrzy na mapę i mruczy pod nosem…'),close);if(!talk.open)talk.showModal();const list=el('div','','offers30');
 const show=r=>{if(!talk.open||!talk.classList.contains('shop30'))return;const best=Math.max(0,...Object.values(home.pets).map(p=>level(p.xp)));list.replaceChildren(...r.oferta.map((o,n)=>{const row=el('div','','offer30'),pic=el('span'),gone=(r.kup||[]).includes(k+':'+n),need=o.t==='gear'?[1,1,10,25,45,65][tier(o.i)]:1;
 if(o.t==='gear'){pic.append(gearIcon(o.i,46));row.style.setProperty('--q',inks[tier(o.i)])}else pic.innerHTML=goodArt(o.t==='ore'?12:o.i);
 const b=btn(gone?'Kupione':need>best?'Od poz. '+need:o.c+' ZC',async()=>{b.disabled=true;try{const q=await world('buy',n);if(dead)return;takeHome(q);sfx('chest');log.textContent='Kupiono: '+nm+'.';show(q)}catch(e){const m=String(e?.message||'');note.textContent=m==='funds'?'Masz za mało Z Coins.':m==='gone'?'Kupiec już odjechał.':m==='level'?'Twój pupil ma za niski poziom.':'Nie udało się kupić. Spróbuj ponownie.';b.disabled=false}},gone||need>best?'':'primary');
 b.disabled=gone||need>best;const nm=o.t==='gear'?ranks[tier(o.i)]+' • '+label(o.i):(o.t==='ore'?'Ruda':items17[o.i])+' ×'+o.n;row.append(pic,el('b',nm),b);return row}));note.textContent='Masz '+home.balance+' ZC. Każdą rzecz kupisz raz.'};
 const note=el('p','','hint20');try{const r=await world('read');if(dead||!talk.open||!talk.classList.contains('shop30'))return;talk.replaceChildren(el('small','Tylko przez chwilę'),el('h3','Wędrowny kupiec'),el('p','„Dziś tu, za chwilę gdzie indziej. Wybieraj szybko, dwa razy nie proponuję.”'),list,note,close);show(r)}catch{if(talk.open)talk.querySelector('p').textContent='Kupiec jest zajęty. Podejdź jeszcze raz za chwilę.'}}
 async function openChest(c){
 if(chestBusy||c.done||c.lock)return;chestBusy=true;release();queue=[];
 const {data:r,error}=await sb.rpc('pet_quest',{op:'chest',choice:k,target:String(c.i)});chestBusy=false;
 if(error){const m=String(error.message||'');if(m.includes('done')){c.done=true;c.node.hidden=true;c.ready=now()+1800}else log.textContent='Nie udało się otworzyć skrzyni.';return}
 c.done=true;c.lock24=false;c.node.classList.add('open14');sfx('chest');setTimeout(()=>c.node.hidden=true,700);
 home=r;offset=r.clock-Date.now()/1000;renderLazy();hudRefresh();
 const n=r.loot;c.ready=r.game.dz.ready[k+':'+c.i];c.next=r.game.dz.ch[k*4+c.i];
 screen.querySelector('.loot14t')?.remove();const card=el('button','','loot14t');card.type='button';card.style.setProperty('--q',inks[tier(n)]);const ic=el('span');ic.append(gearIcon(n,46));
 const txt=el('div');txt.append(el('small',chestNames[r.chest]+' · odnowienie za 30 min'),el('b',ranks[tier(n)]),el('p',label(n)));card.append(ic,txt);card.title='Zobacz w Sprzęcie';
 card.onclick=()=>{card.remove();invPart='gear';openPanel('sprzet')};screen.append(card);setTimeout(()=>card.remove(),5200);
 log.textContent='Skrzynia: '+ranks[tier(n)]+' • '+label(n)}
 let VW=0,VH=0,camKey='';const dark=el('div','','dark14');view.append(dark);
 // przy brzegu świata kamera jedzie dalej o szerokość okienek, żeby nic nie zasłaniało mapy (góra, prawo, dół, lewo)
 let rim26=[0,0,0,0];const rims=()=>{const z=cz(),q=!small()?[76,262,124,322]:VH>VW?[172,0,196,0]:[64,120,64,150];rim26=q.map(n=>Math.round(n/z))};
 function edge26(v,view,map,a,b){const lo=view-map-b;return lo>a?(lo+a)/2:Math.max(lo,Math.min(a,v))}
 function camera(){if(!VW){VW=view.clientWidth;VH=view.clientHeight;rims()}if(!VW)return;const vw=VW,vh=VH,W=N*size,T=H*size;let x=vw/2-X(pos)*size-27,y=vh/2-Y(pos)*size-27;x=edge26(x,vw,W,rim26[3],rim26[1]);y=edge26(y,vh,T,rim26[0],rim26[2]);const ck=Math.round(x)+','+Math.round(y)+','+pos;if(ck===camKey)return;camKey=ck;if(PH.game){const nx=Math.round(x),ny=Math.round(y);if(!PH.cur){PH.cur=[nx,ny];PH.from=[nx,ny];PH.to=[nx,ny];PH.t0=0;land.style.transform='translate3d('+nx+'px,'+ny+'px,0)';PH.cam?.setScroll(-nx,-ny)}else{PH.from=PH.cur.slice();PH.to=[nx,ny];PH.t0=performance.now();PH.idle=0;try{PH.game.loop.wake()}catch{}}}else land.style.transform='translate3d('+Math.round(x)+'px,'+Math.round(y)+'px,0)';dark.style.transform='translate3d('+Math.round(x+X(pos)*size+27)+'px,'+Math.round(y+Y(pos)*size+27)+'px,0)'}
 let calmAt=0;function track(){
 const dx=X(den)-X(pos),dy=Y(den)-Y(pos),d=dist(pos,den);
 setH(boss,cave||d>6);const place=closest();setH(nearby,!place||fighting||!!queue.length);if(place)setT(nearby,'💬 '+place.name+(small()?'':' · E'));
 setT(bar,cave?(Y(pos)>10?'Piętro '+caveFloor+'/5  •  Relikt ↑':'Piętro '+caveFloor+'/5  •  Relikt na północy'):revealed.has(key)?'Boss • złoty punkt':(d<7?bosses[k]:d<12?'Ślady są świeże':Math.abs(dx)>Math.abs(dy)?dx>0?'Trop na wschód':'Trop na zachód':dy>0?'Trop na południe':'Trop na północ'));
 for(const c of chests)if(c.done&&c.ready<=now()&&dist(pos,c.p)>1){
 c.done=false;c.t=c.next;c.node.remove();c.node=actor(c.p,chestArt(c.t),'chest14 tier'+c.t);c.node.title=chestNames[c.t];
 }
 for(const c of chests)if(c.skip&&dist(pos,c.p)>1)c.skip=false;const ch=chests.find(c=>!c.done&&!c.lock&&!c.skip&&dist(pos,c.p)<=1);if(ch&&!fighting&&!queue.length&&!talk.open){const st=misOf(k);if(!guest&&!ch.lock24&&st.on&&misDef(k,st.n)?.type==='chest'&&!misReady(k))lockPick(ch);else openChest(ch)}
 if(traces.length)heat24();
 const tr=traces.find(o=>dist(pos,o.p)<=1);if(tr&&!fighting&&!queue.length)findTrace(tr);
 const by=mobs.filter(m=>m.back<=now()&&dist(pos,m.p)<=1),m=by.find(m=>!m.nest)||by[0],gl=m?.nest?guards(m):0;
 focus=!cave&&d<=1?'boss':m;
 // telefon: umiejętności tylko przy zagrożeniu; leczenie zostaje, gdy brakuje zdrowia
 if(small()){const near=fighting||!!focus||mobs.some(m=>!m.node.hidden&&dist(pos,m.p)<=4)||!!raid.node&&!raid.st?.killed&&dist(pos,raid.p)<=3||ev30.kind==='bestia'&&!ev30.st?.killed&&dist(pos,ev30.p)<=4||!!document.querySelector('.tut14');if(near)calmAt=Date.now()+1500;const calm=Date.now()>calmAt;if(calm!==dock.classList.contains('calm20'))dock.classList.toggle('calm20',calm);const hurt=(vitals.get(statusKey)?.hp??max)<max;if(hurt!==dock.classList.contains('hurt20'))dock.classList.toggle('hurt20',hurt)}
 const dis=!focus||fighting||!!queue.length;if(action.disabled!==dis)action.disabled=dis;
 setT(action,fighting?'Walka…':focus==='boss'?(guest||bossReady(k)?'Walcz z bossem':'Boss · misje '+misOf(k).n+'/'+ALL):gl?'Najpierw strażnicy: '+gl:m?'Atakuj · '+foeName(m):'Podejdź do celu');
 if(gl)action.disabled=true;
 if(!guest&&focus&&focus!=='boss'&&nextLocked())action.disabled=true;
 }
 function route(dest){
 arrival=null;spot=null;if(fighting||paused()||blocked.has(dest))return;
 const prev=new Map([[pos,null]]),list=[pos];
 for(const p of list){if(p===dest)break;for(const n of [p-1,p+1,p-N,p+N])if(!blocked.has(n)&&!prev.has(n)){prev.set(n,p);list.push(n)}}
 if(!prev.has(dest))return;queue=[];for(let p=dest;p!==pos;p=prev.get(p))queue.unshift(p);wake();
 }
 view.onclick=e=>{const r=land.getBoundingClientRect(),z=cz(),x=Math.floor((e.clientX-r.left)/z/size),y=Math.floor((e.clientY-r.top)/z/size);if(x>0&&x<N-1&&y>0&&y<H-1){let to=id(x,y);if(freeOn()&&blocked.has(to))to=[-1,1,N,-N,N-1,N+1,-N-1,-N+1].map(d=>to+d).filter(p=>!blocked.has(p)).sort((p,q)=>Math.hypot(X(p)-X(pos),Y(p)-Y(pos))-Math.hypot(X(q)-X(pos),Y(q)-Y(pos)))[0]??to;route(to);const gx=(e.clientX-r.left)/z,gy=(e.clientY-r.top)/z;if(queue.length&&freeOn()&&to===id(x,y)&&!hits(gx,gy))spot=[gx,gy];wake()}};
const hud=el('div','','hud9'),dock=el('div','','dock9'),mini=el('canvas','','mini9'),stick=el('div','','stick9'),handle=el('i'),questBox=el('div','','quest9');
 let SM=setOf(gear).mult,[atk,def,life,speed,luck,crit]=slots.map((_,i)=>trainedStat(gear[i],i,SM)),pet=home.pets[home.active],lv=level(pet?.xp||0),max=vital(life,lv),mpMax=100+Math.floor(luck/2);
 const statusKey=(user?.id||'guest')+':'+home.active;
 if(!vitals.has(statusKey))vitals.set(statusKey,{hp:max,mp:mpMax,cd:[0,0,0,0]});
 const v=vitals.get(statusKey);afterUse=n=>{if(dead)return;if(n===4)v.mp=mpMax;if(n===5||n===6)v.hp=max;paint()};bodyFull=n=>n===4?v.mp>=mpMax:n===5||n===6?v.hp>=max:false;v.hp=Math.min(max,v.hp);v.mp=Math.min(mpMax,v.mp);
 const icon=el('div','','avatar9');icon.innerHTML=dressed(idx(home.active||'cat'),pet?.xp||0,gear);
 const info=el('div','','hudinfo14'),health=el('div','','meter9'),mana=el('div','','meter9 blue9'),xpb=el('div','','xp14'),hName=el('strong'),hSub=el('small','','hsub14');
 const adoptable=()=>order.filter(canAdopt).length;let lastPets=adoptable();
 let lastLv=level(home.pets[home.active]?.xp||0);
 hudRefresh=()=>{const p=home.pets[home.active];if(p&&!guest){const L2=level(p.xp);if(L2>lastLv){sfx('level');pop(me,'Awans! Poz. '+L2,'#ffe370','crit14')}lastLv=L2;if(evoCheck()){const look=dressed(idx(home.active),p.xp,home.game?.gear);icon.innerHTML=look;reskin(me,look)}const n=adoptable();if(n>lastPets){sfx('win');pop(me,'Nowy pupil czeka!','#7af2dc','crit14');setTimeout(()=>{if(!dead)log.textContent='Możesz przygarnąć nowego pupila. Zajrzyj do zakładki Pupil.'},1800)}lastPets=n}if(guest||!p){hName.textContent='Trening · bez pupila';hSub.textContent='Trening • bez nagród';xpb.style.setProperty('--pct','0%');return}
 const L=level(p.xp),P=lvProg(p.xp);hName.textContent=p.name+' · Poz. '+L;hSub.innerHTML='';hSub.append(el('span',(L===100?'MAX':P.have+' / '+P.need+' XP')),el('b',home.balance+' ZC','zc14'));xpb.style.setProperty('--pct',P.pct+'%')};
 gearSync=()=>{if(dead||guest)return false;gear=home.game?.gear||{};pet=home.pets[home.active];lv=level(pet?.xp||0);power=petPower();SM=setOf(gear).mult;[atk,def,life,speed,luck,crit]=slots.map((_,i)=>trainedStat(gear[i],i,SM));max=vital(life,lv);mpMax=100+Math.floor(luck/2);
 v.hp=Math.min(max,v.hp);v.mp=Math.min(mpMax,v.mp);const look=dressed(idx(home.active||'cat'),pet?.xp||0,gear);icon.innerHTML=look;reskin(me,look);hudRefresh();misPaint();paint();track();const pw=$('adventure').querySelector('.power14');if(pw)pw.textContent=power+' mocy';return true};
 hudRefresh();info.append(hName,health,mana,xpb,hSub);hud.append(icon,info);
 const fold=btn('Dziennik',()=>{if(fighting)return;fold.textContent=document.body.classList.toggle('reading9')?'Wróć na mapę':'Dziennik';queue=[];direction=0;window.scrollTo(0,0)},'fold9');
 const fs=btn('⛶',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{log.textContent='Tryb pełnoekranowy jest niedostępny w tej przeglądarce.'}},'fs9');fs.title='Pełny ekran';fs.hidden=!document.fullscreenEnabled;
 const mute=btn(sound.on?'🔊':'🔇',()=>{sound.on=!sound.on;try{localStorage.setItem('zpSound',sound.on?'1':'0')}catch{}mute.textContent=sound.on?'🔊':'🔇';if(sound.on)sfx('pop')},'mute14');mute.title='Dźwięki gry (włącz/wyłącz)';
 const EMO=['👋','😂','🔥','💀','❤️','😮'],emoBtn=btn('😊',()=>emoBox.hidden=!emoBox.hidden,'emo14'),emoBox=el('div','','emobox14');emoBox.hidden=true;emoBtn.title='Emotki (klawisze 5–0)';
 EMO.forEach((e,i)=>{const b=btn(e,()=>{emote(i);emoBox.hidden=true});b.title=e+' · klawisz '+((i+5)%10);b.setAttribute('aria-label','Emotka '+e);emoBox.append(b)});
 const helpB=btn('?',()=>tutorial(true),'help14');helpB.title='Samouczek – jak grać';
 let emoAt=0,sendEmote=()=>{};
 let closeGuide=()=>{};
 function tutorial(force){if(!force&&document.querySelector(".tut14"))return;
 const id='zpGuide22.'+(guest?'demo':user?.id);
 try{if(!force&&localStorage.getItem(id))return}catch{}
 closeGuide();
 const steps=[
 ['.hud9','Pierwsze kroki',guest?'Grasz treningowo. Aby zapisywać postęp i odbierać nagrody, zaloguj się i adoptuj kota, psa lub królika.':'Na górze znajdziesz zdrowie, manę, poziom i saldo Z Coins. Na początek rusz do Gospody na Zielonej polanie.'],
 [small()?'.stick9':'.sprite.player','Ruch i mapa',small()?'Przesuń joystick lub dotknij celu na mapie. Na minimapie turkusowe punkty oznaczają postacie, a czerwone potwory.':'Kliknij cel na mapie lub użyj WASD albo strzałek. Podejdź do postaci i naciśnij E, żeby porozmawiać.'],
 ['.quest9','Pierwszy rozdział','Sprawdź bieżący cel. Porozmawiaj w Gospodzie, szukaj śladów i podążaj za wskazówkami do bossa. W panelu Światy wybierzesz rozdział.'],
 ['.dock9','Pierwsza walka','Podejdź do potwora i wybierz „Atakuj”. Pilnuj many i używaj umiejętności pupila.'+(small()?'':' Skróty klawiaturowe to 1–4 i R.')+' Polowania dają XP i Z Coins.'],
 ['.compass9','Skrzynie na mapie','Podejdź do pomarańczowej kropki, żeby zebrać sprzęt. W każdym świecie są cztery skrzynie. Każda odnawia się po 30 minutach.'],
 ['.quest9','Misje mieszkańców','W każdym świecie mieszkają trzy osoby z misjami. Szukaj znaku „!” nad postacią. Bieżącą misję widać w ramce zadania, a „Wskazówka” powie, w którą stronę iść. Resztę znajdź samodzielnie.'],
 ['.compass9','Gniazda potworów','Duży czerwony punkt to gniazdo. Pokonaj czterech strażników, potem zniszcz gniazdo. Zawsze zostawia przedmiot, rudę i więcej Z Coins.'],
 ['[data-tab="sprzet"]','Ubierz pupila','Otwórz Ekwipunek i wybierz część Sprzęt. Porównaj statystyki i załóż najlepsze przedmioty. Rzadkie rzeczy pupil nosi od 10. poziomu, epickie od 25., legendarne od 45., a mityczne od 65. Zbędny sprzęt możesz rozłożyć na rudę do ulepszeń. W zakładce Skrzynki kupisz kolejne przedmioty za ZC. Lepsze skrzynki otwierają się na 10., 25., 45. i 65. poziomie pupila.'],
 ['[data-tab="jobs"]','Zacznij od zbierania','W Profesjach wybierz łowisko, kopalnię, las lub zioła. Użyj „Prowadź na miejsce”. Możesz rozwijać wszystkie siedem profesji na jednym koncie.'],
 ['[data-tab="jobs"]','Ryby i kryształy','Wędkarstwo • dotknij ryby i przytrzymuj zwijanie z przerwami, by utrzymać wskaźnik w zielonym polu. Górnictwo • klikaj podświetlone bloki obok kilofa i szukaj kryształów.'],
 ['[data-tab="jobs"]','Drewno i zioła','Drwal • uderz po stronie bez gałęzi, gdy znacznik przechodzi przez zielone pole. Dziesięć trafień kończy rundę. Zielarstwo • przytrzymaj roślinę ze wzoru i puść w zielonej strefie.'],
 ['[data-tab="jobs"]','Pierwsze ulepszenie','Zbierz 3 kryształy i 3 drewna. Otwórz Profesje → Narzędzia i wybierz „Wytwórz”. Ulepszenia do +4 zwiększają zbiory. Na telefonie przewijaj zakładki w bok.'],
 ['[data-tab="jobs"]','Warsztat','Alchemia wymaga właściwej kolejności składników, gotowanie kontroli temperatury, a kowalstwo celnych uderzeń. Zdobądź co najmniej 20%. Przy słabszym wyniku zachowasz składniki.'],
 ['[data-tab="jobs"]','Zarób pierwsze Z Coins','W Magazynie i w Ekwipunku sprawdzisz zapasy. Na Rynku sprzedasz kupcowi do 10 sztuk naraz lub wystawisz ofertę dla innych. W Mistrzostwie znajdziesz zamówienie dnia za 60 ZC.'],
 ['.compass9','Sekrety i wydarzenia','Zejdź ze ścieżki. Z dala od dróg czekają co dzień trzy sekrety, a w każdym świecie są trzy zakątki do odkrycia. Pięć minut po pełnej godzinie przyjeżdża wędrowny kupiec, a 35 minut po niej pojawia się bestia, którą najlepiej bić w kilka osób.'],
 ['.compass9','Co dalej?','Złoty punkt to boss. Wpuści cię dopiero po 15 misjach mieszkańców. Fioletowy punkt prowadzi do groty, różowy oznacza wspólny rajd. Sprawdź też Arenę i wyzwij innego gracza. Do przewodnika wrócisz przyciskiem „?”.']
 ];
 let i=0;
 const box=el('div','','tut14'),txt=el('p'),cnt=el('small'),heading=el('strong'),nx=btn('Dalej',()=>{i++;show()},'primary'),prev=btn('Wstecz',()=>{if(i>0)i--;show()}),sk=btn('Pomiń',end);
 box.setAttribute('role','region');box.setAttribute('aria-label','Samouczek');txt.setAttribute('aria-live','polite');
 box.append(cnt,heading,txt,el('div','','tutb14'));box.lastChild.append(sk,prev,nx);document.body.append(box);
 let tg;
 function cleanup(){tg?.classList.remove('tutfocus14');box.remove();window.removeEventListener('resize',show)}
 closeGuide=cleanup;
 function end(){cleanup();try{localStorage.setItem(id,'1')}catch{}}
 function show(){
 tg?.classList.remove('tutfocus14');if(i>=steps.length){end();return}
 const [sel,label,body]=steps[i];tg=screen.querySelector(sel);
 if(!tg?.getClientRects().length)tg=null;
 cnt.textContent='ZAWLOX PETS   •   '+(i+1)+' / '+steps.length;heading.textContent=label;txt.textContent=body;
 prev.disabled=!i;nx.textContent=i===steps.length-1?'Graj':'Dalej';
 const bw=Math.min(354,innerWidth-24);box.style.width=bw+'px';
 const r=tg?.getBoundingClientRect(),h=box.offsetHeight;
 let y=(innerHeight-h)/2;
 if(r&&r.width>0&&r.left>=0&&r.right<=innerWidth&&(r.bottom+h+24<innerHeight||r.top>h+24)){
 if(!sel.startsWith('['))tg.classList.add('tutfocus14');
 y=r.bottom+h+24<innerHeight?r.bottom+10:r.top-h-10}
 box.style.left=Math.max(12,(innerWidth-bw)/2)+'px';box.style.top=Math.max(12,y)+'px'
 }
 window.addEventListener('resize',show);show()
 }
 function bubble(node,txt){node.querySelector('.say14')?.remove();const b=el('span',txt,'say14');node.append(b);setTimeout(()=>b.remove(),2600)}
 function emote(i){if(Date.now()<emoAt||!EMO[i])return;emoAt=Date.now()+1500;bubble(me,EMO[i]);sfx('pop');sendEmote(i)}
 const compass=el('div','','compass9');const BIG=()=>compass.classList.contains('big');
 const legend=el('div','','legend14');[['#fff','Ty'],['#3d8bff','Gracze'],['#94fff5','Postacie'],['#bc9fff',cave?'Schody':'Grota'],['#ffcf41','Boss'],['#ff815e','Potwory'],['#ff5a3c','Gniazda'],['#fff176',cave?'Cel misji':'Misje'],['#ffa94d','Skrzynie'],['#ff4d8d','Rajd'],...(S30?[['#8dffb8','Sekrety'],['#ffb0f0','Wydarzenia']]:[])].forEach(([c,t])=>{const i=el('span',t);i.style.setProperty('--c',c);legend.append(i)});
 compass.append(mini,el('b',region),findNote,legend);
 const smallMQ=matchMedia('(max-width:760px),(max-height:520px) and (orientation:landscape)'),small=()=>smallMQ.matches;
 // nazwa znacznika: myszą po najechaniu, palcem po dotknięciu na dużej mapie; drugie dotknięcie prowadzi na miejsce
 const dots24=[],name24=el('span','','name24');name24.hidden=true;let held24=null;
 const over24=e=>{const r=mini.getBoundingClientRect(),q=mini.width/r.width,x=(e.clientX-r.left)*q,y=(e.clientY-r.top)*q,pad=(e.pointerType==='touch'||touch24?16:5)*q;let best=null,d=1e9;for(const o of dots24){const v=Math.hypot(o.x-x,o.y-y);if(v<=o.r+pad&&v<d){d=v;best=o}}return best};
 let touch24=false;const show24=o=>{held24=o&&o.name+o.p;if(!o){name24.hidden=true;return}name24.textContent=o.name;name24.hidden=false;const r=mini.clientWidth/mini.width,w=name24.offsetWidth/2,max=compass.clientWidth-4;name24.style.left=Math.max(w+4,Math.min(max-w,mini.offsetLeft+o.x*r))+'px';const top=mini.offsetTop+(o.y-o.r)*r-6;name24.classList.toggle('low',top<30);name24.style.top=(top<30?mini.offsetTop+(o.y+o.r)*r+6:top)+'px'};
 mini.addEventListener('pointerdown',e=>{touch24=e.pointerType==='touch'});
 mini.addEventListener('pointermove',e=>{if(e.pointerType!=='touch')show24(over24(e))});mini.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch')show24(null)});
 mini.onclick=e=>{if(moved25){moved25=false;return}if(small()&&!BIG()){bigMap(true);return}
 if(touch24){const o=over24(e);if(o&&held24!==o.name+o.p){show24(o);return}}show24(null);
 const r=mini.getBoundingClientRect(),x=Math.floor(MV.x+(e.clientX-r.left)/r.width*MV.w),y=Math.floor(MV.y+(e.clientY-r.top)/r.height*MV.h),p=id(x,y);
 if(x>=0&&y>=0&&x<N&&y<H&&seen.has(p)&&!blocked.has(p)&&!fighting){arrival=null;route(p)}
 if(BIG())bigMap(false)};
 const bigMap=on=>{show24(null);pan25=null;fing.clear();compass.classList.toggle('big',on);zoomB.textContent=on?'✕':'⤢';zoomB.title=on?'Zamknij mapę':'Pokaż całą mapę';zoomB.setAttribute('aria-label',zoomB.title);paint25();map(true)};const zoomB=btn('⤢',()=>bigMap(!BIG()),'zoom20');zoomB.title='Pokaż całą mapę';zoomB.setAttribute('aria-label',zoomB.title);compass.append(zoomB);
 compass.append(name24);mini.setAttribute('aria-label','Mapa. Kliknij odkryte miejsce, aby tam pójść');
 const ctx=mini.getContext('2d'),seen=new Set();
 // odkryte pola, po jednym bicie na pole. Świat pamięta je na stałe, grota do odświeżenia strony, bo codziennie układa się inaczej
 const seenId=cave?saveKey:'zpmapa.'+(user?.id||'demo')+'.'+k;let seenT=0;
 const seenSave=()=>{clearTimeout(seenT);seenT=0;const B=new Uint8Array(Math.ceil(N*H/8));for(const p of seen)B[p>>3]|=1<<(p&7);let t='';for(const b of B)t+=String.fromCharCode(b);const v=N+'x'+H+':'+btoa(t);seenBook.set(seenId,v);if(!cave)try{localStorage.setItem(seenId,v)}catch{}};
 const seenLoad=()=>{let v=seenBook.get(seenId);if(!cave)try{v??=localStorage.getItem(seenId)}catch{}const [d,b]=String(v||'').split(':');if(d!==N+'x'+H||!b)return;try{const t=atob(b);for(let p=0;p<N*H;p++)if(t.charCodeAt(p>>3)>>(p&7)&1){seen.add(p);fogC.clearRect(X(p),Y(p),1,1)}}catch{}};
 let mapAt=0,mapPos=-1;
 // ---- przybliżanie minimapy: kółko, przyciski + i −, dwa palce; na dużej mapie także przesuwanie ----
 let pan25=null,moved25=false,sharp=false;
 const zoomLow=()=>BIG()||cave?1:30/N,zoomOf=()=>Math.max(zoomLow(),Math.min(4,mapZoom[BIG()?1:0]));
 const plusB=btn('+',()=>zoom25(1.5),'pm25'),minusB=btn('−',()=>zoom25(1/1.5),'pm25');plusB.title='Przybliż mapę';minusB.title='Oddal mapę';plusB.setAttribute('aria-label',plusB.title);minusB.setAttribute('aria-label',minusB.title);
 const pmBox=el('div','','pmbox25');pmBox.append(plusB,minusB);compass.append(pmBox);
 // punkt pod kursorem (cx, cy: ułamek szerokości i wysokości) zostaje w miejscu
 function zoom25(f,cx=.5,cy=.5){const wx=MV.x+MV.w*cx,wy=MV.y+MV.h*cy,old=zoomOf();mapZoom[BIG()?1:0]=Math.max(zoomLow(),Math.min(4,old*f));const q=old/zoomOf();
 if(BIG())pan25=zoomOf()<=1?null:[wx+MV.w*q*(.5-cx),wy+MV.h*q*(.5-cy)];show24(null);paint25()}
 let draw25=0;const paint25=()=>{draw25||=requestAnimationFrame(()=>{draw25=0;if(dead)return;map(true);plusB.disabled=zoomOf()>=4;minusB.disabled=zoomOf()<=zoomLow()+.001})};
 const frac=(x,y)=>{const r=mini.getBoundingClientRect();return[(x-r.left)/r.width,(y-r.top)/r.height]};
 mini.addEventListener('wheel',e=>{e.preventDefault();zoom25(Math.exp(-Math.max(-120,Math.min(120,e.deltaY*(e.deltaMode?30:1)))*.0032),...frac(e.clientX,e.clientY))},{passive:false});
 const fing=new Map();
 mini.addEventListener('pointerdown',e=>{if(!fing.size)moved25=false;fing.set(e.pointerId,[e.clientX,e.clientY,e.clientX,e.clientY]);if(BIG())try{mini.setPointerCapture(e.pointerId)}catch{}});
 mini.addEventListener('pointermove',e=>{const f=fing.get(e.pointerId);if(!f||!BIG())return;const before=[...fing.values()].map(q=>q.slice()),dx=e.clientX-f[0],dy=e.clientY-f[1];
 if(fing.size===1&&!moved25&&Math.hypot(e.clientX-f[2],e.clientY-f[3])<8)return;moved25=true;f[0]=e.clientX;f[1]=e.clientY;const r=mini.getBoundingClientRect();
 if(fing.size===1){if(zoomOf()>1){const c=pan25||[MV.x+MV.w/2,MV.y+MV.h/2];pan25=[c[0]-dx/r.width*MV.w,c[1]-dy/r.height*MV.h];show24(null);paint25()}return}
 const [a,b]=before,[c,d]=[...fing.values()],l0=Math.hypot(a[0]-b[0],a[1]-b[1]),l1=Math.hypot(c[0]-d[0],c[1]-d[1]);if(l0>10&&!draw25)zoom25(l1/l0,...frac((c[0]+d[0])/2,(c[1]+d[1])/2));else if(l0>10){f[0]-=dx;f[1]-=dy}});
 for(const n of ['pointerup','pointercancel','lostpointercapture'])mini.addEventListener(n,e=>fing.delete(e.pointerId));
 // przy dużym przybliżeniu podmieniamy podkład na ostrzejszy, raz na świat
 function sharp25(){if(sharp||!D3)return;sharp=true;D3.mini(N*32,H*32).then(c=>{if(!dead){MV.img=c;map(true)}}).catch(()=>{})}
 // glide: w ruchu odświeżamy minimapę razem z klatkami gry, a odkrywanie pól i pomiar szerokości tylko po wejściu na nowe pole
 let miniW=204,glideAt=0;
 function map(force,glide){const t=Date.now(),moved=pos!==mapPos;if(!force&&!glide&&!moved&&t<mapAt)return;mapAt=t+250;mapPos=pos;if(!glide||moved)miniW=mini.clientWidth||204;
const big=BIG(),span=cave?N:big?N:30,tall=cave||big?H:span,px0=big?Math.min(16,Math.floor(976/Math.max(N,H))):Math.floor(432/span),W2=span*px0,H2=tall*px0;
 // przybliżenie: płótno ma stały rozmiar, zmienia się tylko wycinek świata
 const Z=zoomOf(),w=span/Z,h=tall/Z,px=px0*Z;
 if(mini.width!==W2||mini.height!==H2){mini.width=W2;mini.height=H2}
 const fx=meEnt?ux/size:X(pos)+.5,fy=meEnt?uy/size:Y(pos)+.5,[vx,vy]=big&&pan25||[fx,fy];MV.w=w;MV.h=h;MV.x=Math.max(0,Math.min(N-w,vx-w/2));MV.y=Math.max(0,Math.min(H-h,vy-h/2));
 if(big&&pan25)pan25=[MV.x+w/2,MV.y+h/2];if(big&&Z>1.7)sharp25();
 const R0=cave?7:9;if(moved||force)for(let b=-R0;b<=R0;b++)for(let a=-R0;a<=R0;a++){const x=X(pos)+a,y=Y(pos)+b;if(Math.abs(a)+Math.abs(b)>R0||x<0||y<0||x>=N||y>=H)continue;const p=id(x,y);if(!seen.has(p)){seen.add(p);fogC.clearRect(x,y,1,1);seenT||=setTimeout(seenSave,1200)}}
 const at=(x,y)=>[(x-MV.x)*px,(y-MV.y)*px];
 const [ox,oy]=at(0,0),base=MV.img||terrain();ctx.imageSmoothingEnabled=true;ctx.fillStyle='#0a1a24';ctx.fillRect(0,0,W2,H2);ctx.drawImage(base,ox,oy,N*px,H*px);ctx.drawImage(fog,ox,oy,N*px,H*px);
 // kadr widoczny na ekranie
 if(!cave&&PH.cur){const [a,b]=at(-PH.cur[0]/size,-PH.cur[1]/size);ctx.strokeStyle='#ffffff66';ctx.lineWidth=2;ctx.strokeRect(a,b,VW0/size*px,VH0/size*px)}
 // znaczniki; ważne cele spoza kadru trzymają się krawędzi
 const tiny=small()&&!big,u=W2/miniW*(big?.62:tiny?.42:.56);
 dots24.length=0;
 function mark(p,c,r,icon,keep,name,spot26){let [x,y]=spot26?at(...spot26):at(X(p)+.5,Y(p)+.5);const m=r*u+3,out=x<0||y<0||x>W2||y>H2;if(out&&!keep)return;x=Math.max(m,Math.min(W2-m,x));y=Math.max(m,Math.min(H2-m,y));if(out)ctx.globalAlpha=.85;
 ctx.beginPath();ctx.arc(x,y,r*u,0,7);ctx.fillStyle=icon?'#0b1a2d':c;ctx.fill();ctx.lineWidth=(icon?3.5:2)*u;ctx.strokeStyle=spot26?'#fff':icon?c:'#0b1a2dcc';ctx.stroke();if(name)dots24.push({x,y,r:r*u,p,name});
 if(icon){ctx.fillStyle=c;ctx.font='800 '+Math.round(r*1.25*u)+'px Inter,system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(icon,x,y+u)}ctx.globalAlpha=1}
 for(const m of mobs)if(!m.node.hidden&&(m.nest||m.elite?seen.has(m.p)&&(m.seen||=dist(pos,m.p)<=R0):dist(pos,m.p)<=R0))m.nest?mark(m.p,'#ff5a3c',13,'✹',false,foeName(m)):m.elite?mark(m.p,'#fff176',14,'!',true,foeName(m)):mark(m.p,'#ff815e',6,'',false,foeName(m));
 const jobs=['🎣','⛏','🪓','🌿','⚒','⚖'];
 for(const s of places){const n=s.type==='npc'&&npcMark(s.n);if(!n&&!seen.has(s.p))continue;n?mark(s.p,'#fff176',15,'!',true,s.name):tiny&&s.type!=='gate'&&s.type!=='exit'&&s.type!=='down'&&s.type!=='up'?0:s.type==='npc'?mark(s.p,'#94fff5',11,'☻',false,s.name):s.type==='work'?mark(s.p,'#ffe4a3',12,jobs[s.skill],false,s.name):['gate','exit','down','up'].includes(s.type)?mark(s.p,'#cfb4ff',13,{gate:'∩',exit:'∩',down:'↓',up:'↑'}[s.type],true,s.name):s.type==='fire'?mark(s.p,'#ffa94d',12,'♨',false,s.name):s.type==='relic'?mark(s.p,'#94fff5',12,'◆',false,s.name):mark(s.p,'#94fff5',11,{smith:'⚔',guide:'✦',inn:'☕',tower:'♜'}[s.type]||'•',false,s.name)}
 traces.forEach(o=>o.seen&&mark(o.p,'#fff176',14,'?',true,'Ślad'));if(hint24){const [a,b]=at(hint24.x+.5,hint24.y+.5),R=hint24.r*px;if(a<-R||b<-R||a>W2+R||b>H2+R)mark(id(hint24.x,hint24.y),'#fff176',15,'➤',true,'Tędy do celu misji');else{ctx.beginPath();ctx.arc(a,b,R,0,7);ctx.fillStyle='#fff17633';ctx.fill();ctx.setLineDash([8*u,6*u]);ctx.lineWidth=3*u;ctx.strokeStyle='#fff176';ctx.stroke();ctx.setLineDash([])}}chests.forEach(c=>{if(!c.done&&seen.has(c.p))mark(c.p,'#ffa94d',11,'▣',false,chestNames[c.t])});for(const o of finds)if(!o.gone&&(o.seen||o.done))mark(o.p,o.cmd==='nook'?'#9fe6c0':'#8dffb8',11,o.cmd==='nook'?'⚑':'✧',false,o.name);if(ev30.p!=null)mark(ev30.p,'#ffb0f0',15,ev30.kind==='kupiec'?'🛒':'🐾',true,ev30.kind==='kupiec'?'Wędrowny kupiec':beast30());if(raid.node&&!raid.st?.killed&&seen.has(raid.p))mark(raid.p,'#ff6fa4',15,'♛',true,'Rajd: '+(raid.st?.name||'boss'));for(const o of peers.values()){const e=SPR.get(o.node),q=e?.img&&e.placed?[(e.rx-e.dx)/size+.5,(e.ry-e.dy)/size+.5]:[X(o.p)+.5,Y(o.p)+.5];mark(0,'#3d8bff',12,'',true,o.n,q)}if(gold.node)mark(gold.p,'#ffe14d',13,'★',true,'Złoty potwór');if(!boss.hidden||(!cave&&revealed.has(key)))(seen.has(den)||revealed.has(key))&&mark(den,'#ffcf41',16,'☠',true,'Boss: '+bosses[k]);
 const [mx,my]=at(fx,fy);ctx.fillStyle='#7af2dc55';ctx.beginPath();ctx.arc(mx,my,15*u,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.strokeStyle='#0b1a2d';ctx.lineWidth=3*u;ctx.beginPath();ctx.arc(mx,my,8*u,0,7);ctx.fill();ctx.stroke()
 }
 // podkład minimapy: od razu proste barwy terenu, a po chwili malowana miniatura
 const MV={x:0,y:0,w:N,h:H,img:null},fog=el('canvas');fog.width=N;fog.height=H;const fogC=fog.getContext('2d');fogC.fillStyle='#0a1a24';fogC.fillRect(0,0,N,H);mini.style.setProperty('--ar',(N/H).toFixed(3));seenLoad();
 let flat=null;function terrain(){if(flat)return flat;flat=el('canvas');flat.width=N;flat.height=H;const c=flat.getContext('2d'),ink={g:ground,l:road,p:road,H:roof,h:shadow,r:water,w:water,b:'#bf8852',v:'#0c1c26',t:crown,s:'#8d8a96',x:ore,c:'#b9b4c0',e:shadow};for(let p=0;p<N*H;p++){c.fillStyle=ink[cells[p]]||ground;c.fillRect(X(p),Y(p),1,1)}return flat}
 if(D3)setTimeout(()=>{if(!dead)D3.mini(N*16,H*16).then(c=>{if(!dead&&!sharp){MV.img=c;map(true)}}).catch(()=>{})},900);
 let tap=0,direction=0,enemy=null,shield=0,evade=0,nextMove=0,patrol=0,regen=0,keys=new Map(),pending=false,ambushAt=0;
 const paused=()=>talk.open||!!root.querySelector('dialog.duel14d[open],dialog.plan22[open]')||$('drawer').open||document.hidden||document.body.classList.contains('reading9');
 const effects=['Cięcie','Bariera','Unik','Leczenie'],cost=[20,25,15,35],delay=[3,6,4,9];
 let psBtn=null;
 const psi=petKind(home.active||'cat'),ps=PS[psi];let psAt=0;
 function petSkill(){if(paused()||guest||Date.now()<psAt||pending)return;psAt=Date.now()+20000;
 if(psi===0)hurt(3.4);if(psi===1)shield=Date.now()+5000;if(psi===2)evade=Date.now()+3000;if(psi===3){v.hp=Math.min(max,v.hp+Math.ceil(max*.25));setTimeout(()=>{v.hp=Math.min(max,v.hp+Math.ceil(max*.25));paint()},2000)}
 if(psi===4){hurt(1.1);setTimeout(()=>hurt(1.1),180);setTimeout(()=>hurt(1.1),360)}if(psi===5){hurt(2);v.mp=Math.min(mpMax,v.mp+30)}
 pop(me,ps[1]+' '+ps[0],'#ffd36a','crit14');sfx(psi===0||psi===4?'crit':'level');paint()}
 const skills=effects.map((name,i)=>{const b=btn('',()=>cast(i),'skill9');b.title=name+' · '+cost[i]+' MP';b.innerHTML='<b>'+['⚔','◈','➤','✚'][i]+'</b><span>'+(i+1)+' '+name+'</span><small></small>';b.dataset.k=i;dock.append(b);return b});
 if(!guest){psBtn=btn('',petSkill,'skill9 pskill14');psBtn.title=ps[0]+' – '+ps[2]+' (klawisz R, odnowienie 20 s)';psBtn.innerHTML='<b>'+ps[1]+'</b><span>R '+ps[0]+'</span><small>R</small>';dock.append(psBtn)}
 function paint(){
 if(psBtn){const left=Math.ceil((psAt-Date.now())/1000);psBtn.disabled=guest||left>0||pending;psBtn.querySelector('small').textContent=left>0?left+' s':'R'}
 for(const [meter,n,limit,label] of [[health,v.hp,max,'HP'],[mana,v.mp,mpMax,'MP']]){meter.style.setProperty('--pct',100*n/limit+'%');meter.textContent=label+'  '+n+' / '+limit}
 skills.forEach((b,i)=>{const cd=Math.ceil((v.cd[i]-Date.now())/1000);b.disabled=cd>0||v.mp<cost[i]||(!i&&!enemy)||pending;b.lastChild.textContent=cd>0?cd+' s':cost[i]+' MP'})
 }
 function pop(node,txt,c,cls=''){if(land.__pop?.(node,txt,c,cls))return;const t=el('strong',txt,'float9 '+cls);t.style.color=c;t.style.setProperty('--dx',(Math.random()*36-18).toFixed(0)+'px');node.append(t);setTimeout(()=>t.remove(),850)}
 function hurt(strength){
 if(!enemy||enemy.hp<=0)return;
 const critical=Math.random()<critP(crit),d=Math.round(blow(atk,lv)*(.92+Math.random()*.16)*strength*((home.game?.work?.buff?.[9]||0)>now()?1.25:1)*(critical?1.8:1));
 enemy.hp=Math.max(0,enemy.hp-d);hp.value=enemy.hp;pop(enemy.node,(critical?'✦ ':'')+'−'+d,critical?'#ffe370':'#fff',critical?'crit14':'dmg14');sfx(critical?'crit':'hit');land.__act?.(enemy.node,'h');enemy.node.firstElementChild?.animate([{filter:'brightness(2.6)',transform:'translateX(-5px)'},{filter:'brightness(1.4)',transform:'translateX(5px)'},{filter:'none',transform:'none'}],critical?260:170);if(critical&&!CALM){/* na telefonie mapa jest pomniejszona przez transform, więc drgnięcie dokładamy do niego */const q=getComputedStyle(view).transform,z=q==='none'?'':' '+q;view.animate(['3px,-2px','-3px,2px','0px,0px'].map(t=>({transform:'translate('+t+')'+z})),160)}
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)me.firstElementChild.animate([{transform:'translate(0)'},{transform:'translate('+(X(enemy.p)-X(pos))*18+'px,'+(Y(enemy.p)-Y(pos))*18+'px) rotate(12deg)'},{transform:'none'}],260)
 }
 function cast(i){
 if(paused()||skills[i].disabled||pending)return;
 v.mp-=cost[i];v.cd[i]=Date.now()+delay[i]*1000;
 if(i===0)hurt(2.6);
 if(i===1)shield=Date.now()+3200;
 if(i===2)evade=Date.now()+1550;
 if(i===3)v.hp=Math.min(max,v.hp+Math.ceil(max*.38));
 pop(me,effects[i],i===3?'#98ffb8':'#96f4ff');try{land.__fx?.(i,me,enemy?.node)}catch{}paint()
 }
 function save(){try{localStorage.setItem(saveKey,pos)}catch{}}
 function walk(n){if(!blocked.has(pos+n)&&!fighting){pos+=n;place(me,pos);camera();save()}}
 // ---- swobodny ruch w każdą stronę; pole mapy (pos) dalej służy misjom, walce i innym graczom ----
 const freeOn=()=>!!PH.cam&&!!meEnt;
 const RAD=13;
 function hits(x,y){const cx=Math.floor(x/size),cy=Math.floor(y/size);
 for(let b=cy-1;b<=cy+1;b++)for(let a=cx-1;a<=cx+1;a++){if(a<0||b<0||a>=N||b>=H)return true;const p=b*N+a;if(!blocked.has(p))continue;
 const c=D3?.round.get(p);if(c){if(Math.hypot(x-c[0],y-c[1])<RAD+c[2])return true;continue}
 const dx=Math.max(a*size-x,0,x-(a+1)*size),dy=Math.max(b*size-y,0,y-(b+1)*size);if(dx*dx+dy*dy<RAD*RAD)return true}return false}
 function clearWay(x,y,tx,ty){const n=Math.ceil(Math.hypot(tx-x,ty-y)/9);for(let i=1;i<=n;i++)if(hits(x+(tx-x)*i/n,y+(ty-y)*i/n))return false;return true}
 function shift(dx,dy){ // ślizganie wzdłuż przeszkód
 const n=Math.max(1,Math.ceil(Math.hypot(dx,dy)/6)),ox=ux,oy=uy,was=hits(ux,uy);dx/=n;dy/=n;
 for(let i=0;i<n;i++){if(was||!hits(ux+dx,uy+dy)){ux+=dx;uy+=dy;continue}
 let done=false;const d=Math.hypot(dx,dy);for(const a of [.45,-.45,.9,-.9,1.3,-1.3]){const c=Math.cos(a),s=Math.sin(a),x=(dx*c-dy*s)*c,y=(dx*s+dy*c)*c;if(Math.hypot(x,y)>d*.2&&!hits(ux+x,uy+y)){ux+=x;uy+=y;done=true;break}}if(!done)break}
 ux=Math.max(size,Math.min((N-1)*size-1,ux));uy=Math.max(size,Math.min((H-1)*size-1,uy));return Math.hypot(ux-ox,uy-oy)}
 function freeMove(delta){const e=meEnt;let dx=vec[0],dy=vec[1],step=size/(stepMs()*1.08)*delta;e.go=false;tap=0;
 if(fighting||paused())return;
 let l=Math.hypot(dx,dy);
 if(l){step*=Math.min(1,l);dx/=l;dy/=l}
 else if(queue.length){
 // idziemy prosto do najdalszego widocznego punktu trasy, więc także na ukos
 let i=0;for(let n=Math.min(queue.length-1,9);n>0;n--){const p=queue[n];if(clearWay(ux,uy,X(p)*size+27,Y(p)*size+27)){i=n;break}}
 if(i)queue.splice(0,i);const p=queue[0],end=queue.length===1&&spot,tx=end?spot[0]:X(p)*size+27,ty=end?spot[1]:Y(p)*size+27;dx=tx-ux;dy=ty-uy;l=Math.hypot(dx,dy);
 if(l<=step+.5){ux=tx;uy=ty;queue.shift();if(!queue.length)spot=null;settle();e.go=true;return}dx/=l;dy/=l}
 else return;
 const went=shift(dx*step,dy*step);if(went>.2){e.go=true;stuck=0;if(Math.abs(dx)>.15)e.img.setFlipX(dx<0)}else if(queue.length&&(stuck+=delta)>500){stuck=0;spot=null;const goal=queue.at(-1);if(blocked.has(cellAt()))place(me,pos);route(goal)}
 settle()}
 const cellAt=()=>id(Math.floor(ux/size),Math.floor(uy/size));
 function settle(){const p=cellAt();me.style.transform='translate('+(ux-27).toFixed(2)+'px,'+(uy-27).toFixed(2)+'px)';sync(me,true);if(p!==pos&&!blocked.has(p)){pos=p;camera();save()}}
 // jeden krok co stały czas, liczony z klatek gry (tick jest zapasem, gdy rysowanie śpi)
 function stepMs(){return (home.game?.work?.buff?.[7]||0)>now()?85:150}
 function stepMove(t){if(fighting||t<nextMove||paused())return;const go=tap||direction;tap=0;
 if(!go&&!queue.length)return;
 nextMove=(t-nextMove<100?nextMove:t)+stepMs();walk(go||queue.shift()-pos)}
 stick.append(handle);
 let stickR=null;function steer(e){if(!stick.hasPointerCapture(e.pointerId))return;const r=stickR||(stickR=stick.getBoundingClientRect()),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2,l=Math.hypot(x,y);
 const reach=Math.max(24,r.width*.3);{const q=l<reach*.22?0:Math.min(1,l/(reach*.8));vec=l?[x/l*q,y/l*q]:[0,0]}wake();direction=l<reach*.3?0:Math.abs(x)>Math.abs(y)?Math.sign(x):Math.sign(y)*N;
 handle.style.transform='translate('+x/Math.max(1,l/reach)+'px,'+y/Math.max(1,l/reach)+'px)'}
 stick.onpointerdown=e=>{queue=[];stickR=stick.getBoundingClientRect();stick.setPointerCapture(e.pointerId);steer(e)};stick.onpointermove=steer;
 function release(){direction=tap=0;vec=[0,0];keys.clear();handle.style.transform='none'}
 stick.onlostpointercapture=release;stick.onpointercancel=release;stick.onpointerup=release;
 function keydown(e){if(paused()||e.altKey||e.ctrlKey||e.metaKey||e.target.matches('input,select,textarea'))return;
 const key=e.key.toLowerCase(),n=({w:-N,a:-1,s:N,d:1,arrowup:-N,arrowdown:N,arrowleft:-1,arrowright:1})[key];
 if(n){e.preventDefault();if(!e.repeat&&!fighting){arrival=null;keys.delete(key);keys.set(key,n);queue=[];spot=null;direction=tap=n;keyVec();if(!freeOn())stepMove(Date.now());wake();track()}}
 else if(!e.repeat&&/^[1-4]$/.test(key))cast(+key-1);
 else if(!e.repeat&&/^[5-90]$/.test(key))emote((+key+5)%10);
 else if(!e.repeat&&key==='r')petSkill();
 else if(e.key===' '&&!e.repeat){e.preventDefault();action.click()}
 else if(key==='e'&&!e.repeat&&!fighting){const c=closest();if(c){e.preventDefault();visit(c)}}}
 function up(e){if(keys.delete(e.key.toLowerCase())){direction=[...keys.values()].pop()||0;keyVec()}}
 function keyVec(){let x=0,y=0;for(const n of new Set(keys.values()))if(Math.abs(n)===1)x+=n;else y+=Math.sign(n);const l=Math.hypot(x,y)||1;vec=[x/l,y/l]}
 let news='';const tell=x=>{if(dead)return;if(fighting)news=x;else log.textContent=x};
 const oops=e=>({locked:'Najpierw ukończ poprzedni rozdział.',limit:'Dzienny limit 1200 XP osiągnięty – wróć jutro.',guards:'Najpierw pokonaj strażników gniazda.',wait:'Odczekaj chwilę przed kolejną walką.'})[e.message]||'Sprawdź połączenie i odśwież grę.';
 // zapis jednej walki na serwerze: zgłoszenie, a po zwycięstwie łup; gracz w tym czasie chodzi i walczy dalej
 function record(m,won){const uid=user?.id,world=k,deep=cave?caveFloor:0,goal=deep?m.i+'@'+deep:String(m.i),token=crypto.randomUUID();
 const call=async op=>{const {error,data}=await sb.rpc('pet_quest',{op,choice:world,target:op==='hunt'?goal:String(m.i),token});if(error)throw error;return data};
 const done=spoils.add(async()=>{if(user?.id!==uid)return;const sec=(await call('hunt')).game.hunt.sec,from=Date.now();if(!await won)return;for(let i=0;i<20&&busy&&!fighting;i++)await nap(60);
 // łup od razu; dopiero gdy serwer uzna, że walki idą za szybko, próbujemy ponownie w tle
 let r;for(;;){if(user?.id!==uid)return;try{r=await call('loot');break}catch(e){if(e.message!=='wait'||Date.now()>from+sec*1000+4000)throw e;await nap(700)}}
 if(user?.id===uid)collect(m,r,world,deep)});
 return done}
 function collect(m,r,world,deep){home=r;offset=r.clock-Date.now()/1000;renderLazy();hudRefresh();if(dead)return;
 recap=null;m.back=Math.max(m.back,Number(r.game?.respawn?.[world+':'+m.i+(deep?'@'+deep:'')])||0);sfx(r.bag?'chest':'coin');misPaint();
 pop(me,'+'+r.gain+' XP · +'+r.coins+' ZC','#ffe9a8');if(r.dropId!=null)setTimeout(()=>{if(!dead)pop(me,label(r.dropId),inks[tier(r.dropId)])},420);
 tell((r.nest?'Gniazdo zniszczone! ':r.elite?'Zwycięstwo: '+m.name+'! ':r.bag?'💰 Sakiewka! ':'')+'+'+r.gain+' XP   ·   +'+r.coins+' ZC'+(r.oreGain?' · +'+r.oreGain+' rudy':'')+(r.dropId!=null?' · '+ranks[tier(r.dropId)]+' • '+label(r.dropId):''));
 if(r.unlocked){sfx('level');pop(me,'Piętro '+r.unlocked+' odblokowane!','#bc9fff','crit14');setTimeout(()=>tell('Odblokowano piętro '+r.unlocked+'! Schody ↓ są na wschodzie groty.'),1600)}
 else if(deep)setTimeout(()=>{const n=home.game?.cavek?.[world+':'+deep]||0;if(deep<5&&(home.game?.depth?.[world]||1)<=deep)tell('Piętro '+deep+': '+Math.min(n,8)+' / 8 potworów do zejścia niżej')},1600)}
 action.onclick=async()=>{
 if(!focus||fighting||busy||queue.length)return;
 if(focus==='boss'){if(guest)playBattle(a,null);else bossGate();return}
 const m=focus;fighting=busy=pending=true;release();track();log.textContent='Rozpoczynasz walkę…';let finish=()=>{};
 try{
 if(!guest){if(spoils.n>=12){log.textContent='Zbierasz poprzednie łupy…';while(spoils.n>=12)await nap(80);if(dead)return}
 record(m,new Promise(r=>finish=r)).catch(e=>tell(oops(e)))}
 if(dead)return;pending=false;enemy=m;hp.hidden=false;hp.max=m.hp=foeHp(k,m.type,cave?caveFloor:0,m);hp.value=m.hp;
 m.node.classList.add('hit');let hitAt=0,retaliate=Date.now()+1400;
 while(m.hp>0&&v.hp>0){
 if(dead)return;
 const t=Date.now();if(t>=hitAt){hurt(1);hitAt=t+pace(speed)}
 if(m.hp>0&&t>=retaliate){
 land.__act?.(m.node,'a',(X(pos)-X(m.p))*26,(Y(pos)-Y(m.p))*22);const dodge=t<evade||Math.random()<dodgeP(speed);
 const damage=dodge?0:Math.max(1,Math.round(BAL.dmg[k]*(1+.1*m.type)*(m.nest?.8:m.elite?.85:1)*(cave?1.1*(1+.18*(caveFloor-1)):1)*armor(def)*(t<shield?.25:1)));
 v.hp=Math.max(0,v.hp-damage);pop(me,dodge?'Unik!':'−'+damage,dodge?'#96f4ff':'#ff948a',dodge?'':'hurt14');if(!dodge){sfx('hurt');me.firstElementChild?.animate([{filter:'drop-shadow(0 0 10px #ff4d4d) brightness(1.6)'},{filter:'none'}],260)}retaliate=t+1500
 }
 log.textContent=foeName(m)+' · '+m.hp+' HP  ·  '+(retaliate-t<700?'Nadchodzi atak!':'Atak automatyczny');paint();
 await new Promise(r=>setTimeout(r,80))
 }
 if(dead)return;
 if(!v.hp){if(cave){v.hp=Math.ceil(max*.3);recap={user:user?.id,reward:'Pokonano cię w grocie. Odpocznij w Gospodzie i spróbuj ponownie.'};enter('exit');return}pos=start;save();place(me,pos);camera();v.hp=Math.ceil(max*.5);log.textContent='Wracasz do obozu. Użyj bariery przed ciosem.';return}
 // zwycięstwo: potwór znika od razu, a łup dopisuje się sam
 land.__die?.(m.node);m.node.hidden=true;m.back=now()+35;finish(true);
 log.textContent=guest?'Zwycięstwo! Zaloguj się i adoptuj pupila, by zdobywać XP.':'Zwycięstwo!'
 }catch(e){log.textContent=oops(e)}
 finally{finish(false);busy=fighting=pending=false;enemy=null;hp.hidden=true;m.node.classList.remove('hit');if(!dead){if(news){log.textContent=news;news=''}track();paint()}}
 };
 log.id='huntLog';log.textContent=recap?.reward||(cave?'Piętro '+caveFloor+'. Uważaj, potwory atakują same.':'Kliknij Mirę na placu, by poznać trop.');hp.hidden=true;
 const targetBar=el('div','','target9');targetBar.append(log,hp);
 let toastT=0;new MutationObserver(()=>{targetBar.classList.add('show14');clearTimeout(toastT);toastT=setTimeout(()=>{if(!fighting&&hp.hidden)targetBar.classList.remove('show14')},4200)}).observe(log,{childList:true,characterData:true,subtree:true});
 setTimeout(()=>{targetBar.classList.add('show14');toastT=setTimeout(()=>targetBar.classList.remove('show14'),5200)},300);dock.append(action);
 const plotKey='zpStory22.'+(user?.id||'gosc')+'.'+k;let plot={};for(const f of (home.game?.plot?.[k]||[]))plot[f]=1;
 if(!guest&&user){let old={};try{old=JSON.parse(localStorage.getItem(plotKey)||'{}')||{}}catch{}for(const f of ['plotki','mira','relikt'])if(old[f]&&!plot[f]){plot[f]=1;sb.rpc('pet_quest',{op:'plot',choice:k,target:f}).then(({data})=>{if(data?.game)home.game.plot=data.game.plot}).catch(()=>{})}}
 const goal=el('small','','goal14');
 function goalText(){if(guest)return 'Trening – adoptuj pupila, by grać fabułę';if(home.game?.boss?.[k])return '✓ Świat ukończony · polowania i powtórki';if(bossReady(k))return '4/4 · Pokonaj bossa: '+bosses[k];
 if(!plot.plotki)return '1/4 · Posłuchaj wieści w Gospodzie';if(!plot.mira)return '2/4 · Porozmawiaj z Mirą';
 if(!plot.relikt&&!revealed.has(surfaceKey))return '3/4 · Zdobądź relikt z groty';return '4/4 · '+(bossReady(k)?'Pokonaj bossa: '+bosses[k]:'Misje mieszkańców '+misOf(k).n+'/'+ALL)}
 function updGoal(){goal.textContent='Zadanie '+goalText()}
 function mark(f){if(plot[f])return;plot[f]=1;if(guest||!user){updGoal();return}home.game=home.game||{};home.game.plot={...(home.game.plot||{}),[k]:[...new Set([...(home.game.plot?.[k]||[]),f])]};sb.rpc('pet_quest',{op:'plot',choice:k,target:f}).then(({data})=>{if(data?.game)home.game.plot=data.game.plot}).catch(()=>{});updGoal()}
 updGoal();const track18=el('div','','track18');track18.hidden=true;questBox.append(el('strong',chapters[k][0]),goal,bar,track18);track18.addEventListener('click',e=>{if(e.target.closest('button')){e.stopPropagation();questBox.classList.remove('qopen')}});new ResizeObserver(()=>{const r=questBox.getBoundingClientRect();if(r.height)screen.style.setProperty('--qb',Math.round(r.bottom+8)+'px')}).observe(questBox);
 const screen=el('div','','screen9');const back=document.createElement('a');back.href='./';back.className='home9';back.textContent='‹ zawlox.pl';back.title='Wróć na stronę zawlox.pl';back.setAttribute('aria-label','Wróć na stronę zawlox.pl');const menuB=btn('☰',()=>{screen.classList.toggle('menuopen');emoBox.hidden=true},'menu14');menuB.title='Menu: Dziennik, dźwięk, emotki, samouczek';menuB.setAttribute('aria-label','Menu');
 screen.append(view,hud,compass,questBox,targetBar,dock,stick,fold,fs,back,mute,emoBtn,emoBox,helpB,menuB);questBox.append(liveBar,chip30);findCount();
 for(const b of [fold,fs,back,mute,helpB])b.addEventListener('click',()=>screen.classList.remove('menuopen'));emoBtn.addEventListener('click',()=>screen.classList.remove('menuopen'));
 questBox.addEventListener('click',()=>{if(small()||matchMedia('(max-height:520px)').matches)questBox.classList.toggle('qopen')});
 view.addEventListener('pointerdown',()=>{if(BIG())bigMap(false);screen.classList.remove('menuopen');questBox.classList.remove('qopen')});if(!cave&&ready)setTimeout(()=>{if(!dead&&!talk.open&&!document.querySelector('dialog.starter13[open]'))tutorial(false)},1400);story.prepend(screen);if(!ready)log.textContent='Brak połączenia. Otwórz panel Pupil.';else if(!guest&&nextLocked())log.textContent='Polowania wymagają ukończenia poprzednich krain.';function nextLocked(){return !home.game?.boss?.[k]&&realms.some((_,i)=>i<k&&!home.game?.boss?.[i])}
 const talk=el('dialog','','talk10');talk.setAttribute('aria-label','Rozmowa');talk.addEventListener('click',e=>{if(e.target===talk){const r=talk.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)talk.close()}});const nearby=btn('',()=>visit(closest()),'local10');
let misSeen='',misInit=false;const forgot24=new Set();
let stop16=()=>{},page17=0,selected17=0,filter17=0,allGoods=false,shown17=-1,rank17=0,bait17=false,cache17={},message17='',generation17=0;
 function tradeWindow(site){
 if(dead||busy||fighting)return;queue=[];release();stop16();talk.className='talk10 atlas17';message17='';generation17++;
 if(!talk.open)talk.showModal();
 const guest17=guest||!user;
 page17=site?.type==='goods'?site.page:site?.type==='work'?(site.skill<4?0:site.skill===4?2:4):0;
 if(site?.type==='goods')filter17=site.item;if(site?.skill<4)selected17=site.skill;
 const state=()=>home.game?.work||{},q=i=>state().inv?.[i]||0,exp=i=>state().xp?.[i]||0,lv=i=>Math.min(100,1+Math.floor(exp(i)/100)),tool=i=>state().tools?.[i]||0;
 const chapters=['Profesje','Magazyn','Warsztat','Narzędzia','Rynek','Kolekcje','Mistrzostwo'];
 function node(cls,...children){const d=el('div','',cls);d.append(...children);return d}
 const iconTab=(name,art,on,run)=>{const b=btn('',run,'icon20');b.insertAdjacentHTML('beforeend',art);b.append(el('span',name));b.setAttribute('aria-pressed',String(on));return b};
 const button=(txt,fn,off=false)=>{const b=btn(txt,fn,'primary');b.disabled=off;return b};
 function art(i){const d=node('scene17');d.innerHTML=jobScene(i);return d}
 function title(t){return el('h3',t)}
 function shell(playing=false){
 const was=talk.scrollTop;stop16();stop16=()=>{};generation17++;talk.replaceChildren();
 const exit=btn('✕ Zamknij',()=>{if(!playing||confirm('Przerwać próbę bez nagrody?'))talk.close()});
 const head=node('head17',node('',el('small','ZAWLOX PETS   /   GILDIA RZEMIEŚLNIKÓW'),title(playing?titles[selected17]:chapters[page17])),node('cash17',el('b',guest17?'Trening':home.balance+' ZC'),exit));
 talk.append(head);
 if(!playing){const tabs=node('tabs17');chapters.forEach((name,i)=>{const b=btn(name,()=>jump(i));b.setAttribute('aria-pressed',String(page17===i));tabs.append(b)});talk.append(tabs);tabs.children[page17].scrollIntoView?.({block:'nearest',inline:'nearest'})}
 const main=node('main17');talk.append(main);talk.scrollTop=0;
 // Rynek i Mistrzostwo: po wyborze ikonki widok zostaje w tym samym miejscu
 const stay=!playing&&shown17===page17&&(page17===4||page17===6)?was:0;shown17=playing?-1:page17;if(stay)queueMicrotask(()=>{talk.scrollTop=stay});return main
 }
 function jump(i){page17=i;message17='';draw();if(!guest17&&(i===4||i===6))call(i===6?'rank17':'read',i===6?rank17:filter17)}
 async function call(cmd,n=0,arg='',cb){
 if(busy||dead)return;
 const seq=generation17;busy=talk.inert=true;
 try{
 const {error,data}=await sb.rpc('pet_work',{cmd,kind:n,arg:String(arg),revision:state().rev||0});if(error)throw error;
 if(dead)return;cache17=data;home.game.work=data.work;home.game.bag=data.bag;home.game.fangs=data.fangs;if(data.mis){home.game.mis=data.mis;misPaint()}home.balance=data.balance;hudRefresh();
 if(!['start17','rank17'].includes(cmd)){const bag=$('bag');bag.replaceChildren();drawEq(bag,home.game,home.game.gear||{});colDirty=true}
 if(cmd==='use'){if(n===4)v.mp=mpMax;if(n===5||n===6)v.hp=max;paint()}
 if(!talk.open||seq!==generation17)return;
 message17=({order17:'Zlecenie wykonane • +60 ZC',use:'Użyto • '+items17[n],sell:'Sprzedano ×'+data.sold+' • +'+data.income+' ZC',buy:'Zakupiono',cancel:'Odzyskano przedmiot',list:'Wystawiono ofertę'})[cmd]||'';
 if(cb)cb(data);else draw()
 }catch(e){if(!dead&&talk.open){message17=({stale:'Stan konta się zmienił. Wybierz Odśwież.',materials:'Brakuje składników lub zamówienie zostało już odebrane.',funds:'Za mało ZC.',price:'Cena od 1 do 99 999 ZC.',gone:'Oferta jest już nieaktualna.',wait:'Próba wygasła lub jest jeszcze w toku.',missing:'Brak materiału.',cap:'Kupiec wydaje dziennie najwyżej 500 ZC na gracza. Wróć jutro albo wystaw ofertę.'})[e.message]||'Sprawdź połączenie i odśwież stan konta.';draw()}}
 finally{busy=talk.inert=false}
 }
 function login(){talk.close();openPanel('kolekcja')}
 function enough(n){return n===19?q(1)>=12&&q(2)>=3&&q(9)>0&&home.game?.fangs>0:n>=15?tool(n-15)<4&&Math.min(q(1),q(2))>=3*(tool(n-15)+1):n<4||recipes17[n-4].every((v,i)=>q(i)>=v)}
 function play(n){
 const i=selected17=prof17(n);
 function begin(data){
 const main=shell(true),body=node('session17');main.append(body);
 body.style.setProperty('--tone17',tints[i]);body.append(el('small',products17[n]+(n===2?'   •   DO 14 UDERZEŃ':'   •   32 SEKUNDY')),el('p',methods[i]+(n>=4?' Minimum 20% • poniżej progu zachowujesz materiały.':'')));
 const seq=generation17;
 const task=data.work?.task;
 stop16=play17(body,n,guest17?4:task?.tool??tool(n),task?.depth??(state().depth||0),sound,(p,band,log)=>{
 if(seq!==generation17||!talk.open)return;
 const short=()=>body.replaceChildren(title(p+'% skuteczności'),el('p',n>=4?'Potrzebujesz 20%. Materiały zachowane.':'Zdobądź co najmniej jeden punkt.'),button('Spróbuj ponownie',()=>play(n)),btn('Wróć',draw));
 if(p===0||(n>=4&&p<20)){short();return}
 const result=r=>{
 const main=shell(true),box=node('prize17');main.append(box);
 box.style.setProperty('--tone17',tints[i]);box.append(art(i),el('strong',grade17(p),'grade17'),title(p+'% skuteczności'),el('p',guest17?'Trening • bez zapisu i nagród':'+'+r.points+' XP  ·  mnożnik nagród '+r.factor+'%'));
 if(r.gearId!=null)box.append(gearIcon(r.gearId,94),el('b',ranks[tier(r.gearId)]+' • '+item(r.gearId)));
 if(r.qty)box.append(el('b',items17[r.product]+' ×'+r.qty));
 if(r.specimen!=null){const pic=el('span','','pic20 catch20');pic.innerHTML=specArt(i,r.specimen);box.append(pic,el('p',collections[i][r.specimen]+(i===0?' • '+(r.metric/1000).toFixed(2)+' kg':i===1?' • '+r.metric+' m':'')))}
 if(r.treasure)box.append(el('b','Skarb z jeziora • +25 ZC'));
 if(n>=15&&n<19&&!guest17)box.append(el('p',gearNames[n-15]+' +'+tool(n-15)));
 box.append(node('bar17',button('Zagraj ponownie',()=>play(n),!guest17&&!enough(n)),btn('Wróć do panelu',()=>jump(page17))));
 sfx('win')
 };
 if(guest17){result({});return}
 // serwer odtwarza ruchy i sam liczy wynik; bez ziarna (stara baza) zostaje zwykły zapis
 const save=async()=>{
 body.replaceChildren(el('p','Serwer sprawdza wynik…'));
 if(task.seed!=null){
 let bad='';for(let i=0;i<3;i++){try{const {data:r,error}=await sb.functions.invoke('pet-wynik',{body:{task:task.id,log}});if(error)throw error;bad=r.error||'';if(!bad){p=r.p;band=r.band}break}catch{bad='net';await new Promise(r=>setTimeout(r,700*(i+1)))}}
 if(seq!==generation17||!talk.open||dead)return;
 if(bad){body.replaceChildren(title('Wynik nie został zapisany'),el('p',bad==='net'?'Sprawdź połączenie. Twoja próba czeka na zapis.':'Ta próba wygasła. Zagraj jeszcze raz, materiały zostały.'),...(bad==='net'?[button('Zapisz ponownie',save)]:[button('Zagraj ponownie',()=>play(n))]),btn('Wróć',draw));return}
 if(p===0||(n>=4&&p<20)){short();return}
 }
 call('finish17',n,task.id+':'+p+':'+band,result)
 };save()
 },task?.seed);
 // wyjście w każdej chwili: bez nagrody, składniki zostają
 const leave=btn('Opuść minigierkę',()=>{if(seq===generation17)draw()},'leave24');leave.title='Bez nagrody, składniki zostają';body.append(leave)
 }
 if(guest17)begin({});else call('start17',n,n===0&&bait17?'bait':'',begin)
 }
 function detail(n){
 selected17=n;const main=shell(),b=node('detail17');main.append(b);b.style.setProperty('--tone17',tints[n]);b.append(art(n),title(titles[n]),el('p',methods[n]),el('small','Poziom '+lv(n)+' • '+exp(n)+' XP • Rekord '+(state().best?.[n]||0)+'%'));
 if(n===0&&!guest17){if(!q(3))bait17=false;b.append(btn('Przynęta • 1 zioło • '+(bait17?'włączona':'wyłączona'),()=>{if(q(3)){bait17=!bait17;detail(n)}}),el('p','Przynęta zwiększa szansę na rzadszy okaz. Ulepsz wędkę, aby sięgnąć głębiej.'))}
 if(n===1)b.append(el('p','Głębokość '+(state().depth||0)+' m • nowe złoża od 20, 50, 100, 200 i 400 m.'));
 if(n<4){
 const site=places.find(p=>p.type==='work'&&p.skill===n),near=site&&dist(pos,site.p)<=1;
 b.append(button(guest17?'Trening bez nagród':near?(n===2?'Rozpocznij':'Rozpocznij'):site?'Prowadź na miejsce':'Wróć na powierzchnię',()=>{if(guest17||near)play(n);else{talk.close();route(site.p);arrival=site}},!guest17&&!site))
 }else b.append(button(guest17?'Trening bez nagród':'Wybierz recepturę',()=>guest17?play(n):jump(2)));
 b.append(btn('Wszystkie profesje',()=>jump(0)))
 }
 function draw(){
 const main=shell(),grid=node('grid17');
 if(message17)main.append(node('notice17',el('span',message17),btn('Odśwież',()=>call('read',filter17))));
 if(guest17)main.append(node('notice17',el('span','Trening bez nagród • postęp wymaga pupila.'),btn('Wybierz pupila',login)));
 if(page17===0){
 if(cache17.event!=null)main.append(node('notice17',el('span','Premia godziny • '+titles[cache17.event]+' +20 XP'),el('b',titles.reduce((t,_,i)=>t+lv(i),0)+' / 700 poziomów')));
 titles.forEach((name,i)=>{
 const b=btn('',()=>detail(i),'card17');b.style.setProperty('--tone17',tints[i]);const progress=el('progress');progress.max=100;progress.value=lv(i)===100?100:exp(i)%100;
 if(i<4&&tool(i)===4)b.classList.add('myth17');b.append(art(i),node('copy17',node('bar17',title(name),el('b','Poz. '+lv(i))),progress,el('small',(i<4?(tool(i)===4?'✦ Mityczne • ':'')+gearNames[i]+' +'+tool(i):['Kocioł','Patelnia','Kowadło'][i-4])+'  •  '+(lv(i)===100?'Mistrz':progress.value+' / 100 XP')),el('p',i<4?' Więcej zbiorów od poz. '+Math.min(100,25*(1+Math.floor(lv(i)/25))):i===6?'Wyższa rzadkość od poz. '+([10,25,50,75,100].find(l=>l>lv(i))||100):'Więcej porcji co 25 poziomów'),el('strong','Rozpocznij  →')));grid.append(b)
 });
 main.append(grid);return
 }
 const row=(label,sub,extra)=>{const e=node('row17',title(label),el('p',sub));if(extra)e.append(extra);grid.append(e);return e};
 if(page17===1){
 main.append(goodsView({pick:n=>{goodPick=n;draw()},use:n=>call('use',n),sell:n=>{filter17=n;jump(4)},gather:n=>detail(n)}));return
 }else if(page17===2||page17===3){
 const ids=page17===3?[15,16,17,18]:[4,10,11,12,13,14,5,6,7,8,9,19].sort((a,b)=>Number(prof17(b)===selected17)-Number(prof17(a)===selected17));
 ids.forEach(n=>{const done=n>=15&&n<19&&tool(n-15)>=4;
 const b=row(products17[n]+(n>=15&&n<19?' +'+tool(n-15):''),done?'Masz najwyższy poziom.':'',button(guest17?'Trening':done?'Maksymalny poziom':enough(n)?'Wytwórz':'Brakuje składników',()=>play(n),!guest17&&!enough(n)));b.classList.add('craft20');const pic=el('span','','pic20'),g=n===4?4:n===5?5:n>=10&&n<=14?n-4:n>=15&&n<19?n-2:-1;
 if(g>=0)pic.innerHTML=goodArt(g);else pic.append(gearIcon(n===19?150:n===6?30:n===7?32:n===8?31:33,58));
 const parts=node('needs20');if(!done)(n===19?[[1,12],[2,3],[9,1],[11,1]]:n>=15?[[1,3*(tool(n-15)+1)],[2,3*(tool(n-15)+1)]]:recipes17[n-4].map((v,i)=>[i,v]).filter(x=>x[1])).forEach(([i,v])=>parts.append(goodNeed(i,i===11?home.game?.fangs||0:q(i),v)));
 b.prepend(pic,el('small',titles[prof17(n)]+' • poz. '+lv(prof17(n))));b.querySelector('p').after(parts);if(!done)b.querySelector('p').remove()})
 }else if(page17===4){
 if(guest17){main.append(el('p','Rynek otworzysz po adopcji pupila.'));return}
 const mine=items17.map((_,i)=>i).filter(i=>q(i)>0);if(site?.type==='goods'&&!q(site.item)&&filter17===site.item)allGoods=true;if(!mine.length)allGoods=true;if(!allGoods&&!q(filter17))filter17=mine[0];
 const own=allGoods?[...mine,...items17.map((_,i)=>i).filter(i=>!q(i))]:mine;
 const shelf=node('goods20',...own.map(i=>goodTile(i,q(i),()=>{filter17=i;jump(4)},i===filter17)));main.append(el('p',mine.length?'Wybierz przedmiot, który chcesz sprzedać.'+(allGoods?' Wyszarzonych nie masz, ale możesz kupić je od innych graczy.':''):'Nie masz jeszcze przedmiotów. Możesz kupić je od innych graczy.','hint20'),shelf);
 if(mine.length)main.append(btn(allGoods?'Pokaż tylko moje':'Pokaż też inne przedmioty',()=>{allGoods=!allGoods;jump(4)},'more20'));
 const n=filter17,price=el('input');price.type='number';price.placeholder='Cena w ZC';price.min=1;price.max=99999;
 const unit=[3,4,3,3,15,14,15,16,18,21,24][n],batch=Math.min(q(n),10);
 const actions=node('bar17',button('Sprzedaj 1 • '+unit+' ZC',()=>call('sell',n),!q(n)));
 if(batch>1)actions.append(button('Sprzedaj '+batch+' • '+batch*unit+' ZC',()=>{if(confirm('Sprzedać '+items17[n]+' ×'+batch+' za '+batch*unit+' ZC?'))call('sell',n,String(batch))}));
 const deal=row('Kupiec • '+items17[n],'Masz '+q(n)+' szt. • '+unit+' ZC za szt. • dziś u kupca '+(state().sold&&state().sold.d===cache17.day?state().sold.n:0)+' / 500 ZC',actions);deal.insertAdjacentHTML('afterbegin','<span class="pic20">'+goodArt(n)+'</span>');
 row('Twoja oferta','Po wystawieniu przedmiot czeka na kupca.',node('bar17',price,button('Wystaw',()=>{if(price.value&&price.reportValidity()&&confirm('Wystawić '+items17[n]+' za '+price.value+' ZC?'))call('list',n,price.value)},!q(n))));
 const list=(cache17.offers||[]).filter(o=>o.kind===n);for(const o of list)row(items17[n]+' • '+o.price+' ZC',o.mine?'Twoja oferta':'1 sztuka',button(o.mine?'Wycofaj':'Kup',()=>{if(o.mine||confirm('Kupić '+items17[n]+' za '+o.price+' ZC?'))call(o.mine?'cancel':'buy',n,o.id)}));
 main.append(btn('Odśwież oferty',()=>jump(4),'more20'))
 }else if(page17===5){
 const tabs=node('tabs17');const n=selected17%4;collections.forEach((_,i)=>tabs.append(iconTab(titles[i],craftArt(i),i===n,()=>{selected17=i;draw()})));main.append(tabs);
 main.append(title(titles[n]+' • '+collections[n].filter((_,i)=>state().book?.[n+':'+i]).length+' / '+collections[n].length));
 const album=node('goods20 album20');collections[n].forEach((name,i)=>{const val=state().book?.[n+':'+i],card=el('div','','good20 spec20'+(val?'':' none')),t=n===0?Math.floor(i/8):-1;card.style.setProperty('--q',t<0?tints[n]:inks[t]);card.insertAdjacentHTML('beforeend',specArt(n,i));
 card.append(el('b',val?name:'Nieodkryte'),el('small',val?n===0?(val/1000).toFixed(2)+' kg':n===1?val+' m':'Odkryto':'Nr '+String(i+1).padStart(2,'0')));if(t>=0)card.append(el('em',ranks[t]));album.append(card)});main.append(album);return
 }else{
 const mastery=titles.filter((_,i)=>lv(i)===100).length;
 const face=(e,art,c)=>{e.classList.add('craft20','side20');e.style.setProperty('--q',c);e.insertAdjacentHTML('afterbegin','<span class="pic20">'+art+'</span>');return e};
 main.append(title('Mistrz siedmiu fachów • '+mastery+'/7'+(mastery===7?' ★':'')));
 if(!guest17&&cache17.daily!=null){const n=cache17.daily,done=cache17.delivered===cache17.day;const order=el('span','','order20');order.insertAdjacentHTML('beforeend',goodArt(n));order.append('Zamówienie dnia • '+items17[n]+' ×3 • 60 ZC');main.append(node('notice17',order,button(done?'Wykonano':'Dostarcz',()=>call('order17',n,'',()=>jump(6)),done||q(n)<3)))}
 titles.forEach((name,i)=>{const L=lv(i),e=face(row(name+' • '+L+'/100',L===100?'★ '+['Mistrz jeziora','Władca głębin','Strażnik boru','Znawca ziół','Arcymag','Szef karczmy','Mistrz kuźni'][i]:'Mistrzostwo od poziomu 100'),craftArt(i),tints[i]),bar=el('progress');bar.max=100;bar.value=L;bar.setAttribute('aria-label',name+', poziom '+L+' z 100');e.style.setProperty('--tone17',tints[i]);e.append(bar);if(L===100)e.classList.add('master20')});
 main.append(grid,title('Ranking'));
 const kinds=node('tabs17 kinds20');[...titles,'Największa ryba','Głębokość kopalni'].forEach((name,i)=>kinds.append(iconTab(name,i<7?craftArt(i):i===7?specArt(0,11):specArt(1,8),i===rank17,()=>{rank17=i;jump(6)})));main.append(kinds);
 const top=node('grid17'),best=(cache17.ranking||[]).filter(p=>p.points>0);best.forEach((p,i)=>{const e=node('row17 place20'+(p.mine?' me20':''),el('b',['🥇','🥈','🥉'][i]||i+1+'.'),el('strong',p.pet+(p.mine?' • Ty':'')),el('span',p.points+[' XP',' g',' m'][Math.max(0,rank17-6)]));top.append(e)});
 main.append(best.length?top:el('p','Brak wyników w tym rankingu.'));return
 }
 main.append(grid)
 }
 function first(){if(site?.type==='work'&&site.skill<4)detail(site.skill);else draw()}
 first();if(!guest17)call('read',filter17,'',first)
 }
 talk.addEventListener('close',()=>{if(!talk.open){stop16();generation17++}});
 workOpen=site=>tradeWindow(site);
 // ---- misje postaci: stan trzyma baza (game.mis), tu tylko widok i prowadzenie ----
 const NPC=window.ZPF?.npcs?.[k]||[],zoneName={las:'w lesie',ruiny:'w ruinach',laka:'na łące',jezioro:'nad jeziorem'};
 // finał: po ostatniej misji jedna z postaci wysyła do bossa
 const last19=()=>{const F=window.ZPF?.finales?.[k];return F&&misOf(k).n>=ALL?F:null};
 function npcMark(n){if(cave||guest||nextLocked())return '';const st=misOf(k),m=misDef(k,st.n),F=last19();if(F)return F.npc===n&&!home.game?.boss?.[k]?'new':'';if(!m)return '';
 if(st.on&&m.type==='visit'&&!st.c)return m.arg===n?'ready':m.npc===n?'busy':'';
 return m.npc!==n?'':!st.on?'new':misReady(k)?'ready':'busy'}
 // ślady i łowy: znaczniki aktywnej misji na tym piętrze (0 = powierzchnia)
 const floorOf=m=>['trace','elite','cave'].includes(m.type)?m.arg:0,hereFloor=cave?caveFloor:0;
 const lore=n=>{let h=k*7919+hereFloor*131+misOf(k).n*31+7;for(const c of String(user?.id||''))h=(h*31+c.charCodeAt(0))>>>0;return (h+n*2654435761)>>>0};
 const free=(h,gap,used)=>{const L=spots.filter(p=>dist(p,start)>gap&&dist(p,den)>3&&places.every(s=>dist(s.p,p)>2)&&nests.every(g=>dist(g,p)>4)&&used.every(u=>dist(u,p)>(cave?5:12))&&!chests.some(c=>c.p===p));return L.length?L[h%L.length]:spots[h%spots.length]};
 const traceArt='<svg viewBox="0 0 64 64" stroke="#2b2208" stroke-width="3" stroke-linejoin="round"><circle cx="32" cy="34" r="25" fill="#fff17633" stroke="none"/><circle cx="32" cy="34" r="17" fill="#fff17655" stroke="none"/><path d="M32 12l5 15 15 5-15 5-5 15-5-15-15-5 15-5z" fill="#fff176"/><circle cx="32" cy="32" r="4" fill="#fff" stroke="none"/></svg>';
 let traceBusy=0,traceKey='';
 function goals19(){
 const st=misOf(k),m=misDef(k,st.n),on=!guest&&st.on&&m&&floorOf(m)===hereFloor&&!misReady(k),key=on&&(m.type==='trace'||m.type==='elite')?m.type+st.n+':'+JSON.stringify(st.f||[]):'';
 if(key===traceKey)return;traceKey=key;traces.forEach(o=>o.node.remove());traces.length=0;
 const old=mobs.findIndex(o=>o.elite);if(old>=0&&!(on&&m.type==='elite')){mobs[old].node.remove();mobs.splice(old,1)}
 if(!key)return;
 if(m.type==='trace'){const used=[];for(let n=0;n<m.need;n++){const p=free(lore(n),cave?4:8,used);used.push(p);if((st.f||[]).includes(n))continue;const node=actor(p,traceArt,'trace19');node.append(el('b',m.what));traces.push({n,p,node})}}
 else if(!mobs.some(o=>o.elite)){const p=free(lore(1),cave?8:14,[]),node=actor(p,window.ZPF.monsterArt(k,2),'monster elite19'),tag=el('div','','nest18');tag.append(el('b',m.foe),el('i'));node.append(tag);mobs.push({p,i:'e',type:2,elite:true,name:m.foe,node,tag,back:0})}
 }
 async function findTrace(o){
 if(traceBusy||Date.now()<(findTrace.at||0))return;traceBusy=1;const st=misOf(k),m=misDef(k,st.n);
 try{const {data,error}=await sb.rpc('pet_quest',{op:'mission_find',choice:k,target:st.n+':'+o.n});if(error)throw error;if(dead)return;
 home=data;offset=data.clock-Date.now()/1000;sfx('pop');pop(me,'Znaleziono: '+m.what,'#fff176','crit14');log.textContent=m.title+': '+misHave(k,m)+' / '+m.need;misPaint()}
 catch(e){findTrace.at=Date.now()+(e?.message==='wait'?700:4000);if(e?.message!=='wait')log.textContent='Nie udało się zapisać znaleziska. Spróbuj podejść jeszcze raz.'}finally{traceBusy=0}}
 function misPaint(){
 updGoal();goals19();
 for(const s of places)if(s.mark){const t=npcMark(s.n);s.mark.hidden=!t;s.mark.className='mark18'+(t==='ready'||t==='busy'?' '+t:'')}
 const st=misOf(k),m=misDef(k,st.n),F=last19();track18.hidden=guest||nextLocked()||!m&&(!F||!!home.game?.boss?.[k]);if(track18.hidden)return;
 const go=btn('Wskazówka',misHint,'go18');if(hint24&&hint24.key!==hintKey()){hint24=null;hintTxt=''}const tip24=el('small',hintTxt,'tip24');tip24.hidden=!hintTxt;
 if(!m){track18.replaceChildren(el('b','Finał: '+F.title),el('span',prepDone(k)?'Pokonaj bossa: '+bosses[k]:'Zapasy na wyprawę: '+NPC[F.npc].name),tip24,go);return}
 const ready=misReady(k),have=misHave(k,m),who=NPC[m.npc];track18.replaceChildren(el('b',(st.on?'Misja: ':'Nowa misja: ')+m.title),el('span',!st.on?'Porozmawiaj: '+who.name+' '+zoneName[who.strefa]:ready?'Gotowe! Wróć do: '+who.name:m.todo+(m.need>1?' · '+have+'/'+m.need:'')));
 if(st.on){const b=el('i','','mis18bar');b.style.setProperty('--pct',100*have/m.need+'%');track18.append(b)}
 track18.append(heatEl,tip24,go);heat24();
 if(ready&&misSeen!==k+':'+st.n){misSeen=k+':'+st.n;if(misInit){sfx('level');pop(me,'Misja gotowa!','#7af2dc','crit14')}}misInit=true}
 const goTo=s=>{if(!s)return;if(dist(pos,s.p)<=1){visit(s);return}route(s.p);arrival=s},near=l=>l.sort((a,b)=>dist(a.p,pos)-dist(b.p,pos))[0],byType=t=>places.find(s=>s.type===t);
 const beside=t=>{const step=[t.p+N,t.p-1,t.p+1,t.p-N].filter(p=>!blocked.has(p)).sort((a,b)=>dist(a,pos)-dist(b,pos))[0];route(step??t.p)};
// podpowiedź: kierunek, odległość i obszar na minimapie; pupila prowadzi gracz
 const way24=(x,y)=>{const a=Math.atan2(y-Y(pos),x-X(pos));return['na wschód','na południowy wschód','na południe','na południowy zachód','na zachód','na północny zachód','na północ','na północny wschód'][(Math.round(a/Math.PI*4)+8)%8]};
 const hintKey=()=>{const st=misOf(k);return[st.n,st.on,st.c,(st.f||[]).length,misReady(k)].join()};
 function hint(p,what,r=0,n=0){if(p==null)return;let x=X(p),y=Y(p);
 // obszar: cel jest w kole, ale nie na środku
 if(r){const h=lore(n+40),q=r-3;x+=h%(2*q+1)-q;y+=(h>>>8)%(2*q+1)-q;x=Math.max(1,Math.min(N-2,x));y=Math.max(1,Math.min(H-2,y))}
 const d=Math.round(Math.abs(x-X(pos))+Math.abs(y-Y(pos)));hint24={x,y,r:r||1.6,key:hintKey()};
 hintTxt=r&&Math.hypot(x-X(pos),y-Y(pos))<=r?what+': gdzieś w pobliżu. Rozejrzyj się.':what+': idź '+way24(x,y)+', około '+Math.max(1,d)+(d>1&&d%10>1&&d%10<5&&(d%100<12||d%100>14)?' kroki.':d<=1?' krok.':' kroków.');
 log.textContent=hintTxt+(r?' Szukaj w kole na minimapie.':'');misPaint();map(true)}
 // im bliżej śladu, tym cieplej
 function heat24(){const o=near(traces.slice());for(const t of traces){const far=dist(t.p,pos)>4&&!t.seen;if(!far)t.seen=true;if(t.node.hidden!==far)t.node.hidden=far}
 const d=o?dist(o.p,pos):0,h=!o?'':d<=6?'🔥 Gorąco':d<=13?'Ciepło':d<=22?'Chłodno':'Zimno';if(heatEl.hidden!==!o)heatEl.hidden=!o;if(heatEl.dataset.h!==h){heatEl.dataset.h=h;heatEl.textContent='Ślad: '+h}}
 function misHint(){
 if(fighting||busy)return;const st=misOf(k),m=misDef(k,st.n),F=last19();if(!m&&!F)return;
 const at=(t,l)=>{const s=byType(t);if(s)hint(s.p,l)},alive=()=>near(mobs.filter(o=>!o.nest&&!o.elite&&o.back<=now()&&(m.type!=='type'||o.type===m.arg)));
 if(!m){if(revealed.has(surfaceKey)||plot.relikt){if(cave)return at('exit','Wyjście z groty');revealed.add(surfaceKey);track();const s=!prepDone(k)&&places.find(s=>s.type==='npc'&&s.n===F.npc);if(s)return hint(s.p,NPC[F.npc].name);return hint(den,'Boss '+bosses[k])}
 return at(cave?'relic':'gate',cave?'Relikt':'Grota')}
 const want=st.on&&!misReady(k)?floorOf(m):0,person=n=>{const s=places.find(s=>s.type==='npc'&&s.n===n);if(s)hint(s.p,NPC[n].name)};
 const foe=t=>t?hint(t.p,'Najbliższe potwory',5):void(log.textContent='Potwory zaraz wrócą.');
 if(cave){
 if(!want)return at('exit','Wyjście z groty');
 if(want<caveFloor&&m.type!=='cave')return at('up','Schody w górę');
 if(want>caveFloor){if((home.game?.depth?.[k]||1)>caveFloor)return at('down','Schody w dół');foe(alive());log.textContent='Schody na dół odsłonią się po pokonaniu 8 potworów ('+Math.min(home.game?.cavek?.[k+':'+caveFloor]||0,8)+'/8).';return}
 if(m.type==='cave')return foe(alive())}
 else if(want)return at('gate','Grota');
 else if(!st.on||misReady(k))return person(m.npc);
 else if(m.type==='visit')return person(m.arg);
 else if(m.type==='give'||m.type==='job'){const w=m.type==='give'&&m.arg>=4?4:Math.min(4,m.arg),s=places.find(s=>s.skill===w);if(s)hint(s.p,s.name);return}
 if(m.type==='trace'){const t=near(traces.slice());return t&&hint(t.p,'Ślady',cave?6:9,t.n)}
 if(m.type==='elite'){const t=mobs.find(o=>o.elite);return t&&hint(t.p,m.foe,cave?6:9)}
 if(m.type==='chest'){const c=near(chests.filter(c=>!c.done));return c?hint(c.p,'Skrzynia',8,c.i):void(log.textContent='Skrzynie odnawiają się po 30 minutach.')}
 if(m.type==='nest'){const t=near(mobs.filter(o=>o.nest&&o.back<=now()));return t?hint(t.p,'Gniazdo',8,3):void(log.textContent='Gniazda odradzają się po 20 minutach.')}
 foe(alive())}
 // skrzynia z misji ma zamek: trzeba trafić w trzy zapadki
 function lockPick(c){
 release();queue=[];c.skip=true;let left=3,at=0,zone=50,half=13,raf=0,wait=0;talk.className='talk10 lock24';
 const bar=el('div','','lockbar24'),z=el('i'),pin=el('b'),dots=el('p','','lockdots24'),tip=el('p','Zatrzymaj wskaźnik na zielonym polu. Trzy zapadki i skrzynia puści. Po pudle jedna zapadka wraca.'),hit=btn('Zatrzymaj',()=>{
 if(Date.now()<wait)return;wait=Date.now()+350;
 if(Math.abs(at-zone)<=half){left--;sfx('pop');tip.textContent=left?'Kliknęło. Zostało zapadek: '+left+'.':'Zamek puścił!';if(!left){cancelAnimationFrame(raf);hit.disabled=true;paintDots();setTimeout(()=>{if(dead)return;talk.close();c.lock24=true;openChest(c)},450);return}half-=2.5}
 else{left=Math.min(3,left+1);half=[0,8,10.5,13][left];sfx('miss');tip.textContent='Pudło. Zapadka wróciła na miejsce.'}
 zone=half+4+Math.random()*(92-2*half);draw()},'primary');
 const paintDots=()=>{dots.textContent='';for(let i=0;i<3;i++)dots.append(el('i','',i<3-left?'ok':''));dots.setAttribute('aria-label','Otwarte zapadki: '+(3-left)+' z 3')},draw=()=>{z.style.left=zone-half+'%';z.style.width=2*half+'%';paintDots()};
 bar.append(z,pin);talk.replaceChildren(el('small',region+' · misja'),el('h3','Zamek w skrzyni'),dots,bar,tip,hit,btn('Zostaw',()=>talk.close()));draw();
 const t0=performance.now(),step=t=>{if(!talk.open||dead||!bar.isConnected)return;const u=((t-t0)/(700+left*230))%2;at=100*(u>1?2-u:u);pin.style.left=at+'%';raf=requestAnimationFrame(step)};
 talk.showModal();hit.focus({preventScroll:true});raf=requestAnimationFrame(step)}
 // wiadomość trzeba przekazać własnymi słowami: pytanie o to, co mówił zleceniodawca
 function deliver24(s,m,st,card,act,again){
 const Q=window.ZPF.pytania?.[k+':'+st.n],key=k+':'+st.n,who=NPC[m.npc];
 const send=async()=>{if(await misCall('mission_visit',st.n)){log.textContent='Przekazano. Wróć do: '+who.name+'.';if(Q&&m.odp){card.replaceChildren(el('h4','Wiadomość przekazana'),el('p',m.odp),el('p','Wróć teraz do: '+who.name+' '+zoneName[who.strefa]+'.'));const x=talk.querySelector('.npc18+p');if(x)x.remove()}else talk.close()}else again()};
 if(!Q)return act('Przekaż wiadomość',send);
 if(forgot24.has(key)){card.append(el('p','To nie to miałeś przekazać. Wróć do: '+who.name+' '+zoneName[who.strefa]+' i posłuchaj jeszcze raz.'));return}
 const lose=()=>{forgot24.add(key);talk.close();log.textContent='Coś się nie zgadza. Zapytaj jeszcze raz: '+who.name+'.'};
 card.append(el('p',Q[0],'ask24'));Q.slice(1).map((t,i)=>[lore(i*3+1),t,!i]).sort((a,b)=>a[0]-b[0]).forEach(([,t,ok])=>{const b=btn(t,async()=>{card.querySelectorAll('button').forEach(x=>x.disabled=true);if(ok)await send();else lose()},'ans24');card.append(b)});
 card.append(btn('Nie pamiętam',lose))}
 // rozmowa przed walką z bossem: statystyki obu stron i warunki wejścia
 function bossStats(){const box=el('div','','boss19'),pic=el('span');pic.innerHTML=foe(k);const t=el('div');t.append(el('b',bosses[k]),el('small','Życie '+BOSS.hp[k]+' · Atak '+BOSS.atk[k]+' · Pancerz '+BOSS.arm[k]));
 const row=(l,mine,his)=>{const ok=mine>=his,e=el('p',(ok?'✓ ':'')+l+': '+mine+' (zalecane '+his+')',ok?'ok19':'low19');t.append(e)};row('Twoja moc',power,BOSS.moc[k]);row('Poziom pupila',lv,BOSS.poz[k]);box.append(pic,t);return box}
 function prepCard(again){
 const c=el('div','','mis18 on'),need=el('div','','matneed24'),F=window.ZPF.finales[k],lacks=PREP[k].filter(([i,n])=>haveGood(i)<n);
 c.append(el('h4','Zapasy na wyprawę'),el('p',F.zapasy));need.append(el('span','Potrzeba:'));PREP[k].forEach(([i,n])=>need.append(goodNeed(i,haveGood(i),n)));c.append(need);
 const go=btn('Spakuj zapasy',async()=>{go.disabled=true;if(await misCall('prep',k)){sfx('win');log.textContent='Zapasy spakowane. '+bosses[k]+' czeka!'}talk.close();again()},'primary');if(!lacks.length)c.append(go);
 else c.append(el('small','Brakuje: '+lacks.map(([i,n])=>goods[i]+' ('+(n-haveGood(i))+')').join(', ')+'. Zrobisz je w Profesjach albo kupisz na Rynku.','warn14'),btn('Otwórz Profesje',()=>{talk.close();$('petTabs').querySelector('[data-tab="jobs"]')?.click()},'primary'));
 return c}
 function bossGate(){
 if(busy||fighting||dead)return;release();queue=[];talk.className='talk10';talk.replaceChildren(el('small',region+' · boss'),el('h3',bosses[k]),bossStats());
 const say=t=>talk.append(el('p',t)),wait=(home.game?.rest||0)-Math.floor(now());
 if(!bossReady(k)){const n=misOf(k).n;say('Droga jest zamknięta. Najpierw pomóż mieszkańcom: ukończone misje '+n+' / '+ALL+'.');const b=el('i',n+' / '+ALL,'mis18bar');b.style.setProperty('--pct',100*n/ALL+'%');talk.append(b,btn('Wskazówka do misji',()=>{talk.close();misHint()},'primary'))}
 else if(!prepDone(k))talk.append(prepCard(bossGate));
 else if(wait>0)say('Pupil odpoczywa po ostatniej walce. Spróbuj za '+wait+' s.');
 else{say(power<BOSS.moc[k]*.85?'Boss jest wyraźnie silniejszy. Zdobądź poziomy i lepszy sprzęt albo spróbuj trafiać prawie bezbłędnie.':'Każdy pocisk to jedna runda. Trafiony wzmacnia twój cios i osłabia cios bossa. Pudło boli.');talk.append(btn('Walcz',async()=>{talk.close();const err=await quest('start',k);if(err)log.textContent=msg.textContent},'primary'));say('Po 75 sekundach boss wpada w szał. Przegrana nic nie zabiera, pupil odpoczywa 2 minuty.')}
 talk.append(btn('Trening bez nagród',()=>{talk.close();areaId=k;playBattle(a,null)}),btn('Zamknij',()=>talk.close()));talk.showModal()}
 async function misCall(op,s){busy=true;talk.inert=true;try{const {data,error}=await sb.rpc('pet_quest',{op,choice:k,target:String(s)});if(error)throw error;home=data;offset=data.clock-Date.now()/1000;renderLazy();hudRefresh();misPaint();return data}
 catch(e){log.textContent=({materials:'Brakuje materiałów do oddania.',wait:'Misja nie jest jeszcze ukończona.',locked:'Stan misji się zmienił. Porozmawiaj jeszcze raz.'})[e.message]||'Sprawdź połączenie i spróbuj ponownie.';return null}finally{busy=false;talk.inert=false}}
 function prizes(p){const d=el('div','','mis18prize');d.append(el('span','+'+p.xp+' XP'),el('span','+'+p.zc+' ZC'),el('span','+'+p.ore+' rudy'));if(p.tier!=null)d.append(el('span','Przedmiot: '+ranks[p.tier]));return d}
 function npcTalk(s,say,offer){
 const o=NPC[s.n],st=misOf(k),m=misDef(k,st.n),head=el('div','','npc18'),pic=el('span');pic.innerHTML=(D3&&window.ZP3.npc('n'+s.n,k))||window.ZPF.npcArt(k,s.n);head.append(pic,el('p',o.role));talk.append(head);
 if(guest){say(o.hello);say('Misje są dla graczy z pupilem.');offer('Wybierz pupila',()=>openPanel('kolekcja'));return}
 if(nextLocked()){say(o.hello);say('Najpierw ukończ wcześniejsze światy.');return}
 if(!m){const F=last19(),won=!!home.game?.boss?.[k];
 if(F&&F.npc===s.n){say(won?F.done:F.intro);if(!won){const c=el('div','','mis18 on');c.append(el('h4','Finał · '+F.title),bossStats());c.append(btn('Gdzie jest boss?',()=>{talk.close();misHint()},'primary'));talk.append(prepDone(k)?c:prepCard(()=>visit(s)))}return}
 say(o.hello);say(won||!F?'Wszystkie misje w tym świecie są ukończone.':'Teraz czeka na ciebie '+NPC[F.npc].name+' '+zoneName[NPC[F.npc].strefa]+'.');return}
 const card=el('div','','mis18'+(st.on?' on':'')),again=()=>{talk.close();visit(s)},act=(t,fn)=>{const b=btn(t,async()=>{b.disabled=true;await fn();b.disabled=false},'primary');card.append(b)};
 if(st.on&&m.type==='visit'&&m.arg===s.n&&!st.c){say(window.ZPF.pytania?.[k+':'+st.n]?o.hello:m.odp||o.hello);card.append(el('h4',m.title),el('p','Przychodzisz od: '+NPC[m.npc].name+'.'));deliver24(s,m,st,card,act,again);talk.append(card);return}
 if(m.npc!==s.n){say(o.hello);say('Teraz szuka cię '+NPC[m.npc].name+' '+zoneName[NPC[m.npc].strefa]+'.');return}
 const have=misHave(k,m),ready=st.on&&have>=m.need;
 say(ready?m.done:m.intro);card.append(el('h4','Misja '+(st.n+1)+' z '+ALL+' · '+m.title),el('p',m.todo));
 if(st.on){const b=el('i',have+' / '+m.need,'mis18bar');b.style.setProperty('--pct',100*have/m.need+'%');card.append(b)}
 card.append(prizes(misPrize(k,st.n)));
 if(!st.on)act('Przyjmij misję',async()=>{if(await misCall('mission_take',st.n)){sfx('pop');again()}else talk.close()});
 else if(ready)act(m.type==='give'?'Oddaj i odbierz nagrodę':'Odbierz nagrodę',async()=>{const r=await misCall('mission_done',st.n);if(!r){talk.close();return}sfx('win');const nx=misDef(k,st.n+1);
 talk.replaceChildren(el('small',region),el('h3','Misja ukończona!'));const c=el('div','','mis18 done');c.append(el('h4',m.title),prizes({xp:r.gain,zc:r.coins,ore:r.oreGain,tier:null}));
 if(r.loot!=null){const l=el('div','','loot14');l.style.setProperty('--q',inks[tier(r.loot)]);const ic=el('span');ic.append(gearIcon(r.loot,64));l.append(ic,el('b',ranks[tier(r.loot)]),el('p',label(r.loot)));c.append(l)}
 talk.append(c,el('p',nx?'Ciąg dalszy: '+NPC[nx.npc].name+' '+zoneName[NPC[nx.npc].strefa]+'.':home.game?.boss?.[k]?'To była ostatnia misja w tym świecie.':'To była ostatnia misja. Droga do bossa jest otwarta: '+bosses[k]+'. Najpierw porozmawiaj: '+NPC[window.ZPF.finales[k].npc].name+'.'));
 if(nx||!home.game?.boss?.[k])talk.append(btn(nx?'Gdzie teraz?':'Gdzie jest boss?',()=>{talk.close();misHint()},'primary'));talk.append(btn('Zamknij',()=>talk.close()))});
 else{forgot24.delete(k+':'+st.n);act('Pokaż wskazówkę',async()=>{talk.close();misHint()})}
 talk.append(card)}
 function closest(){return places.find(s=>dist(s.p,pos)<=1)}
 function enter(place,floor){
 release();queue=[];
 caveFloor=place==='down'?Math.min(5,caveFloor+1):place==='up'?Math.max(1,caveFloor-1):place==='gate'?floor||1:1;underworld=place==='exit'?null:k;
 if(place==='gate')fires.clear();
 landing=place==='gate'?[13,16]:place==='down'?[5,12]:place==='up'?[21,12]:window.ZPM?.has(k)?window.ZPM.make(k).gate.map((v,i)=>v+i):[30,25];recap=null;if(place==='down')sfx('boss');if(place!=='exit')try{localStorage.removeItem(surfaceKey+'.cave'+(caveFloor>1?caveFloor:''))}catch{}panels()
 }
 // Gospoda: wnętrze karczmy, odpoczynek przy ogniu i tablice z zadaniami
 function innRoom(rumor,s){
 talk.classList.add('forge11','inn24');talk.tabIndex=-1;queueMicrotask(()=>{if(talk.open){talk.focus({preventScroll:true});talk.scrollTop=0}});
 const node=(cls,...c)=>{const d=el('div','',cls);d.append(...c);return d};
 const room=node('room24'),fit=(svg,x,y,w,h)=>svg.replace('<svg','<svg x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"');
 const keeper=(window.ZP3?.npc?.('t2',k))||face(2),mate=dressed(idx(home.active||'cat'),home.pets[home.active]?.xp||0,gear);
 room.innerHTML=innArt([leaf,shade,roof],fit(keeper,518,92,136,154),fit(mate,262,232,132,128));
 const talkBox=node('say24',el('b','Karczmarz'),el('p','„'+rumor+'”'));room.append(talkBox);
 const bars=node('vit24'),line=(name,cls)=>{const d=node(cls),i=el('i'),n=el('b');d.append(el('span',name),i,n);bars.append(d);return(a,b)=>{i.style.setProperty('--pct',100*a/b+'%');n.textContent=Math.round(a)+' / '+b}},hpBar=line('Zdrowie','hp24'),mpBar=line('Mana','mp24');
 const show=()=>{hpBar(v.hp,max);mpBar(v.mp,mpMax);const full=v.hp>=max&&v.mp>=mpMax;rest.textContent=full?'Wypoczęty ✓':'Odpocznij przy ogniu';rest.disabled=full};
 const nap=()=>{if(rest.disabled)return;v.hp=max;v.mp=mpMax;paint();log.textContent='Pełne zdrowie i mana.';sfx('level');room.classList.add('nap24');show();setTimeout(()=>room.classList.remove('nap24'),3200)};
 const rest=btn('',nap,'primary');room.querySelector('.hearth24').onclick=nap;show();
 // na telefonie tablice są w zakładkach obok pokoju, na komputerze jedna pod drugą
 const side=node('innr31'),pickB=node('innt31');talk.append(node('innw31',node('innl31',room,node('restbar24',bars,rest)),side));
 const tab31=n=>{innTab=n;[...side.querySelectorAll('.board24')].forEach((b,i)=>b.classList.toggle('off31',i!==n));[...pickB.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)))};
 // kartka przypięta do tablicy: zadanie, postęp, odbiór
 const sheet=(text,have,need,done,run)=>{const h=Math.min(need,Math.max(0,have)),ok=h>=need&&!done,c=el('article','','note24'+(done?' done':ok?' ok':'')),bar=el('i','','pg24');bar.style.setProperty('--pct',100*h/need+'%');c.append(el('b',text),bar,el('small',h+' / '+need));
 if(ok){const b=btn('Odbierz',async()=>{b.disabled=true;await run();const y=talk.scrollTop;talk.close();if(!dead){visit(s);queueMicrotask(()=>{talk.scrollTop=y})}},'primary');c.append(b)}else c.append(el('em',done?'Odebrano':'W toku'));return c};
 const board=(name,prize,notes,foot)=>{const list=node('notes24',...notes),b=node('board24',node('bhead24',el('h4',name),el('span',prize)),list,el('small',foot,'limit12')),i=pickB.childElementCount,ready=notes.filter(n=>n.classList.contains('ok')).length;pickB.append(btn(name+(ready?' ('+ready+')':''),()=>tab31(i)));side.append(b)};
 const z=home.game?.dz,today=new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Warsaw'});
 if(user&&z?.q&&z.d===today){
 const Q=[['Pokonaj 15 potworów','k',15],['Pokonaj 30 potworów','k',30],['Wygraj 3 walki z bossem','n',3],['Wygraj 6 walk z bossem','n',6],['Ulepsz przedmiot u Kowala','f',1],['Rozłóż duplikat u Kowala','v',1]];
 board('Zlecenia dnia','każde: +2 rudy, +15 ZC, +20 XP',z.q.map((q,j)=>{const [t,c,need]=Q[q];return sheet(t,z[c]||0,need,(z.ok||[]).includes(j),async()=>{
 try{const {data,error}=await sb.rpc('pet_quest',{op:'contract',choice:j});if(error)throw error;home=data;offset=data.clock-Date.now()/1000;hudRefresh();sfx('coin');log.textContent='Zlecenie wykonane! +20 XP · +15 ZC · +2 rudy'}
 catch(e){log.textContent=({done:'To zlecenie już odebrano.',wait:'Zlecenie nie jest jeszcze ukończone.'})[e.message]||'Sprawdź połączenie i spróbuj ponownie.'}})}),'Dziś: '+(z.n||0)+'/40 walk z bossem · limit 1200 XP dziennie z walk')
 }
 const wk=home.game?.wk;
 if(user&&wk){const g=home.game,W=[['Pokonaj 300 potworów',(g.huntCount||0)-(wk.k0||0),300],['Otwórz 15 skrzyń na mapie',(g.chests||0)-(wk.c0||0),15],['Zadaj 40 ciosów w rajdzie',home.wkr||0,40],['Odblokuj 4. piętro groty',Math.max(1,...Object.values(g.depth||{}).map(Number)),4]];
 board('Zadania tygodniowe','każde: +150 ZC, +150 XP i przedmiot',W.map(([t,have,need],j)=>sheet(t,have,need,(wk.ok||[]).includes(j),async()=>{
 try{const {data,error}=await sb.rpc('pet_quest',{op:'weekly',choice:j});if(error)throw error;home=data;offset=data.clock-Date.now()/1000;renderLazy();hudRefresh();sfx('chest');log.textContent='Zadanie tygodniowe! +150 XP · +150 ZC · '+ranks[tier(data.loot)]+' • '+item(data.loot)}
 catch(e){log.textContent=({done:'To zadanie już odebrano.',wait:'Zadanie nie jest jeszcze ukończone.'})[e.message]||'Sprawdź połączenie i spróbuj ponownie.'}})),'Zadania odnawiają się w poniedziałek')}
 if(pickB.childElementCount){if(pickB.childElementCount>1)side.prepend(pickB);tab31(Math.min(innTab,pickB.childElementCount-1))}
 if(guest)side.append(el('p','Na tablicy pojawią się zadania, gdy adoptujesz pupila.'))
 }
 function visit(s){
 if(!s||busy||fighting||dead)return;
 release();queue=[];
 const close=()=>talk.close();
 talk.className='talk10';talk.replaceChildren(el('small',region),el('h3',s.name));
 function say(t){talk.append(el('p',t))}
 function offer(t,fn){talk.append(btn(t,()=>{close();fn()},'primary'))}
 if(s.type==='work'){tradeWindow(s);return}if(s.type==='tower'){talk.querySelector('h3').remove();talk.append(towerCard(close),btn('Zamknij',close));talk.showModal();return}if(s.type==='smith'){
 const bag=home.game?.bag||{},ids=Object.keys(bag).map(Number).filter(n=>bag[n]>0).sort((a,b)=>Number(gear[slot(b)]===b)-Number(gear[slot(a)]===a)||b-a);
 const ore=home.game?.ore||0;
 talk.classList.add('forge11');talk.tabIndex=-1;queueMicrotask(()=>{if(talk.open)talk.focus({preventScroll:true})});
 // materiały gracza: najpierw to, czego używa kowal, dalej reszta zapasów
 if(!guest){const inv=home.game?.work?.inv||[],have=n=>n===12?ore:n===11?home.game?.fangs||0:inv[n]||0,box=el('div','','mats24'),row=el('div','','matrow24'),tell=el('p','','mattip24');let open=-1;
 for(const n of [12,1,...goods.keys()].filter((n,j,a)=>a.indexOf(n)===j&&(n===12||n===1||have(n)))){const b=goodTile(n,have(n),()=>{open=open===n?-1:n;row.childNodes.forEach(x=>{const on=x===b&&open===n;x.classList.toggle('on',on);x.setAttribute('aria-pressed',String(on))});tell.textContent=open<0?'':goods[n]+': '+goodInfo[n]+(n===12?' Następna za '+(3-(home.game?.huntCount||0)%3)+' z polowań.':'')});row.append(b)}
 tell.setAttribute('role','status');box.append(el('small','Twoje materiały · kliknij, by zobaczyć, skąd są','smithHint'),row,tell);talk.append(box)}
 if(guest||!ids.length){
 say(guest?'Adoptuj pupila i przynieś pierwszy łup.':'W plecaku nie ma jeszcze sprzętu.');
 say('Za co trzecie nagradzane polowanie dostajesz rudę. Jest też szansa na przedmiot, a Szczęście ją zwiększa.');
 offer(guest?'Wybierz pupila':'Otwórz skrzynki',()=>openPanel(guest?'kolekcja':'skrzynki'))
 }else{
 const card=el('section','','forgeCard'),note=el('div',smithMessage,'note11'),grid=el('div','','smithGrid'),wrap=el('div','','smithWrap'),left=el('div','','smithLeft');
 smithMessage='';note.setAttribute('role','status');
 const best=ids.slice().sort((a,b)=>(value(b)-value(gear[slot(b)]))-(value(a)-value(gear[slot(a)])))[0];
 let cur=ids.includes(smithItem)?smithItem:(ids.find(n=>gear[slot(n)]===n)??best);
 const tiles=new Map();
 for(const n of ids){const worn=gear[slot(n)]===n,b=btn('',()=>{cur=n;note.textContent='';draw()},'stile'+(worn?' worn':''));
 b.style.setProperty('--q',inks[tier(n)]);b.append(gearWithGem(n,46));if(bonus(n))b.append(el('b','+'+bonus(n),'slv'));if(bag[n]>1)b.append(el('i','×'+bag[n],'scnt'));if(worn)b.append(el('i','✓','sworn'));
 b.title=ranks[tier(n)]+' · '+label(n);b.setAttribute('aria-label',b.title);tiles.set(n,b);grid.append(b)}
 left.append(el('small','Twój ekwipunek · ✓ założone · kliknij przedmiot','smithHint'),grid);wrap.append(left,card);
 const box31=el('div','','smithBox31'),mats31=talk.querySelector('.mats24');if(mats31)box31.append(mats31);box31.append(note,wrap);talk.append(box31);
 function draw(){
 tiles.forEach((b,id)=>b.setAttribute('aria-pressed',String(id===cur)));
 const n=smithItem=cur,lv=bonus(n),cost=1+Math.floor(lv/2),cr=Math.max(0,lv-1),needLv=Math.max(1,(lv-4)*3),craft=Math.min(100,1+Math.floor((home.game?.work?.xp?.[6]||0)/100)),haveCr=home.game?.work?.inv?.[1]||0,count=bag[n],gain=[1,2,4,7,11,16][tier(n)],wear=gear[slot(n)]===n,delta=value(n)-value(gear[slot(n)]);
 card.replaceChildren();card.style.setProperty('--quality',inks[tier(n)]);
 const row=el('div','','smithRow'),title=el('div');
 title.append(el('strong',ranks[tier(n)]+'  ·  +'+lv+' / 15'),el('div',label(n)),el('small',wear?'Na wyposażeniu':(delta>=0?'+':'')+delta*12+' mocy po założeniu'));
 row.append(gearWithGem(n,66),title);card.append(row);
 const pips=el('div','','pips11');for(let i=0;i<15;i++)pips.append(el('i','',i<lv?'lit':''));card.append(pips);
 async function send(op){
 if(busy)return;
 busy=true;talk.inert=true;note.textContent='Zapisywanie…';
 try{
 const {data,error}=op==='gem'?await sb.rpc('pet_gem_v1',{item_id:n,old_rank:gemRank(n),expected_price:gemPrices[gemRank(n)]}):await sb.rpc('pet_quest',{op,choice:n,target:String(op==='forge'?lv:count)});if(error)throw error;
 if(dead)return;home=data;offset=data.clock-Date.now()/1000;selected=idx(home.active);
 smithMessage=op==='gem'?gemBook[slot(n)][0]+' +'+gemRank(n)+' · Saldo '+home.balance+' ZC':op==='forge'?'Ulepszono do +'+(lv+1)+' • −'+cost+' rudy':op==='equip'?'Założono sprzęt.':'Rozłożono kopię • +'+gain+' rudy';
 const again=talk.open;close();if(softRender()){if(again)queueMicrotask(()=>{if(!dead)visit(s)})}else{reopenSmith=again;render()}
 }catch(e){note.textContent=({funds:'Za mało Z Coinów.',stale:'Sprzęt się zmienił. Odśwież grę.',fight:'Dokończ walkę.',last:'Została tylko jedna sztuka.',ore:'Brakuje rudy.',skill:'Za niski poziom Rzemiosła.',crystals:'Brakuje kryształów.',maxed:'Osiągnięto +15.'})[e.message]||'Odśwież grę, aby sprawdzić aktualny stan.'}
 finally{busy=false;talk.inert=false}
 }
 const forge=btn(lv===15?'Maksymalny poziom':('Ulepsz do +'+(lv+1)+' · '+cost+' rudy'+(cr?' · '+cr+' kryszt.':'')),()=>send('forge'),'primary');
 forge.disabled=lv===15||ore<cost||craft<needLv||haveCr<cr;
 if(lv<15){const need=el('div','','matneed24');need.append(el('span','Koszt:'),goodNeed(12,ore,cost));if(cr){const c=el('span','','need20'+(craft>=needLv?'':' lack'));c.title='Poziom Rzemiosła: masz '+craft+', potrzeba '+needLv;c.insertAdjacentHTML('beforeend',craftArt(6));c.append(el('b','Rzemiosło '+craft+' / '+needLv));need.append(goodNeed(1,haveCr,cr),c)}card.append(need);
 if(ore<cost||cr&&(craft<needLv||haveCr<cr))card.append(el('small','Brakuje: '+[ore<cost&&(cost-ore)+' szt. rudy',cr&&haveCr<cr&&(cr-haveCr)+' szt. kryształów',cr&&craft<needLv&&(needLv-craft)+' poz. Rzemiosła'].filter(Boolean).join(', ')+'.','warn14'))}
 if(lv<15)card.append(el('div',labels[slot(n)]+'  '+value(n)+' → '+(value(n)+1)+'   ·   +'+(wear?12*(Math.round((value(n)+1)*setOf(gear).mult)-Math.round(value(n)*setOf(gear).mult)):12)+' mocy bazowej'+(wear?'':' po założeniu')));
 card.append(forge);gemControl(card,n,send,draw);
 if(!wear){const on=btn(canWear(n)?'Załóż za darmo':'🔒 Od '+wearLv(n)+'. poziomu pupila',()=>send('equip'));on.disabled=!canWear(n);card.append(on)}
 const melt=btn(count>1?'Rozłóż kopię · +'+gain+' rudy':'Ostatnia sztuka chroniona',()=>{
 const confirm=btn('Potwierdź rozłożenie · '+count+' → '+(count-1)+' szt.',()=>send('salvage'),'confirm11');
 melt.replaceWith(confirm);confirm.after(btn('Anuluj',draw))
 });
 melt.disabled=count<2;card.append(melt)
 }
 draw();
 say('Ulepszenie dotyczy wszystkich kopii tego wariantu. Rozłożenie jednej kopii zachowuje poziom pozostałych.');
 }
 }else if(s.type==='inn'){
 const rumors=['Od wczoraj nikt nie widział gwiazd. Drwale mówią, że Król mchów świeci nocą jak latarnia. Mira zna polanę najlepiej – zapytaj ją.',
 'Kupcy wracają z lasu z pustymi wozami i opowiadają o drzewach, które szepczą. Coś pilnuje drogi na pustynię.',
 'Karawana z królewską pieczęcią zaginęła między wydmami. Woźnica przysięga, że widział złote miasto, które znikało.',
 'Rybacy słyszą spod lodu głos, który zna imiona naszych pupili. Nikt nie odważył się zejść do Kryształowej Szczeliny.',
 'Popiół spada na dachy od trzech dni. Kowale z Kuźni Ignis mówią, że smok pilnuje czegoś jasnego jak słońce.',
 'Brama twierdzy stoi otworem, choć nikt jej nie otwierał. Ktoś w zbroi chodzi po murach bez pochodni.',
 'Na niebie pojawiło się oko i każdej nocy jest bliżej. Stacja Lyra prosi o pomoc każdego, kto niesie odłamek.',
 'Wszystkie drogi prowadzą teraz do Sadów Avo. Mówią, że król czeka na tego, kto zebrał siedem odłamków.'];
 const rumor=home.game?.boss?.[k]&&!guest?'Wszyscy mówią o tym, jak pokonałeś '+bosses[k]+'. Kolejny świat jest otwarty – zajrzyj do zakładki Światy.':rumors[k];
 if(!guest)mark('plotki');
 innRoom(rumor,s)
 }else if(s.type==='npc'){npcTalk(s,say,offer)}else if(s.type==='guide'){
 if(!guest)mark('mira');say(chapters[k][1]);say('Twój cel to '+bosses[k]+'. '+(Y(den)<CY?'Idź na północ':'Idź na południe')+(X(den)<CX?' i na zachód.':' i na wschód.')+' Przepuści cię dopiero, gdy pomożesz mieszkańcom w '+ALL+' misjach. Masz już '+misOf(k).n+'. Jego moc to '+BOSS.moc[k]+', twoja to '+power+'.');
 say('Na północ od placu jest wejście do groty. Relikt w jej głębi odsłoni legowisko bossa – ale potwory w środku atakują same i nie odzyskasz tam sił. Odpocznij w Gospodzie, zanim zejdziesz.');
 offer('Prowadź do groty',()=>{route(id(GX,GY));arrival=places.find(s=>s.type==='gate')})
 }else if(s.type==='down'){
 const depth=home.game?.depth?.[k]||1,kills=home.game?.cavek?.[k+':'+caveFloor]||0;
 say('Schody prowadzą głębiej. Na każdym kolejnym piętrze potwory są silniejsze, ale łupy lepsze: +25% XP i ZC, częstsze przedmioty, a od 4. piętra rzadsze wyposażenie.');
 if(guest)say('Głębsze piętra są dla graczy z pupilem.');
 else if(depth>caveFloor)offer('Zejdź na piętro '+(caveFloor+1),()=>enter('down'));
 else{const box=el('strong','Pokonaj potwory na tym piętrze: '+Math.min(kills,8)+' / 8','warn14');talk.append(box)}
 }else if(s.type==='up'){
 say('Schody prowadzą na piętro '+(caveFloor-1)+'. Możesz też od razu wyjść na powierzchnię.');
 offer('Wejdź na piętro '+(caveFloor-1),()=>enter('up'));offer('Wyjdź z groty',()=>enter('exit'))
 }else if(s.type==='fire'){
 const key=k+':'+caveFloor,used=fires.has(key);say(used?'Żar już wygasł. Nowe ognisko znajdziesz na innym piętrze.':'Ktoś zostawił ognisko i nie wrócił. Możesz tu odpocząć raz podczas tej wyprawy.');
 if(!used)offer('Odpocznij przy ogniu',()=>{fires.add(key);v.hp=Math.min(max,v.hp+Math.ceil(max*.6));v.mp=mpMax;paint();sfx('level');log.textContent='Pupil odpoczął: +60% zdrowia i pełna mana.'})
 }else if(s.type==='relic'){
 say('Wewnątrz kryształu migocze znak. Po powrocie na powierzchnię zobaczysz złoty punkt na minimapie.');
 offer('Odczytaj znak',()=>{mark('relikt');revealed.add(surfaceKey);try{localStorage.setItem(surfaceKey+'.r','1')}catch{}log.textContent='Znak odczytany. Wyjście jest na południu.'})
 }else{
 if(s.type==='gate'){say(caverns[k]+' • Relikt leży na północy podziemi. Wrócisz przez bramę na południu.');
 say('Uwaga: w grocie potwory atakują same, a zdrowie się nie odnawia. Polegniesz – wrócisz do osady z resztką sił.');
 talk.append(el('strong','Twoje zdrowie: '+v.hp+' / '+max+(v.hp<max*.8?' · lepiej najpierw odpocznij w Gospodzie':' · gotowy'),v.hp<max*.8?'warn14':'ok14'))}
 else say('Wróć do osady '+villages[k]+'.');
 if(s.type==='gate'){const deep=guest?1:Math.min(5,home.game?.depth?.[k]||1),m=misDef(k,misOf(k).n),want=!guest&&m&&misOf(k).on&&!misReady(k)?floorOf(m):0;
 if(want)say(want>deep?'Cel misji jest na piętrze '+want+'. Schody w dół odsłonisz, pokonując 8 potworów na piętrze '+deep+'.':'Cel misji jest na piętrze '+want+'.');
 for(let f=1;f<=deep;f++)talk.append(btn(f===1&&deep===1?'Wejdź do groty':'Wejdź na piętro '+f+(f===Math.min(want,deep)?' · cel misji':''),()=>{close();enter('gate',f)},want?(f===Math.min(want,deep)?'primary':''):f===deep?'primary':''))}
 else offer('Wyjdź na powierzchnię',()=>enter('exit'))
 }
 talk.append(btn('Zamknij',close));talk.showModal()
 }
 for(const s of places)if(s.type==='fire')actor(s.p,'<svg viewBox="0 0 64 64" stroke="#1a1020" stroke-width="3" stroke-linejoin="round"><path d="M10 52l40-10 4 7-40 10zM54 52L14 42l-4 7 40 10z" fill="#7a4a2c"/><path d="M32 8q4 12 12 18 7 8 2 18-5 6-14 6t-14-6q-5-9 3-17 4 6 7 6-1-13 4-25z" fill="#ff8a3c"/><path d="M32 26q2 7 6 10 3 5 0 9-2 3-6 3t-6-3q-3-5 1-9 2 2 3 2-1-6 2-12z" fill="#ffe27a" stroke="none"/></svg>','stairs14 fire19');
 for(const s of places)if(s.type==='down'||s.type==='up'){const st=actor(s.p,D3?'<svg viewBox="0 0 64 64" stroke="#1b2a33" stroke-width="3" stroke-linejoin="round"><path d="M3 58V24Q3 6 32 6T61 24V58Z" fill="#a4abc0"/><path d="M3 24l10-4M7 13l9 6M20 7l3 9M44 7l-3 9M57 13l-9 6M61 24l-10-4M3 41h9M52 41h9" fill="none" stroke-width="2.4"/><path d="M12 58V27Q12 15 32 15T52 27V58Z" fill="#0b1020"/>'+(s.type==='up'?'<path d="M22 25h20v8H22z" fill="#fff0b8"/><path d="M19 33h26v8H19z" fill="#d9d2c0"/><path d="M16 41h32v8H16z" fill="#b2b0b8"/><path d="M13 49h38v9H13z" fill="#8d90a4"/>':'<path d="M13 28h38v8H13z" fill="#a9acc0"/><path d="M16 36h32v8H16z" fill="#777b94"/><path d="M19 44h26v7H19z" fill="#4b4f68"/><path d="M22 51h20v7H22z" fill="#2a2e44"/>')+'<circle cx="32" cy="10" r="5" fill="'+ore+'"/></svg>':'<svg viewBox="0 0 64 64" stroke="#0d1222" stroke-width="3" stroke-linejoin="round"><path d="M6 58V20h52v38z" fill="#0b0f1d"/><path d="'+(s.type==='up'?'M22 22h20v8H22zM18 30h28v8H18zM14 38h36v8H14zM10 46h44v10H10z" fill="#8f97b8':'M10 26h44v8H10zM14 34h36v8H14zM18 42h28v8H18zM22 50h20v8H22z" fill="#5a5f7a')+'"/><path d="M6 20 32 6l26 14" fill="none" stroke="'+ore+'" stroke-width="4"/></svg>','stairs14');st.title=s.type==='up'?'Schody w górę':'Schody w dół'}
 places.forEach((s,i)=>{
 const pin=btn(s.name,()=>{if(fighting)return;if(dist(pos,s.p)<=1)visit(s);else{route(s.p);arrival=s}},'pin10');
 if(!cave&&i<3||s.type==='npc'){const pic=el('span');pic.innerHTML=(D3&&window.ZP3.npc((s.type==='npc'?'n'+s.n:'t'+i),k))||(s.type==='npc'?window.ZPF.npcArt(k,s.n):face(i));pin.append(pic)}if(s.type==='npc'){s.mark=el('i','','mark18');pin.append(s.mark)}if(D3&&['down','up','fire'].includes(s.type))pin.classList.add('low20');
 pin.style.left=(s.x*54+27)+'px';pin.style.top=(s.y*54+27)+'px';pin.onclick=((run)=>e=>{e.stopPropagation();run()})(pin.onclick);land.append(pin)
 });
 let arrival=null;misPaint();
 me.append(nearby);screen.append(talk);
 const resize=new ResizeObserver(()=>{VW=view.clientWidth;VH=view.clientHeight;if(VW){VW0=VW;VH0=VH;rims()}camKey='';if(PH.game&&VW){const d=PH.dpr;try{PH.game.scale.resize(Math.round(VW*d),Math.round(VH*d));PH.game.scale.setZoom(1/d);PH.idle=0;PH.game.loop.wake()}catch{}}camera();chunks(true)});resize.observe(view);document.addEventListener('keydown',keydown);document.addEventListener('keyup',up);window.addEventListener('blur',release);
 function safeTown(p){return !cave&&inTown(X(p),Y(p))}
 function tick(){
 const t=Date.now(),halt=paused();
 if(halt!==PH.zz){PH.zz=halt;wake()}
 if(halt){release();return}
 if(!freeOn())stepMove(t);
 if(arrival&&!queue.length){const s=arrival;arrival=null;if(pos===s.p)visit(s)}if(t>=regen){regen=t+1000;v.mp=Math.min(mpMax,v.mp+(fighting?3:7));if(!fighting&&!cave)v.hp=Math.min(max,v.hp+Math.ceil(max*.04));paint()}
 for(const m of mobs){setH(m.node,m===enemy?pending:m.back>now());if(m.tag&&!m.node.hidden){if(m.nest){const g=guards(m);setT(m.nm,g?nestName+' · strażnicy '+g:nestName)}const h=m===enemy?100*m.hp/hp.max:100;if(m.pc!==h){m.pc=h;m.tag.style.setProperty('--pct',h+'%')}}}
 if(t>=patrol&&!fighting){
 patrol=t+850;
 for(const m of mobs){
 if(m.nest||m.elite||(!cave&&safeTown(pos))||m.node.hidden||(!cave&&m.type===0)||dist(m.p,pos)>(cave?6:5)||dist(m.p,pos)<=1)continue;
 const n=[m.p+1,m.p-1,m.p+N,m.p-N].find(p=>!blocked.has(p)&&p!==den&&(cave||!safeTown(p))&&dist(p,pos)<dist(m.p,pos)&&(!m.home||dist(p,m.home)<=5)&&!mobs.some(o=>o.p===p));
 if(n){m.p=n;place(m.node,n)}
 }}
 if(cave&&!fighting&&!busy&&!talk.open&&t>=ambushAt){const m=mobs.find(m=>!m.node.hidden&&m.back<=now()&&dist(m.p,pos)<=1);
 if(m){ambushAt=t+2600;queue=[];release();track();focus=m;action.onclick();log.textContent='Zasadzka! '+foeName(m)+' atakuje!'}}
 me.classList.toggle('ward9',t<shield||t<evade);track();map();raidTick(t);liveTick(t);goldTick(t);findTick();evTick(t)
 }
 if(reopenSmith){reopenSmith=false;queueMicrotask(()=>{if(!dead)visit(places.find(s=>s.type==='smith'))})}
 // inni widzowie w osadzie (Supabase Realtime: presence = kto jest, broadcast = płynny ruch; bez zapisu w bazie)
 let town=null,shareTimer=0,stepTimer=0,watch26=0,hello=false,peerGo=0,peerMenu26=()=>{};const peers=new Map();
 if(!cave&&user&&!guest&&sb?.channel){try{
 const nick=nickOf(user);
 const subscribed={v:false},hears=[],hear=(ev,fn)=>hears.push([ev,fn]);
 const ok=p=>Number.isInteger(p)&&p>=0&&p<N*H;
 // wygląd gracza: pupil, etap ewolucji i założony sprzęt; numery przedmiotów sprawdzamy, bo wpisuje je przeglądarka gracza
 const worn26=e=>{const g={};if(e&&typeof e==='object')for(let i=0;i<6;i++){const n=e[i];if(Number.isInteger(n)&&n>=0&&n<180&&Math.floor(n%30/5)===i)g[i]=n}return g};
 const spawn=(pid,m)=>{let o=peers.get(pid);const xp=Number(m.xp)||0,kit=worn26(m.e),look=m.sp+'|'+evo(xp)+'|'+JSON.stringify(kit);if(!o||o.look!==look){const old=o;o?.node.remove();const node=actor(old?.p??m.p,dressed(Math.max(0,idx(m.sp)),xp,kit),'peer12');node.append(el('i',String(m.n||'Widz').slice(0,18),'tag12'));o={node,look,p:old?.p??m.p,q:old?.q||[],at:old?.at||0,mt:old?.mt||0,n:String(m.n||'Widz').slice(0,18)};node.onclick=e=>{e.stopPropagation();peerMenu(pid)};peers.set(pid,o)}o.n=String(m.n||o.n||'Widz').slice(0,18);const gt=/^[A-Z0-9]{2,4}$/.test(m.g||'')?'['+m.g+'] ':'';o.node.querySelector('.tag12').textContent=gt+o.n;return o};
 const sync=()=>{if(dead||!town)return;const st=town.presenceState(),seen=new Set();
 for(const [pid,arr] of Object.entries(st)){if(pid===user.id)continue;const m=last26(arr);if(!m||!ok(m.p))continue;seen.add(pid);if(!peers.has(pid))hello=true;
 const o=spawn(pid,m);if((m.at||0)>=(o.mt||0)&&!o.q.length&&Date.now()-o.at>1500&&dist(o.p,m.p)>2){o.p=m.p;o.node.classList.add('snap12');place(o.node,m.p);requestAnimationFrame(()=>o.node.classList.remove('snap12'))}}
 for(const [pid,o] of peers)if(!seen.has(pid)){o.node.remove();peers.delete(pid)}};
 // pojedynek z graczem obok (zaproszenie przez pet_duel + powiadomienie na żywo)
 const say=(ev,p)=>live26(town)&&Promise.resolve(town.send?.({type:'broadcast',event:ev,payload:{i:user.id,n:nick,...p}})).catch(()=>{});
 peerMenu26=peerMenu;
 function peerMenu(pid){const o=peers.get(pid);if(!o||fighting||busy)return;release();queue=[];
 talk.className='talk10';talk.replaceChildren(el('small','Gracz w osadzie'),el('h3',o.n));
 const go=btn('⚔ Wyzwij na pojedynek',()=>duelPlan(o.n,'Wyślij wyzwanie',async plan=>{
 const {data,error}=await sb.rpc('pet_duel',{cmd:'invite',ref:pid,plan});
 if(error)return {limit:'Wyzwanie już wysłane albo limit 10 na godzinę.',pets:'Ten gracz nie ma jeszcze pupila.'}[error.message]||'Nie udało się wysłać wyzwania. Spróbuj ponownie.';
 const row=(data||[]).find(r=>r.sent&&r.status==='open'&&r.rival_id===pid)||(data||[]).find(r=>r.sent&&r.status==='open');
 if(row)say('duel',{to:pid,id:row.id});go.disabled=true;go.textContent='Wysłano! Czekamy na odpowiedź…';log.textContent='Wyzwanie wysłane do '+o.n+'. Ważne 24 h – znajdziesz je też w Arenie.'}),'primary');
 talk.append(el('p','Wyzwij tego gracza na pojedynek pupili. Układasz pięć ruchów, a rywal swoje. Liczą się plan, poziom i sprzęt.'),go,btn('🔁 Wymiana przedmiotów',()=>tradeDialog(pid,o.n)),btn('Zamknij',()=>talk.close()));talk.showModal()}
 async function tradeDialog(pid,name){let give=null,want=null;const mine=freeItems(home.game);
 talk.className='talk10 trade14d';talk.replaceChildren(el('small','Wymiana z '+name),el('h3','Co dajesz?'));
 if(!mine.length){talk.append(el('p','Nie masz wolnych przedmiotów do wymiany (założony przedmiot musisz mieć w 2 sztukach).'),btn('Zamknij',()=>talk.close()));if(!talk.open)talk.showModal();return}
 const g1=el('div','','tgrid14'),g2=el('div','','tgrid14'),info=el('p','Wybierz swój przedmiot.'),send=btn('Wyślij ofertę',async()=>{if(give==null)return;send.disabled=true;
 const {data,error}=await sb.rpc('pet_trade',{cmd:'offer',ref:pid,p_give:give,p_want:want});if(error){send.textContent=({limit:'Masz już 5 otwartych ofert',missing:'Nie masz już tego przedmiotu',pets:'Ten gracz nie ma pupila'}[error.message]||'Nie udało się');return}
 const row=(data||[]).find(r=>r.sent&&r.status==='open'&&r.rival_id===pid);if(row)say('trade',{to:pid,id:row.id,gv:give,wt:want});send.textContent='Oferta wysłana ✓';log.textContent='Oferta wymiany wysłana do '+name+'. Znajdziesz ją też w Arenie.'},'primary');send.disabled=true;
 const upd=()=>{info.textContent='Dajesz: '+itemName(give)+' · chcesz: '+itemName(want);send.disabled=give==null};
 const draw1=()=>{g1.replaceChildren(...mine.slice(0,40).map(n=>itemTile(n,n===give,()=>{give=n;draw1();upd()})))};draw1();
 talk.append(g1,el('h3','Co chcesz w zamian?'),g2,info,send,btn('Zamknij',()=>talk.close()));if(!talk.open)talk.showModal();
 g2.textContent='Wczytuję przedmioty gracza…';const {data:their}=await sb.rpc('pet_trade',{cmd:'bag',ref:pid});const list=freeItems(their);
 const draw2=()=>{const none=btn('🎁 Nic – prezent',()=>{want=null;draw2();upd()},'tnone14'+(want==null?' on':''));g2.replaceChildren(none,...list.slice(0,40).map(n=>itemTile(n,n===want,()=>{want=n;draw2();upd()})))};draw2()}
 // wiadomość od gracza to tylko sygnał: treść oferty i wyzwania zawsze z bazy (payload można podrobić)
 const asked=new Map(),fresh17=id=>{const t=Date.now();if(typeof id!=='string'||t-(asked.get(id)||0)<5000||t-(asked.last||0)<800)return false;asked.set(id,t);asked.last=t;return true};
 hear('trade',async msg=>{const w=msg?.payload;if(dead||!w||w.to!==user.id||!fresh17(w.id))return;
 const {data:offers}=await sb.rpc('pet_trade',{cmd:'list'});const row=(offers||[]).find(o=>o.id===w.id&&!o.sent&&o.status==='open');if(dead||!row||fighting||busy)return;
 const m={id:row.id,i:row.rival_id,n:row.rival,gv:row.give,wt:row.want};if(talk.open)talk.close();release();queue=[];sfx('pop');
 talk.className='talk10 trade14d';talk.replaceChildren(el('small','Oferta wymiany'),el('h3',String(m.n||'Gracz').slice(0,18)+' proponuje wymianę'));
 const pair=el('div','','tpair14');const side=(n,l)=>{const d=el('div');d.append(el('b',l));if(n!=null&&Number.isInteger(n)){d.append(itemTile(n,true,()=>{}))}d.append(el('small',itemName(Number.isInteger(n)?n:null)));return d};pair.append(side(m.gv,'Dostajesz'),side(m.wt,'Oddajesz'));talk.append(pair);
 const yes=btn('Akceptuj',async()=>{yes.disabled=true;const {error}=await sb.rpc('pet_trade',{cmd:'accept',ref:m.id});if(error){yes.textContent=({missing:'Gracz nie ma już przedmiotu',want:'Nie masz już tego przedmiotu',expired:'Oferta wygasła'}[error.message]||'Nie udało się');return}
 say('trader',{to:m.i,id:m.id});sfx('chest');await reloadHome();talk.close();log.textContent='Wymiana zakończona! Sprawdź Ekwipunek.'},'primary');
 const no=btn('Odrzuć',async()=>{talk.close();await sb.rpc('pet_trade',{cmd:'cancel',ref:m.id});say('trader',{to:m.i,id:m.id,no:true})});talk.append(yes,no);talk.showModal()});
 hear('trader',async msg=>{const m=msg?.payload;if(dead||!m||m.to!==user.id)return;if(m.no){log.textContent=String(m.n||'Gracz')+' odrzucił wymianę.';return}sfx('chest');await reloadHome();log.textContent='Wymiana zakończona! Sprawdź Ekwipunek.'});
 hear('duel',async msg=>{const w=msg?.payload;if(dead||!w||w.to!==user.id||!fresh17(w.id))return;
 const {data:duels}=await sb.rpc('pet_duel',{cmd:'list'});const row=(duels||[]).find(o=>o.id===w.id&&!o.sent&&o.status==='open');if(dead||!row||fighting||busy)return;
 const m={id:row.id,i:row.rival_id,n:row.rival};if(talk.open)talk.close();release();queue=[];sfx('boss');
 talk.className='talk10';talk.replaceChildren(el('small','Wyzwanie na pojedynek'),el('h3',String(m.n||'Gracz').slice(0,18)+' wyzywa cię!'),el('p','Przyjmij, ułóż pięć ruchów i zobacz walkę. Możesz też odrzucić.'));
 const yes=btn('Przyjmij',()=>duelPlan(String(m.n||'Gracz').slice(0,18),'Walcz',async plan=>{const {data,error}=await sb.rpc('pet_duel',{cmd:'accept',ref:m.id,plan});if(error)return error.message==='expired'?'Wyzwanie wygasło.':'Nie udało się. Spróbuj ponownie.';
 say('duelr',{to:m.i,id:m.id});achLoad();talk.close();duelShow((data||[]).find(r=>r.id===m.id))}),'primary');
 const no=btn('Odrzuć',async()=>{talk.close();await sb.rpc('pet_duel',{cmd:'cancel',ref:m.id});say('duelr',{to:m.i,id:m.id,no:true})});
 talk.append(yes,no);talk.showModal()});
 hear('duelr',async msg=>{const m=msg?.payload;if(dead||!m||m.to!==user.id)return;
 if(m.no){log.textContent=String(m.n||'Gracz')+' odrzucił wyzwanie.';return}
 const {data}=await sb.rpc('pet_duel',{cmd:'list'});achLoad();const row=(data||[]).find(r=>r.id===m.id);if(row){if(talk.open)talk.close();duelShow(row)}});
 sendGold=()=>say('gold',{k});
 hear('gold',msg=>{const m=msg?.payload;if(dead||!m||m.i===user.id||m.k!==k)return;gold.at=Math.min(gold.at,Math.max(Date.now(),(gold.last||0)+3000))});
 // rajd: ciosy innych graczy widać na żywo
 sendRaid=r=>say('rh',{d:r.dmg,c:!!r.crit,hp:r.hp,k:!!r.killed});
 hear('rh',msg=>{const m=msg?.payload;if(dead||!m||m.i===user.id||!raid.node||raid.st?.killed)return;pop(raid.node,(m.c?'✦ ':'')+'−'+Math.min(9999,Math.max(0,Math.round(Number(m.d)||0))),m.c?'#ffe370':'#cfe8ff',m.c?'crit14':'dmg14');
 raid.poll=Math.min(raid.poll,Math.max(Date.now(),(raid.last||0)+1500))});
 sendBeast=r=>say('bh',{d:r.dmg,c:!!r.crit,k:!!r.killed});
 hear('bh',msg=>{const m=msg?.payload;if(dead||!m||m.i===user.id||ev30.kind!=='bestia'||!ev30.node||ev30.st?.killed)return;pop(ev30.node,(m.c?'✦ ':'')+'−'+Math.min(9999,Math.max(0,Math.round(Number(m.d)||0))),m.c?'#ffe370':'#cfe8ff',m.c?'crit14':'dmg14');
 ev30.poll=Math.min(ev30.poll,Math.max(Date.now(),ev30.last+1500))});
 // emotki innych graczy + wysyłanie własnych
 hear('em',msg=>{const m=msg?.payload;if(dead||!m||m.i===user.id)return;const o=peers.get(m.i);if(o&&EMO[m.e])bubble(o.node,EMO[m.e])});
 sendEmote=i=>{if(subscribed.v&&live26(town))Promise.resolve(town.send?.({type:'broadcast',event:'em',payload:{i:user.id,e:i}})).catch(()=>{})};
 // odbiór trasy: kolejka pól, które postać przechodzi po kolei
 hear('mv',msg=>{const m=msg?.payload;if(dead||!m||m.i===user.id)return;const o=peers.get(m.i);if(!o||!Array.isArray(m.t))return;o.at=Date.now();o.mt=Number(m.at)||0;
 for(const p of m.t.slice(0,12))if(ok(p)&&p!==(o.q[o.q.length-1]??o.p))o.q.push(p);if(o.q.length>10)o.q.splice(0,o.q.length-4)});
 stepTimer=setInterval(()=>{if(dead)return;for(const o of peers.values()){if(!o.q.length)continue;const n=o.q.shift();peerGo=Date.now();const far=Math.max(Math.abs(X(o.p)-X(n)),Math.abs(Y(o.p)-Y(n)))>1;o.p=n;if(far)o.node.classList.add('snap12');place(o.node,n);if(far)requestAnimationFrame(()=>o.node.classList.remove('snap12'))}},Math.round(150*0.92));
 // wysyłka: pola przebyte od ostatniej wiadomości, co 250 ms; presence rzadko (wejście/wyjście, stan dla nowych)
 let lastP=-1,lastT='',lastTrack=0,trail=[],down=0;
 const share=()=>{if(dead||!town||!subscribed.v||!live26(town))return;
 if(pos!==lastP){trail.push(pos);lastP=pos}
 const t=Date.now();
 // ktoś nowy na mapie: od razu dostaje moją dokładną pozycję
 if(hello){hello=false;if(!trail.length)trail.push(pos)}
 if(trail.length&&t-(share.sent||0)>=240){share.sent=t;const path=trail.splice(0);Promise.resolve(town.send?.({type:'broadcast',event:'mv',payload:{i:user.id,t:path,at:t}})).catch(()=>{})}
 const me26={p:pos,sp:home.active,xp:home.pets[home.active]?.xp||0,n:nick,g:myGuild?.tag||'',e:home.game?.gear||{}},key26=JSON.stringify(me26);
 if(key26!==lastT&&t-lastTrack>TRACK26){lastT=key26;lastTrack=t;Promise.resolve(town.track({...me26,at:t})).then(x=>{if(x&&x!=='ok')lastT=''},()=>{lastT=''})}};
 const join26=()=>{if(town)try{sb.removeChannel(town)}catch{}subscribed.v=false;down=0;const c=town=sb.channel('zp-town2-'+k,{config:{presence:{key:user.id},broadcast:{self:false}}});for(const [ev,fn] of hears)c.on('broadcast',{event:ev},x=>{if(c===town)fn(x)});
 c.on('presence',{event:'sync'},()=>{if(c===town)sync()}).subscribe(st=>{if(c!==town)return;subscribed.v=st==='SUBSCRIBED';if(subscribed.v){lastP=pos;lastT='';lastTrack=0;share()}})};
 join26();watch26=setInterval(()=>{if(dead||!town)return;if(live26(town))down=0;else if(++down>=5)join26()},3000);
 shareTimer=setInterval(share,60);
 }catch(e){town=null}}
 // rozwijana lista graczy online
 const folk=el('div','','folk26'),folkB=btn('',()=>{online.open=!online.open;screen.classList.remove('menuopen');questBox.classList.remove('qopen');folks()},'folkb26'),folkL=el('ul','','folkl26');folkL.setAttribute('aria-label','Gracze online');folk.append(folkB,folkL);
 const folkRow=x=>{const li=el('li','',x.me?'me':''),near=!cave&&!x.me&&!x.c&&x.k===k&&peers.has(x.id),row=near?btn('',()=>{if(small())online.open=false;folks();peerMenu26(x.id)}):el('div');
 const pic=el('i');pic.innerHTML=dressed(Math.max(0,idx(x.sp)),0,{});const d=el('span');d.append(el('b',(x.g?'['+x.g+'] ':'')+x.n+(x.me?' (Ty)':'')),el('small',(x.c?'Grota · ':'')+realms[x.k]));
 row.append(pic,d,el('em','Poz. '+x.lv));if(near){row.title='Pojedynek albo wymiana';row.setAttribute('aria-label',x.n+', pojedynek albo wymiana')}li.append(row);return li};
 const folks=()=>{if(dead)return;const all=online.read();folk.hidden=!all;if(!all)return;const n=all.length,show=online.open;
 folkB.replaceChildren(el('span','👥'),el('b','Gracze online'),el('strong',String(n)),el('i',show?'▴':'▾'));folkB.setAttribute('aria-expanded',String(show));folkB.setAttribute('aria-label','Gracze online: '+n);folkB.title='Kto teraz gra';folk.classList.toggle('open',show);folkL.hidden=!show;
 if(show){const top=folkL.scrollTop;folkL.replaceChildren(...all.slice(0,60).map(folkRow));if(n>60)folkL.append(el('li','i jeszcze '+(n-60),'none26'));if(n===1)folkL.append(el('li','Teraz grasz tylko Ty.','none26'));folkL.scrollTop=top}};
 folk.hidden=true;screen.append(folk);
 // lista stoi zawsze tuż pod ramką minimapy; gdy w niskim oknie brakuje tam miejsca nad menu, staje obok minimapy
 const seat=()=>{if(dead||BIG())return;const c=compass.getBoundingClientRect(),m=$('petTabs').getBoundingClientRect();if(!c.height)return;screen.style.setProperty('--fy',Math.round(c.bottom+8)+'px');screen.style.setProperty('--fh',Math.max(0,Math.round(m.top-c.bottom-64))+'px');const low=m.top-c.bottom<130;if(!legendOn)folk.classList.toggle('side',low)};
 // legenda po najechaniu na minimapę; znika chwilę po zjechaniu, żeby lista nie uciekała spod kursora
 let legendOn=false,legT=0;const leg=on=>{clearTimeout(legT);legT=setTimeout(()=>{if(dead)return;legendOn=on;compass.classList.toggle('leg26',on);seat()},on?0:600)};
 compass.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')leg(true)});compass.addEventListener('pointerleave',()=>leg(false));folk.addEventListener('pointerenter',()=>{if(legendOn)leg(true)});folk.addEventListener('pointerleave',()=>leg(false));
 const seatRO=new ResizeObserver(seat);seatRO.observe(compass);seatRO.observe($('petTabs'));seatRO.observe(screen);view.addEventListener('pointerdown',()=>{if(small()&&online.open){online.open=false;folks()}});online.enter(k,cave,folks);folks();
 tick();camera();const loop=setInterval(tick,65);if(ready&&!home.active&&!cave)setTimeout(()=>starter(false),450);
 endBattle=()=>{dead=true;online.leave(folks);seatRO.disconnect();if(seenT)seenSave();D3?.stop();gearSync=()=>false;try{sprObs?.disconnect()}catch{}if(PH.game){clearTimeout(PH.nap);try{PH.game.destroy(true);PH.game.loop.wake()}catch{}PH.game=null}closeGuide();stop16();workOpen=()=>{};clearInterval(shareTimer);clearInterval(watch26);clearInterval(stepTimer);if(town){try{sb.removeChannel(town)}catch{}town=null}document.body.classList.remove('reading9');clearInterval(loop);resize.disconnect();document.removeEventListener('keydown',keydown);document.removeEventListener('keyup',up);window.removeEventListener('blur',release)}
}
// odświeża postać, statystyki i plecak na działającej mapie; zwraca false, gdy mapy nie ma
let gearSync=()=>false;
// walka: te same wzory liczy baza (pet_quest, op hunt)
const BAL={hp:[60,150,240,350,500,700,980,1350],dmg:[8,13,17,22,28,36,46,60]};
const TR=()=>trait(home.active),blow=(atk,lv)=>(10+.9*atk+.6*lv)*TR()[0],vital=(h,lv)=>Math.round((110+2*h+3*lv)*TR()[1]),pace=sp=>Math.max(420,830-sp*3)*TR()[2],armor=d=>80/(80+d)*TR()[3],dodgeP=sp=>.05+Math.min(.3,sp*.0015)+TR()[5],critP=c=>Math.min(.6,.08+c*.004)+TR()[4];
const foeHp=(k,type,floor=0,m={})=>Math.round(BAL.hp[k]*(1+.08*type)*(1+.3*Math.max(0,floor-1))*(m.nest?4:m.elite?2.2:1));
const pct=x=>(Math.round(x*1000)/10).toLocaleString('pl-PL')+'%';
function effects18(gear,lv){const M=setOf(gear).mult,[a,d,h,sp,l,c]=slots.map((_,i)=>trainedStat(gear[i],i,M)),ul=el('ul','','eff18');
 [['Cios '+Math.round(blow(a,lv)),'Miecz dodaje '+Math.round(.9*a)+' z tych obrażeń'],['−'+pct(Math.max(0,1-armor(d))),'O tyle słabsze są ciosy potworów'],[vital(h,lv)+' HP','Zbroja dodaje '+2*h+' zdrowia'],[(pace(sp)/1000).toLocaleString('pl-PL',{maximumFractionDigits:2})+' s','Tyle trwa jeden cios · unik '+pct(dodgeP(sp))],['+'+pct(Math.min(.1,l*.001)),'Szansa na przedmiot · sakiewka +'+pct(Math.min(.15,l*.0015))+' · mana +'+Math.floor(l/2)],[pct(critP(c)),'Szansa na cios ×1,8']]
 .forEach(([v,t],i)=>{const li=el('li');li.append(el('i',icons[i]),el('b',labels[i]),el('strong',v),el('small',t));ul.append(li)});return ul}
// nagrody misji: ten sam wzór co w bazie
const misPrize=(k,s)=>({xp:Math.round([18,28,44,64,84,108,132,160][k]*(80+3*s)/100),zc:(10+8*k+2*s)*(s===ALL-1?2:1),ore:1+Math.floor(k/4),tier:s%5===4?Math.min(4,Math.floor(k/2)+(s===ALL-1?1:0)):null});
const misOf=k=>home.game?.mis?.[k]||{n:0,on:false,c:0},misDef=(k,s)=>window.ZPF?.missions?.[k]?.[s];
const misHave=(k,m=misDef(k,misOf(k).n))=>!m?0:Math.min(m.need,m.type==='give'?home.game?.work?.inv?.[m.arg]||0:misOf(k).c||0);
// zapasy na bossa: te same liczby co w bazie (pet_quest, op prep); [materiał, sztuki]
const PREP=[[[5,2],[4,1]],[[5,3],[4,2]],[[5,3],[7,2]],[[5,4],[9,2]],[[6,3],[7,2]],[[5,4],[6,3]],[[6,4],[8,2],[10,2]],[[5,5],[6,4],[9,3]]];
const prepDone=k=>!!home.game?.boss?.[k]||!!home.game?.prep?.[k];
const bossReady=k=>!!home.game?.boss?.[k]||misOf(k).n>=ALL;
const misReady=k=>{const m=misDef(k,misOf(k).n);return !!m&&misOf(k).on&&misHave(k,m)>=m.need};
const petPower=()=>{const g=home.game?.gear||{},m=setOf(g).mult;return 50+(level(home.pets[home.active]?.xp||0)-1)*90+slots.reduce((s,_,i)=>s+trainedStat(g[i],i,m)*12,0)};
function softRender(){if(home.game?.trip||!gearSync())return false;renderCollection();const bag=$('bag');bag.replaceChildren();drawEq(bag,home.game,home.game.gear||{});return true}
function campaign(a,g,gear){
 const guest=!home.active,pet=home.pets[home.active],power=guest?0:petPower();
 const next=guest?demoChapter:realms.findIndex((_,i)=>!g.boss?.[i]),done=next===-1;
 areaId=zoneOverride??(done?7:next);
 const story=el('div','','story'),book=el('details','','journal');
 const completed=realms.filter((_,i)=>g.boss?.[i]).length;
 const strip=el('div','','chapterStrip');
 realms.forEach((name,i)=>{const chip=el('span',g.boss?.[i]?'✓':String(i+1));chip.title=name;chip.className=g.boss?.[i]?'past':i===next?'now':'';strip.append(chip)});
 if(!guest){const line=el('small','Pestka Świtu  ·  '+completed+'/8 odłamków  ·  ');line.append(el('span',power+' mocy','power14'));a.append(line,strip)}
 if(recap&&recap.user===user?.id){
 const note=el('div','','chapterReward');note.append(el('strong',recap.reward));
 
 a.append(note)
 }
 const readyPets=order.filter(canAdopt);
 if(!guest&&readyPets.length)a.append(btn('Nowy pupil czeka: '+species[readyPets[0]][1],()=>{selected=readyPets[0];openPanel('kolekcja',true)}));
 book.append(el('summary',guest?'Wybierz rozdział do treningu':'Dziennik podróży i powtórki'));
 function show(k){
 if(underworld!==k)underworld=null;zoneOverride=k;areaId=k;story.replaceChildren();story.style.setProperty('--beam',colors[k]);
 const final=done&&k===7;
 const [name,intro,hint,outro]=chapters[k];
 story.append(el('small',(guest?'Trening · ':g.boss?.[k]?'Ukończono · ':'')+'Rozdział '+(k+1)+' · '+realms[k]),el('h3',final?'Epilog · Pierwszy świt':name),el('p',final?outro:intro));explore(story,a,k,gear,power,guest);story.append(el('p',hint,'hint'));
 if(!guest&&next>=0&&k>next&&!g.boss?.[k])story.prepend(el('strong','Polowania odblokujesz po ukończeniu wcześniejszych rozdziałów.'));if(!guest&&next>=0&&k!==next)story.append(btn('Wróć do fabuły',()=>show(next)));
 if(!guest&&window.ZPF){const st=misOf(k),ul=el('ul','','log18');window.ZPF.missions[k].forEach((m,i)=>{const past=i<st.n,cur=i===st.n,li=el('li','',past?'done':cur&&st.on?'on':cur?'':'lock');li.append(el('b',past||cur?m.title:'Ciąg dalszy opowieści'),el('span',past?m.done:cur?(st.on?m.todo:'Czeka: '+window.ZPF.npcs[k][m.npc].name):'Ukończ poprzednią misję'),el('em',past?'✓':cur&&st.on?misHave(k,m)+' / '+m.need:''));ul.append(li)});story.append(el('h4','Misje mieszkańców · '+st.n+' / '+ALL),ul)}
 if(final)story.append(el('p','Historia ukończona! W kolekcji sprawdzisz, kiedy dołączy do ciebie Awokado.'));
 }
 const trail=el('div','','trail');
 realms.forEach((name,i)=>{
 const shut=!guest&&!(i===0||!!g.boss?.[i-1]);
 const b=btn('',()=>{if(shut)return;show(i);book.open=false;story.scrollIntoView({block:'start'})});if(shut){b.classList.add('wlock');b.title='Pokonaj bossa poprzedniego świata';b.setAttribute('aria-disabled','true')}
 b.style.setProperty('--beam',colors[i]);b.innerHTML=foe(i);b.append(el('span',(g.boss?.[i]?'✓ ':'')+name),el('small','moc '+BOSS.moc[i]));trail.append(b)
 });
 book.append(trail);
 for(let i=0;i<8;i++)if(g.boss?.[i])book.append(el('strong',chapters[i][0]),el('p',chapters[i][3]));
 show(areaId);a.append(story);if(guest)a.append(el('p','Trening bez nagród. Adoptuj pupila, żeby zapisywać postęp kampanii.'));
 a.append(book)
}
let endBattle=()=>{};
// jedna runda walki z bossem w treningu; prawdziwą walkę liczy tak samo baza (pet_quest, op strike)
function sparring(k,gear,lv){
 const M=setOf(gear).mult,[a,d,h,sp,,c]=slots.map((_,i)=>trainedStat(gear[i],i,M)),cut=Math.max(1,blow(a,lv)-BOSS.arm[k]),auto=cut*(1+.8*critP(c))*2000/pace(sp),s={pmax:vital(h,lv),bmax:BOSS.hp[k]};s.php=s.pmax;s.bhp=s.bmax;
 s.round=(hit,t)=>{const dealt=auto*(.85+.3*Math.random())+(hit?1.5*cut:0);s.bhp=Math.max(0,s.bhp-dealt);let took=0;
 if(s.bhp>0){const p=s.bhp/s.bmax;took=BOSS.atk[k]*armor(d)*(p<.2?1.35:p<.55?1.15:1)*Math.max(1,1+(t-75)/6);took=hit?.4*took:Math.random()<dodgeP(sp)?0:took;s.php=Math.max(0,s.php-took)}
 return {hit,dealt:Math.round(dealt),took:Math.round(took),php:Math.ceil(s.php),bhp:Math.ceil(s.bhp)}};return s
}
const ROUND=2000;
// Wieża bez końca: te same liczby co nova_internal.tower_floor w bazie
const towerFloor=f=>({hp:Math.round(900*1.06**(f-1)),atk:Math.round(7.6*1.049**(f-1)),arm:Math.round(10.5*1.05**(f-1)),moc:Math.round(120*1.066**(f-1))*10,zc:Math.min(100,15+3*f),xp:Math.min(300,20+6*f),item:f%5===0});
const towerPic=()=>'<svg viewBox="0 0 80 120" aria-hidden="true" stroke="#1b2a33" stroke-width="3" stroke-linejoin="round"><path d="M12 116 20 78H60L68 116Z" fill="#8f86ad"/><path d="M20 78 25 46H55L60 78Z" fill="#a79fc4"/><path d="M25 46 29 24H51L55 46Z" fill="#c3bcdb"/><path d="M14 78H66V71H14ZM20 46H60V40H20Z" fill="#6a608c"/><path d="M24 25 40 3 56 25Z" fill="#d9583f"/><path d="M31 116V100Q31 91 40 91T49 100V116Z" fill="#3a2a44"/><path d="M36 66V59Q36 55 40 55T44 59V66ZM37 37V32Q37 29 40 29T43 32V37Z" fill="#ffe27a" stroke-width="2.4"/><path d="M4 60Q2 52 10 52 13 45 20 50 27 50 25 58 22 62 4 60ZM76 38Q79 31 71 31 67 25 61 30 55 32 58 38 64 41 76 38Z" fill="#fff" stroke-width="2.4"/></svg>';
function towerCard(close=()=>{}){
 const g=home.game||{},best=g.tower?.n||0,next=best+1,f=towerFloor(next),open=!!home.active&&!!g.boss?.[0],wait=Math.max(0,Math.floor((g.rest||0)-Date.now()/1000-offset)),c=el('article','','tower24'+(open?'':' lock'));
 const pic=el('div','','tpic24'),t=el('div');pic.innerHTML=towerPic();c.append(pic,t);
 t.append(el('small',best?'Twój rekord: piętro '+best:'Jeszcze bez zdobytego piętra'),el('h3','Wieża bez końca'),el('p','Każde piętro jest trudniejsze od poprzedniego i nie ma ostatniego. Nagrodę dostajesz raz za piętro, a przegrana nie cofa cię niżej.'));
 if(!open){t.append(el('b',home.active?'🔒 Otworzy się po pokonaniu bossa „'+bosses[0]+'”':'🔒 Zaloguj się i adoptuj pupila, żeby wejść','wst14'));return c}
 const mine=petPower(),stat=el('div','','tstat24'),row=(a,b,cls='')=>{const e=el('span','',cls);e.append(el('small',a),el('b',b));stat.append(e)};
 row('Strażnik piętra '+next,'❤ '+f.hp+' · ⚔ '+f.atk+' · 🛡 '+f.arm);row('Zalecana moc',f.moc+' (masz '+mine+')',mine>=f.moc?'ok19':'low19');row('Nagroda','+'+f.zc+' ZC · +'+f.xp+' XP'+(f.item?' · sprzęt':''));t.append(stat);
 if(!f.item)t.append(el('p','Sprzęt czeka na piętrze '+Math.ceil(next/5)*5+'.','tnote24'));
 const go=btn(wait?'Pupil odpoczywa: '+wait+' s':'Wejdź na piętro '+next,async()=>{const before=msg.textContent;go.disabled=true;const err=await quest('tower');go.disabled=false;if(err){go.textContent=msg.textContent||before;return}close();if(drawer.open)drawer.close()},'primary');
 if(wait){go.disabled=true;const end=Date.now()+wait*1000,tick=setInterval(()=>{const left=Math.ceil((end-Date.now())/1000);if(!go.isConnected||left<=0){clearInterval(tick);go.disabled=false;go.textContent='Wejdź na piętro '+next}else go.textContent='Pupil odpoczywa: '+left+' s'},1000)}
 if(g.trip){go.disabled=true;go.textContent='Najpierw dokończ walkę'}
 t.append(go);
 const top=el('ol','','ttop24');t.append(top);
 sb.rpc('pet_ranking',{p_kind:'wieza',p_limit:3}).then(({data})=>{if(!data?.length||data[0].wieza==null)return;top.before(el('small','Najwyżej w wieży'));for(const r of data){const li=el('li','',user?.id===r.id?'me':'');li.append(el('span',r.nick),el('b','piętro '+r.wieza));top.append(li)}}).catch(()=>{});
 return c
}
function playBattle(a,trip){
 endBattle();a.replaceChildren();
 const training=!trip,floor=trip?.floor||0,k=training?areaId:trip.zone,rival=floor?'Strażnik piętra '+floor:bosses[k],id=training?(home.active||'cat'):trip.pet,guest=!home.active;
 // gość ćwiczy z pupilem o sile dobranej do bossa
 const demo=guest?Object.fromEntries([0,1,2,3,4,5].map(i=>[i,30*[1,2,2,3,3,4,4,5][k]+5*i+[2,2,4,2,4,1,2,1][k]])):home.game?.gear||{};
 const mate=training?sparring(k,demo,guest?BOSS.poz[k]+2:level(home.pets[home.active].xp)):null,full=training?{p:mate.pmax,b:mate.bmax}:{p:trip.pmax,b:trip.bmax};
 let php=training?full.p:Math.ceil(trip.php),bhp=training?full.b:Math.ceil(trip.bhp);
 const stage=battlefield(k,id,trip?.kit??(guest?{}:home.game?.gear)),box=el('section','','beat'),sym=['✿','⌁','◆','❄','☄','⚔','✦','●'][k];
 const head=el('div','','beatHead'),title=el('strong'),time=el('b'),bars=el('div','','vs19');
 const bar=(cls,name)=>{const d=el('div','',cls),n=el('b',name),v=el('span'),i=el('i');d.append(n,v,i);bars.append(d);return (x,max)=>{setT(v,x+' / '+max);i.style.setProperty('--pct',100*x/max+'%');d.classList.toggle('low',x/max<.3)}};
 const mine=bar('ally19',guest?'Twój pupil':home.pets[id]?.name||'Pupil'),his=bar('foe19',floor?'Strażnik '+floor:rival);
 const feedback=el('div','Przygotuj się…','verdict'),pad=el('div','','tracks'),scoreBox=el('div','','scoreBox'),chain=el('strong'),record=el('span'),rage=el('span'),help=el('p','Dotknij toru lub naciśnij A, S, D, gdy pocisk wejdzie w jasne pole. Trafienie to mocny cios i słabszy atak rywala. Czerwone × przepuść.','beatHelp');
 if(floor){stage.querySelector('.caption strong').textContent=rival;stage.querySelector('.enemy').firstElementChild.style.filter='hue-rotate('+Math.floor((floor-1)/8)*70%360+'deg)'}
 stage.classList.add('battle');stage.append(feedback);box.classList.add('full20');document.documentElement.classList.add('fight20');box.style.setProperty('--beam',colors[k]);head.append(title,time);scoreBox.append(chain,record,rage);
 const foot=el('div','','beatFoot'),back=()=>{if(guest)demoChapter=k;if(!floor)zoneOverride=k;panels()};
 let sure=0,fled=false;const flee=btn(training?'Zakończ trening':'Uciekaj',()=>{if(training)return back();if(!sure){sure=1;flee.textContent='Na pewno? Walka będzie przegrana';setTimeout(()=>{sure=0;flee.textContent='Uciekaj'},3000);return}fled=true;send(false,'flee')});
 foot.append(flee);box.append(head,bars,stage,scoreBox,pad,help,foot);a.append(box);
 // malowane tło krainy na cały ekran; bez pets-3d.js zostaje prostszy krajobraz
 let resizeT=0,paintNo=0;function scenery(){if(!window.ZP3?.scene)return;stage.classList.add('painted20');const no=++paintNo,w=innerWidth,h=innerHeight;
 requestAnimationFrame(()=>{if(dead||no!==paintNo)return;const floor=h-(parseFloat(getComputedStyle(stage).getPropertyValue('--floor20'))||.33)*h;window.ZP3.scene(k,w,h,floor,Math.min(2,devicePixelRatio||1)).then(cv=>{if(dead||no!==paintNo)return;cv.className='scene20';cv.setAttribute('aria-hidden','true');stage.querySelector('.scene20')?.remove();stage.prepend(cv)}).catch(()=>stage.classList.remove('painted20'))})}
 const resized=()=>{clearTimeout(resizeT);resizeT=setTimeout(scenery,250)};addEventListener('resize',resized);
 let streak=0,peak=0,hits=0,shots=0,done=false,dead=false,sending=null,frame=0,turn=0,shot=null,shown=-1,lastHit=-9;
 const start=performance.now()-(training?0:Math.max(0,Date.now()/1000+offset-trip.t0)*1000);let beat=performance.now()+2700;
 const secs=()=>(performance.now()-start)/1000,reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const lanes=['A','S','D'].map((letter,i)=>{
 const b=btn('',()=>fire(i),'track');b.setAttribute('aria-label','Tor '+letter);
 b.innerHTML='<kbd>'+letter+'</kbd><span class="rail"><span class="sweet"></span></span>';b.onpointerdown=e=>{if(e.button===0)fire(i)};b.onclick=e=>{if(!e.detail)fire(i)};pad.append(b);return b
 });
 function update(){mine(php,full.p);his(bhp,full.b);chain.textContent='Seria ×'+streak;record.textContent='Celność '+(shots?Math.round(100*hits/shots):0)+'%'}
 function flash(label,good){
 feedback.textContent=label;feedback.style.color=good?'#9bffe5':'#ffb4ad';if(reduced)return;
 stage.querySelector(good?'.enemy':'.ally').animate([{transform:'none'},{transform:'translateX('+(good?12:-12)+'%) rotate(6deg)',filter:'brightness(2)'},{transform:'none'}],{duration:380});
 feedback.animate([{transform:'translateY(8px)',opacity:.5},{transform:'none',opacity:1}],{duration:160});
 const hero=stage.querySelector(good?'.ally':'.enemy').firstElementChild;hero?.animate([{transform:'none'},{transform:'translateX('+(good?22:-22)+'%) rotate('+(good?7:-7)+'deg)'},{transform:'none'}],{duration:340,easing:'ease-out'});
 if(good){const beam=stage.querySelector('.bolt');beam.animate([{transform:'translateX(0)',opacity:1},{transform:'translateX(390%)',opacity:0}],{duration:310})}
 }
 function float(side,txt,big){const n=el('b',txt,'dmg19 '+side+(big?' big':''));stage.append(n);setTimeout(()=>n.remove(),900)}
 function apply(f){
 if(f.dealt)float('enemy19','−'+f.dealt,f.hit);
 if(bhp>0&&f.bhp>0)setTimeout(()=>{if(!dead)float('mine19',f.took?'−'+f.took:'Unik!',!f.hit&&f.took>0)},f.dealt?230:0);
 php=f.php;bhp=f.bhp;sfx(f.hit?'crit':'hurt');update()
 }
 // wynik każdej rundy zatwierdza baza; przy „wait” ten sam wynik ponawiamy po chwili
 async function send(hit,op='strike'){
 if(done||dead)return;
 if(training){const f=mate.round(hit,secs());apply(f);if(f.bhp<=0)finish(true);else if(f.php<=0)finish(false);return}
 if(sending&&op==='strike')return;
 const job=sending=(async()=>{
 for(let n=0;n<4;n++){
 const {data,error}=await sb.rpc('pet_quest',{op,choice:0,target:hit?'1':'0'});if(dead||done)return;
 if(error){if(error.message==='wait'&&home.game?.trip&&n<3){await new Promise(r=>setTimeout(r,220));if(dead||done)return;continue}
 if(error.message==='wait'){done=true;await init();return}
 feedback.textContent='Brak połączenia. Walka trwa…';return}
 offset=data.clock-Date.now()/1000;home=data;apply(data.fight);if(data.won)finish(true,data);else if(data.lost)finish(false,data);else if(!data.game?.trip){done=true;panels()}return}
 })().catch(()=>{});
 await job;if(sending===job)sending=null
 }
 function consume(){if(shot)shot.node.remove();shot=null}
 function resolve(hit,label){consume();shots++;if(hit){hits++;streak++;peak=Math.max(peak,streak)}else streak=0;flash(label,hit);update();send(hit)}
 function fire(i){
 if(done||dead||!shot||shot.fail||document.hidden||$('przygoda').hidden)return;
 const diff=Math.abs(performance.now()-shot.at)/shot.travel;
 if(shot.trap||shot.lane!==i||diff>.145){const why=shot.trap?'Pułapka!':shot.lane!==i?'Zły tor':performance.now()<shot.at?'Za wcześnie':'Za późno';
 // pudło przed czasem liczy się dopiero w swojej rundzie, żeby rundy szły równo co 2 s
 if(performance.now()<shot.at){shot.fail=why;shot.node.remove();flash(why,false)}else resolve(false,why);return}
 lastHit=turn;resolve(true,diff<.054?'Idealnie!':'Trafienie!')
 }
 function onKey(e){if($("drawer").open)return;
 if(done||dead||document.hidden||$('przygoda').hidden||e.repeat||e.ctrlKey||e.altKey||e.metaKey||e.target.closest?.('input,textarea,select,[contenteditable]')||document.querySelector('dialog[open]'))return;
 const i=['KeyA','KeyS','KeyD'].indexOf(e.code);if(i>=0){e.preventDefault();fire(i)}
 }
 let plan=null;
 function finish(won,data){
 if(done)return;done=true;consume();cancelAnimationFrame(frame);document.removeEventListener('keydown',onKey);
 stage.classList.add(won?'won':'lost');box.classList.remove('rage');box.classList.add('end19');time.textContent=won?'Zwycięstwo!':'Przegrana';feedback.textContent=won?floor?'Piętro zdobyte!':'Boss pokonany!':rival+' wygrywa';feedback.style.color=won?'#fff':'#ffb4ad';pad.hidden=true;sfx(won?'win':'lose');
 const acc=shots?Math.round(100*hits/shots):0,note=el('div','','result19');
 if(won){
 note.append(el('h4',training?'Trening wygrany':floor?'Piętro '+floor+' zdobyte':data.first?'Odłamek Pestki jest twój!':'Boss pokonany ponownie'));
 if(data){note.append(el('p',[data.gain?'+'+data.gain+' XP':'','+'+data.coins+' ZC',data.oreGain?'+'+data.oreGain+' rudy':'',floor?'':'kieł bossa'].filter(Boolean).join(' · ')));if(data.loot!=null){const l=el('div','','loot14');l.style.setProperty('--q',inks[tier(data.loot)]);const ic=el('span');ic.append(gearIcon(data.loot,54));l.append(ic,el('b',ranks[tier(data.loot)]),el('p',label(data.loot)));note.append(l)}}
 if(floor)note.append(el('p','Strażnik piętra '+(floor+1)+' ma '+towerFloor(floor+1).hp+' życia. Wchodzisz od razu albo wracasz później, rekord zostaje.'));
 else if(!training||guest)note.append(el('p',chapters[k][3],'story19'));
 }else{
 const lv=guest?0:level(home.pets[id]?.xp||0),mocy=guest?0:petPower();
 note.append(el('h4',fled?'Wycofujesz się z walki':(floor?'Strażnik':'Boss')+' miał jeszcze '+bhp+' życia'));
 if(!guest&&!fled)note.append(el('p',acc<65?'Twoja celność to '+acc+'%. Ćwicz rytm w treningu, celuj w 70%.':floor?(mocy<towerFloor(floor).moc?'Masz '+mocy+' mocy, a to piętro zaleca '+towerFloor(floor).moc+'. Zdobądź poziomy i ulepsz sprzęt u Kowala.':'Było blisko. Spróbuj jeszcze raz.'):mocy<BOSS.moc[k]?'Masz '+mocy+' mocy, a boss '+BOSS.moc[k]+'. Zdobądź poziomy'+(lv<BOSS.poz[k]?' (cel: '+BOSS.poz[k]+')':'')+' i lepszy sprzęt, ulepsz go u Kowala.':'Było blisko. Spróbuj jeszcze raz.'));
 if(!training)note.append(el('p',floor?'Rekord zostaje. Pupil odpoczywa 2 minuty.':'Nic nie tracisz. Pupil odpoczywa 2 minuty.'));
 }
 foot.before(note);help.textContent='Celność '+acc+'% · Najlepsza seria: '+peak+(training?' · Trening bez nagród':'');
 foot.replaceChildren();
 if(training)foot.append(btn('Jeszcze raz',()=>{areaId=k;playBattle(a,null)},'primary'));
 if(training&&guest&&won&&k<7)foot.append(btn('Kolejny rozdział →',()=>{zoneOverride=null;demoChapter=k+1;panels();a.scrollIntoView({block:'start'})},'primary'));
 if(won&&data?.first&&k<7)foot.append(btn('Ruszaj dalej: '+realms[k+1],()=>{zoneOverride=k+1;panels()},'primary'));
 if(won&&floor){const up=btn('Wejdź na piętro '+(floor+1),async()=>{const err=await quest('tower');if(err)up.textContent=msg.textContent},'primary');foot.append(up)}
 foot.append(btn('Wróć na mapę',back,training||won&&floor||won&&data?.first&&k<7?'':'primary'));
 if(!training)renderCollection()
 }
 function run(now){
 if(dead||done)return;
 const t=Math.max(0,Math.floor(secs())),part=bhp/full.b;
 if(t!==shown){shown=t;time.textContent=t+' s';rage.textContent=t>=75?floor?'SZAŁ STRAŻNIKA!':'SZAŁ BOSSA!':'Szał za '+(75-t)+' s';box.classList.toggle('rage',t>=75||part<.2);
 setT(title,(training?'Trening · ':floor?'Piętro '+floor+' · ':'')+'Faza '+(part<.2?'III: furia':part<.55?'II: natarcie':'I: zwiad'))}
 if(document.hidden||$('przygoda').hidden){consume();plan=null;beat=now+ROUND}
 else{
 if(shot){
 const delta=(shot.at-now)/shot.travel;
 if(shot.fail){if(delta<=0)resolve(false,shot.fail)}
 else if(delta<-.145){if(shot.trap){const ok=turn-lastHit<=3;resolve(ok,ok?'Pułapka ominięta':'Pułapka minęła')}else resolve(false,'Pudło')}
 else{shot.node.style.left=(20+delta*76)+'%';shot.node.classList.toggle('ready',Math.abs(delta)<=.145)}
 }
 if(!shot){
 if(!plan){turn++;plan=pattern(k,turn,part<.55);plan.travel=Math.min(1650,plan.travel*(part<.2?.85:part<.55?.93:1)*(floor?Math.max(.72,1-floor*.006):1));if(beat-plan.travel<now)beat=now+plan.travel}
 if(now>=beat-plan.travel){const {lane,trap,gold,travel}=plan,node=el('span',trap?'×':gold?'★':sym,'pulse'+(trap?' danger':gold?' treasure':''));lanes[lane].lastElementChild.append(node);shot={lane,trap,gold,node,at:beat,travel};beat+=ROUND;plan=null}
 }}
 frame=requestAnimationFrame(run)
 }
 endBattle=()=>{dead=true;cancelAnimationFrame(frame);document.removeEventListener('keydown',onKey);removeEventListener('resize',resized);clearTimeout(resizeT);document.documentElement.classList.remove('fight20')};
 document.addEventListener('keydown',onKey);update();scenery();run(performance.now());
 if(!$('przygoda').hidden)box.scrollIntoView({block:'nearest',behavior:'instant'})
}
let seq=0;
async function petRank(kind){const box=$('petRank');if(!box)return;box.querySelectorAll('[data-rk]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.rk===kind)));const list=box.querySelector('ol');list.textContent='Ładowanie…';
 if(kind==='druzyny'){const {data,error}=await sb.rpc('pet_guild',{cmd:'list'});list.replaceChildren();if(error||!data?.length){list.textContent=error?'Zaloguj się, by zobaczyć drużyny.':'Nie ma jeszcze drużyn.';return}data.forEach((g,i)=>{const li=document.createElement('li'),a=el('div','','rk12'+(myGuild?.id===g.id?' me':''));a.append(el('b','#'+(i+1)),el('span','['+g.tag+'] '+g.name),el('em',g.members+' członków · rajd w tym tyg.: '+g.raid),el('strong',g.xp+' XP'));li.append(a);list.append(li)});return}
 const {data,error}=await sb.rpc('pet_ranking',{p_kind:kind,p_limit:20});list.replaceChildren();if(error||!data?.length){list.textContent=error?'Nie udało się pobrać rankingu.':kind==='wieza'?'Nikt jeszcze nie zdobył piętra wieży.':'Nikt jeszcze nie ma pupila.';return}for(const r of data){const li=document.createElement('li');const a=document.createElement('a');a.href='widz.html?id='+encodeURIComponent(r.id);a.className='rk12'+(user?.id===r.id?' me':'');const sp=species.findIndex(x=>x[0]===r.active);a.append(el('b','#'+r.rn),el('span',(r.tag?'['+r.tag+'] ':'')+r.nick),el('em',(r.pet||'')+(sp>=0?' · '+species[sp][1]:'')),el('strong',kind==='wieza'?'piętro '+(r.wieza||0):kind==='wins'?r.wins+' wygr.':kind==='kolekcja'?r.kolekcja+'/31':kind==='rajd'?(r.rajd||0)+' obr.':kind==='odznaki'?(r.odznaki||0)+'/19':r.xp+' XP'));li.append(a);list.append(li)}}
 async function arena(cmd='list',ref=null,plan){petRank($('petRank')?.querySelector('[aria-pressed=true]')?.dataset.rk||'xp');
 const area=$('duelList'),n=++seq;area.textContent='Ładowanie…';
 if(!user){area.textContent='Zaloguj się, by walczyć.';return}
 const {data,error}=await sb.rpc('pet_duel',{cmd,ref,...(plan?{plan}:{})});
 if(seq!==n)return error?.message;
 area.replaceChildren();
 if(error||!data?.length){area.textContent=error?'Nie udało się odświeżyć pojedynków.':'Brak pojedynków. Wyzwij gracza na mapie albo widza na jego profilu.';return error?.message}
 for(const r of data){
 const row=el('article','','duel');row.append(el('strong',r.rival));
 if(r.status==='open'){
 const ask=(cta,op)=>()=>duelPlan(r.rival,cta,async plan=>{const bad=await arena(op,r.id,plan);if(bad)return bad==='expired'?'Wyzwanie wygasło.':'Nie udało się. Spróbuj ponownie.'},r.plan);
 row.append(r.sent?btn('Zmień ruchy',ask('Zapisz ruchy','plan')):btn('Przyjmij',ask('Walcz','accept'),'primary'));
 row.append(btn(r.sent?'Wycofaj zaproszenie':'Odrzuć',()=>arena('cancel',r.id)))
 }else{
 const [l,h]=r.sent?r.cards:[...r.cards].reverse();
 row.append(el('span',r.draw?'Remis':r.won?'Wygrana':'Przegrana','res22'+(r.draw?'':r.won?' ok':' no')),el('small',l.pet.name+' kontra '+h.pet.name));if(r.fight)row.append(btn('Zobacz walkę',()=>duelShow(r)));
 if(cmd==='accept'&&ref===r.id)duelShow(r)
 }area.append(row)
 }
}
$('refreshDuels').onclick=()=>arena();document.querySelectorAll('#petRank [data-rk]').forEach(b=>b.onclick=()=>petRank(b.dataset.rk));
let timer,offset=0;
async function quest(op,choice=0,target=''){
 if(busy)return;busy=root.inert=true;
 try{
 if(op==='start'||op==='tower')await spoils.wait();
 const {error,data}=await sb.rpc('pet_quest',{op,choice,target});if(error)throw error;
 recap=null;
 offset=data.clock-Date.now()/1000;home=data;selected=idx(home.active);if(!['equip','remove','best_set'].includes(op)||!softRender())render();
 msg.textContent=op==='start'?'':'Zestaw zapisany.'
 }catch(e){msg.textContent=({limit:'Dzienny limit 40 walk z bossem. Wróć jutro.',level:'Ten pupil ma za niski poziom na ten sprzęt.',missions:'Najpierw ukończ misje mieszkańców.',supplies:'Najpierw spakuj zapasy na wyprawę.',rest:'Pupil jeszcze odpoczywa po walce.',locked:'Najpierw pokonaj wcześniejszego bossa.'})[e.message]||'Odśwież stronę i sprawdź stan konta.';return e.message||'x'}
 finally{busy=root.inert=false}
}
let eqFilter=-1;
function emptyCard(ico,title,text,cta,run){const c=el('div','','empty13');c.append(el('span',ico,'eico13'),el('h3',title),el('p',text));if(cta)c.append(btn(cta,run,'primary'));return c}
// od którego poziomu pupil nosi daną rzadkość (te same liczby w bazie: nova_internal.pet_gear_lvl); założony sprzęt zostaje
const wearLv=n=>[1,1,10,25,45,65][tier(n)],canWear=n=>level(home.pets[home.active]?.xp||0)>=wearLv(n);
function suggest(g,gear){
 const by=slots.map((_,k)=>Object.keys(g.bag||{}).map(Number).filter(n=>g.bag[n]>0&&slot(n)===k&&(canWear(n)||gear[k]===n)).sort((a,b)=>value(b)-value(a)||Number(b===gear[k])-Number(a===gear[k])));
 const score=a=>{const m=setOf(a).mult;return a.reduce((s,n)=>s+Math.round(value(n)*m),0)};
 let top=by.map((_,k)=>gear[k]??null),points=score(top);
 for(let family=0;family<5;family++){
 const choices=by.map(list=>[list[0]??null,list.find(n=>n%5===family)??list[0]??null]);
 for(let mask=0;mask<64;mask++){
 const arr=choices.map((pair,k)=>pair[(mask>>k)&1]),v=score(arr);
 if(v>points){top=arr;points=v}
 }}
 return {top,points}
}
// wspólny widok przedmiotów: siatka ikon i karta wybranego (Magazyn i Ekwipunek)
let afterUse=()=>{},bodyFull=()=>false,goodPick=-1,invPart='items',goodNote='',freshGear=-1;
// Shared by the browser and the desktop overlay. The same renderer supplies every meal icon.
const mealBook=[
 [7,'Marchew sprintera',35,'Szybszy ruch po mapie','#ff9748','<path fill="#79de66" d="M37 24Q22 2 38 5L42 15Q52 0 57 8L49 19Q67 15 57 26L39 29Z"/><path fill="#ff8829" d="M6 57Q15 29 30 18Q44 13 48 32Q39 45 6 57Z"/><path d="M25 25l7 6M16 39l5 4M36 40l-4-5" stroke="#a73c19"/>'],
 [8,'Grzyb szczęścia',65,'+10 p.p. szansy na łup przy zwykłym polowaniu','#ffcf59','<path fill="#fff1bc" d="M26 27Q27 40 19 51Q29 62 45 52L38 27Z"/><path fill="#ed504e" d="M5 32Q10 5 31 5Q53 5 59 32Q40 44 5 32Z"/><g fill="#ffe9a8" stroke="none"><circle cx="21" cy="21" r="6"/><circle cx="39" cy="14" r="4"/><circle cx="45" cy="27" r="5"/></g>'],
 [9,'Stek łowcy',75,'+25% obrażeń w walce z potworami na mapie','#ff7872','<path fill="#a03643" d="M5 32L9 45Q14 61 36 51L55 39Q65 26 49 15Z"/><path fill="#ffad87" d="M5 32Q9 16 26 9Q48 2 57 25Q61 35 42 39Q18 55 5 32Z"/><path fill="#e24f50" stroke="none" d="M11 31Q25 2 47 17Q58 27 42 33Q17 46 11 31Z"/><ellipse fill="#fff1c8" cx="39" cy="23" rx="8" ry="6"/><path stroke="#902431" d="M19 26l5 6M25 20l5 6"/>'],
 [10,'Jagody wiedzy',90,'+25% XP z potworów do limitu doświadczenia','#b59aff','<path fill="#72d792" d="M32 23Q12 25 10 5Q29 5 32 19Q39 3 55 7Q52 25 32 23Z"/><circle fill="#7764df" cx="19" cy="33" r="14"/><circle fill="#5244bf" cx="45" cy="33" r="14"/><circle fill="#9870fa" cx="32" cy="44" r="15"/><path fill="#ffe9ab" stroke="none" d="M32 31l3 9 10 3-10 3-3 10-3-10-10-3 10-3Z"/>']
];
function mealIcon(item,size=50){
 const pic=el('span');pic.style.display='inline-flex';pic.setAttribute('aria-hidden','true');
 pic.innerHTML='<svg width="'+size+'" height="'+size+'" viewBox="0 0 64 64" style="display:block;filter:drop-shadow(0 3px 4px #0006)"><g stroke="#281b36" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+item[4]+'<path d="M14 16l2-5 5-2-5-2-2-5-2 5-5 2 5 2Z" fill="#ffffdf" stroke="none"/></g></svg>';
 return pic
}
function mealLeft(kind){return Math.max(0,Math.ceil(Number(home.game?.work?.buff?.[kind]||0)-Date.now()/1000-offset))}
function mealTime(s){return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
function mealPanel(){
 const panel=el('details'),head=el('summary','Kuchnia pupila'),hint=el('p','Posiłek działa od razu przez 3 min. Ten sam efekt z eliksiru i jedzenia się nie sumuje.'),note=el('div'),wallet=el('small'),rows=[];
 panel.style.cssText='grid-column:1/-1;width:100%;box-sizing:border-box;padding:12px;background:#141e34;color:#f5f8ff;border:1px solid #536682;border-radius:16px;text-align:left';
 head.style.cssText='font-weight:800;cursor:pointer';hint.style.cssText='font-size:13px;color:#c5d5ed;margin:8px 0';
 note.setAttribute('role','status');panel.append(head,hint,wallet,note);
 let pending=false;
 function refresh(){
  head.replaceChildren('Kuchnia pupila');for(const item of mealBook){const k=item[0];if(mealLeft(k)>0&&home.game?.work?.meals?.[k]===home.game.work.buff[k])head.append(mealIcon(item,24))}
  wallet.textContent='Saldo: '+(home.balance??0)+' ZC';
  for(const [item,b] of rows){
   const [k,,price]=item,left=mealLeft(k);
   b.disabled=pending||left>0||!user||!home.active||!!home.game?.trip||Number(home.balance||0)<price;
   b.textContent=left?'Efekt '+mealTime(left):!user?'Zaloguj się':!home.active?'Wybierz pupila':home.game?.trip?'Po walce':Number(home.balance||0)<price?'Brak '+(price-home.balance)+' ZC':'Zjedz za '+price+' ZC';
  }
 }
 async function eat(item){
  const [kind,name,price]=item;
  if(pending||busy||!user||mealLeft(kind)>0)return;
  const uid=user.id,revision=home.game?.work?.rev||0;
  pending=true;busy=true;refresh();note.textContent='Trwa zakup…';
  try{
   const {data,error}=await sb.rpc('pet_meal_v1',{kind,revision,expected_price:price});
   if(error)throw error;
   if(user?.id!==uid)return;
   if((home.game.work?.rev||0)<=data.work.rev){
    home.game.work=data.work;home.balance=data.balance;offset=data.clock-Date.now()/1000;
   }
   note.replaceChildren(mealIcon(item,30),el('b',name+' • −'+price+' ZC'));
   hudRefresh();sfx('level');
   const cash=panel.closest('dialog')?.querySelector('.cash17 b');if(cash)cash.textContent=home.balance+' ZC';
  }catch(e){
   note.textContent=({active:'Efekt już działa.',fight:'Dokończ walkę.',funds:'Za mało Z Coinów.',stale:'Plecak się zmienił. Otwórz go ponownie.',price:'Odśwież grę, cena uległa zmianie.'})[e?.message]||'Nie potwierdzono zakupu. Sprawdź saldo po odświeżeniu.';
   if(user?.id===uid)await reloadHome();
  }finally{busy=false;pending=false;refresh()}
 }
 for(const item of mealBook){
  const row=el('div'),copy=el('div'),b=btn('',()=>eat(item),'primary');
  row.style.cssText='display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:10px 0;border-top:1px solid #344562';
  copy.style.cssText='flex:1 1 124px;font-size:13px';const title=el('b',item[1]);title.style.color=item[3];
  copy.append(title,el('div',item[3]+' · '+item[2]+' ZC'));b.setAttribute('aria-label',item[1]+', '+item[2]+' ZC');
  row.append(mealIcon(item),copy,b);panel.append(row);rows.push([item,b])
 }
 let timer;panel.ontoggle=()=>{clearInterval(timer);{refresh();timer=setInterval(()=>{if(!panel.isConnected)clearInterval(timer);else refresh()},1000)}};
 panel.ontoggle();return panel
}
function goodsView(act){
 const box=el('div','','goodsbox20'),list=goods.map((_,n)=>n).sort((a,b)=>Number(haveGood(b)>0)-Number(haveGood(a)>0)||a-b),grid=el('div','','goods20'),n=list.includes(goodPick)?goodPick:list[0],c=haveGood(n);
 list.forEach(i=>grid.append(goodTile(i,haveGood(i),()=>act.pick(i),i===n)));
 const left=Math.ceil((home.game?.work?.buff?.[n]||0)-Date.now()/1000-offset),card=el('div','','goodcard20'),pic=el('span','','pic20'),txt=el('div'),bar=el('div','','goodbar20');card.style.setProperty('--q',goodInk[n]);pic.innerHTML=goodArt(n);
 txt.append(el('h3',goods[n]),el('small','Masz: '+c),el('p',goodInfo[n]+(left>0&&n<11?' Działa jeszcze '+left+' s.':'')));
 if(n>=4&&n<11){const b=btn('Użyj',()=>act.use(n),'primary');b.disabled=!c||left>0||bodyFull(n);if(c&&bodyFull(n))b.textContent=n===4?'Mana jest pełna':'Zdrowie jest pełne';bar.append(b)}
 if(n<11){const b=btn('Sprzedaj na Rynku',()=>act.sell(n));b.disabled=!c;bar.append(b)}
 if(n<4)bar.append(btn('Zdobądź więcej',()=>act.gather(n)));
 card.append(pic,txt,bar);box.append(mealPanel(),card,grid);return box
}
async function useGood(n){
 if(busy||!user)return;busy=true;goodNote='';
 try{const {data,error}=await sb.rpc('pet_work',{cmd:'use',kind:n,arg:'',revision:home.game?.work?.rev||0});if(error)throw error;
 home.game.work=data.work;home.game.bag=data.bag;home.game.fangs=data.fangs;home.balance=data.balance;hudRefresh();afterUse(n);sfx('level');goodNote='Użyto: '+goods[n]+'.'}
 catch(e){goodNote=e?.message==='stale'?'Stan plecaka się zmienił. Spróbuj jeszcze raz.':'Nie udało się użyć przedmiotu. Sprawdź połączenie.';try{const r=await sb.rpc('pet_quest');if(r.data){home=r.data;offset=r.data.clock-Date.now()/1000}}catch{}}
 finally{busy=false;const bag=$('bag');bag.replaceChildren();drawEq(bag,home.game||{},home.game?.gear||{})}
}
// Ekwipunek: część z przedmiotami i część ze sprzętem pupila
const lessonPrices=[50,100,175,275,425,650,950,1400,2100,3000];
const subjects=[
 ['Siła','Atak','M8 32L29 11L38 8L35 17L14 38ZM8 24L22 38M7 39L15 31','#ff8276'],
 ['Wytrzymałość','Obrona','M23 5L39 11V22Q39 34 23 41Q7 34 7 22V11ZM23 13V32M15 21H31','#7fcaff'],
 ['Witalność','Zdrowie','M23 39L7 22C-1 7 17 2 23 14C29 2 47 7 39 22ZM11 23H18L21 18L25 28L28 23H35','#77edb2'],
 ['Zręczność','Szybkość','M26 4L9 26H21L18 42L38 18H26ZM5 13H14M32 34H41','#64e9ff'],
 ['Szczęście','Szczęście','M23 22C-5 25 7 2 17 12C16 1 36 4 25 21C44 2 48 32 29 24C43 37 19 43 23 22Q20 36 9 40','#ffd066'],
 ['Precyzja','Krytyk','M23 6A17 17 0 1 1 22.9 6M23 14A9 9 0 1 1 22.9 14M23 23L40 6M32 6V14H40','#cea2ff'],
 ['Inteligencja','XP z polowań','M23 14Q16 7 5 10V34Q17 32 23 39Q29 32 41 34V10Q30 7 23 14V39M11 18L17 20M29 20L35 18','#ffa960']
];
function training(k){return Number(home.game?.academy?.[home.active]?.[k]||0)}
function trainedStat(n,k,m){return Math.round(value(n)*m)+training(k)+collectionPoints(k)}
const collectionItems=[["Kurtka zwiadowcy",250,1,3,"M15 7L4 14V26L11 24V40H35V24L42 26V14L31 7L23 16ZM23 16V40M15 28H19M27 28H31"],["Płaszcz straży",350,3,1,"M14 16Q23 -5 32 16L42 39H4ZM14 16L23 22L32 16M23 22L16 39M23 22L30 39"],["Aura świtu",450,4,4,"M9 29A14 14 0 0 1 37 29ZM23 4V10M6 11L11 16M40 11L35 16M4 34H42M13 40H33"],["Aura burzy",600,6,0,"M14 29C-3 27 5 10 15 14C19 1 35 6 35 18C47 18 42 30 33 29M24 18L15 32H23L20 43L32 26H24Z"],["Oko wyroczni",900,8,5,"M3 23Q23 -3 43 23Q23 49 3 23ZM23 14A9 9 0 1 1 22.9 14M23 19V27"],["Serce lasu",900,8,2,"M23 41Q-2 18 10 12Q18 7 23 16Q28 7 36 12Q48 18 23 41ZM23 36V23L16 18M23 27L32 20"],["Domek na polanie",1100,10,2,"M4 22L23 5L42 22H37V40H9V22ZM19 40V26H27V40M31 12V6H36V17"],["Ewolucja bursztynowa",2200,20,0,"M23 4L34 23L23 42L12 23ZM23 4V42M4 28L11 37M42 28L35 37"],["Korona prestiżu",4500,40,5,"M5 11L15 21L23 6L31 21L41 11L36 34H10ZM10 40H36M23 22V28"],["Klucz krypt",0,1,1,"M17 25A11 11 0 1 1 25 17L42 34L34 42L29 37L33 33L29 29L25 33Z"],["Latarnia głębin",0,1,4,"M15 12Q23 -3 31 12M9 17L15 12H31L37 17ZM12 17L15 36H31L34 17M11 41H35M23 21Q14 32 23 32Q32 32 23 21Z"],["Skrzydła strażnika",0,1,3,"M23 37Q3 32 4 7Q19 11 23 22Q27 11 42 7Q43 32 23 37ZM10 19L18 24M36 19L28 24"]];
function collectionPoints(k){return Number(home.game?.collection24?.[home.active]?.points?.[k]||0)}
function collectionPanel(bag,again){
 const id=home.active,p=home.pets?.[id],uid=user?.id;
 if(!uid||!p){bag.append(el('p','Zaloguj się i wybierz pupila.'));return}
 const d=home.game?.collection24?.[id]||{},lv=level(p.xp||0),tower=home.game?.tower?.n||0;
 const panel=el('section'),msg=el('p',goodNote);
 msg.setAttribute('role','status');
 panel.append(el('h3',p.name+' · poz. '+lv+' · '+home.balance+' ZC'),msg,el('p','Zakupy dotyczą tego pupila. Możesz nosić po jednym ubraniu, aurze i relikcie. Pozostałe premie działają stale. Zmiana zestawu jest darmowa.'));
 bag.append(panel);
 async function send24(action,i,price){
  if(busy||home.active!==id||user?.id!==uid)return;
  busy=true;panel.inert=true;
  try{
   const {data,error}=await sb.rpc('pet_collection_v1',{p_pet:id,p_action:action,p_item:i,p_price:price,p_rev:d.rev||0});
   if(error)throw error;
   if(uid!==user?.id||home.active!==id)return;
   home=data;offset=data.clock-Date.now()/1000;
   goodNote=action==='equip'?collectionItems[i][0]+' · aktywne'+(price?' · −'+price+' ZC':''):('Zestaw '+(i+1)+(action==='save'?' zapisany':' założony'));
   gearSync();hudRefresh();renderCollection();sfx('level')
  }catch(e){
   goodNote=({funds:'Za mało ZC.',fight:'Dokończ walkę.',stale:'Stan kolekcji się zmienił.'})[e?.message]||'Sprawdź stan kolekcji przed kolejną próbą.';
   if(uid===user?.id)await reloadHome()
  }finally{busy=false;panel.inert=false;if(bag.isConnected&&invPart==='collection'&&uid===user?.id)again()}
 }
 function ask(row,label,fn){
  const children=[...row.childNodes];row.replaceChildren(btn(label,fn,'primary'),btn('Anuluj',()=>row.replaceChildren(...children)))
 }
 panel.append(el('h4','Zestawy kolekcji'));
 for(let i=0;i<3;i++){
  const kit=d['set'+i],row=el('div');
  row.style.cssText='display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin:8px 0';
  row.append(el('span',(i+1)+'. '+(kit?Object.values(kit).map(n=>collectionItems[n][0]).join(' · ')||'Bez dodatków':'Wolne miejsce')),btn('Zapisz',()=>ask(row,kit?'Nadpisz zestaw':'Potwierdź zapis',()=>send24('save',i,0))));
  if(kit)row.append(btn('Załóż',()=>send24('load',i,0)));
  panel.append(row)
 }
 let grid;
 collectionItems.forEach(([title,cost,need,k,path],i)=>{
  const group={0:'Ubrania',2:'Aury',4:'Relikty',6:'Domek, ewolucja i prestiż · bez resetu poziomu',9:'Nagrody · Zielona polana → Wieża bez końca · rekord '+tower}[i];
  if(group){
   grid=el('div');grid.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:10px';
   panel.append(el('h4',group),grid)
  }
  const tile=el('div'),icon=el('span'),row=el('div'),color=subjects[k][3],slot=Math.floor(i/2),owned=d.owned?.[i],active=owned&&(i>=6||d.kit?.[slot]===i),floor=[3,7,12][i-9],n=i>=9?1:i===8?5:i===7?4:i>=4?3:2;
  tile.style.cssText='padding:14px;border:1px solid '+color+(active?'':'55')+';border-radius:15px;background:linear-gradient(130deg,'+color+'18,transparent);display:grid;gap:8px';
  icon.innerHTML='<svg aria-hidden="true" width="48" height="48" viewBox="0 0 46 46"><path stroke="'+color+'" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" fill="'+color+'" fill-opacity=".2" d="'+path+'"/></svg>';
  const locked=active?'Aktywne':home.game?.trip?'Dokończ walkę':tower<floor?'Piętro '+floor:lv<need?'Od poz. '+need:!owned&&cost>home.balance?'Brakuje '+(cost-home.balance)+' ZC':'';
  const b=btn(locked||(owned?'Załóż':cost?'Kup i aktywuj':'Odbierz'),()=>owned||!cost?send24('equip',i,0):ask(row,'Zapłać '+cost+' ZC',()=>send24('equip',i,cost)),'primary');
  b.disabled=!!locked;row.append(b);
  tile.append(icon,el('b',title),el('span',subjects[k][0]+' +'+n+' · Moc +'+12*n),el('small',owned?'W kolekcji':cost?cost+' ZC':'Nagroda za piętro '+floor),row);
  grid.append(tile)
 })
}
function academyPanel(bag,again){
 const id=home.active,p=home.pets?.[id];
 if(!user||!p){bag.append(el('p','Zaloguj się i wybierz pupila.'));return}
 const lv=level(p.xp||0),panel=el('section'),grid=el('div'),msg=el('p',goodNote);
 msg.setAttribute('role','status');
 grid.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,235px),1fr));gap:10px';
 panel.append(el('h3',p.name+' · poz. '+lv+' · '+home.balance+' ZC'),el('p','Stały trening tylko dla tego pupila. Zmiana sprzętu zachowuje punkty. Każdy kolejny stopień odblokujesz po 5 poziomach.'),msg,grid);
 bag.append(panel);
 subjects.forEach(([title,attr,path,color],k)=>{
  const rank=training(k),price=lessonPrices[rank],need=1+rank*5;
  const tile=el('article'),top=el('div'),icon=el('span'),bar=el('progress'),actions=el('div');
  tile.style.cssText='padding:14px;border:1px solid '+color+'66;background:#101b30;border-radius:16px;color:#f5f9ff;text-align:left';
  top.style.cssText='display:flex;align-items:center;gap:8px;color:'+color;
  icon.innerHTML='<svg aria-hidden="true" width="38" height="38" viewBox="0 0 46 46"><path d="'+path+'" stroke="'+color+'" stroke-width="2.7" fill="'+color+'" fill-opacity=".12" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  top.append(icon,el('b',title+' · '+rank+'/10'));
  bar.max=10;bar.value=rank;bar.style.cssText='width:100%;margin:8px 0;accent-color:'+color;bar.setAttribute('aria-label',title);
  const bonus=i=>k===6?'+'+i*2+'%':'+'+i;
  const status=rank>=10?'Maksymalny poziom':home.game?.trip?'Po zakończeniu walki':lv<need?'Od poziomu '+need:home.balance<price?'Brakuje '+(price-home.balance)+' ZC':'';
  const buy=btn(status||'Trenuj · '+price+' ZC',()=>{
   const confirm=btn('Zapłać '+price+' ZC',async()=>{
    if(busy||confirm.disabled||home.active!==id)return;
    const uid=user?.id;busy=true;confirm.disabled=true;panel.inert=true;goodNote='';
    try{
     const {data,error}=await sb.rpc('pet_train_v1',{p_pet:id,p_stat:k,p_rank:rank,p_price:price});
     if(error)throw error;
     if(!uid||user?.id!==uid||home.active!==id)return;
     home=data;offset=data.clock-Date.now()/1000;goodNote=title+' · '+bonus(rank+1)+' · wydano '+price+' ZC';
     gearSync();hudRefresh();renderCollection();sfx('level');
    }catch(e){
     goodNote=({funds:'Za mało ZC.',level:'Zbyt niski poziom.',fight:'Dokończ walkę.',pet:'Zmieniono pupila.',stale:'Trening był już zapisany.'})[e?.message]||'Odśwież stan konta przed kolejną próbą.';
     if(uid&&user?.id===uid)await reloadHome()
    }finally{busy=false;panel.inert=false;if(bag.isConnected&&invPart==='academy'&&user?.id===uid)again()}
   },'primary');
   actions.replaceChildren(confirm,btn('Anuluj',()=>actions.replaceChildren(buy)))
  },'primary');
  buy.disabled=!!status;actions.append(buy);
  tile.append(top,bar,el('div',attr+' '+bonus(rank)+(price?' → '+bonus(rank+1):'')),el('small',k===6?'Przed zaokrągleniem i limitem XP.':'+12 mocy za stopień.'),actions);
  grid.append(tile)
 })
}
function drawEq(bag,g,gear){
 const tabs=el('div','','invtabs20'),again=()=>{bag.replaceChildren();drawEq(bag,home.game||{},home.game?.gear||{})};
 tabs.style.gridTemplateColumns='repeat(auto-fit,minmax(min(100%,108px),1fr))';for(const [key,name] of [['items','Przedmioty'],['gear','Sprzęt'],['academy','Akademia'],['collection','Kolekcja']]){const b=btn(name,()=>{invPart=key;goodNote='';again()});b.setAttribute('aria-pressed',String(invPart===key));tabs.append(b)}
 bag.append(tabs);
 if(invPart==='collection'){collectionPanel(bag,again);return}
 if(invPart==='academy'){academyPanel(bag,again);return}
 if(invPart==='gear'){drawGear(bag,g,gear);return}
 if(goodNote){const m=el('p',goodNote,'note20');m.setAttribute('role','status');bag.append(m)}
 const shop=(page,item)=>{if(home.game?.trip){goodNote='Najpierw zakończ walkę z bossem.';again();return}drawer.close();workOpen({type:'goods',page,item})};
 bag.append(goodsView({pick:n=>{goodPick=n;goodNote='';again()},use:useGood,sell:n=>shop(4,n),gather:n=>{drawer.close();workOpen({type:'work',skill:n})}}))
}
function drawGear(bag,g,gear){
 const pet=home.pets[home.active]||{xp:0},i=idx(home.active),lv=level(pet.xp||0);
 const SET=setOf(gear),sum=k=>trainedStat(gear[k],k,SET.mult),power=50+(lv-1)*90+slots.reduce((t,_,k)=>t+sum(k)*12,0);
 const top=el('div','','eqtop13');top.append(el('strong','Moc '+power,'pow13'),el('span','◆ '+(g.ore||0)+' rudy','ore13'),el('small','Kowal w osadzie ulepsza sprzęt do +15','hint13'));bag.append(top);
 const best16=suggest(g,gear),nextPower=50+(lv-1)*90+(best16.points+slots.reduce((a,_,k)=>a+training(k)+collectionPoints(k),0))*12;
 const preview=el('div','','best16'),go=btn('Załóż najlepsze',()=>quest('best_set',0,best16.top.map(n=>n??-1).join(',')),'primary');
 go.disabled=nextPower<=power;
 preview.append(el('strong','Moc '+power+' → '+nextPower+'  (+'+(nextPower-power)+')'),el('small',go.disabled?'Masz już najmocniejszy dostępny zestaw.':'Wliczono ulepszenia i premię za zestaw.'),go);bag.append(preview);
 const doll=el('div','','doll13'),mid=el('div','','dollpet13');mid.innerHTML=dressed(i<0?0:i,pet.xp||0,gear);mid.append(el('b',(pet.name||'Pupil')+' · Poz. '+lv));
 const tile=k=>{const n=gear[k],t=el('div','','slot13'+(n!=null?' on':'')+(eqFilter===k?' sel':''));t.style.setProperty('--q',n!=null?inks[tier(n)]:'#ffffff2e');
 const pick=btn('',()=>{eqFilter=eqFilter===k?-1:k;bag.replaceChildren();drawEq(bag,g,gear)},'pick13');pick.title='Pokaż przedmioty: '+slots[k];
 if(n!=null)pick.append(gearWithGem(n,54));else pick.append(el('span',icons[k],'ico13'));
 pick.append(el('b',slots[k]),el('small',n!=null?'+'+value(n)+' '+labels[k]+(bonus(n)?' · kuźnia +'+bonus(n):''):'pusty slot'));t.append(pick);
 if(n!=null)t.append(btn('Zdejmij',()=>quest('remove',k),'off13'));return t};
 const L=el('div','','col13'),Rr=el('div','','col13');[0,2,4].forEach(k=>L.append(tile(k)));[1,3,5].forEach(k=>Rr.append(tile(k)));
 doll.append(L,mid,Rr);bag.append(doll);
 {const c=[0,0,0,0,0];for(const n of Object.values(gear||{}))if(n!=null)c[n%5]++;const box=el('div','','set14'+(SET.mult>1?' on':''));
 box.append(el('strong',SET.n>=3?'Zestaw '+SERIES[SET.s]+' · +'+Math.round((SET.mult-1)*100)+'% do wszystkich statystyk':'Zestawy wyposażenia'),
 el('small','3 części jednej serii: +10% · 5 części: +20% · komplet 6: +30%'));
 const row=el('div','','setrow14');SERIES.forEach((nm,i)=>{const p=el('span',nm+' '+c[i]+'/6');if(c[i]>=3)p.className='hot';row.append(p)});box.append(row);bag.append(box)}
 const st=el('div','','stats13');labels.forEach((l,k)=>{const c=el('span','','stat13'+(sum(k)?' up':''));c.append(el('small',l),el('b','+'+sum(k)));st.append(c)});bag.append(st,gemSummary(gear,SET.mult),el('h3','Sprzęt i trening w walce'),effects18(gear,lv));if(traitText(home.active))bag.append(el('p','Wliczono też cechę pupila: '+traitText(home.active)[0]+'.','trait23'));
 const tabs=el('div','','tabs13');[[-1,'Wszystko','🎒'],...slots.map((s,k)=>[k,s,icons[k]])].forEach(([k,n,ic])=>{const b=btn(ic+' '+n,()=>{eqFilter=k;bag.replaceChildren();drawEq(bag,g,gear)},'tab13');b.setAttribute('aria-pressed',String(eqFilter===k));tabs.append(b)});bag.append(tabs);
 const items=Object.entries(g.bag||{}).map(([id,c])=>[+id,c]).filter(([id,c])=>c>0&&(eqFilter<0||slot(id)===eqFilter)).sort((x,y)=>tier(y[0])-tier(x[0])||value(y[0])-value(x[0]));
 if(!items.length){bag.append(emptyCard('🎒',eqFilter<0?'Plecak jest pusty':'Brak: '+slots[eqFilter],'Sprzęt zdobywasz na polowaniach, w gniazdach i w skrzynkach wyposażenia.','Otwórz skrzynki',()=>openPanel('skrzynki')));return}
 const grid=el('div','','inv13');items.forEach(([id,c])=>{const on=gear[slot(id)]===id,far=!on&&!canWear(id),b=btn('',()=>{if(!on&&!far)quest('equip',id)},'item13'+(on?' on':'')+(far?' far27':'')+(id===freshGear?' fresh25':''));b.style.setProperty('--q',inks[tier(id)]);b.append(gearWithGem(id,64),el('small',ranks[tier(id)]),el('b',item(id).split(' · ')[0]),el('span','+'+value(id)+' '+labels[slot(id)]+(bonus(id)?' [+'+bonus(id)+']':'')));if(c>1)b.append(el('i','×'+c,'cnt13'));if(on)b.append(el('i','Założony','eqd13'));if(far)b.append(el('i','🔒 poz. '+wearLv(id),'eqd13'));b.disabled=on||far;b.title=on?'Założony':far?'Ten pupil założy to od '+wearLv(id)+'. poziomu':'Załóż';grid.append(b)});bag.append(grid)
}
let starterSeen=false;
function starter(force){
 if(!ready||home.active||(!force&&starterSeen)||document.querySelector('dialog.starter13'))return;starterSeen=true;
 const d=el('dialog','','starter13');document.body.append(d);d.addEventListener('close',()=>d.remove());
 d.append(el('small','Witaj w Zawlox Pets','kick13'),el('h2','Wybierz swojego pierwszego pupila'),el('p','O świcie z nieba zniknęły wszystkie gwiazdy. Pestka Świtu, która je trzymała, rozpadła się na osiem odłamków ukrytych w ośmiu światach. Wyrusz z pupilem, odnajdź je i przywróć świt. Pierwszy pupil jest za darmo.','lead13'));
 const row=el('div','','starters13'),name=document.createElement('input'),note=el('p','','note13');let pick=0;
 name.maxLength=18;name.className='name13';name.setAttribute('aria-label','Imię pupila');note.setAttribute('role','status');
 const go=btn('Adoptuj',async()=>{const nm=name.value.trim();if(nm.length<2){note.textContent='Imię musi mieć od 2 do 18 znaków.';return}
 go.disabled=true;note.textContent='Adoptuję…';const {error}=await sb.rpc('pet_home',{action:'adopt',species:species[pick][0],pet_name:nm});
 if(error){go.disabled=false;note.textContent=({bad_name:'Imię musi mieć od 2 do 18 znaków.',locked:'Masz już pupila – odśwież stronę.'})[error.message]||'Nie udało się adoptować. Spróbuj ponownie.';return}
 d.close();await init()},'primary go13');
 const cards=[0,1,2].map(i=>{const b=btn('',()=>{pick=i;cards.forEach((c,j)=>c.setAttribute('aria-pressed',String(j===i)));name.value=species[i][2];go.textContent='Adoptuj: '+species[i][2]+' ('+species[i][1].toLowerCase()+')'},'card13');b.insertAdjacentHTML('beforeend',art(i,0));b.append(el('strong',species[i][1]),el('small',traitText(species[i][0])[0]+': '+traitText(species[i][0])[1]+'.'));return b});
 row.append(...cards);d.append(row);
 if(user){const f=el('div','','form13');f.append(el('label','Imię pupila','lab13'),name,go);d.append(f,note)}
 else d.append(el('p','Zaloguj się przez Discord, żeby adoptować pupila i zbierać nagrody.','lead13'),btn('Zaloguj przez Discord',async()=>{const r=await sb.auth.signInWithOAuth({provider:'discord',options:{redirectTo:location.origin+location.pathname}});if(r.error)note.textContent='Logowanie nie powiodło się.'},'primary go13'),note);
 d.append(btn(user?'Później':'Zagraj trening bez nagród',()=>d.close(),'later13'));
 cards[0].click();d.showModal();if(user)setTimeout(()=>name.focus(),50)
}
function panels(){
 endBattle();
 clearInterval(timer);
 const g=home.game||{},gear=g.gear||{},trip=g.trip,a=$('adventure'),bag=$('bag');
 bag.replaceChildren();a.replaceChildren();
 if(!home.active){bag.append(emptyCard('🐾','Najpierw adoptuj pupila','Sprzęt zakładasz na aktywnego pupila. Pierwszy pupil jest za darmo – wybierz kota, psa albo królika.','Wybierz pupila',()=>{drawer.close();starter(true)}));campaign(a,g,gear);return}
 drawEq(bag,g,gear);
 if(trip){playBattle(a,trip);return}
 campaign(a,g,gear)
}
async function act(action,pet_name=null){
 if(busy||!user)return;
 busy=true;root.inert=true;msg.textContent='Zapisywanie…';
 const speciesId=species[selected][0];
 try{
  if((await sb.auth.getSession()).data.session?.user.id!==user.id)throw Error('session');
  if(action==='switch'||action==='adopt')await spoils.wait();
  const {data,error}=await sb.rpc('pet_home',{action,species:speciesId,pet_name});if(error)throw error;
  const wore=Object.keys(home.game?.gear||{}).length;home={...home,...data};if(data.gear&&home.game)home.game={...home.game,gear:data.gear};const off=data.gear&&home.game?wore-Object.keys(data.gear).length:0;selected=species.findIndex(x=>x[0]===home.active);if(!['feed','play','rename'].includes(action)||!softRender())render();
  msg.textContent=({feed:'Smacznego! +15 XP',play:'Udana zabawa! +15 XP',rename:'Imię zapisane.',switch:'Aktywny pupil zmieniony.',adopt:'Pupil dołączył do kolekcji!'})[action]+(off>0?' Zdjęto sprzęt za mocny dla tego poziomu ('+off+' szt.). Leży w Ekwipunku.':'');
  if(['play','feed'].includes(action)){
   const stage=hero.querySelector('.zscene');stage.classList.add(action);stage.append(el('b',action==='play'?'★':'♥','zpop'))
  }
 }catch(e){let text=({bad_name:'Wpisz imię o długości od 2 do 18 znaków.',done:'Ta nagroda została już dziś odebrana.',changed:'Zmieniono aktywnego pupila.'})[e.message]||'Sprawdź stan kolekcji po odświeżeniu.';await init();msg.textContent=text}
 finally{busy=false;root.inert=false}
}
async function init(){smithItem=null;smithMessage="";reopenSmith=false;recap=null;chosenTarget='';demoChapter=0;
 ready=false;user=null;online.stop();home={pets:{},total:0};filter='all';selected=0;
 try{
  const {data,error}=await sb.auth.getSession();if(error)throw error;
  user=data.session?.user;
  if(user){const r=await sb.rpc('pet_quest');if(r.error)throw r.error;home=r.data;offset=(home.clock||Date.now()/1000)-Date.now()/1000;selected=Math.max(0,species.findIndex(x=>x[0]===home.active))}
  ready=true;if(location.hash==='#pojedynki')arena();msg.textContent=user?'':'Zaloguj się, by wybrać pupila i zapisać postępy.';
 }catch{msg.textContent='Nie udało się połączyć z kontem.'}
 render();achLoad();if(user)sb.rpc('pet_guild',{cmd:'mine'}).then(({data})=>{myGuild=data||null}).catch(()=>{})
}
$('zmine').onclick=()=>{filter=filter==='mine'?'all':'mine';if(filter==='mine')selected=species.findIndex(x=>x[0]===home.active);renderCollection()};
sb?.auth.onAuthStateChange((event,session)=>{if(ready&&!busy&&session?.user.id!==user?.id)setTimeout(init,0)});
const drawer=$('drawer'),frame=$('storeFrame');
// skrzynki w ramce: to samo drewno co reszta okien, sama strona sklepu bez zmian
frame.addEventListener('load',()=>{try{const d=frame.contentDocument;if(!/sklep\.html$/.test(d.location.pathname))return;const s=d.createElement('style');
 s.textContent=':root,html,body{--text:#fbf8f2!important;--muted:#ddcfb6!important;--dim:#d3ba99!important;--surface:#3e2d20!important;--surface-2:#4f3a2a!important;--line:#ffffff26!important;color:#fbf8f2!important}html{background:#2d1c10!important}body{background:'+getComputedStyle(document.documentElement).getPropertyValue('--wood-planks')+',linear-gradient(#38230f00,#24160b66)!important}.bg-glow,.bg-grid{display:none!important}h1,h2,.pzshop>h2{color:#ffe7b5!important}';d.head.append(s)}catch{}});
const unlocked=i=>i===0||!!home.game?.boss?.[i-1];
function worlds(){
 const box=$('worldList');box.replaceChildren(towerCard());const g=home.game||{};
 realms.forEach((name,i)=>{
 const open=unlocked(i),here=areaId===i&&underworld===null,beaten=!!g.boss?.[i];
 const c=el('article','','world14'+(open?'':' lock')+(here?' here':''));c.style.setProperty('--beam',colors[i]);
 const pic=el('div','','wpic14');pic.innerHTML=foe(i);
 const t=el('div','','wtxt14');t.append(el('small','Świat '+(i+1)+(beaten?' · ukończony ✓':'')),el('h3',name),el('p',chapters[i][0]+' · boss: '+bosses[i]+(open&&window.ZPF&&home.active?' · misje '+misOf(i).n+'/'+ALL:'')),
 el('span',open?(beaten?'Boss pokonany – możesz wracać i polować':(bossReady(i)?'Droga do bossa otwarta':'Boss czeka na końcu '+ALL+' misji')+' · jego moc: '+BOSS.moc[i]):'🔒 Pokonaj bossa „'+bosses[i-1]+'” w świecie '+i,'wst14'));
 c.append(pic,t);
 if(open)c.append(btn(here?'Tu jesteś':'Podróżuj',()=>{drawer.close();if(here)return;zoneOverride=i;underworld=null;panels();$('adventure').scrollIntoView({block:'start'})},here?'':'primary'));
 else{const b=btn('Zablokowany',()=>{});b.disabled=true;c.append(b)}
 box.append(c)
 })
}
function openPanel(id,keep=false){if(id==='jobs'){if(home.game?.trip)msg.textContent='Wróć do profesji po zakończeniu walki z bossem.';else workOpen();return}
 if(busy)return;if(colDirty){colDirty=false;renderCollection()}
 const shop=id==='skrzynki';
 if(shop&&!user){id='kolekcja';msg.textContent='Zaloguj się, by otworzyć sklep i ekwipunek.'}
 for(const s of ['kolekcja','sprzet','swiaty','pojedynki'])$(s).hidden=id!==s;
 hero.hidden=id!=='kolekcja';
 frame.hidden=!(shop&&user);
 if(id==='kolekcja'&&keep)renderCollection();else if(id==='kolekcja'&&home.active&&selected!==idx(home.active)){selected=idx(home.active);renderCollection()}
 if(!frame.hidden)frame.src='sklep.html?pets=8#nova';
 if(id==='pojedynki'){arena();tradeList();guildView()}if(id==='swiaty')worlds();
 $('drawerTitle').textContent=({kolekcja:'Pupil i kolekcja',sprzet:'Ekwipunek',pojedynki:'Arena pupili',swiaty:'Światy',skrzynki:'Skrzynki'})[id];
 drawer.prepend(msg);drawer.showModal();drawer.scrollTop=0
}
$('closeGamePanel').onclick=()=>drawer.close();
drawer.onclose=()=>{
 $('petTabs').after(msg);
 freshGear=-1;
 if(!frame.hidden){const n=shopGear;shopGear=null;frame.src='about:blank';frame.hidden=true;
 const show=()=>{if(n===null||!user)return;invPart='gear';eqFilter=n<0?-1:slot(n);freshGear=n;const bag=$('bag');if(home.active){bag.replaceChildren();drawEq(bag,home.game||{},home.game?.gear||{})}openPanel('sprzet');const t=bag.querySelector('.fresh25');if(t){t.scrollIntoView({block:'center'});t.focus({preventScroll:true})}};
 if(!busy&&!home.game?.trip)afterShop().then(show);else show()}
};
// po sklepie: nowe saldo i plecak bez budowania mapy od nowa; pełny start tylko, gdy zmieniło się konto albo pupil
async function afterShop(){
 const pet=home.active,uid=user?.id;if(!uid||!pet)return init();
 try{const s=await sb.auth.getSession();if(s.data.session?.user?.id!==uid)return init();
 const {data,error}=await sb.rpc('pet_quest');if(error||!data)return;
 if(data.active!==pet||home.active!==pet)return init();
 home=data;offset=data.clock-Date.now()/1000;if(busy||home.game?.trip)return;if(!softRender())return init();hudRefresh()}catch{}}
// „Załóż w ekwipunku” w skrzynkach: zamknij sklep i pokaż zdobyty przedmiot w Ekwipunku
let shopGear=null;
addEventListener('message',e=>{if(e.source!==frame.contentWindow||e.origin!==location.origin||e.data?.typ!=='zp-ekwipunek'||frame.hidden)return;
 const n=e.data.n;shopGear=Number.isInteger(n)&&n>=0&&n<180?n:-1;drawer.close()});
document.querySelectorAll('#petTabs button').forEach(b=>b.onclick=()=>openPanel(b.dataset.tab));
init().then(()=>{let id=location.hash.slice(1);if(['skrzynki','sprzet','kolekcja','swiaty','pojedynki'].includes(id)){openPanel(id);history.replaceState(null,'',location.pathname)}});
})();