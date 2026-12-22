// Zawlox Pets: układy map. Każdy świat ma własny kształt, drogi, rzekę, osadę i zagrody.
// Gra (pets-game.js) pyta o układ przez ZPM.make(numer świata); świat bez wpisu zostaje przy starym układzie.
// Oznaczenia pól: v poza mapą, e gęsty las na brzegu, r rzeka, b most, w jezioro, p plac, l droga, H ściana domu, h skała przy grocie, c kolumna, # przeszkoda, g trawa.
(function(){
'use strict';
const MAPS={
 // Zielona polana: Brzozowy Bród leży po obu stronach rzeki, która wypływa z jeziora na północnym zachodzie
 0:{N:120,H:94,seed:4211,town:[58,47],
 land:[[57,47,34,23],[24,26,20,18],[94,23,19,16],[95,67,18,18],[28,68,22,16],[58,17,12,11]],
 zones:[['jezioro',24,24],['las',94,20],['ruiny',95,67],['laka',28,68]],
 lakes:[[24,21,7,6],[18,24,5.5,3.6],[27,25,5,4],[20,20,5,3.4]],
 rivers:[[[29,25],[38,32],[48,38],[52,43],[53,47],[52,53],[55,61],[59,69],[60,75],[62,82],[66,92]]],
 bridges:[[53,47],[60,75]],
 roads:[[[58,47],[53,47],[48,47],[39,50],[30,59],[25,70],[38,77],[51,75],[60,75],[70,75],[80,70],[88,64]],[[48,47],[37,42],[22,37],[10,30],[7,20]],[[58,47],[57,39],[55,32],[58,22],[58,14]],[[55,32],[44,24],[35,13],[22,9]],[[58,47],[67,47],[76,40],[86,30],[92,20],[105,16]],[[62,48],[67,53],[75,57],[88,64],[99,71],[105,78]],[[86,30],[97,37],[98,47],[92,57],[88,64]]],
 plazas:[[1,0,8,3.6],[-10,.5,4,3]],
 npc:[[-10,-2],[2,-3],[9,1]],work:[-13,3,-11,3],stall:[3,4,5,4],mark:[-19,-3],ring:[15,9],core:[1,0,8,3.6],
 lamps:[[-7,-1],[-3,-1],[-3,2],[5,-1],[6,3],[-12,-2]],
 homes:[[-16,-3,4],[-3,-9,5],[9,-6,3],[13,-1,4],[-1,8,3],[-35,18,5],[-28,25,3],[-39,-8,4],[40,-26,5],[45,19,3]],
 gate:[58,11],tower:[75,32],nests:[[8,35],[110,27],[76,82]],
 people:{jezioro:[15,33],las:[100,23],ruiny:[105,69],laka:[18,75]},
 work2:{jezioro:[33,21],ruiny:[87,76],las:[83,17],laka:[38,66]}},
 // Osada Świetlików: droga dookoła wielkiego jeziora
 1:{N:135,H:124,seed:5107,town:[67,84],
 land:[[67,86,32,19],[30,68,19,24],[28,33,19,20],[67,19,26,12],[107,33,17,21],[105,74,20,22],[67,53,29,26],[78,103,19,12]],
 zones:[['jezioro',67,45],['las',27,49],['laka',108,35],['ruiny',106,77]],
 lakes:[[65,50,17,12],[74,46,12,11],[58,55,10,9]],
 rivers:[[[74,57],[78,68],[79,78],[78,86],[80,94],[81,104],[80,121]]],
 bridges:[[78,84],[81,101]],
 roads:[[[67,84],[57,82],[43,75],[30,63],[25,47],[29,30],[43,20],[60,19],[74,19]],[[67,84],[73,84],[78,84],[85,84],[93,82],[106,77],[112,63],[109,47],[107,32],[93,21],[74,19]],[[67,84],[67,92],[72,99],[81,101],[90,101],[101,91],[106,77]],[[25,47],[16,43],[14,37]]],
 plazas:[[0,0,7,4.5],[0,3,5,4]],
 npc:[[-8,-2],[1,-4],[7,4]],work:[-7,5,-5,5],stall:[7,-3,5,-3],mark:[-2,7],ring:[-15,7],core:[0,0,7,4.5],
 lamps:[[-5,-2],[4,-2],[-3,4],[3,5]],
 farms:[[55,88,3],[50,70,4],[98,86,5],[116,70,3],[38,30,4],[79,25,5],[100,40,3],[89,94,4],[18,56,5]],
 gate:[14,34],nests:[[18,75],[119,27],[74,108]],
 people:{jezioro:[67,27],las:[18,61],ruiny:[117,82],laka:[115,42]},
 work2:{jezioro:[45,54],ruiny:[97,70],las:[37,40],laka:[99,27]}},
 // Oaza Bursztynu: gwiazda z sześcioma ramionami i oazą pośrodku
 2:{N:153,H:92,seed:6211,town:[74,48],
 land:[[74,45,31,20],[31,34,23,15],[28,67,20,15],[120,29,23,15],[125,64,20,16],[72,73,16,12],[74,16,14,11]],
 zones:[['jezioro',74,35],['las',120,29],['ruiny',125,64],['laka',28,53]],
 lakes:[[72,36,9,5],[78,35,7,5]],
 rivers:[[[82,36],[90,40],[95,48],[94,57],[95,68],[94,88]]],
 bridges:[[95,51]],
 roads:[[[74,48],[60,48],[46,43],[33,36],[19,30]],[[60,48],[51,55],[37,64],[20,69]],[[74,48],[84,51],[95,51],[106,53],[120,62],[136,68]],[[106,53],[111,42],[120,31],[134,25]],[[74,48],[73,59],[71,72],[73,80]],[[60,48],[56,35],[62,24],[72,19],[74,16]],[[37,64],[55,73],[71,72]]],
 plazas:[[0,0,9,4]],
 npc:[[-9,-2],[7,-3],[10,5]],work:[-9,5,-7,5],stall:[-4,7,-2,7],mark:[6,9],ring:[-11,10],core:[0,0,9,4],
 lamps:[[-5,-2],[3,-2],[-4,3],[5,3]],
 farms:[[39,32,3],[24,60,4],[44,71,5],[113,25,3],[115,69,4],[80,70,5],[51,39,4],[126,34,5]],
 gate:[74,14],nests:[[14,38],[134,29],[17,75]],
 people:{jezioro:[66,29],las:[129,22],ruiny:[131,59],laka:[31,73]},
 work2:{jezioro:[62,39],ruiny:[115,73],las:[106,32],laka:[17,61]}},
 // Port Szronu: osada nad morzem, rzeka płynie przez całą krainę
 3:{N:138,H:123,seed:7331,town:[71,61],
 land:[[59,61,41,24],[35,27,26,19],[80,23,26,15],[32,97,23,17],[76,98,28,15]],
 zones:[['jezioro',88,61],['las',33,25],['ruiny',83,19],['laka',35,97]],
 lakes:[[108,61,27,28],[119,42,15,18],[117,81,17,17]],
 rivers:[[[51,2],[49,18],[47,31],[44,47],[47,61],[44,72],[43,84],[50,96],[56,106],[57,119]]],
 bridges:[[47,61],[48,26],[44,79]],
 roads:[[[71,61],[59,61],[47,61],[34,61],[22,63]],[[34,61],[27,49],[30,37],[38,27],[48,26],[57,26],[69,23],[83,21],[95,17]],[[71,61],[71,51],[75,39],[78,29],[80,21]],[[71,61],[71,71],[73,83],[78,96],[91,101]],[[34,61],[29,77],[31,89],[30,99],[19,105]],[[29,77],[36,80],[44,79],[56,79],[72,78]],[[38,27],[28,23],[23,18]]],
 plazas:[[0,0,9,4],[6,2,5,5]],
 npc:[[-9,-3],[-2,-5],[7,-3]],work:[-8,5,-6,5],stall:[8,5,6,5],mark:[1,8],ring:[-14,10],core:[0,0,9,4],
 lamps:[[-5,-2],[3,-2],[-3,3],[4,6]],
 farms:[[57,57,3],[26,56,4],[66,38,5],[40,94,3],[85,93,4],[36,35,5],[73,88,3],[92,23,4]],
 gate:[23,15],nests:[[22,33],[100,18],[64,103]],
 people:{jezioro:[79,71],las:[35,15],ruiny:[90,27],laka:[38,104]},
 work2:{jezioro:[80,53],ruiny:[71,16],las:[57,17],laka:[21,93]}},
 // Kuźnie Ignis: kręta przełęcz z północy na południe i rzeka lawy
 4:{N:115,H:153,seed:8419,town:[61,76],
 land:[[57,76,32,19],[36,51,23,22],[71,24,28,17],[65,52,23,14],[82,101,23,20],[49,126,32,17]],
 zones:[['jezioro',65,52],['ruiny',73,21],['las',82,101],['laka',44,126]],
 lakes:[[64,50,9,6],[71,53,8,5]],
 rivers:[[[58,53],[53,63],[50,71],[50,79],[46,89],[46,101],[41,113],[38,125],[34,149]]],
 bridges:[[50,76],[38,124]],
 roads:[[[61,76],[50,76],[38,75],[29,63],[28,50],[36,37],[52,27],[68,24],[80,22],[85,19]],[[61,76],[72,80],[81,92],[85,104],[75,116],[59,123],[38,124],[24,127]],[[61,76],[68,68],[80,61],[84,48],[79,36],[68,24]]],
 plazas:[[0,0,8,4],[1,4,5,4],[-17,0,4,3]],
 npc:[[-17,-2],[-1,-4],[9,1]],work:[-6,6,-4,6],stall:[7,7,5,7],mark:[-10,9],ring:[16,14],core:[0,0,8,4],
 lamps:[[-4,-2],[4,-2],[-3,3],[-14,2]],
 farms:[[37,57,3],[45,36,4],[91,94,5],[75,106,3],[63,117,4],[30,121,5],[75,44,3],[59,21,4]],
 gate:[85,16],nests:[[18,55],[95,104],[59,132]],
 people:{jezioro:[74,59],ruiny:[75,13],las:[95,95],laka:[49,134]},
 work2:{jezioro:[54,45],ruiny:[56,18],las:[70,98],laka:[25,134]}},
 // Bastion Kruków: warownia w murach pośrodku ukośnej krainy
 5:{N:146,H:115,seed:9533,town:[73,56],
 land:[[73,56,30,20],[107,34,23,17],[125,18,16,12],[39,78,24,17],[22,95,16,13],[46,31,20,16],[102,81,20,14],[74,80,12,11]],
 zones:[['jezioro',102,81],['ruiny',107,31],['las',39,78],['laka',46,31]],
 lakes:[[102,85,10,5],[108,83,7,5]],
 rivers:[[[63,4],[61,18],[61,30],[58,43],[57,54],[57,64],[60,75],[60,89],[62,111]]],
 bridges:[[57,56],[61,27]],
 roads:[[[73,56],[63,56],[57,56],[49,58],[41,69],[34,83],[21,95]],[[73,56],[83,51],[97,41],[109,31],[120,22],[126,17]],[[73,56],[73,46],[71,34],[66,28],[61,27],[53,27],[37,31]],[[37,31],[30,45],[35,58],[46,63]],[[73,56],[79,66],[90,72],[104,72],[115,78]],[[104,72],[110,58],[108,45],[109,31]],[[73,56],[73,66],[73,77]]],
 walls:[[[52,37],[75,37],[75,59],[52,59]]],
 plazas:[[0,0,9,5],[0,4,7,4]],
 npc:[[-7,-3],[4,-5],[10,3]],work:[-7,6,-5,6],stall:[-3,-7,-1,-7],mark:[4,9],ring:[1,22],core:[0,0,9,5],
 lamps:[[-4,-3],[1,-3],[-3,4],[4,4]],
 farms:[[53,34,3],[39,27,4],[97,47,5],[116,29,3],[32,74,4],[46,85,5],[92,67,3],[80,82,4]],
 gate:[126,13],nests:[[19,97],[123,33],[86,87]],
 people:{jezioro:[98,74],ruiny:[102,24],las:[28,76],laka:[39,22]},
 work2:{jezioro:[92,80],ruiny:[116,40],las:[49,78],laka:[56,39]}},
 // Stacja Lyra: okrągłe wyspy połączone wąskimi przejściami
 6:{N:131,H:108,seed:1657,wave:.14,town:[65,53],
 land:[[65,53,24,19],[26,26,18,15],[65,17,15,12],[104,26,18,15],[108,70,16,16],[71,92,20,12],[25,78,19,16]],
 zones:[['jezioro',25,78],['las',26,26],['ruiny',104,26],['laka',71,92],['laka',108,70],['ruiny',65,49]],
 lakes:[[22,79,7,5],[28,81,5,4]],
 rivers:[],bridges:[],
 roads:[[[65,53],[51,45],[36,33],[26,26],[17,22]],[[65,53],[65,37],[65,22],[65,17]],[[65,53],[81,44],[94,33],[104,26],[114,23]],[[65,53],[81,57],[96,64],[108,70]],[[65,53],[67,68],[71,81],[71,92]],[[65,53],[51,59],[37,66],[26,70]],[[26,26],[16,41],[16,57],[26,70]],[[104,26],[115,41],[116,55],[108,70]],[[108,70],[100,84],[88,92],[71,92]]],
 plazas:[[0,0,8,6]],
 npc:[[-5,-6],[7,-6],[12,6]],work:[-6,8,-4,8],stall:[7,9,5,9],mark:[-13,0],ring:[-11,11],core:[0,0,8,6],
 lamps:[[-5,-2],[5,-1],[-4,4],[4,5]],
 farms:[[32,20,3],[19,32,4],[98,20,5],[111,32,3],[102,74,4],[63,88,5],[79,96,3],[32,72,4],[57,22,5]],
 gate:[65,15],nests:[[32,16],[117,78],[84,86]],
 people:{jezioro:[32,86],las:[15,30],ruiny:[111,18],laka:[61,95]},
 work2:{jezioro:[33,78],ruiny:[96,22],las:[34,26],laka:[77,88]}},
 // Sady Avo: kraina w kształcie awokado, jezioro jest pestką, a drzewa rosną w rzędach
 7:{N:100,H:114,seed:2753,wave:.16,orchard:true,town:[50,46],
 land:[[50,76,40,31],[50,38,27,24],[50,16,16,12]],
 zones:[['jezioro',50,80],['las',22,70],['laka',78,70],['ruiny',50,20]],
 lakes:[[50,80,11,9]],
 rivers:[[[52,88],[54,95],[53,103],[55,112]]],bridges:[[54,97]],
 roads:[[[50,46],[38,50],[26,60],[20,74],[27,88],[40,96],[54,97]],[[54,97],[68,95],[78,86],[81,72],[73,59],[61,51],[50,46]],
 [[50,46],[50,34],[50,24],[50,16]],[[50,46],[50,56],[50,67]],[[50,34],[40,29],[32,30]],[[50,34],[62,30],[69,35]]],
 plazas:[[0,0,9,4.5],[0,3,6,5]],
 npc:[[-8,-2],[4,-4],[12,-1]],work:[-8,7,-6,7],stall:[6,8,4,8],mark:[-6,-9],ring:[14,16],core:[0,0,9,4.5],
 lamps:[[-4,-2],[1,-3],[-3,4],[4,4]],
 farms:[[30,64,3],[14,72,4],[34,88,5],[74,78,3],[72,64,4],[62,90,5],[36,26,3],[64,26,4],[42,60,5]],
 gate:[50,13],nests:[[17,86],[88,72],[62,18]],
 people:{jezioro:[36,82],ruiny:[42,17],las:[18,60],laka:[84,82]},
 work2:{jezioro:[63,74],ruiny:[58,20],las:[30,72],laka:[72,72]}}
};
const LEN=2654435761,rng=s=>{s=(s*LEN+974711)>>>0;return()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296)};
// krzywa przez punkty (Catmull-Rom), co ułamek pola
function curve(pts){const out=[];for(let i=0;i<pts.length-1;i++){const a=pts[i-1]||pts[i],b=pts[i],c=pts[i+1],d=pts[i+2]||c,n=Math.ceil(Math.hypot(c[0]-b[0],c[1]-b[1])*4);
 for(let j=0;j<n;j++){const t=j/n,q=o=>.5*(2*b[o]+(c[o]-a[o])*t+(2*a[o]-5*b[o]+4*c[o]-d[o])*t*t+(3*b[o]-a[o]-3*c[o]+d[o])*t*t*t);out.push([q(0),q(1)])}}
 out.push(pts.at(-1));return out}
function make(k){const M=MAPS[k];if(!M)return null;
 const {N,H}=M,[CX,CY]=M.town,cells=new Array(N*H).fill('v'),id=(x,y)=>y*N+x,ok=(x,y)=>x>0&&y>0&&x<N-1&&y<H-1,rand=rng(M.seed),get=(x,y)=>x<0||y<0||x>=N||y>=H?'v':cells[id(x,y)];
 const grid=Float32Array.from({length:64*64},rng(M.seed+5)),noise=(x,y)=>{const a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b,g=(i,j)=>grid[(j&63)*64+(i&63)],s=t=>t*t*(3-2*t),p=g(a,b)+(g(a+1,b)-g(a,b))*s(u),q=g(a,b+1)+(g(a+1,b+1)-g(a,b+1))*s(u);return p+(q-p)*s(v)};
 // ląd: kilka zachodzących na siebie płatów o postrzępionym brzegu oraz pas wzdłuż każdej drogi
 const roads=M.roads.map(curve),land=(x,y)=>M.land.some(([a,b,r,s])=>Math.hypot((x-a)/r,(y-b)/s)<.9+(noise(x*.22,y*.22)-.5)*(M.wave||.42));
 for(let y=2;y<H-2;y++)for(let x=2;x<N-2;x++)if(land(x,y))cells[id(x,y)]='g';
 for(const r of roads)for(const [x,y] of r)for(let b=-3;b<=3;b++)for(let a=-3;a<=3;a++)if(a*a+b*b<11&&Math.round(x)+a>1&&Math.round(y)+b>1&&Math.round(x)+a<N-2&&Math.round(y)+b<H-2)cells[id(Math.round(x)+a,Math.round(y)+b)]='g';
 const zone=(x,y)=>{let best='',d=1e9;for(const [t,a,b] of M.zones){const q=Math.hypot(x-a,y-b)+(noise(x*.15+30,y*.15)-.5)*9;if(q<d){d=q;best=t}}return best};
 const set=(x,y,c)=>{if(ok(x,y))cells[id(x,y)]=c};
 // drogi: kolejne pola zawsze stykają się bokami
 for(const r of roads){let px=null,py=0;for(const [u,v] of r){const x=Math.round(u),y=Math.round(v);if(px!==null&&x!==px&&y!==py)set(x,py,'l');set(x,y,'l');px=x;py=y}}
 for(let y=0;y<H;y++)for(let x=0;x<N;x++)if(get(x,y)!=='v'&&M.plazas.some(([a,b,r,s])=>((x-CX-a)/r)**2+((y-CY-b)/s)**2<=1))set(x,y,'p');
 // woda: jeziora, potem rzeki, na końcu mosty w poprzek rzeki
 for(let y=1;y<H-1;y++)for(let x=1;x<N-1;x++)if(M.lakes.some(([a,b,r,s])=>Math.hypot((x-a)/r,(y-b)/s)<=1+(noise(x*.35,y*.35+9)-.5)*.35))cells[id(x,y)]='w';
 for(const r of M.rivers)for(const [x,y] of curve(r))for(const [a,b] of [[0,0],[1,0],[0,1]])if(ok(Math.floor(x)+a,Math.floor(y)+b)&&get(Math.floor(x)+a,Math.floor(y)+b)!=='w')cells[id(Math.floor(x)+a,Math.floor(y)+b)]='r';
 for(const [x,y] of M.bridges){let a=x,b=x;while(a>x-3&&get(a,y)!=='r')a--;if(get(a,y)!=='r'){a=x;while(a<x+3&&get(a,y)!=='r')a++}b=a;while(get(a-1,y)==='r')a--;while(get(b+1,y)==='r')b++;for(let i=a;i<=b;i++)set(i,y,'b');for(const i of [a-2,a-1,b+1,b+2])if(get(i,y)!=='p')set(i,y,'l')}
 // mury: kolumny co dwa pola, z przerwami na drogi
 for(const r of M.walls||[]){let n=0,last=-1;for(let i=0;i<r.length-1;i++){const [a,b]=r[i],[c,d]=r[i+1],l=Math.max(Math.abs(c-a),Math.abs(d-b));for(let j=0;j<=l;j++){const x=Math.round(a+(c-a)*j/l),y=Math.round(b+(d-b)*j/l);if(id(x,y)===last)continue;last=id(x,y);if(n++%2===0&&get(x,y)==='g'&&!'l'.includes(get(x+1,y))&&get(x-1,y)!=='l')set(x,y,'c')}}}
 const homes=[...(M.homes||[]),...(M.farms||[]).map(([x,y,v])=>[x-CX,y-CY,v])];
 // domy: ściana z tyłu, wolne miejsce przed drzwiami
 const pad=(x,y,c)=>{for(let b=0;b<=1;b++)for(let a=-1;a<=1;a++)if(!'lprbw'.includes(get(x+a,y+b)))set(x+a,y+b,c)};
 for(const [a,b] of M.npc){for(let i=-1;i<=1;i++)set(CX+a+i,CY+b-1,'H');for(let j=0;j<=1;j++)for(let i=-2;i<=2;i++)if(!'rbwl'.includes(get(CX+a+i,CY+b+j)))set(CX+a+i,CY+b+j,'p')}
 for(const [a,b] of homes){for(let i=-1;i<=1;i++)set(CX+a+i,CY+b-1,'H');pad(CX+a,CY+b,'k')}
 const [gx,gy]=M.gate;set(gx,gy-1,'h');for(const i of [-1,1])for(const j of [0,1])if(get(gx+i,gy+j)!=='l')set(gx+i,gy+j,'k');for(let j=0;j<=2;j++)set(gx,gy+j,'l');
 // ścieżki: do kręgu rajdu, warsztatu, straganu i każdej zagrody prowadzi droga
 const path=(x,y)=>{const from=new Map([[id(x,y),-1]]);let hit=-1;for(const [p] of from){if(p!==id(x,y)&&'lpb'.includes(cells[p])){hit=p;break}for(const q of [p-1,p+1,p-N,p+N])if(!from.has(q)&&'glpbk'.includes(cells[q]))from.set(q,p)}for(;hit>=0;hit=from.get(hit))if('gk'.includes(cells[hit]))cells[hit]='l'};
 for(const [a,b] of [M.ring,[M.work[2],M.work[3]],[M.stall[2],M.stall[3]],...homes])if(get(CX+a,CY+b)!=='p')path(CX+a,CY+b);
 // zarośla: zwarte zagajniki z szumu i pojedyncze drzewa; przy drodze rzadziej
 const thick={las:.5,jezioro:.62,laka:.76,ruiny:.68},lone={las:.17,jezioro:.1,laka:.05,ruiny:.12},close=(x,y,t)=>t.includes(get(x+1,y))||t.includes(get(x-1,y))||t.includes(get(x,y+1))||t.includes(get(x,y-1));
 const plan=[];for(let y=1;y<H-1;y++)for(let x=1;x<N-1;x++){if(get(x,y)!=='g')continue;const z=zone(x,y),near=Math.hypot(x-CX,(y-CY)*1.4)<13,n=noise(x*.3+7,y*.3+3),q=rand();
 if(M.orchard&&z!=='ruiny'){if(!close(x,y,'lpbkhrw')?x%3===0&&y%3===0&&n<.66&&q<.93:n>.7&&q<.2)plan.push([x,y,'#']);continue}
 if(z==='ruiny'&&!close(x,y,'lpb')&&x%3===0&&y%3===0&&q<.42)plan.push([x,y,'c']);
 else if(n>thick[z]+(near?.2:0)?q<(close(x,y,'lpbkh')?.3:.84):q<lone[z]*(near?.5:1))plan.push([x,y,'#'])}
 for(const [x,y,c] of plan)set(x,y,c);
 for(let i=0;i<cells.length;i++)if(cells[i]==='k')cells[i]='g';
 // brzeg: trzy rzędy gęstego lasu, dalej mgła; morze przechodzi w mgłę bez lasu
 const far=new Int8Array(N*H).fill(9);let edge=[];cells.forEach((c,p)=>{if(c!=='v'){far[p]=0;if(c!=='w')edge.push(p)}});
 for(let d=1;d<4;d++){const next=[];for(const p of edge)for(const q of [p-1,p+1,p-N,p+N])if(q>=0&&q<N*H&&far[q]===9){far[q]=d;cells[q]='e';next.push(q)}edge=next}
 const signs=M.roads.slice(1).map(r=>r[0]).filter(([x,y])=>get(x,y)==='l').map(([x,y])=>[x*54+44,y*54+20]);
 return {N,H,CX,CY,cells,zone,signs,gate:M.gate,tower:M.tower,nests:M.nests,people:M.people,jobs:M.work2,homes,town:{npc:M.npc,work:M.work,stall:M.stall,mark:M.mark,ring:M.ring,core:M.core,lamps:M.lamps}}}
const made=new Map();
window.ZPM={has:k=>k in MAPS,make:k=>{if(!made.has(k))made.set(k,make(k));return made.get(k)}};
})();
