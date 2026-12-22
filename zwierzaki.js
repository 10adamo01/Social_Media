(()=>{
'use strict';
if(window.obsstudio||self!==top||new URLSearchParams(location.search).has('obs'))return;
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
const boxes=['Leśny gaj','Lodowa grań','Mgławica'],prices=[150,350,650],tones=['#77ebaa','#83dfff','#e297ff'],extras=[["mech","Leśny kot",0,"#83de96"],["paproc","Lis paproci",3,"#40b997"],["gaj","Strażnik gaju",6,"#aadb45"],["szron","Śnieżny królik",2,"#acddff"],["zefir","Wilk polarny",9,"#689dfb"],["zorza","Feniks zorzy",7,"#77f9ed"],["pyl","Gwiezdny duszek",8,"#da9cff"],["kometa","Smok komety",6,"#9659ff"],["kosmos","Kosmiczny lis",3,"#ff77bf"]];
extras.forEach(([id,name,base,c],k)=>species.push([id,name,name,c,Infinity,'Zbieraj fragmenty na wyprawach.']));
extras.push(['ember','Lis żaru',3,'#ec633d'],['mokka','Miś kawowy',4,'#c38958'],['luna','Księżycowy królik',2,'#ad8edf'],['jade','Jadeitowy pies',1,'#52dabc'],['onyx','Wilk onyksu',9,'#505478'],['storm','Smok burzy',6,'#4289df'],['sun','Słoneczny feniks',7,'#ffc450'],['void','Widmo otchłani',8,'#7437ab'],['time','Smok czasu',10,'#45eacc'],['prism','Lis pryzmatu',3,'#fa52c5'],['ryszard','Szynszyl Ryszard',2,'#a9b5cb']);
extras.slice(9).forEach(([id,n,b,c])=>species.push([id,n,n,c]));
const order=[0,1,2,3,4,5,12,13,15,21,22,23,24,6,8,16,17,25,7,9,14,18,26,10,19,20,27,28,29,30,31,11],grade=n=>n<7?0:n<13?1:n<18?2:n<23?3:n<27?4:n<30?5:6;
const ranks=['Podstawowy','Niepospolity','Rzadki','Epicki','Legendarny','Mityczny','Nie do zdobycia'],inks=['#c5d5e0','#76eba9','#79beff','#c999ff','#ff7887','#ffd064','#8ffffe'];
const rank=i=>grade(order.indexOf(i)),level=x=>Math.min(100,Math.max(1,Math.floor((Math.sqrt(3025+20*x)-45)/10))),evo=x=>[10,25,50].filter(t=>t<=level(x)).length;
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
 body=o(110,153,49,44,fur)+o(110,161,30,30,cream,1.5);
 feet=pair(o(80,187,23,12,bird?'#ffb434':i===4?dark:cream)+path('M73 198L74 192M81 198L81 192',ink,1.5));
 if(rys)body=path('M110 108Q150 112 162 146L171 153 163 159 168 169 158 173 160 184 148 185Q136 199 110 199Q84 199 72 185L60 184 62 173 52 169 57 159 49 153 58 146Q70 112 110 108Z',fur)+o(110,161,33,32,'#f7f4ee',1.5);
 let head=path('M44 107C44 69 70 50 110 50S176 69 176 107Q184 152 110 151Q36 152 44 107Z',fur);
 if(i===8){body=path('M44 118Q38 49 112 45Q179 49 176 120Q173 155 195 168Q178 190 152 174Q135 208 108 181Q72 206 62 177Q28 190 25 162Q43 155 44 118Z',fur)+path('M56 93Q61 63 97 59',cream,4);head=feet='';crest=path('M83 47Q78 29 107 17L103 34Q118 25 127 34L116 50',fur)}
 if(i===11){body=path('M110 32Q153 30 163 89C222 229 1 229 57 89Q67 30 110 32Z','#317758')+path('M110 41Q144 41 155 94C208 214 13 214 65 94Q75 41 110 41Z',fur,2)+o(110,156,29,25,'#91452c')+path('M90 154Q95 139 108 139','#ffb16b',3);crest=path('M109 36Q78 31 77 9Q105 8 109 36Q119 9 143 14Q135 32 109 36Z','#65c683');head=feet=''}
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
 const badge=a?path('M76 150Q110 163 144 150L142 163Q110 177 78 163Z',a===1?'#e76a4e':a===2?'#7ce9ff':'#ffb941')+o(110,166,8,8,'#ffde72',2):'';
 const crown=a>=2?path('M87 54L77 25 97 37 110 14 123 37 143 25 133 54Z',a===3?'#ffc943':'#9febff')+o(110,42,5,5,'#ff6587',1):'';
 const paint=k=>['#ad9476','#4bd9a7','#53aff3','#bd82ff','#ff6854','#ffcb43'][tier(kit[k])],gem=k=>['#7deaff','#ff763d','#cb9bff','#99ffec','#fff496'][kit[k]%5];
 const shine=k=>tier(kit[k])<4?'':'<animate attributeName="opacity" values=".65;1;.65" dur="1.8s" repeatCount="indefinite"/>';
 const w=i===4||rys?1.09:bird?.91:i===8||i===11?1.16:dragon?1.04:1;
 const fit=s=>'<g transform="translate(110 0) scale('+w+' 1) translate(-110 0)">'+s+'</g>';
 const cuirass=kit[2]==null?'':fit(path('M62 145L81 132Q110 151 139 132L158 145 148 178Q110 205 72 178Z',paint(2))+path('M69 150Q110 177 151 150L145 174 110 190 75 174Z','#0a153570',2)+pair(path('M86 147L62 137 48 147 54 160 77 163Z',paint(2),2)+path('M77 170L100 180 94 169Z',gem(2),1))+'<g>'+shine(2)+path('M110 156l11 12-11 13-11-13Z',gem(2),2)+'</g>');
 const shoes=kit[3]==null?'':pair(path(i===8?'M56 172L100 176 91 188 63 187Z':'M60 177Q81 182 99 174L103 193Q95 204 58 198Q48 194 60 177Z',paint(3),2)+path('M61 181L95 183 94 189 60 187Z',gem(3),1));
 const chain=kit[4]==null?badge:fit(path('M72 141Q110 177 148 141', 'none',5).replace('stroke-width','stroke="'+paint(4)+'" stroke-width')+'<g>'+shine(4)+path('M110 151L121 161 110 173 99 161Z',paint(4),2)+o(110,161,5,6,gem(4),1)+'</g>');
 const blade=kit[0]==null?'':'<g transform="translate(62 156) rotate(-32)">'+path('M-3 15V-20H3V15Z','#824c37',2)+path('M-7-17V-63L0-77 7-63V-17Z',paint(0),2)+path('M0-73L5-61 1-22Z','#fff9',0)+path('M-18-21L0-15 18-21 14-10H-14Z',gem(0),2)+'<g>'+shine(0)+path('M-2-29L0-63 2-29Z',gem(0),0)+'</g></g>';
 const buckler=kit[1]==null?'':'<g transform="translate(164 157) scale(.69)">'+gearArt(kit[1])+'</g>';
 const band=kit[5]==null?'':o(66,160,8,5,paint(5),1.6)+o(66,158,4,4,gem(5),1);
 return '<svg viewBox="0 0 220 213" aria-hidden="true" stroke="'+ink+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">'+o(110,196,74,9,'#06092280',0)+g(g(tail,'ztail')+pair(g(wings,'zwing'))+body+cuirass+feet+shoes+g((i===1?'':pair(g(ears,'zear')))+crest+head+(i===1?pair(g(ears,'zear')):'')+face+detail+g(eyes,'zeyes')+smile+crown,'zhead')+chain+blade+pair(path('M66 144Q48 146 55 167Q67 178 79 160Z',i===4?dark:fur)+path('M58 157l6 -6M62 162l7 -7',cream,1))+band+buckler,'zbody')+pair(g(path('M24 64L28 76 39 80 28 83 24 94 21 83 10 80 21 76Z',a===3?'#fff':hi,1.6),'zstar'))+'</svg>';
}


const slots=['Miecz','Tarcza','Zbroja','Buty','Medalion','Pierścień'],icons=['⚔️','🛡️','🦺','🥾','📿','💍'],labels=['Atak','Obrona','Zdrowie','Szybkość','Szczęście','Krytyk'],tier=n=>Math.floor(n/30),slot=n=>Math.floor(n%30/5),val=n=>n==null?0:[1,6,13,26,46,76][tier(n)]+n%5*[1,1,3,4,7,11][tier(n)],item=n=>slots[slot(n)]+' '+['mgły','żaru','nocy','burzy','świtu'][n%5]+' · +'+val(n)+' '+labels[slot(n)],idx=id=>species.findIndex(a=>a[0]===id);
const forms=['Maluch','Dorosły','Rozwinięty','Elitarny','Przebudzony','Ostateczna forma'],phase=x=>Math.floor(level(x)/20);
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
 g=g||{};const l=phase(x),c=inks[rank(i)],s=.79+.042*l;
 const wing='<path d="M85 148Q12 136 6 46L42 81 30 47 86 103Z" fill="'+c+'" opacity=".8"/>';
 return art(i,x,null,g).replace(/(<svg[^>]*>)/,'$1<g transform="translate(110 198) scale('+s+') translate(-110 -198)">'+(l>=3?wing+'<g transform="translate(220 0) scale(-1 1)">'+wing+'</g>':'')+(l>=4?'<circle class="orbit" cx="110" cy="106" r="98" stroke="'+c+'" stroke-dasharray="9 12" fill="none"/>':'')).replace('</svg>',(l===5?'<path fill="gold" d="M71 38L58 5 88 23 110 0 132 23 162 5 149 38Z"/>':'')+'</g></svg>')
}
function stats(x,g={},forge={}){
 const v=slots.map((_,k)=>val(g[k])+(forge?.[g[k]]||0)),l=level(x);
 return '<div class="pzstats"><b>Moc '+(50+(l-1)*90+v.reduce((a,b)=>a+b)*12)+'</b>'+v.map((a,k)=>'<span>'+labels[k]+' +'+a+'</span>').join('')+'</div>'
}
function safe(s){const a=document.createElement('span');a.textContent=s;return a.innerHTML}
window.showCompanion=async(sb,id)=>{
 const panel=document.querySelector('#petPanel');if(!panel||!id)return;panel.dataset.uid=id;panel.replaceChildren();
 const {data:r}=await sb.rpc('pet_card',{owner_id:id});if(panel.dataset.uid!==id)return;
 if(!r){panel.textContent='Brak aktywnego pupila';return}
 const i=idx(r.active);if(i<0)return;
 panel.innerHTML=dressed(i,r.pet.xp,r.gear)+'<div><small>AKTYWNY PUPIL · '+ranks[rank(i)]+'</small><h3>'+safe(r.pet.name)+' · Poz. '+level(r.pet.xp)+'</h3>'+stats(r.pet.xp,r.gear,r.forge)+'<small>'+r.pet.xp+' XP · Wyprawy: '+(r.wins||0)+'</small></div>'
 window.ZP_ACH?.mount(panel.querySelector(':scope>div')||panel,r.ach);
 if(location.pathname.endsWith('widz.html')&&(await sb.auth.getSession()).data.session?.user.id!==id){
 const challenge=document.createElement('button');challenge.className='btn btn-primary';challenge.textContent='Wyzwij pupila · 1 vs 1';panel.append(challenge);
 challenge.onclick=async()=>{challenge.disabled=true;const {error}=await sb.rpc('pet_duel',{cmd:'invite',ref:id});challenge.textContent=error?({limit:'Zaproszenie już wysłane lub limit wyzwań',pets:'Najpierw adoptuj pupila'}[error.message]||'Zaloguj się i spróbuj ponownie'):'Wysłano · ważne 24 h'}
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
let user=null,home={pets:{},total:0},selected=0,busy=false,ready=false,filter='all';
const threshold=i=>i>=11?Infinity:Math.max(species[i][4],home.active?100:0),need=i=>[10,25,50,100,200,500][rank(i)],bits=i=>home.game?.bits?.[species[i][0]]||0;
function el(tag,txt='',cls=''){let e=document.createElement(tag);e.className=cls;e.textContent=txt;return e}
function btn(txt,run,cls=''){let b=el('button',txt,cls);b.type='button';b.onclick=run;return b}
function render(){
 const i=selected,[id,title,suggest,,gate,story]=species[i],pet=home.pets[id],active=id===home.active,x=pet?.xp||0,l=level(x),missing=threshold(i)-home.total;
 const scene=el('div','','zscene'),info=el('div','','zinfo');
 hero.style.setProperty('--tone',inks[rank(i)]);scene.innerHTML=dressed(i,x,active?home.game?.gear:{});if(active)info.innerHTML=stats(x,home.game?.gear,home.game?.forge);
 info.append(el('small',ranks[rank(i)]+' / '+title+(active?' · Aktywny':'')),el('h2',pet?.name||title),el('p',story||'Zbieraj fragmenty na wyprawach.'));
 if(pet){
  const prog=el('progress');prog.max=100;prog.value=l===100?100:x%100;prog.setAttribute('aria-label','Postęp poziomu');
  info.append(el('strong','Poziom '+l+' · '+(l===100?'Pełna ewolucja':x%100+' / 100 XP')),prog,el('p',forms[phase(x)]+' · '+x+' XP'));
 }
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
 else if(missing<=0)row.append(form(false));
 if(!active)info.append(row);
 if(!pet&&home.active&&(i===11||bits(i)>=need(i)))info.append(btn(i===11?'Sprawdź wymagania':'Wykluj pupila',()=>quest('hatch',0,id),'primary'));
 if(!pet)info.append(el('p',i===11?'30 pupili · 5 na poziomie 100 · 500 wypraw · 8 krain · 6 założonych mitycznych przedmiotów · 100 dni w zakładce Zwierzaki.':i>=12?bits(i)+' / '+need(i)+' fragmentów z wypraw':missing>0?'Do odblokowania brakuje '+missing+' XP kolekcji.':gate===0&&!home.active?'Pierwszy wybór jest darmowy. Pozostałe dwa odblokujesz po 100 XP.':'Możesz już dodać tego pupila do kolekcji.'));
 hero.replaceChildren(scene,info);
 $('zcount').textContent=Object.keys(home.pets).length+' / 32 · '+home.total+' XP kolekcji';
 $('zmine').hidden=!home.active;
 $('zmine').setAttribute('aria-pressed',String(filter==='mine'));
 grid.replaceChildren();
 order.forEach(j=>{const [key,label]=species[j];
  const mine=home.pets[key];if(filter==='mine'&&!mine)return;
  const b=btn('',()=>{selected=j;msg.textContent='';render();hero.scrollIntoView({block:'nearest'});hero.focus({preventScroll:true})},'zcard');
  b.style.setProperty('--tone',inks[rank(j)]);b.setAttribute('aria-pressed',String(i===j));b.innerHTML=dressed(j,mine?.xp);
  b.append(el('small',ranks[rank(j)]),el('strong',mine?.name||label),el('span',mine?(key===home.active?'Aktywny · ':'')+'Poz. '+level(mine.xp):j===11?'Sekret':j>=12?bits(j)+' / '+need(j)+' frag.':threshold(j)<=home.total?'Dostępny':threshold(j)+' XP'));grid.append(b)
 });panels();
}

const bosses=['Król mchów','Strażnik korzeni','Wąż piasków','Lodowy golem','Smok popiołu','Cień twierdzy','Pożeracz gwiazd','Król Awokado'],colors=['#88ed80','#3ee0ae','#ffbf6a','#85eaff','#ff7149','#bf96ff','#879cff','#bdf651'],gates=[0,150,400,800,1500,3000,6000,10000];
const realms=['Zielona polana','Zaczarowany las','Pustynia','Lodowa kraina','Wulkan','Mroczna twierdza','Kosmos','Kraina Awokado'];
const spells=['Deszcz zarodników','Ciernisty splot','Jadowity kolec','Lodowa iglica','Ognisty oddech','Widmowe ostrze','Puls supernowej','Pestka zagłady'];
function foe(k){
 const c=colors[k],dark='#101529',gold='#ffd76b',white='#fffee3';
 const p=(d,f=c)=>'<path d="'+d+'" fill="'+f+'"/>',o=(x,y,r,s,f)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+s+'" fill="'+f+'"/>',pair=s=>s+'<g transform="translate(220 0) scale(-1 1)">'+s+'</g>',gem=(x,y,r,f)=>p('M'+x+' '+(y-r)+'l'+r*.7+' '+r+' -'+r*.7+' '+r+' -'+r*.7+' -'+r+'Z',f);
 const crown=p('M69 62L59 20 90 38 110 6 130 38 161 20 151 62Z',gold)+gem(110,40,13,'#ff5770');
 const hands=pair(p('M42 110L12 123 4 160 31 182 59 164 65 130Z',k===3?'#5496da':'#886041')+p('M12 127L42 116 54 133 25 144Z',c));
 let body=[
 pair(o(54,182,32,18,'#39774c'))+p('M21 164Q13 84 68 64Q129 20 179 89Q202 133 196 168Q178 198 110 185Q30 201 21 164Z','#3c9964')+pair(o(44,119,30,30,'#69cc65')+o(62,88,31,29,'#7be474'))+o(110,84,46,37,c)+pair(p('M32 85L38 53H48L51 85Z',white)+p('M14 57Q42 8 68 58Z','#ff6644')+o(39,44,5,4,white))+crown,
 pair(p('M93 112L36 68 10 54 32 54 15 13 43 43 53 7 61 54 86 66 78 22 107 85Z','#955139')+p('M41 43Q0 41 6 17Q30 13 41 43Z'))+p('M48 193L69 137 52 68 110 48 168 68 151 137 172 193 122 174 110 206 96 174Z','#945738')+pair(p('M65 70L99 89 91 161 74 174 85 143Z','#ce8650'))+hands+gem(110,75,24,c),
 o(109,178,89,24,'#ba663d')+o(110,165,73,18,gold)+p('M96 175Q4 116 35 58Q110 4 185 58Q216 116 124 175Z','#d58e38')+pair(p('M83 146L47 109 40 77 69 60 59 89 85 123Z',dark))+p('M60 99Q78 52 110 53Q142 52 160 99L132 150H88Z',gold)+gem(110,65,21,'#35ede3')+pair(p('M79 132L92 160 98 133Z',white))+p('M107 139H113V158L126 168 110 164 94 168 107 158Z','#ff5065'),
 pair(p('M82 103L5 55 38 52 44 14 92 70Z','#a0f4ff'))+p('M34 157L43 92 70 61 94 13 110 53 140 8 149 64 178 82 187 162 150 196H70Z','#4384be')+p('M48 87L78 48 115 73 145 38 169 89 110 100Z',white)+hands+gem(110,158,30,c),
 pair(p('M99 130Q67 7 3 39L25 66 4 104 42 100 26 146Z','#b73336')+p('M60 85L19 9 81 59Z',gold))+p('M41 188L64 134 49 75 94 61 110 18 126 61 171 75 156 134 179 188 110 206Z','#87243c')+p('M55 80L110 103 165 80 149 132 110 162 71 132Z','#ed5334')+pair(p('M66 141L84 167 90 140Z',white))+gem(110,69,17,gold),
 p('M14 196L43 123 60 56 110 5 160 56 177 123 206 196 145 175 110 206 83 172Z','#4a337f')+pair(p('M73 87L28 21 29 92 58 122 16 109 68 168Z','#9160cd'))+p('M64 74L110 48 156 74 143 139 110 177 77 139Z',dark)+gem(110,68,16,c)+p('M99 132L110 153 121 132Z',white),
 pair(p('M92 124L4 57 43 61 26 15 102 73Z','#7157cc'))+o(110,115,81,79,'#28205b')+o(110,115,64,62,dark)+'<g class="starwheel">'+Array.from({length:8},(_,n)=>'<g transform="rotate('+45*n+' 110 115)">'+gem(110,39,16,c)+'</g>').join('')+'</g>'+o(110,114,52,29,'#b79fff')+o(110,114,27,27,'#fdf6cf')+gem(110,114,23,dark),
 p('M40 190Q23 169 46 118L63 79Q110 0 157 79L174 118Q197 169 180 190L162 175 154 201 66 201 58 175Z','#469436')+p('M54 142Q86 -3 110 53Q145 16 166 142Q180 194 110 194Q40 194 54 142Z','#d2f477')+o(110,159,32,31,'#af5a31')+o(101,151,9,7,'#ffbf68')+pair(p('M43 149L7 121 2 153 29 179 63 170Z',gold))+crown
 ][k];
 if(k!==6)body+=pair(p('M63 93L102 104 98 122 76 117Z',dark)+p('M75 101L96 108 93 115 81 112Z',k===7?'#ff525a':white));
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
 s.innerHTML=landscape(k)+'<div class="fighter ally">'+dressed(idx(id),home.pets[id]?.xp||0,kit)+'</div><div class="fighter enemy">'+foe(k)+'</div><i class="bolt"></i><i class="counter">'+['✿','⌁','◆','❄','☄','⚔','✦','●'][k]+'</i><i class="burst">✷</i><b class="hitText">−2 s</b><div class="caption" aria-live="polite"><strong>'+bosses[k]+'</strong><span>'+spells[k]+'</span></div>';
 return s
}
let areaId=0;
function atlas(z,g,zones){
 const panel=el('div','','world'),m=el('div','','trail'),scene=el('div'),title=el('h3');
 panel.append(title,scene,m);
 zones.forEach((name,k)=>{const b=btn('',()=>{z.value=k;z.onchange()});b.style.setProperty('--beam',colors[k]);b.innerHTML=foe(k);b.append(el('span',(g.boss?.[k]?'✓ ':'')+name),el('small',gates[k]+' mocy'));b.setAttribute('aria-label',name);m.append(b)});
 z.value=areaId;z.onchange=()=>{areaId=+z.value;title.textContent='0'+(areaId+1)+' / 08   ·   '+zones[areaId];scene.replaceChildren(battlefield(areaId,home.active||'cat',g.gear));m.querySelectorAll('button').forEach((b,k)=>b.setAttribute('aria-pressed',String(areaId===k)))};
 z.onchange();return [panel]
}
let endBattle=()=>{};
function playBattle(a,trip){
 endBattle();a.replaceChildren();
 const training=!trip,k=training?areaId:trip.zone,id=training?(home.active||'cat'):trip.pet;
 const stage=battlefield(k,id,trip?.kit??home.game?.gear),box=el('section','','beat');
 const sym=['✿','⌁','◆','❄','☄','⚔','✦','●'][k];
 const head=el('div','','beatHead'),title=el('strong',(training?'Trening · ':'')+realms[k]),time=el('b'),hp=el('progress');
 hp.max=training?30:Math.max(1,trip.end-trip.start);hp.setAttribute('aria-label','Pozostały czas');
 const feedback=el('div','Traf w jasne pole','verdict'),pad=el('div','','tracks'),scoreBox=el('div','','scoreBox'),points=el('strong'),chain=el('strong'),record=el('span'),power=el('span'),help=el('p','Dotknij toru lub naciśnij A, S, D, gdy pocisk wejdzie w jasne pole. Czerwone × przepuść. Złote ★ dają podwójne punkty.','beatHelp');
 stage.classList.add('battle');stage.append(feedback);
 box.style.setProperty('--beam',colors[k]);head.append(title,time);scoreBox.append(points,chain,record,power);
 const finish=btn(training?'Jeszcze raz':'Odbierz nagrodę',()=>training?playBattle(a,null):quest('claim'),'primary');
 const back=btn('Wróć do mapy',()=>panels());
 const foot=el('div','','beatFoot');foot.append(finish);if(training)foot.append(back);
 finish.hidden=true;
 box.append(head,hp,stage,scoreBox,pad,help,foot);a.append(box);
 const key='zBeat1:'+ (user?.id||'guest')+':'+k+':'+(training?'demo':'live');
 let best=0;try{best=Number(localStorage.getItem(key))||0}catch{}
 let score=0,streak=0,peak=0,done=false,dead=false,sending=false,frame=0,last=-1,turn=0,start=performance.now(),next=start+650,shot=null,displayed=-1;
 const clock=()=>Math.floor(Date.now()/1000+offset);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const lanes=['A','S','D'].map((letter,i)=>{
 const b=btn('',()=>fire(i),'track');b.setAttribute('aria-label','Tor '+letter);
 b.innerHTML='<kbd>'+letter+'</kbd><span class="rail"><span class="sweet"></span></span>';b.onpointerdown=e=>{if(e.button===0)fire(i)};b.onclick=e=>{if(!e.detail)fire(i)};pad.append(b);return b
 });
 function update(){
 points.textContent=score+' pkt';chain.textContent='Seria ×'+streak;record.textContent='Rekord '+Math.max(score,best);
 if(score>best){best=score;try{localStorage.setItem(key,String(score))}catch{}}
 }
 function flash(label,good){
 feedback.textContent=label;feedback.style.color=good?'#9bffe5':'#ffb4ad';
 if(reduced)return;
 const target=stage.querySelector(good?'.enemy':'.ally');
 target.animate([{transform:'none'},{transform:'translateX('+(good?12:-12)+'%) rotate(6deg)',filter:'brightness(2)'},{transform:'none'}],{duration:380});
 feedback.animate([{transform:'translateY(8px)',opacity:.5},{transform:'none',opacity:1}],{duration:160});
 if(good){const beam=stage.querySelector('.bolt');beam.animate([{transform:'translateX(0)',opacity:1},{transform:'translateX(390%)',opacity:0}],{duration:310})}
 }
 function consume(){if(shot)shot.node.remove();shot=null}
 function miss(label){consume();streak=0;flash(label,false);update()}
 async function strike(){
 if(training||sending||busy||clock()>=trip.end||clock()<(trip.hit||0)+3)return;
 sending=true;
 try{
 const {data,error}=await sb.rpc('pet_quest',{op:'strike'});
 if(error)throw error;
 if(dead||home.game?.trip?.start!==trip.start||!data?.game?.trip)return;
 offset=data.clock-Date.now()/1000;home=data;trip=data.game.trip;
 flash('Kontra! −2 s',true)
 }catch(e){if(!dead&&e.message!=='wait')msg.textContent='Nie udało się potwierdzić kontry. Wyprawa trwa dalej.'}
 finally{sending=false}
 }
 function fire(i){
 if(done||dead||!shot||document.hidden||$('przygoda').hidden)return;
 const diff=Math.abs(performance.now()-shot.at)/shot.travel;
 if(shot.trap||shot.lane!==i||diff>.145){miss(shot.trap?'Pułapka!':shot.lane!==i?'Zły tor':'Poza polem');return}
 const perfect=diff<.054;
 const gain=(perfect?150:80)*(shot.gold?2:1)+Math.min(streak,10)*10;
 consume();score+=gain;streak++;peak=Math.max(peak,streak);update();
 flash((perfect?'Idealnie! ':'Unik! ')+'+'+gain,true);strike()
 }
 function onKey(e){
 if(done||dead||document.hidden||$('przygoda').hidden||e.repeat||e.ctrlKey||e.altKey||e.metaKey||e.target.closest?.('input,textarea,select,[contenteditable]')||document.querySelector('dialog[open]'))return;
 const i=['KeyA','KeyS','KeyD'].indexOf(e.code);if(i>=0){e.preventDefault();fire(i)}
 }
 function spawn(now,left){
 turn++;const lane=(last+1+Math.floor(Math.random()*(last===-1?3:2)))%3;last=lane;
 const trap=turn>2&&(turn%5===0||(k>=4&&turn%5===2)),gold=!trap&&turn%4===0;
 const travel=1650-k*65-(left<hp.max*.4?240:0);
 const node=el('span',trap?'×':gold?'★':sym,'pulse'+(trap?' danger':gold?' treasure':''));
 lanes[lane].lastElementChild.append(node);
 shot={lane,trap,gold,node,at:now+travel,travel};next=now+travel*1.21+100
 }
 function run(now){
 if(dead||done)return;
 const left=Math.max(0,training?Math.ceil(30-(now-start)/1000):trip.end-clock());
 if(left!==displayed){
 displayed=left;hp.value=left;time.textContent=left+' s';
 if(!training){const cd=Math.max(0,(trip.hit||0)+3-clock());power.textContent=cd?'Kontra za '+cd+' s':'Kontra gotowa'}
 else power.textContent='Bez nagród';
 box.classList.toggle('rage',left<hp.max*.4)
 }
 if(!left){
 done=true;consume();stage.classList.add('won');time.textContent=training?'Koniec treningu':'Zwycięstwo!';
 feedback.textContent=score+' pkt';feedback.style.color='#fff';pad.hidden=true;finish.hidden=false;
 help.textContent=(peak>=8?'★★★ Mistrz refleksu':peak>=5?'★★ Świetny rytm':peak>=3?'★ Dobry start':'Cel: 3 trafienia z rzędu')+' · Najlepsza seria: '+peak+(training?' · Trening bez XP i fragmentów.':' · XP i fragmenty czekają na odbiór.');
 document.removeEventListener('keydown',onKey);return
 }
 if(document.hidden||$('przygoda').hidden){consume();next=now+400}
 else{
 if(shot){
 const delta=(shot.at-now)/shot.travel;
 if(delta<-.145){if(shot.trap){consume();score+=50;flash('Pułapka ominięta +50',true);update()}else miss('Pudło')}
 else{shot.node.style.left=(20+delta*76)+'%';shot.node.classList.toggle('ready',Math.abs(delta)<=.145)}
 }
 if(!shot&&now>=next&&left>1)spawn(now,left)
 }
 frame=requestAnimationFrame(run)
 }
 endBattle=()=>{dead=true;cancelAnimationFrame(frame);document.removeEventListener('keydown',onKey)};
 document.addEventListener('keydown',onKey);update();run(start);
 if(!$('przygoda').hidden)box.scrollIntoView({block:'nearest',behavior:'instant'})
}
let seq=0;
async function arena(cmd='list',ref=null){
 const area=$('duelList'),n=++seq;area.textContent='Ładowanie…';
 if(!user){area.textContent='Zaloguj się, by walczyć.';return}
 const {data,error}=await sb.rpc('pet_duel',{cmd,ref});
 if(seq!==n)return;
 area.replaceChildren();
 if(error||!data?.length){area.textContent=error?'Nie udało się odświeżyć pojedynków.':'Brak pojedynków. Wyzwij widza na jego profilu.';return}
 for(const r of data){
 const row=el('article','','duel');row.append(el('strong',r.rival));
 if(r.status==='open'){
 if(!r.sent)row.append(btn('Przyjmij',()=>arena('accept',r.id),'primary'));
 row.append(btn(r.sent?'Wycofaj zaproszenie':'Odrzuć',()=>arena('cancel',r.id)))
 }else{
 const [l,h]=r.sent?r.cards:[...r.cards].reverse(),stage=el('div','','bout');
 stage.innerHTML=dressed(idx(l.active),l.pet.xp,l.gear)+'<b>VS</b>'+dressed(idx(h.active),h.pet.xp,h.gear);
 stage.classList.add(r.won?'leftWins':'rightWins');const d=el('details'),result=el('summary',(r.won?'Wygrana':'Przegrana')+' · '+l.power+' vs '+h.power);
 d.append(result,stage,el('p',l.pet.name+' kontra '+h.pet.name));row.append(d);d.open=cmd==='accept'&&ref===r.id
 }area.append(row)
 }
}
$('refreshDuels').onclick=()=>arena();
let timer,offset=0;
async function quest(op,choice=0,target=''){
 if(busy)return;busy=root.inert=true;
 try{
 const {error,data}=await sb.rpc('pet_quest',{op,choice,target});if(error)throw error;
 offset=data.clock-Date.now()/1000;home=data;selected=idx(home.active);render();if(op==='strike')$('adventure').querySelector('.wild')?.classList.add('heavy');
 msg.textContent=data.gain?'+'+data.gain+' XP · '+species[idx(data.target)][1]+' · fragmenty +'+data.gift:op==='strike'?'Trafienie! −2 s':op==='start'?'Wyprawa rozpoczęta.':op==='hatch'?'Nowy pupil w kolekcji!':'Zestaw zapisany.'
 }catch(e){msg.textContent=({power:'Zbyt niska moc.',locked:'Brakuje wymaganych osiągnięć.',wait:'Sprawdź czas wyprawy.'})[e.message]||'Odśwież stronę i sprawdź stan konta.'}
 finally{busy=root.inert=false}
}
function panels(){
 endBattle();
 clearInterval(timer);
 const g=home.game||{},gear=g.gear||{},trip=g.trip,a=$('adventure'),bag=$('bag');
 bag.replaceChildren();a.replaceChildren();
 if(!home.active){bag.textContent='Najpierw wybierz kota, psa lub królika.';const z=el('select');realms.forEach((s,i)=>z.add(new Option(s,i)));a.append(...atlas(z,g,realms),btn('Graj na próbę · 30 s',()=>playBattle(a,null),'primary'),el('p','Trening jest darmowy. Adoptuj pupila, żeby zdobywać XP i fragmenty.'));return}
 slots.forEach((s,k)=>{
 const c=el('article'),n=gear[k];c.append(el('strong',icons[k]+' '+s));
 if(n!=null)c.append(btn('Zdejmij · +'+val(n),()=>quest('remove',k)));
 Object.entries(g.bag||{}).filter(([id])=>slot(+id)===k).sort(([x],[y])=>y-x).forEach(([id,count])=>{
 const b=btn(item(+id)+' ×'+count+(+id===n?' ✓':''),()=>quest('equip',+id));b.prepend(gearIcon(+id,58));b.style.borderColor=inks[tier(+id)];b.disabled=+id===n;c.append(b)
 });bag.append(c)
 });
 const zones=realms;
 a.append(el('p','Wyprawy: '+(g.wins||0)+' · Krainy: '+Object.keys(g.boss||{}).length+'/8 · Dni: '+(g.days||0)+'/100'));
 if(trip){playBattle(a,trip);return}
 const z=el('select'),f=el('select');z.setAttribute('aria-label','Kraina');f.setAttribute('aria-label','Fragmenty');
 zones.forEach((s,k)=>z.add(new Option(s+' · moc '+[0,150,400,800,1500,3000,6000,10000][k],k)));
 for(const i of order.slice(0,30))if(!home.pets[species[i][0]])f.add(new Option(species[i][1]+' · '+bits(i)+'/'+need(i),species[i][0]));
 if(!f.length)f.add(new Option('Trening','cat'));
 a.append(...atlas(z,g,zones),z,f,btn('Rozpocznij walkę',()=>quest('start',+z.value,f.value),'primary'),btn('Trening · 30 s',()=>playBattle(a,null)))
}
async function act(action,pet_name=null){
 if(busy||!user)return;
 busy=true;root.inert=true;msg.textContent='Zapisywanie…';
 const speciesId=species[selected][0];
 try{
  if((await sb.auth.getSession()).data.session?.user.id!==user.id)throw Error('session');
  const {data,error}=await sb.rpc('pet_home',{action,species:speciesId,pet_name});if(error)throw error;
  home={...home,...data};selected=species.findIndex(x=>x[0]===home.active);render();
  msg.textContent=({feed:'Smacznego! +15 XP',play:'Udana zabawa! +15 XP',rename:'Imię zapisane.',switch:'Aktywny pupil zmieniony.',adopt:'Pupil dołączył do kolekcji!'})[action];
  if(['play','feed'].includes(action)){
   const stage=hero.querySelector('.zscene');stage.classList.add(action);stage.append(el('b',action==='play'?'★':'♥','zpop'))
  }
 }catch(e){let text=({bad_name:'Wpisz imię o długości od 2 do 18 znaków.',done:'Ta nagroda została już dziś odebrana.',changed:'Zmieniono aktywnego pupila.'})[e.message]||'Sprawdź stan kolekcji po odświeżeniu.';await init();msg.textContent=text}
 finally{busy=false;root.inert=false}
}
async function init(){
 ready=false;user=null;home={pets:{},total:0};filter='all';selected=0;
 try{
  const {data,error}=await sb.auth.getSession();if(error)throw error;
  user=data.session?.user;
  if(user){const r=await sb.rpc('pet_quest');if(r.error)throw r.error;home=r.data;offset=(home.clock||Date.now()/1000)-Date.now()/1000;selected=Math.max(0,species.findIndex(x=>x[0]===home.active))}
  ready=true;if(location.hash==='#pojedynki')arena();msg.textContent=user?'':'Zaloguj się, by wybrać pupila i zapisać postępy.';
 }catch{msg.textContent='Nie udało się połączyć z kontem.'}
 render()
}
$('zmine').onclick=()=>{filter=filter==='mine'?'all':'mine';if(filter==='mine')selected=species.findIndex(x=>x[0]===home.active);render()};
sb?.auth.onAuthStateChange((event,session)=>{if(ready&&!busy&&session?.user.id!==user?.id)setTimeout(init,0)});
function tabs(){
 if(location.hash==='#skrzynki'){history.replaceState(null,'','#kolekcja')}
 if(location.hash==='#pojedynki')arena();const buttons=[...document.querySelectorAll('#petTabs button')];
 buttons.forEach(b=>{const on=b.dataset.tab===(['#przygoda','#sprzet','#pojedynki'].includes(location.hash)?location.hash.slice(1):'kolekcja');$(b.dataset.tab).hidden=!on;b.setAttribute('aria-pressed',String(on));b.onclick=()=>{location.hash=b.dataset.tab}})
}
window.addEventListener('hashchange',tabs);tabs();init();
})();