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
 homes:[[-16,-3,4],[-5,-7,5],[9,-6,3],[13,-1,4],[-1,8,3],[-35,18,5],[-28,25,3],[-39,-8,4],[40,-26,5],[45,19,3]],
 gate:[58,11],tower:[75,32],nests:[[8,35],[110,27],[76,82]],
 people:{jezioro:[15,33],las:[100,23],ruiny:[105,69],laka:[18,75]},
 work2:{jezioro:[33,21],ruiny:[87,76],las:[83,17],laka:[38,66]}}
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
 const roads=M.roads.map(curve),land=(x,y)=>M.land.some(([a,b,r,s])=>Math.hypot((x-a)/r,(y-b)/s)<.9+(noise(x*.22,y*.22)-.5)*.42);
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
 // domy: ściana z tyłu, wolne miejsce przed drzwiami
 const pad=(x,y,c)=>{for(let b=0;b<=1;b++)for(let a=-1;a<=1;a++)if(!'lprbw'.includes(get(x+a,y+b)))set(x+a,y+b,c)};
 for(const [a,b] of M.npc){for(let i=-1;i<=1;i++)set(CX+a+i,CY+b-1,'H');for(let j=0;j<=1;j++)for(let i=-2;i<=2;i++)if(!'rbwl'.includes(get(CX+a+i,CY+b+j)))set(CX+a+i,CY+b+j,'p')}
 for(const [a,b] of M.homes){for(let i=-1;i<=1;i++)set(CX+a+i,CY+b-1,'H');pad(CX+a,CY+b,'k')}
 const [gx,gy]=M.gate;set(gx,gy-1,'h');for(const i of [-1,1])for(const j of [0,1])if(get(gx+i,gy+j)!=='l')set(gx+i,gy+j,'k');for(let j=0;j<=2;j++)set(gx,gy+j,'l');
 // zarośla: zwarte zagajniki z szumu i pojedyncze drzewa; przy drodze rzadziej
 const thick={las:.5,jezioro:.62,laka:.76,ruiny:.68},lone={las:.17,jezioro:.1,laka:.05,ruiny:.12},close=(x,y,t)=>t.includes(get(x+1,y))||t.includes(get(x-1,y))||t.includes(get(x,y+1))||t.includes(get(x,y-1));
 const plan=[];for(let y=1;y<H-1;y++)for(let x=1;x<N-1;x++){if(get(x,y)!=='g')continue;const z=zone(x,y),near=Math.hypot(x-CX,(y-CY)*1.4)<13,n=noise(x*.3+7,y*.3+3),q=rand();
 if(z==='ruiny'&&!close(x,y,'lpb')&&x%3===0&&y%3===0&&q<.42)plan.push([x,y,'c']);
 else if(n>thick[z]+(near?.2:0)?q<(close(x,y,'lpbkh')?.3:.84):q<lone[z]*(near?.5:1))plan.push([x,y,'#'])}
 for(const [x,y,c] of plan)set(x,y,c);
 for(let i=0;i<cells.length;i++)if(cells[i]==='k')cells[i]='g';
 // brzeg: trzy rzędy gęstego lasu, dalej mgła
 const far=new Int8Array(N*H).fill(9);let edge=[];cells.forEach((c,p)=>{if(!'v'.includes(c)){far[p]=0;edge.push(p)}});
 for(let d=1;d<4;d++){const next=[];for(const p of edge)for(const q of [p-1,p+1,p-N,p+N])if(q>=0&&q<N*H&&far[q]===9){far[q]=d;cells[q]='e';next.push(q)}edge=next}
 const signs=M.roads.slice(1).map(r=>r[0]).filter(([x,y])=>get(x,y)==='l').map(([x,y])=>[x*54+44,y*54+20]);
 return {N,H,CX,CY,cells,zone,signs,gate:M.gate,tower:M.tower,nests:M.nests,people:M.people,jobs:M.work2,homes:M.homes,town:{npc:M.npc,work:M.work,stall:M.stall,mark:M.mark,ring:M.ring,core:M.core,lamps:M.lamps}}}
const made=new Map();
window.ZPM={has:k=>k in MAPS,make:k=>{if(!made.has(k))made.set(k,make(k));return made.get(k)}};
})();
