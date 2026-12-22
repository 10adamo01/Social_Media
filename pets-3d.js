// Zawlox Pets: malowana mapa w stylu 2,5D. Gra podaje układ pól, a ten plik rysuje teren i bryły.
// Bez tego pliku pets-game.js rysuje mapę po staremu.
(function zp3(){
'use strict';
const WORK=typeof document==='undefined';
const S=54,TAU=Math.PI*2;
const rng=s=>{s=(s*2654435761+974711)>>>0;return()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296)};
const mk=(w,h)=>{if(WORK)return new OffscreenCanvas(Math.ceil(w),Math.ceil(h));const c=document.createElement('canvas');c.width=Math.ceil(w);c.height=Math.ceil(h);return c};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>{const p=hex(a),q=hex(b);return '#'+p.map((v,i)=>Math.max(0,Math.min(255,Math.round(v+(q[i]-v)*t))).toString(16).padStart(2,'0')).join('')};
const ease=(a,b,x)=>{x=(x-a)/(b-a);x=x<0?0:x>1?1:x;return x*x*(3-2*x)};

// ---- szum: kafel 256×256 bez widocznych krawędzi ----
function noise(seed,first,oct){const n=256,out=new Float32Array(n*n);let amp=1,sum=0;
 for(let o=0,g=first;o<oct;o++,g*=2,amp*=.5){const r=rng(seed+o*71),v=Float32Array.from({length:g*g},r),st=n/g;sum+=amp;
  for(let y=0;y<n;y++){const b=Math.floor(y/st),v0=y/st-b,fy=v0*v0*(3-2*v0),b1=(b+1)%g;
   for(let x=0;x<n;x++){const a=Math.floor(x/st),u0=x/st-a,fx=u0*u0*(3-2*u0),a1=(a+1)%g,p=v[b*g+a],q=v[b*g+a1],r2=v[b1*g+a],s=v[b1*g+a1];out[y*n+x]+=amp*(p+(q-p)*fx+(r2-p+(p-q-r2+s)*fx)*fy)}}}
 let lo=9,hi=-9;for(const v of out){if(v<lo)lo=v;if(v>hi)hi=v}for(let i=0;i<out.length;i++)out[i]=(out[i]-lo)/(hi-lo);return out}
const at=(t,x,y)=>{const a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b,i=a&255,j=b&255,i1=(a+1)&255,j1=(b+1)&255,p=t[j*256+i],q=t[j*256+i1],r=t[j1*256+i],s=t[j1*256+i1];return p+(q-p)*u+(r-p+(p-q-r+s)*u)*v};

// ---- malowanie brył ----
const INK='#1b2a33';
function poly(c,pts,fill,line=INK,w=3){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(line){c.strokeStyle=line;c.lineWidth=w;c.lineJoin='round';c.stroke()}}
const lin=(c,x0,y0,x1,y1,...s)=>{const g=c.createLinearGradient(x0,y0,x1,y1);s.forEach((v,i)=>g.addColorStop(i/(s.length-1),v));return g};
const rad=(c,x,y,r,...s)=>{const g=c.createRadialGradient(x,y,0,x,y,r);s.forEach((v,i)=>g.addColorStop(i/(s.length-1),v));return g};
const oval=(c,x,y,rx,ry,f,r=0)=>{c.beginPath();c.ellipse(x,y,rx,ry,r,0,TAU);c.fillStyle=f;c.fill()};

function crown(c,r,cx,cy,rx,ry,n,pal,size){
 const bl=[];for(let i=0;i<n;i++){const a=i/n*TAU*2.4+r()*.8,d=Math.sqrt((i+.5)/n);bl.push([cx+Math.cos(a)*rx*d,cy+Math.sin(a)*ry*d,size*(1.12-.38*d)*(.85+r()*.3)])}
 for(const [x,y,s] of bl)oval(c,x,y,s+3,s+3,pal.line);
 for(const [x,y,s] of bl)oval(c,x,y,s,s,pal.dark);
 bl.sort((a,b)=>b[1]-a[1]);
 for(const [x,y,s] of bl){const up=Math.max(0,Math.min(1,.5-(y-cy)/ry*.42-(x-cx)/rx*.2)),top=mix(pal.dark,pal.light,.25+up*.75),mid=mix(pal.dark,pal.mid,.3+up*.7);
  const g=c.createRadialGradient(x-s*.35,y-s*.42,s*.1,x,y,s);g.addColorStop(0,top);g.addColorStop(.55,mid);g.addColorStop(1,mid+'00');oval(c,x,y,s,s,g)}
 // liście: drobne pociągnięcia, jaśniejsze od strony słońca
 for(let i=0;i<n*13;i++){const b=bl[Math.floor(r()*n)],a=r()*TAU,d=Math.sqrt(r())*b[2]*.9,x=b[0]+Math.cos(a)*d,y=b[1]+Math.sin(a)*d,up=.5-(y-cy)/ry*.4-(x-cx)/rx*.22,l=r();
  c.globalAlpha=.55;oval(c,x,y,3.4+r()*2.4,1.7+r()*.9,l<up*.75?mix(pal.mid,pal.light,.4+r()*.6):mix(pal.line,pal.dark,.35+r()*.5),r()*2.6-1.3)}c.globalAlpha=1}
function trunk(c,w,h,a,b){c.beginPath();c.moveTo(-w*1.25,1);c.quadraticCurveTo(-w*.55,-h*.12,-w*.5,-h);c.lineTo(w*.5,-h);c.quadraticCurveTo(w*.55,-h*.12,w*1.35,1);c.quadraticCurveTo(w*.5,-3,0,4);c.quadraticCurveTo(-w*.6,-3,-w*1.25,1);c.fillStyle=lin(c,-w*.6,0,w*.7,0,a,a,b);c.fill();c.strokeStyle=INK;c.lineWidth=3;c.lineJoin='round';c.stroke()}
// ---- krainy: barwy i roślinność; 0–7 to światy, 8–15 ich groty ----
const L4=(line,dark,mid,light)=>({line,dark,mid,light}),spl=t=>t.split(' ').map(h=>'#'+h);
const land=(o)=>({...LAND0,...o});
const LAND0={oak:L4(...spl('173b2f 256b3d 3f9a45 a4d85c')),lime:L4(...spl('1c4530 34813f 62b149 c9ea6c')),pine:L4(...spl('12332f 1d5a48 2f8058 79bf72')),bark:spl('8c5b3c 56372a'),
 g:spl('4f9a48 86c457 bfe070 2f7648'),r:spl('d9ae70 f4d99c'),town:'#cdbd9c',cob:spl('b9ab93 efe3c8 7e6c5a'),peb:spl('8f6a44 fff0c8 c39a68'),w:spl('63d2d8 2b93bd 1c6699'),bank:spl('7d5a3d 4b3a35'),sand:'#ecd593',foam:'#f0fffa',rip:'#e1faff',
 tuft:spl('2f7a3f c8e87a 3f8a42'),grass:1,petals:spl('ff86ab ffe066 8fcbff ffffff c99bff'),bloom:1,fungi:'#d94a3c',lily:1,reed:1,
 rock:spl('b9c1c6 8b949f 515a6b dfe5e3 a6afb8'),moss:spl('6fae4a 8ecb5b 4d8b42'),ore:spl('d2fff0 5edcae 2b8d85'),roofs:[spl('e2714d a83b34'),spl('46a79b 23636b'),spl('a479c9 5d4387')],
 trees:[['oak',4,.5],['birch',1,.68],['pine',2,1]],under:[['bush',.05]],glow:'#ffd873'};
const TH=[LAND0,
 land({oak:L4(...spl('0f2f38 1d5a5c 2f8d80 7fe0b4')),lime:L4(...spl('123546 236a78 3aa39a a4f3cf')),pine:L4(...spl('0e2836 184a57 277068 67bfa0')),bark:spl('6d5a66 3b3346'),g:spl('2b6a5f 3f9379 7fd0a0 1d4a50'),r:spl('8f8378 c4b49a'),town:'#a99c8f',cob:spl('968b86 cfc4b4 564c55'),peb:spl('4f4950 dccfb8 8f8378'),w:spl('5fe3df 247fa6 173f73'),bank:spl('564b55 2f2b3d'),sand:'#a9b89a',
  tuft:spl('1c5450 8fe6bb 2c7467'),petals:spl('8ff7e6 c6a4ff 7fd0ff e9fff6 ff9fe0'),fungi:'#59d6d0',rock:spl('93a5b2 66788c 384458 c3d6d8 8496a8'),moss:spl('3f9a86 6fd0a8 2c6f69'),ore:spl('e2fffb 74eef0 2c8fa8'),roofs:[spl('4fa3a8 235a70'),spl('8f7fd0 4a4290'),spl('d28a5c 83463c')],
  trees:[['shroom',3,.42],['oak',4,.72],['pine',2,1]],under:[['bush',.03],['shroom',.05,.42]],spark:['#c8fff0',.16],glow:'#8ffff0'}),
 land({oak:L4(...spl('4a5a26 6f8a35 97ad48 d6e07a')),lime:L4(...spl('4a5a26 7d9438 a7bb50 e2e888')),bark:spl('b98a57 7a5536'),g:spl('dba65c efc77f fbe2a4 cf9a56'),r:spl('c98f52 eec58a'),town:'#e6c797',cob:spl('d0a873 f6dfb0 9a7048'),peb:spl('a87343 fff0c8 cf9a5c'),w:spl('6fe6d6 24a5b4 136c94'),bank:spl('b07b48 7d5336'),sand:'#a9bf62',
  tuft:spl('93924a e6d687 8f8e42'),grass:.3,petals:spl('ff7f6a ffd34d ffffff ff9fc4 ffb35c'),bloom:.45,fungi:null,rock:spl('ecc08a c78d58 875738 ffe0b0 dba970'),moss:spl('b9a452 d4c266 94853f'),ore:spl('fff3c4 ffcc57 b87a22'),roofs:[spl('e08a45 a34f2e'),spl('3fa6a8 1f6274'),spl('d9576a 8c2f4b')],
  trees:[['palm',2,.62],['cactus',2,1]],edge:[['rock',3,.55],['palm',2,.8],['cactus',2,1]],under:[['cactus',.035,.55],['bush',.02]]}),
 land({oak:L4(...spl('4b6e8c 7fa6c0 b5d3e2 ffffff')),lime:L4(...spl('5a7f9c 93b8ce c9e2ec ffffff')),pine:L4(...spl('1b3d50 2b6071 45858c 9fcfd0')),snow:1,bark:spl('7c6a66 4a4048'),g:spl('c3dbe8 e4f1f6 ffffff a7c8dc'),r:spl('a9b6c6 d5dfe8'),town:'#c0cad6',cob:spl('a3afbf e3ebf1 6b788c'),peb:spl('76869c ffffff a9b6c6'),w:spl('a9ecf5 4f9fcb 2b6399'),bank:spl('8fb4cc 5b86a8'),sand:'#eef8fb',
  tuft:spl('86aec6 ffffff 9dbfd2'),grass:.35,petals:spl('bfe6ff ffffff a9c8ff d9c9ff ffd9ec'),bloom:.3,fungi:null,lily:0,reed:0,floe:1,rock:spl('c5d6e2 8ea5ba 53677f ffffff b0c4d4'),moss:spl('ffffff eef7fb d5e8f1'),ore:spl('ffffff 9fe8ff 4590c4'),roofs:[spl('5b86bd 2f4a82'),spl('d8685c 8a3140'),spl('5fae9e 2c6468')],
  trees:[['pine',2,.72],['birch',1,.86],['oak',4,1]],under:[['bush',.03]],spark:['#ffffff',.3]}),
 land({oak:L4(...spl('4a1f1e 8a3426 cf5a2c ffb04a')),lime:L4(...spl('4a1f1e 9c4526 df7a34 ffd06a')),bark:spl('5a4048 2a1e2a'),g:spl('55403f 755350 94685a 3c2c34'),r:spl('93705c c49a78'),town:'#8f7a72',cob:spl('7c6a68 b7a096 3a2b32'),peb:spl('3a2a30 d4a987 7d5c50'),w:spl('ffe26a ff8a2a c93a1c'),bank:spl('4c2e30 241822'),sand:'#5e3a33',foam:'#fff6b0',rip:'#fff0a0',
  tuft:spl('33232a c07a4a 4a3336'),grass:.3,petals:spl('ff7a3c ffcf5a ff5a4a ffb27a ffe7a0'),bloom:.3,fungi:null,lily:0,reed:0,rock:spl('83747c 55495a 2b2333 a8979a 6b5c6a'),moss:spl('b0522e e07a38 6f3430'),ore:spl('fff0b0 ff8a3c a8321e'),roofs:[spl('b8434a 6a2234'),spl('8c6a5c 4a3438'),spl('d98a3c 8a4426')],
  trees:[['dead',3,.6],['oak',4,.85],['rock',3,1]],edge:[['rock',3,.6],['dead',3,1]],under:[['crystal',.03,.42]],crack:.24,spark:['#ffb04a',.14],glow:'#ff9a4a'}),
 land({oak:L4(...spl('2a2438 4b4060 6f6088 a898bc')),lime:L4(...spl('2f2a3a 5c5468 85808c bdb8b4')),pine:L4(...spl('1b2134 2c3650 44526c 8091a4')),bark:spl('6a5c6c 352c42'),g:spl('4f5a6b 6f7d84 9dab9f 3a4258'),r:spl('80788a b3a9b0'),town:'#958d9c',cob:spl('837b8c bdb4bd 453e54'),peb:spl('484058 cfc4c8 857c8c'),w:spl('7fb8cf 456a98 2b3e6c'),bank:spl('544c62 2f2a40'),sand:'#8b8d92',
  tuft:spl('38415a a9b6a6 4c586a'),grass:.8,petals:spl('b98fe0 e6e0ff d06a8c 8fa8e0 ffffff'),bloom:.5,fungi:'#8a5fb8',rock:spl('9c9caa 6f6f84 3e3c54 c4c4cc 8888a0'),moss:spl('5f7568 83987c 47584f'),ore:spl('f1e2ff c08cff 6a3fae'),roofs:[spl('6f5a94 3b2c5c'),spl('a04a5a 5a2438'),spl('5a7094 2c3c60')],
  trees:[['dead',3,.4],['pine',2,.78],['oak',4,1]],under:[['bush',.03]],glow:'#ffcf7a'}),
 land({oak:L4(...spl('251c58 4a38a0 7f5fd8 d0b0ff')),lime:L4(...spl('1c2c62 2f5cae 4f9ae0 aef0ff')),bark:spl('8a8fc0 454878'),g:spl('3a3578 54489c 8068c8 282560'),r:spl('7f7cb4 b4b0dc'),town:'#8f90c0',cob:spl('7d80b2 bcc0e6 3b3a70'),peb:spl('3c3a74 d8d4ff 7d7ab4'),w:spl('9f8cff 5a3fc8 2a2080'),bank:spl('443c86 241f56'),sand:'#6f64b4',foam:'#eadcff',rip:'#e0d0ff',
  tuft:spl('2d2968 a996f0 443c88'),grass:.45,petals:spl('7ff0ff ff9ff0 ffffff b0a0ff ffe88a'),bloom:.6,fungi:'#58d8ff',lily:0,reed:0,rock:spl('9a94cc 6660a4 342f68 c8c4f0 847eba'),moss:spl('6a58c8 8fb0ff 4a3fa0'),ore:spl('f0f6ff 84a4ff 4048c8'),roofs:[spl('4f78d0 283c88'),spl('c05ab8 6a2a7c'),spl('3fb0b8 1f5c80')],
  trees:[['crystal',3,.4],['shroom',3,.8],['rock',3,1]],under:[['crystal',.05,.45]],spark:['#ffffff',.5],glow:'#a8c8ff'}),
 land({oak:L4(...spl('34491c 5f8428 90b434 e2e85c')),lime:L4(...spl('5a4a18 a3842a d8b83c fff08a')),pine:L4(...spl('284420 45702c 6c9a38 b8d060')),g:spl('74a646 a5cc50 e4ec7c 548a3e'),r:spl('dcb468 f8e0a0'),town:'#dcc79a',tuft:spl('4f8a34 f0f490 659a3c'),fungi:'#e8903c',petals:spl('ff86ab ffb347 ffffff ffe066 ff7a5c'),bloom:1.3,ore:spl('fbffd0 dcfb44 8aa822'),roofs:[spl('8abf4c 47752f'),spl('f0a23c a85a28'),spl('e0657a 94304c')],
  trees:[['fruit',4,.62],['oak',4,.82],['birch',1,1]],under:[['bush',.06]]})];
for(let k=0;k<8;k++){const a=TH[k],[hi,mid,lo]=a.ore,m=(h,t)=>mix(h,mid,t),q=(h,t)=>mix(h,a.g[0],t);TH.push(land({oak:a.oak,lime:a.lime,pine:a.pine,ore:a.ore,cave:1,
 g:[m('#2a3044',.05),m('#424a60',.08),m('#626a80',.16),m('#1d2234',.03)],r:[q('#5d6072',.12),q('#8f90a0',.12)],town:'#6d7080',cob:spl('6d7080 9a9cab 343848'),peb:['#23283a','#a7a9b8','#6a6e80'],
 w:a.w,foam:a.foam,rip:a.rip,bank:[m('#3a4054',.05),'#1c2032'],sand:m('#4a5066',.1),grass:.12,tuft:[m('#2a3a44',.2),m('#6a8a90',.45),m('#34444e',.25)],petals:a.petals,bloom:0,fungi:k===4?null:mid,lily:0,reed:0,
 rock:[m('#8a90a6',.12),m('#5c627a',.08),m('#2c3046',.05),m('#b4bace',.18),m('#747a92',.1)],moss:[m('#4c566a',.35),m('#6c7890',.5),m('#363e54',.25)],crack:k===4?.3:0,spark:[hi,.18],glow:mid,
 trees:[['rock',3,1]],edge:[],under:[['crystal',.05,.45],['stal',.12,.8],...(k===1||k===7?[['shroom',.06,.45]]:[])]}))}
let Z=TH[0];
const ART={
 oak(c,r,v){trunk(c,10,46,...Z.bark);const p=v===3?Z.lime:Z.oak;crown(c,r,0,-76,38+v*3,31+v*2,19+v*2,p,21)},
 birch(c,r){trunk(c,6,62,'#f2efe2','#a9aaa3');c.fillStyle='#3a3f42';for(let i=0;i<7;i++)c.fillRect(-4+r()*4,-12-i*7,4+r()*3,1.8);crown(c,r,0,-88,27,36,17,Z.lime,17)},
 pine(c,r,v){trunk(c,8,24,'#7d5238','#4a3028');const T=5;for(let i=0;i<T;i++){const y=-20-i*21,w=46-i*8.2+v*2,h=40-i*2.5,n=7;
   const edge=[];for(let j=0;j<=n;j++){const t=j/n*2-1;edge.push([t*w,y+7*(1-t*t)+(j%2?5:-3)+r()*2])}
   const path=()=>{c.beginPath();c.moveTo(0,y-h);c.quadraticCurveTo(-w*.35,y-h*.5,edge[0][0],edge[0][1]);for(let j=1;j<=n;j++){const [x,yy]=edge[j],q=edge[j-1];c.quadraticCurveTo((x+q[0])/2,Math.max(yy,q[1])+4,x,yy)}c.quadraticCurveTo(w*.35,y-h*.5,0,y-h);c.closePath()};
   path();c.strokeStyle=Z.pine.line;c.lineWidth=6;c.lineJoin='round';c.stroke();c.fillStyle=lin(c,-w,y-h,w*.8,y,mix(Z.pine.mid,Z.pine.light,.35+i*.11),Z.pine.mid,Z.pine.dark);c.fill();
   c.save();path();c.clip();for(let j=0;j<34;j++){const x=(r()*2-1)*w,yy=y-r()*h*.9;c.strokeStyle=(x<w*.15?Z.pine.light:Z.pine.line)+'66';c.lineWidth=2;c.beginPath();c.moveTo(x,yy);c.lineTo(x*1.08,yy+7);c.stroke()}oval(c,0,y+10,w,9,Z.pine.line+'55');if(Z.snow){c.beginPath();c.moveTo(-w,y-h);for(let j=0;j<=8;j++)c.lineTo(-w+j*w/4,y-h*.42+(j%2?9:-3)+Math.abs(j-4)*2);c.lineTo(w,y-h);c.closePath();c.fillStyle='#f7fcffee';c.fill()}c.restore()}},
 bush(c,r,v){const p=v?Z.lime:Z.oak;crown(c,r,0,-17,21,10,9,p,13);if(v)for(let i=0;i<9;i++){const x=(r()*2-1)*24,y=-14-r()*18;oval(c,x,y,3.6,3.6,'#7a2438');oval(c,x-.6,y-.8,2.7,2.7,'#ff6f7f');oval(c,x-1.4,y-1.6,.9,.9,'#fff')}},
 rock(c,r,v){const W=[31,26,35][v],H=[34,42,28][v];
  poly(c,[[-W,-4],[-W*.92,-H*.45],[-W*.45,-H*.92],[W*.12,-H],[W*.66,-H*.7],[W,-H*.22],[W*.86,2],[W*.1,6],[-W*.6,4]],lin(c,-W,-H,W,4,Z.rock[0],Z.rock[1],Z.rock[2]));
  poly(c,[[-W*.92,-H*.45],[-W*.45,-H*.92],[W*.12,-H],[W*.02,-H*.52],[-W*.5,-H*.3]],Z.rock[3]+'cc',null);
  poly(c,[[W*.12,-H],[W*.66,-H*.7],[W*.5,-H*.3],[W*.02,-H*.52]],Z.rock[4]+'aa',null);poly(c,[[W*.02,-H*.52],[W*.5,-H*.3],[W*.86,2],[W*.1,6]],Z.rock[2]+'66',null);
  for(let i=0;i<9;i++)oval(c,-W*.55+r()*W*1.1,-H*(.72+r()*.24),6+r()*5,3+r()*2,Z.moss[i%3],r()-.5);
  crown(c,r,W*.75,-3,7,3,4,Z.oak,7)},
 pillar(c,r,v){const h=v?46:88;poly(c,[[-23,-3],[-23,-13],[21,-13],[21,-3],[0,3]],lin(c,-22,0,22,0,'#d9d3c4','#85838a'));
  poly(c,[[-15,-12],[-14,-h],[14,-h+(v?9:0)],[15,-12]],lin(c,-15,0,15,0,'#f1ead7','#c3bdb1','#6d6d79'));c.strokeStyle='#5d5c6655';c.lineWidth=2.5;for(const x of [-7,0,7]){c.beginPath();c.moveTo(x,-14);c.lineTo(x,-h+6);c.stroke()}
  if(!v){poly(c,[[-21,-h],[-18,-h-12],[18,-h-12],[21,-h]],lin(c,-20,0,20,0,'#fff5de','#8e8a8c'));poly(c,[[-18,-h-12],[-9,-h-18],[24,-h-18],[18,-h-12]],'#e9e1cb')}else oval(c,0,-h+4,13,5,'#8b8788');
  for(let i=0;i<20;i++){const y=-10-i*(h-14)/20;oval(c,Math.sin(i*.8)*13,y,5,3.3,i%3?Z.moss[2]:Z.moss[1],i)}},
 lantern(c){oval(c,0,-1,9,4,'#6d7078');poly(c,[[-3,0],[-2.5,-48],[2.5,-48],[3,0]],lin(c,-3,0,3,0,'#8a6a50','#4c352c'),INK,2.5);poly(c,[[-10,-50],[-12,-70],[12,-70],[10,-50]],rad(c,0,-60,13,'#fffbd2','#ffd35e','#f29a36'),INK,2.5);poly(c,[[-15,-69],[0,-82],[15,-69]],lin(c,-12,0,12,0,'#8d5a49','#50333a'),INK,2.5)},
 sign(c){poly(c,[[-3,0],[-3,-38],[3,-38],[3,0]],lin(c,-3,0,3,0,'#9b6d45','#5f412f'),INK,2.5);for(const [y,d] of [[-36,1],[-21,-1]])poly(c,[[-19*d,y],[15*d,y],[23*d,y+6],[15*d,y+12],[-19*d,y+12]],lin(c,0,y,0,y+12,'#e6b878','#b57e49'),INK,2.5)},
 fence(c){for(const x of [-24,0,24])poly(c,[[x-3,2],[x-3,-20],[x,-25],[x+3,-20],[x+3,2]],lin(c,x-3,0,x+3,0,'#e2b57a','#93623d'),INK,2);for(const y of [-17,-8])poly(c,[[-28,y],[28,y-1],[28,y+3],[-28,y+4]],'#cf9b62',INK,2)},
 fruit(c,r,v){ART.oak(c,r,v);const col=[['#e8493c','#ff8f6a'],['#f5a02c','#ffd36a'],['#f3d23a','#fff39a'],['#c93a5c','#ff86a0']][v%4];for(let i=0;i<15;i++){const a=r()*TAU,d=Math.sqrt(r()),x=Math.cos(a)*42*d,y=-74+Math.sin(a)*34*d;oval(c,x,y,6.2,6.6,INK);oval(c,x,y,4.8,5.2,col[0]);oval(c,x-1.6,y-1.8,2,1.8,col[1])}},
 palm(c,r,v){const lean=v?9:-7,top=[lean*1.6,-92];
  for(let i=0;i<9;i++){const t=i/9,x=lean*1.6*t*t,y=-t*92,w=8.5-t*3.2;poly(c,[[x-w,y],[x-w*.8,y-11.5],[x+w*.8,y-11.5],[x+w,y]],lin(c,x-w,0,x+w,0,'#c99a63','#a87646','#6f4a32'),INK,2.2)}
  const leaf=(a,l,p)=>{const ex=Math.cos(a)*l,ey=Math.sin(a)*l*.62+l*.24,mx=ex*.5,my=ey*.5-l*.34;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(mx,my-10,ex,ey);c.quadraticCurveTo(mx*1.02,my+13,0,3);c.closePath();c.fillStyle=lin(c,0,-20,ex,ey,p.light,p.mid,p.dark);c.fill();c.strokeStyle=p.line;c.lineWidth=2.4;c.stroke();c.strokeStyle=p.dark+'cc';c.lineWidth=1.4;for(let j=2;j<8;j++){const t=j/8,x=2*(1-t)*t*mx+t*t*ex,y=2*(1-t)*t*(my+1)+t*t*ey;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.sign(ex||1)*3,y+7*(1-t)+2);c.stroke()}};
  c.save();c.translate(...top);for(const [a,l] of [[-2.6,44],[-.5,44],[-1.57,34],[3.0,50],[.14,50],[2.35,42],[.8,42],[1.57,30]])leaf(a,l,Z.oak);for(const [x,y] of [[-6,4],[5,5],[0,9]]){oval(c,x,y,5.4,5.4,INK);oval(c,x-.4,y-.4,4,4,'#8a5636');oval(c,x-1.6,y-1.6,1.4,1.2,'#d69a62')}c.restore()},
 cactus(c,r,v){const arm=(pts,w)=>{c.lineCap='round';c.lineJoin='round';for(const [col,ww] of [[INK,w+6],['#3d7a4a',w],['#62a85a',w*.62],['#a3d670',w*.2]]){c.strokeStyle=col;c.lineWidth=ww;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke()}};
  if(v)arm([[0,-22],[-19,-22],[-19,-42]],11);arm([[0,-32],[18,-32],[18,-56]],10);arm([[0,-8],[0,-66]],18);for(let i=0;i<16;i++){c.strokeStyle='#fff6d0';c.lineWidth=1.3;const x=(r()-.5)*16,y=-10-r()*56;c.beginPath();c.moveTo(x,y);c.lineTo(x+2,y-3);c.stroke()}for(let j=0;j<5;j++)oval(c,Math.cos(j*1.26)*4,-75+Math.sin(j*1.26)*3.4,3.6,3,'#ff6f91');oval(c,0,-75,2.4,2,'#ffe27a')},
 dead(c,r,v){const br=(x,y,a,l,w,n)=>{const ex=x+Math.cos(a)*l,ey=y+Math.sin(a)*l;seg.push([x,y,ex,ey,w,x+Math.cos(a+.25)*l*.5,y+Math.sin(a+.25)*l*.5]);if(n)for(const d of n>1?[-.62,.12,.66]:[-.5,.45])br(ex,ey,a+d+(r()-.5)*.35,l*(.62+r()*.16),w*.6,n-1)},seg=[];br(0,-24,-1.57+(v-1)*.12,30,11,3);
  c.lineCap='round';const dr=(col,add,dx=0)=>{for(const [x,y,ex,ey,w,mx,my] of seg){c.strokeStyle=col;c.lineWidth=Math.max(1.6,w+add);c.beginPath();c.moveTo(x+dx,y);c.quadraticCurveTo(mx+dx,my,ex+dx,ey);c.stroke()}};dr(INK,5);trunk(c,12,28,...Z.bark);dr(Z.bark[1],0);dr(Z.bark[0],-3.5,-1);
  for(const [,,x,y,w] of seg)if(w<4.2&&r()<.45){oval(c,x,y,4.6,3,Z.oak.line,r()*3);oval(c,x-.5,y-.6,3.4,2,r()<.5?Z.oak.mid:Z.oak.light,r()*3)}},
 shroom(c,r,v){const H=[62,84,46][v],W=[40,46,34][v],p=[['#7cf0e2','#2f9fae','#1c5876'],['#d3a4ff','#8a56cc','#4a2f86'],['#ff9fd0','#c84f98','#742c70']][v];
  c.beginPath();c.moveTo(-13,1);c.quadraticCurveTo(-6,-H*.5,-9,-H);c.lineTo(9,-H);c.quadraticCurveTo(7,-H*.5,14,1);c.quadraticCurveTo(0,7,-13,1);c.fillStyle=lin(c,-12,0,13,0,'#fdf6e2','#d9cdc8','#8f86a0');c.fill();c.strokeStyle=INK;c.lineWidth=3;c.stroke();
  oval(c,0,-H,W*.94,11,INK);oval(c,0,-H,W*.88,8.5,'#efe0e8');c.strokeStyle='#a48fb0';c.lineWidth=1.4;for(let i=-6;i<=6;i++){c.beginPath();c.moveTo(i*2,-H-3);c.lineTo(i*W*.135,-H+7*Math.sqrt(1-(i/6.6)**2));c.stroke()}
  c.beginPath();c.moveTo(-W,-H+2);c.bezierCurveTo(-W*.96,-H-W*1.16,W*.96,-H-W*1.16,W,-H+2);c.quadraticCurveTo(0,-H-13,-W,-H+2);c.closePath();c.fillStyle=rad(c,-W*.3,-H-W*.62,W*1.4,p[0],p[1],p[2]);c.fill();c.strokeStyle=INK;c.lineWidth=3.2;c.stroke();
  for(const [x,y,z] of [[-.5,-.34,.15],[-.08,-.62,.19],[.42,-.42,.14],[.06,-.24,.1],[.68,-.16,.09],[-.78,-.1,.08]])oval(c,x*W,-H+y*W,z*W*1.2,z*W,'#ffffffdd')},
 crystal(c,r,v){const S0=[[-19,34,9,-.3],[17,42,10,.26],[-7,62,12,-.07],[9,[74,56,64][v],12,.1],[27,22,7,.42],[-29,18,6,-.5]];for(const [x,h,w,a] of S0){c.save();c.translate(x,2);c.rotate(a);poly(c,[[-w,0],[-w,-h*.72],[0,-h],[w,-h*.68],[w*.9,0]],lin(c,-w,-h,w,0,...Z.ore),INK,3);poly(c,[[-w*.85,-2],[-w*.85,-h*.7],[0,-h*.95],[-w*.1,-h*.62],[-w*.15,-2]],'#ffffff66',null);poly(c,[[w*.3,-2],[w*.25,-h*.6],[w*.85,-h*.66],[w*.8,-2]],Z.ore[2]+'66',null);c.restore()}oval(c,0,1,34,6,Z.rock[2]);oval(c,-2,-1,29,4,Z.rock[1])},
 stal(c,r){for(const [x,h,w] of [[-12,30,8],[10,24,8],[0,56,12]])poly(c,[[x-w,1],[x-w*.5,-h*.55],[x,-h],[x+w*.55,-h*.5],[x+w,2]],lin(c,x-w,0,x+w,0,Z.rock[0],Z.rock[1],Z.rock[2]),INK,2.6)},
 ring(c){const g=lin(c,0,-120,0,10,'#fff7d000','#fff3c044','#fff3c0aa');poly(c,[[-24,-120],[24,-120],[40,0],[-40,0]],g,null);for(let i=0;i<14;i++){const a=i/14*TAU,x=Math.cos(a)*44,y=Math.sin(a)*24;c.beginPath();c.ellipse(x,y,9.5,6.5,0,0,TAU);c.fillStyle=i%2?Z.rock[0]:Z.rock[1];c.fill();c.strokeStyle=INK;c.lineWidth=2.4;c.stroke()}oval(c,0,0,34,17,'#fff3c0aa');oval(c,0,0,22,10,'#fffce6cc')},
 // Wieża bez końca: trzy piętra, świecące okna, szczyt w chmurach
 tower(c){const band=(w,y,col)=>poly(c,[[-w,y],[w,y],[w-3,y-11],[-w+3,y-11]],lin(c,-w,0,w,0,mix(col,'#ffffff',.3),col,mix(col,'#1b1430',.35)));
  for(const [a,b,y,h] of [[56,46,4,78],[43,35,-80,64],[32,26,-148,48]]){poly(c,[[-a,y],[a,y],[b,y-h],[-b,y-h]],lin(c,-a,0,a,0,'#e4def2','#b2a8cc','#6d6390'));c.strokeStyle='#5a507a66';c.lineWidth=2;for(let j=1;j*15<h-6;j++){const w=a-(a-b)*j*15/h-4;c.beginPath();c.moveTo(-w,y-j*15);c.lineTo(w,y-j*15);c.stroke();for(let i=-2;i<=2;i++){const x=(i+(j%2?.5:0))*w*.42;if(Math.abs(x)<w-3){c.beginPath();c.moveTo(x,y-j*15);c.lineTo(x,y-(j+1)*15);c.stroke()}}}}
  band(60,2,'#6a608c');band(50,-72,'#6a608c');band(39,-140,'#6a608c');band(32,-192,'#6a608c');
  const win=(x,y,w,h)=>{c.beginPath();c.moveTo(x-w,y);c.lineTo(x-w,y-h);c.quadraticCurveTo(x,y-h-w*1.5,x+w,y-h);c.lineTo(x+w,y);c.closePath();c.fillStyle=lin(c,0,y-h,0,y,'#fff6b8','#ffb84a');c.fill();c.strokeStyle=INK;c.lineWidth=2.8;c.stroke();c.beginPath();c.moveTo(x,y);c.lineTo(x,y-h-w*.6);c.stroke()};
  win(-20,-98,6,14);win(20,-98,6,14);win(0,-162,6,14);win(-32,-32,5,11);win(32,-32,5,11);
  poly(c,[[-36,-202],[0,-254],[36,-202]],lin(c,-36,0,36,0,'#ff8a62','#d9473f','#8a2836'),INK,3.4);oval(c,0,-255,6,6,INK);oval(c,0,-255,3.8,3.8,'#ffe27a');
  c.beginPath();c.moveTo(-19,6);c.lineTo(-19,-28);c.quadraticCurveTo(0,-52,19,-28);c.lineTo(19,6);c.closePath();c.fillStyle='#544a72';c.fill();c.strokeStyle=INK;c.lineWidth=3;c.stroke();c.beginPath();c.moveTo(-12,6);c.lineTo(-12,-24);c.quadraticCurveTo(0,-40,12,-24);c.lineTo(12,6);c.closePath();c.fillStyle=rad(c,0,-6,30,'#8ff5ff','#5a4fc0','#241a48');c.fill();c.stroke();
  poly(c,[[-30,10],[30,10],[25,2],[-25,2]],'#cfc7e0',INK,2.6);
  for(const [x,y,z] of [[-46,-176,1],[44,-206,.8]]){for(const [a,b,q,k] of [[0,0,17,INK],[-15,4,12,INK],[15,4,13,INK],[0,0,14.4,'#ffffff'],[-15,4,9.4,'#ffffff'],[15,4,10.4,'#ffffff'],[0,6,16,'#ffffff']])oval(c,x+a*z,y+b*z,q*z*1.15,q*z*(q===16?.45:.75),k)}},
 // stragan kupca: lada, towary i pasiasty daszek
 stall(c){const post=x=>poly(c,[[x-3.5,2],[x-3.5,-84],[x+3.5,-84],[x+3.5,2]],lin(c,x-3,0,x+3,0,'#b9804f','#6d4430'),INK,2.4);
  poly(c,[[-62,-4],[-62,-70],[62,-70],[62,-4]],'#3a2a3488',null);post(-66);post(66);
  for(const [x,y,w,h,k] of [[-44,-40,24,18,'#d2513f'],[-14,-40,20,24,'#3f8fa8'],[14,-40,20,16,'#e3b04a'],[42,-40,22,22,'#7a56a8']]){c.beginPath();c.roundRect(x-w/2,y-h,w,h,5);c.fillStyle=lin(c,x-w/2,y-h,x+w/2,y,mix(k,'#ffffff',.35),k,mix(k,'#201828',.35));c.fill();c.strokeStyle=INK;c.lineWidth=2.4;c.stroke()}
  poly(c,[[-74,-40],[74,-40],[80,-31],[-80,-31]],'#e6b273');poly(c,[[-76,-31],[76,-31],[73,4],[-73,4]],lin(c,0,-31,0,4,'#c78a55','#8d5a3b'));c.strokeStyle='#5d3a2a88';c.lineWidth=2;for(let x=-60;x<=60;x+=20){c.beginPath();c.moveTo(x,-29);c.lineTo(x,2);c.stroke()}
  for(let i=0;i<3;i++){const x=-48+i*48;poly(c,[[x-17,8],[x+17,8],[x+19,-12],[x-19,-12]],lin(c,0,-12,0,8,'#dba468','#9a6540'),INK,2.6);for(let j=0;j<7;j++){oval(c,x-13+j*4.4,-13-(j%2)*4,5,5,INK);oval(c,x-13+j*4.4,-13-(j%2)*4,3.7,3.7,[['#ef5a48','#ff8a5c'],['#ffb03a','#ffd566'],['#7cc04c','#a8dc66']][i][j%2])}}
  const n=9,x0=-82,w=164/n;for(let i=0;i<n;i++){const a=x0+i*w,b=a+w,ta=-64+i*128/n,tb=ta+128/n;c.beginPath();c.moveTo(ta,-112);c.lineTo(tb,-112);c.lineTo(b,-76);c.quadraticCurveTo((a+b)/2,-62,a,-76);c.closePath();const k=i%2?'#fff3da':'#d9473f';c.fillStyle=lin(c,0,-112,0,-68,mix(k,'#ffffff',.18),k,mix(k,'#3a1830',.22));c.fill();c.strokeStyle=INK;c.lineWidth=2.6;c.lineJoin='round';c.stroke()}
  c.strokeStyle=INK;c.lineWidth=7;c.lineCap='round';c.beginPath();c.moveTo(-64,-112);c.lineTo(64,-112);c.stroke();c.strokeStyle='#ffd98a';c.lineWidth=3;c.stroke();
  oval(c,0,-114,16,16,INK);oval(c,0,-114,13,13,lin(c,-10,-126,10,-104,'#ffe9a0','#e2a12e'));c.fillStyle='#8a5312';c.font='900 17px system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('Z',0,-113)},
 // warsztat: otwarta wiata z paleniskiem, kowadłem i narzędziami
 work(c){poly(c,[[-74,-2],[-74,-66],[74,-66],[74,-2]],lin(c,0,-66,0,0,'#4a3a42','#6b5250'));c.strokeStyle='#2e232c88';c.lineWidth=2;for(let y=-54;y<0;y+=13){c.beginPath();c.moveTo(-72,y);c.lineTo(72,y);c.stroke()}
  poly(c,[[26,0],[26,-46],[34,-58],[62,-58],[70,-46],[70,0]],lin(c,26,0,70,0,'#b3aaa8','#6b646c'));c.beginPath();c.moveTo(34,-6);c.lineTo(34,-24);c.quadraticCurveTo(48,-42,62,-24);c.lineTo(62,-6);c.closePath();c.fillStyle=rad(c,48,-10,26,'#fff2a0','#ff9a3c','#b8321e');c.fill();c.strokeStyle=INK;c.lineWidth=3;c.stroke();
  for(const [x,k] of [[-58,0],[-42,1],[-26,2]]){c.save();c.translate(x,-48);c.strokeStyle=INK;c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,20);c.stroke();c.strokeStyle='#b97f4c';c.lineWidth=3;c.stroke();poly(c,k===0?[[-8,-5],[8,-5],[8,3],[-8,3]]:k===1?[[-10,3],[0,-6],[10,3],[0,0]]:[[-2,-6],[9,-6],[9,5],[-2,3]],'#b9c4d2',INK,2.2);c.restore()}
  poly(c,[[-70,4],[-70,-18],[-14,-18],[-14,4]],lin(c,0,-18,0,4,'#c68d58','#8a5a3a'),INK,2.8);poly(c,[[-74,-18],[-10,-18],[-10,-25],[-74,-25]],'#e3b074',INK,2.8);oval(c,-54,-29,6,5,'#79b8e0');poly(c,[[-42,-25],[-40,-34],[-24,-34],[-22,-25]],'#8a93a6',INK,2.2);
  poly(c,[[-5,8],[-2,-4],[12,-4],[15,8]],'#6d4632',INK,2.6);poly(c,[[-14,-15],[20,-15],[14,-6],[-3,-6]],lin(c,0,-16,0,-5,'#c8d0dc','#667084'),INK,2.6);
  for(const x of [-78,18,78])poly(c,[[x-4,6],[x-4,-72],[x+4,-72],[x+4,6]],lin(c,x-4,0,x+4,0,'#b67c4d','#66402f'),INK,2.6);
  poly(c,[[42,-96],[42,-136],[60,-136],[60,-96]],lin(c,42,0,60,0,'#a99b9c','#645a66'));poly(c,[[39,-134],[39,-142],[63,-142],[63,-134]],'#c4b6b2');
  const roof=Z.roofs[0];poly(c,[[-90,-66],[90,-66],[72,-112],[-72,-112]],lin(c,0,-112,0,-66,mix(roof[0],'#ffffff',.2),roof[0],roof[1]));c.strokeStyle=roof[1]+'bb';c.lineWidth=2.2;for(let j=0;j<4;j++)for(let i=-6;i<=6;i++){const y=-104+j*11,x=(i+(j%2?.5:0))*12.5*(1+j*.05);if(Math.abs(x)>70+j*4)continue;c.beginPath();c.moveTo(x-6,y-6);c.quadraticCurveTo(x-6,y+4,x,y+5);c.quadraticCurveTo(x+6,y+4,x+6,y-6);c.stroke()}
  if(Z.snow)poly(c,[[-74,-114],[74,-114],[80,-98],[50,-91],[20,-97],[-12,-90],[-46,-97],[-80,-94]],'#f7fcff',INK,2.4);
  oval(c,-20,-88,19,19,INK);oval(c,-20,-88,16,16,lin(c,-32,-100,-8,-76,'#f7d693','#b77b46'));c.save();c.translate(-20,-88);c.fillStyle='#4c2d28';for(const a of [-.75,.75]){c.save();c.rotate(a);c.fillRect(-2,-7,4,18);c.fillRect(-7,-11,14,7);c.restore()}c.restore()},
 // budowla-znak każdej krainy
 mark(c,r,v){
  if(v===1){c.beginPath();c.moveTo(-30,3);c.quadraticCurveTo(-20,-40,-25,-76);c.lineTo(25,-76);c.quadraticCurveTo(20,-40,32,3);c.quadraticCurveTo(0,12,-30,3);c.fillStyle=lin(c,-28,0,30,0,'#fff6e0','#ded0c6','#8d82a0');c.fill();c.strokeStyle=INK;c.lineWidth=3.4;c.stroke();
   c.beginPath();c.moveTo(-12,6);c.lineTo(-12,-20);c.quadraticCurveTo(0,-36,12,-20);c.lineTo(12,6);c.closePath();c.fillStyle='#7a4a58';c.fill();c.stroke();for(const x of [-15,14]){oval(c,x,-54,7.5,8.5,INK);oval(c,x,-54,5,6,'#ffe27a')}
   oval(c,0,-76,70,14,INK);oval(c,0,-77,66,11,'#f0dfec');c.beginPath();c.moveTo(-76,-74);c.bezierCurveTo(-70,-178,70,-178,76,-74);c.quadraticCurveTo(0,-98,-76,-74);c.closePath();c.fillStyle=rad(c,-20,-130,100,'#d9b0ff','#8c57cf','#46307f');c.fill();c.strokeStyle=INK;c.lineWidth=4;c.stroke();for(const [x,y,z] of [[-36,-108,11],[-4,-130,14],[32,-112,10],[4,-100,7],[56,-90,6],[-58,-88,6]])oval(c,x,y,z*1.15,z,'#f6ffffdd')}
  else if(v===2){for(let i=0;i<8;i++){const w=78-i*9.5,y=6-i*16;poly(c,[[-w,y],[w,y],[w-4,y-16],[-w+4,y-16]],lin(c,-w,0,w,0,i%2?'#ffdf9c':'#f8cd80','#d99c54','#a3683e'))}poly(c,[[-7,-122],[0,-142],[7,-122]],'#ffe27a');poly(c,[[-22,7],[-17,-38],[17,-38],[22,7]],'#c98a4c');poly(c,[[-13,7],[-10,-30],[10,-30],[13,7]],'#3a2430');oval(c,0,-54,11,7,INK);oval(c,0,-54,8,4.5,'#6fe6d6');oval(c,0,-54,2.6,3.4,INK)}
  else if(v===3){const hull=[[-74,-34],[-60,4],[52,4],[78,-40],[40,-32]];poly(c,hull,lin(c,0,-36,0,4,'#c8584c','#7e2f3e'),INK,4);poly(c,[[-74,-34],[-70,-24],[62,-24],[78,-40],[40,-32]],'#f4f0e6');poly(c,[[-44,-34],[-44,-64],[14,-64],[18,-34]],lin(c,-44,0,18,0,'#ffffff','#b8c8d8'));for(const x of [-34,-16,2]){oval(c,x,-49,6.5,6.5,INK);oval(c,x,-49,4,4,'#8fe4ff')}poly(c,[[-30,-64],[-28,-92],[-8,-92],[-6,-64]],lin(c,-30,0,-6,0,'#e8b04a','#9a5a34'));poly(c,[[-30,-84],[-29,-92],[-8,-92],[-7,-84]],'#33405c');poly(c,[[28,-32],[28,-130],[33,-130],[33,-32]],'#a8764e');poly(c,[[33,-128],[62,-118],[33,-106]],'#e05a50');for(const [x,w,h] of [[-70,20,26],[-34,24,18],[14,26,16],[52,22,30]])poly(c,[[x-w,8],[x-w*.6,-h*.5],[x,-h],[x+w*.7,-h*.4],[x+w,8]],lin(c,x-w,-h,x+w,8,'#ffffff','#bfe9f8','#6faed0'),INK,2.6)}
  else if(v===4){poly(c,[[-84,6],[-60,-40],[-34,-104],[-16,-112],[20,-112],[36,-100],[60,-44],[84,6]],lin(c,-80,0,80,0,'#7a6470','#4d3d4c','#2a2032'),INK,4);for(const [x,w,l] of [[-14,9,72],[8,12,100],[26,7,50]]){c.beginPath();c.moveTo(x-w/2,-108);c.quadraticCurveTo(x-w*1.4,-108+l*.5,x*1.7,-108+l);c.quadraticCurveTo(x+w,-108+l*.5,x+w/2,-108);c.closePath();c.fillStyle=lin(c,0,-110,0,-108+l,'#fff0a0','#ff8a2a','#c8361c');c.fill()}oval(c,2,-110,28,8,INK);oval(c,2,-110,24,5.5,'#ffd65a');for(const [x,y,z] of [[-6,-126,10],[12,-138,13],[-2,-152,10]])oval(c,x,y,z*1.3,z,'#5a4c5caa');poly(c,[[-19,8],[-19,-14],[0,-32],[19,-14],[19,8]],'#8c7a80');c.beginPath();c.moveTo(-11,8);c.lineTo(-11,-10);c.quadraticCurveTo(0,-22,11,-10);c.lineTo(11,8);c.closePath();c.fillStyle='#ffb03c';c.fill();c.strokeStyle=INK;c.lineWidth=3;c.stroke()}
  else if(v===5){poly(c,[[-42,5],[-36,-104],[34,-104],[42,5],[0,12]],lin(c,-40,0,40,0,'#a8a8ba','#70708a','#3d3a56'),INK,4);c.strokeStyle='#3a375255';c.lineWidth=2;for(let i=0;i<16;i++){const y=-8-i*6,x=((i*41)%54)-27;c.strokeRect(x-7,y-5,14,8)}poly(c,[[-46,-102],[-46,-126],[-32,-126],[-32,-116],[-18,-116],[-18,-126],[-6,-126],[-6,-116],[8,-116],[8,-126],[20,-126],[20,-116],[32,-116],[32,-126],[46,-126],[46,-102]],lin(c,-46,0,46,0,'#b8b8c8','#56546e'),INK,3.6);c.beginPath();c.moveTo(-15,8);c.lineTo(-15,-20);c.quadraticCurveTo(0,-42,15,-20);c.lineTo(15,8);c.closePath();c.fillStyle='#4a3240';c.fill();c.strokeStyle=INK;c.lineWidth=3.4;c.stroke();for(const x of [-17,17]){c.beginPath();c.roundRect(x-5,-76,10,20,5);c.fillStyle='#ffd06a';c.fill();c.stroke()}poly(c,[[-4,-96],[14,-96],[14,-62],[5,-70],[-4,-62]],'#8a5fc0',INK,2.6);const crow=(x,y,d)=>{oval(c,x,y,9,6,INK);oval(c,x+7*d,y-6,5,5,INK);poly(c,[[x+11*d,y-8],[x+18*d,y-5],[x+11*d,y-3]],'#ffb03c',INK,1.5);poly(c,[[x-7*d,y],[x-18*d,y+4],[x-7*d,y+4]],INK,null);oval(c,x+8*d,y-7,1.3,1.3,'#fff')};crow(-34,-132,1);crow(38,-132,-1)}
  else if(v===6){poly(c,[[-34,8],[-20,-30],[20,-30],[34,8],[0,13]],lin(c,-30,0,30,0,'#cfd6f0','#8088b8','#474a80'));poly(c,[[-7,-28],[-5,-54],[5,-54],[7,-28]],'#8f98c8');const ringArc=(a,b)=>{for(const [col,w] of [[INK,14],['#7ff0ff',8],['#e4ffff',2.5]]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.ellipse(0,-98,72,20,-.32,a,b);c.stroke()}};ringArc(Math.PI,TAU);oval(c,0,-98,47,47,INK);oval(c,0,-98,43,43,rad(c,-14,-114,72,'#ffb8f4','#a05ae0','#3f2a90'));c.save();c.beginPath();c.arc(0,-98,43,0,TAU);c.clip();for(const y of [-122,-104,-82])oval(c,0,y,50,5,'#ffffff2e',-.32);oval(c,16,-84,10,7,'#5a2fb088');oval(c,-18,-92,7,5,'#5a2fb088');c.restore();ringArc(0,Math.PI);for(const x of [-17,0,17]){oval(c,x,-8,4.5,4.5,INK);oval(c,x,-8,3,3,x?'#7ff0ff':'#ffe27a')}}
  else{c.beginPath();c.moveTo(-6,-132);c.bezierCurveTo(-44,-126,-30,-84,-54,-54);c.bezierCurveTo(-76,-14,-40,8,0,8);c.bezierCurveTo(42,8,74,-14,52,-54);c.bezierCurveTo(30,-84,40,-126,-6,-132);c.closePath();c.fillStyle=rad(c,-22,-60,96,'#fbff9c','#b9d83c','#648a28');c.fill();c.strokeStyle=INK;c.lineWidth=4;c.stroke();c.strokeStyle=INK;c.lineWidth=9;c.lineCap='round';c.beginPath();c.moveTo(-2,-130);c.quadraticCurveTo(0,-146,12,-152);c.stroke();c.strokeStyle='#8a5a38';c.lineWidth=5;c.stroke();c.beginPath();c.moveTo(4,-142);c.quadraticCurveTo(30,-166,52,-146);c.quadraticCurveTo(30,-130,4,-142);c.fillStyle='#6cb840';c.fill();c.strokeStyle=INK;c.lineWidth=3;c.stroke();c.beginPath();c.moveTo(-15,9);c.lineTo(-15,-18);c.quadraticCurveTo(0,-38,15,-18);c.lineTo(15,9);c.closePath();c.fillStyle='#96603c';c.fill();c.stroke();for(const x of [-30,30]){oval(c,x,-36,10,10,INK);oval(c,x,-36,7,7,'#ffe08a');c.lineWidth=2;c.beginPath();c.moveTo(x,-43);c.lineTo(x,-29);c.moveTo(x-7,-36);c.lineTo(x+7,-36);c.stroke()}for(let i=0;i<14;i++)oval(c,-40+r()*76,-96+r()*88,1.7,1.7,'#7a8a2888')}}
};
// ---- domy w stylu krainy: ten sam szyld i drzwi, inna bryła ----
function badge(c,i,x,y){if(PLAIN)return;
 oval(c,x,y,17,17,INK);oval(c,x,y,14,14,lin(c,x-12,y-12,x+12,y+12,'#f7d693','#b77b46'));c.save();c.translate(x,y);c.fillStyle='#4c2d28';c.strokeStyle='#4c2d28';c.lineWidth=3.2;
 if(i===0){c.rotate(-.7);c.fillRect(-2,-7,4,17);c.fillRect(-8,-11,16,7)}
 else if(i===1){c.beginPath();for(let j=0;j<8;j++){const a=j*Math.PI/4,q=j%2?3.6:11;c.lineTo(Math.sin(a)*q,-Math.cos(a)*q)}c.closePath();c.fill()}
 else{c.beginPath();c.roundRect(-7,-8,11,16,2);c.fill();c.beginPath();c.arc(5,0,4.5,-1.5,1.5);c.stroke();oval(c,-2,-8,7,3.4,'#fff8df')}c.restore()}
function door(c,x,w,h,a='#a5673c',b='#6d4030'){c.beginPath();c.moveTo(x-w,1);c.lineTo(x-w,-h*.6);c.quadraticCurveTo(x,-h*1.25,x+w,-h*.6);c.lineTo(x+w,1);c.closePath();c.fillStyle=lin(c,x-w,0,x+w,0,a,b);c.fill();c.strokeStyle=INK;c.lineWidth=3.2;c.stroke();c.strokeStyle='#2b182266';c.lineWidth=1.5;for(const d of [-.4,.4]){c.beginPath();c.moveTo(x+w*d,0);c.lineTo(x+w*d,-h*.8);c.stroke()}oval(c,x+w*.62,-h*.38,2.3,2.3,'#ffd970')}
function pane(c,x,y,w,h,round=0,glow='#ffcf62'){oval(c,x,y,w*2,h*1.7,rad(c,x,y,Math.max(w,h)*2,glow+'55',glow+'00'));c.beginPath();if(round)c.ellipse(x,y,w,h,0,0,TAU);else c.roundRect(x-w,y-h,w*2,h*2,2);c.fillStyle=lin(c,x-w,y-h,x+w,y+h,mix(glow,'#ffffff',.65),glow,mix(glow,'#b0502a',.45));c.fill();c.strokeStyle=INK;c.lineWidth=3;c.stroke();c.lineWidth=1.8;c.beginPath();c.moveTo(x,y-h);c.lineTo(x,y+h);c.moveTo(x-w,y);c.lineTo(x+w,y);c.stroke()}
const shape=(c,fill,draw,w=3.6)=>{c.beginPath();draw();c.closePath();c.fillStyle=fill;c.fill();c.strokeStyle=INK;c.lineWidth=w;c.lineJoin='round';c.stroke()};
const tiles=(c,draw,y0,y1,x0,x1,col,st=11)=>{c.save();c.beginPath();draw();c.clip();c.strokeStyle=col;c.lineWidth=2;for(let y=y0,j=0;y<y1;y+=st,j++)for(let x=x0+(j%2)*st*.6;x<x1;x+=st*1.2){c.beginPath();c.moveTo(x-st*.6,y-st*.5);c.quadraticCurveTo(x,y+st*.7,x+st*.6,y-st*.5);c.stroke()}c.restore()};
const HOMES={
 // domek-grzyb
 1(c,i,[a,b]){const W=[74,68,78][i];shape(c,lin(c,-46,0,50,0,'#fff6e0','#e6d8cc','#9d90a8'),()=>{c.moveTo(-50,1);c.quadraticCurveTo(-38,-28,-44,-58);c.lineTo(46,-58);c.quadraticCurveTo(40,-28,54,1);c.quadraticCurveTo(0,9,-50,1)});
  for(const x of [-31,33])pane(c,x,-30,9,10,1);door(c,0,14,36,'#8a5a78','#54344e');
  oval(c,0,-56,W+1,14,INK);oval(c,0,-57,W-3,11,'#f3e2ea');c.strokeStyle='#a48fb0';c.lineWidth=1.6;for(let n=-9;n<=9;n++){c.beginPath();c.moveTo(n*4,-62);c.lineTo(n*W*.1,-57+9*Math.sqrt(1-(n/10)**2));c.stroke()}
  shape(c,rad(c,-22,-104,W*1.35,mix(a,'#ffffff',.38),a,b),()=>{c.moveTo(-W-5,-54);c.bezierCurveTo(-W,-134-i*4,W,-134-i*4,W+5,-54);c.quadraticCurveTo(0,-78,-W-5,-54)},4);
  for(const [x,y,z] of [[-.62,-76,8],[-.3,-98,11],[.36,-97,10],[.68,-74,8],[.05,-110,6],[.52,-84,5]])oval(c,x*W,y,z*1.2,z,'#fffdf0dd');badge(c,i,0,-82);
  for(let n=0;n<5;n++)oval(c,-46+n*6-(n>2?-62:0),0-(n%2)*3,5,4,Z.moss[n%3])},
 // gliniany dom z płaskim dachem i markizą
 2(c,i,[a,b]){const h=[62,74,58][i],w=68;poly(c,[[w-2,0],[w+24,-13],[w+24,-h-9],[w-2,-h+2]],lin(c,w,0,w+24,0,'#c48a52','#8f5c3c'));poly(c,[[-w,2],[w,2],[w-4,-h],[-w+4,-h]],lin(c,-w,-h,w,0,'#ffe9bd','#f0c787','#cf9458'));
  if(i===1){shape(c,rad(c,-12,-h-32,52,mix(a,'#ffffff',.5),a,b),()=>{c.moveTo(-36,-h-2);c.bezierCurveTo(-46,-h-54,46,-h-54,36,-h-2)});poly(c,[[-2,-h-40],[0,-h-56],[2,-h-40]],'#ffe27a',INK,2)}
  poly(c,[[-w-3,-h+5],[w+1,-h+5],[w+24,-h-8],[w+24,-h-18],[w+1,-h-6],[-w-3,-h-6]],lin(c,0,-h-16,0,-h+5,'#fff2cf','#dba565'));for(let x=-w+4;x<w;x+=22)poly(c,[[x,-h-5],[x,-h-14],[x+11,-h-14],[x+11,-h-5]],'#f3d29a',INK,2.4);
  for(let x=-52;x<=54;x+=21)oval(c,x,-h+15,3.6,3.6,INK),oval(c,x,-h+15,2.2,2.2,'#a76f42');c.strokeStyle='#b57c4699';c.lineWidth=1.8;for(const [x,y] of [[-58,-14],[-24,-h+26],[52,-12],[24,-h+27]]){c.beginPath();c.moveTo(x,y);c.lineTo(x+9,y);c.moveTo(x+4,y+5);c.lineTo(x+14,y+5);c.stroke()}
  for(const x of [-44,44])pane(c,x,-25,10,10);door(c,0,14,34,'#3f8f95','#23596a');
  const n=7;for(let j=0;j<n;j++){const x=-28+j*8;poly(c,[[x,-46],[x+8,-46],[x+9.5,-34],[x+4,-31],[x-1.5,-34]],j%2?'#fff3da':a,INK,2)}badge(c,i,0,-h+3);
  for(const [x,k] of [[-62,'#c06a42'],[-52,'#d98a50']])shape(c,k,()=>{c.moveTo(x-5,5);c.quadraticCurveTo(x-9,-5,x-3,-10);c.lineTo(x+3,-10);c.quadraticCurveTo(x+9,-5,x+5,5)},2.4)},
 // chata z bali, stromy dach pod śniegiem
 3(c,i,[a,b]){poly(c,[[34,-96],[34,-132],[52,-132],[52,-84]],lin(c,34,0,52,0,'#b7bcc8','#6c7488'));poly(c,[[31,-128],[31,-137],[55,-137],[55,-128]],'#f7fcff');poly(c,[[-60,1],[60,1],[60,-46],[0,-104],[-60,-46]],'#8a5a3c');
  c.save();c.beginPath();c.moveTo(-60,1);c.lineTo(60,1);c.lineTo(60,-46);c.lineTo(0,-104);c.lineTo(-60,-46);c.clip();for(let y=-4;y>-104;y-=11){c.fillStyle=lin(c,0,y-9,0,y+2,'#c98d5a','#a06a42','#6e452f');c.fillRect(-62,y-8,124,10);c.strokeStyle=INK+'aa';c.lineWidth=1.6;c.beginPath();c.moveTo(-62,y+2.4);c.lineTo(62,y+2.4);c.stroke()}c.restore();
  for(const x of [-60,60])for(let y=-4;y>-46;y-=11){oval(c,x,y-3,6.4,6,INK);oval(c,x,y-3,4.6,4.2,'#e6b57c');oval(c,x,y-3,1.8,1.6,'#a06a42')}
  for(const x of [-37,37])pane(c,x,-26,10,10);for(const x of [-37,37])poly(c,[[x-13,-12],[x+13,-12],[x+12,-17],[x-12,-17]],'#f7fcff',INK,2);door(c,0,14,38,mix(a,'#ffffff',.1),b);
  for(const d of [-1,1]){poly(c,[[0,-122],[d*78,-42],[d*70,-32],[0,-101]],lin(c,0,-120,d*70,-36,mix(a,'#ffffff',.2),b),INK,3.4);poly(c,[[0,-130],[d*42,-88],[d*80,-46],[d*74,-39],[d*60,-50],[d*46,-60],[d*34,-78],[d*18,-90],[0,-112]],'#f7fcff',INK,2.6)}
  badge(c,i,0,-76);oval(c,-62,3,16,6,'#ffffff');oval(c,60,4,18,6,'#ffffff')},
 // kamienna kuźnia z kominem
 4(c,i,[a,b]){const h=54;for(const [x,t] of i===1?[[-40,-126]]:i===0?[[36,-138],[-42,-112]]:[[40,-122]]){poly(c,[[x-13,-60],[x-10,t],[x+12,t],[x+15,-60]],lin(c,x-12,0,x+14,0,'#8a7a80','#5c4d58','#352a36'));oval(c,x+1,t,14,5.5,INK);oval(c,x+1,t,10.5,3.6,'#ffb04a');oval(c,x+1,t,5,1.8,'#fff2a0')}
  poly(c,[[-74,2],[-68,-h],[68,-h],[76,2]],lin(c,-70,-h,70,0,'#a18f92','#6f5f68','#43363f'));c.strokeStyle='#2b203066';c.lineWidth=2;c.save();c.beginPath();c.moveTo(-72,1);c.lineTo(-67,-h);c.lineTo(67,-h);c.lineTo(74,1);c.clip();for(let y=-46,j=0;y<0;y+=12,j++)for(let x=-66+(j%2)*10;x<62;x+=21)c.strokeRect(x,y,20,11);c.restore();
  shape(c,lin(c,0,-104,0,-h,mix(a,'#ffffff',.18),a,b),()=>{c.moveTo(-88,-h+7);c.lineTo(-54,-102);c.lineTo(54,-102);c.lineTo(88,-h+7)},4);c.strokeStyle=b;c.lineWidth=2.4;for(let x=-5;x<=5;x++){c.beginPath();c.moveTo(x*10,-100);c.lineTo(x*15.6,-h+5);c.stroke()}poly(c,[[-58,-100],[58,-100],[54,-108],[-54,-108]],mix(b,'#201620',.3));
  for(const x of [-46,46])pane(c,x,-24,11,9,0,'#ff8a3c');door(c,0,17,40,'#5a4048','#2e2230');c.strokeStyle='#c9b7a8';c.lineWidth=2.4;for(const y of [-10,-24]){c.beginPath();c.moveTo(-15,y);c.lineTo(15,y);c.stroke()}
  c.strokeStyle='#ff9a4a';c.lineWidth=2.2;c.beginPath();c.moveTo(-70,-4);c.lineTo(-58,-12);c.lineTo(-61,-20);c.moveTo(66,-6);c.lineTo(58,-14);c.stroke();badge(c,i,0,-74)},
 // wysoki dom z wieżyczką
 5(c,i,[a,b]){const f=i===2?-1:1;const tower=(x,w,h,r)=>{poly(c,[[x-w,1],[x-w,-h],[x+w,-h],[x+w,1]],lin(c,x-w,0,x+w,0,'#a7a6ba','#74738c','#454259'));shape(c,lin(c,x-w,0,x+w+5,0,mix(a,'#ffffff',.2),a,b),()=>{c.moveTo(x-w-7,-h+3);c.lineTo(x,-h-r);c.lineTo(x+w+7,-h+3);c.quadraticCurveTo(x,-h+10,x-w-7,-h+3)});oval(c,x,-h-r,2.8,2.8,'#ffcf7a')};
  poly(c,[[-60,2],[-60,-54],[60,-54],[60,2]],lin(c,-60,0,60,0,'#b3b1c2','#807e96','#4e4b64'));c.strokeStyle='#38344e55';c.lineWidth=1.8;for(let n=0;n<14;n++){const x=(n*37)%100-54,y=-8-((n*23)%42);c.strokeRect(x,y,13,7)}
  shape(c,lin(c,0,-106,0,-50,mix(a,'#ffffff',.2),a,b),()=>{c.moveTo(-70,-50);c.lineTo(-38,-104);c.lineTo(38,-104);c.lineTo(70,-50)},4);tiles(c,()=>{c.moveTo(-70,-50);c.lineTo(-38,-104);c.lineTo(38,-104);c.lineTo(70,-50);c.closePath()},-100,-46,-72,74,b+'bb');
  tower(f*52,17,78,44);const arch=(x,y,s=1)=>{oval(c,x,y,15*s,18*s,rad(c,x,y,18*s,'#ffcf7a66','#ffcf7a00'));shape(c,lin(c,0,y-12,0,y+10,'#fff2b8','#ffb84e'),()=>{c.moveTo(x-7*s,y+10*s);c.lineTo(x-7*s,y-2*s);c.quadraticCurveTo(x-6*s,y-10*s,x,y-15*s);c.quadraticCurveTo(x+6*s,y-10*s,x+7*s,y-2*s);c.lineTo(x+7*s,y+10*s)},2.8);c.lineWidth=1.6;c.beginPath();c.moveTo(x,y-14*s);c.lineTo(x,y+10*s);c.stroke()};
  arch(f*52,-58,.85);arch(f*52,-24,1);arch(-f*40,-24,1.05);door(c,0,14,38,'#6a4658','#3c2638');badge(c,i,0,-72)},
 // kapsuła stacji
 6(c,i,[a,b]){for(const x of [-48,48])poly(c,[[x-7,-10],[x+7,-10],[x+11,4],[x-11,4]],'#6a70a8');poly(c,[[-74,-4],[-68,-22],[68,-22],[74,-4]],lin(c,-70,0,70,0,'#dfe5ff','#9aa2d6','#565a98'));
  shape(c,rad(c,-26,-78,118,'#ffffff','#c3cbf2','#6c72b4'),()=>{c.moveTo(-68,-20);c.bezierCurveTo(-72,-118,72,-118,68,-20)},4);
  shape(c,lin(c,0,-94,0,-58,mix(a,'#ffffff',.35),a,b),()=>{c.moveTo(-61,-54);c.bezierCurveTo(-44,-104,44,-104,61,-54);c.quadraticCurveTo(0,-66,-61,-54)},3);
  for(const x of [-40,40])pane(c,x,-36,11,11,1,'#7ff0ff');shape(c,lin(c,-15,0,15,0,'#8f98d8','#4a4f92'),()=>{c.moveTo(-16,1);c.lineTo(-16,-34);c.quadraticCurveTo(0,-50,16,-34);c.lineTo(16,1)},3.2);c.lineWidth=2;c.beginPath();c.moveTo(0,0);c.lineTo(0,-41);c.stroke();for(const x of [-6,6])oval(c,x,-18,2.4,4.5,'#7ff0ff');
  c.strokeStyle=INK;c.lineWidth=5;c.beginPath();const x=[34,-36,30][i];c.moveTo(x,-88);c.lineTo(x,-118);c.stroke();c.strokeStyle='#cfd6f0';c.lineWidth=2;c.stroke();if(i===1){oval(c,x,-120,17,8,INK,-.5);oval(c,x,-120,13.5,5.4,'#e8ecff',-.5)}else{oval(c,x,-121,6.5,6.5,INK);oval(c,x,-121,4.4,4.4,i?'#ff9ff0':'#7ff0ff')}
  badge(c,i,0,-76);for(let n=0;n<7;n++)oval(c,-54+n*18,-12,2.4,2.4,n%2?'#ffe88a':'#7ff0ff')},
 // domki z owoców: jabłko, pomarańcza, truskawka
 7(c,i){const stem=(y,k=1)=>{c.lineCap='round';for(const [col,w] of [[INK,9],['#8a5a38',5]]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(0,y);c.quadraticCurveTo(1,y-12,10,y-18);c.stroke()}shape(c,'#79c447',()=>{c.moveTo(6,y-10);c.quadraticCurveTo(26*k,y-32,46*k,y-14);c.quadraticCurveTo(26*k,y+4,6,y-10)},2.8)};
  if(i===0){shape(c,rad(c,-26,-72,112,'#d6f07a','#8cc63f','#4d8428'),()=>{c.moveTo(0,-96);c.bezierCurveTo(-30,-114,-76,-96,-72,-50);c.bezierCurveTo(-70,-14,-46,5,-22,3);c.quadraticCurveTo(0,7,24,3);c.bezierCurveTo(48,5,72,-14,74,-50);c.bezierCurveTo(78,-96,30,-114,0,-96)},4);stem(-96)}
  else if(i===1){shape(c,rad(c,-24,-72,106,'#ffe08a','#f7a233','#b9631f'),()=>{c.ellipse(0,-48,72,52,0,0,TAU)},4);c.fillStyle='#b9631f66';for(let n=0;n<34;n++){const t=n*2.4,d=Math.sqrt(n/34);c.fillRect(Math.cos(t)*62*d,-50+Math.sin(t)*42*d,2.4,2.4)}stem(-98);shape(c,'#5fa83c',()=>{for(let j=0;j<10;j++){const t=j*Math.PI/5,q=j%2?7:17;c.lineTo(Math.cos(t)*q,-97+Math.sin(t)*q*.45)}},2.4)}
  else{shape(c,rad(c,-22,-74,110,'#ff9aa0','#e8485c','#9c2444'),()=>{c.moveTo(-26,3);c.bezierCurveTo(-60,-4,-84,-60,-62,-84);c.quadraticCurveTo(-34,-106,0,-94);c.quadraticCurveTo(34,-106,62,-84);c.bezierCurveTo(84,-60,60,-4,26,3);c.quadraticCurveTo(0,7,-26,3)},4);for(const [x,y] of [[-52,-62],[-28,-82],[26,-82],[52,-62],[-60,-42],[60,-42],[-20,-56],[20,-56],[-36,-8],[38,-8]])oval(c,x,y,2.4,3.8,'#ffe9a0');
   shape(c,'#6cb840',()=>{const N0=9;c.moveTo(-58,-92);for(let j=0;j<N0;j++){const x=-58+j*116/N0;c.lineTo(x+116/N0/2,-70+Math.abs(j-4)*-2);c.lineTo(x+116/N0,-96-(4-Math.abs(j-3.5))*2)}c.quadraticCurveTo(0,-116,-58,-92)},3);stem(-106,.8)}
  for(const x of [-41,42])pane(c,x,-34,10,10,1);door(c,0,15,36);badge(c,i,0,-62)}
};
// dom w rzucie ukośnym: ściana frontowa, bok w cieniu i dach z dachówek
// v od 3 w górę to zwykła chata: te same barwy dachu, ale bez szyldu
let PLAIN=false;
function house(c,v){
 const i=v%3;PLAIN=v>2;
 const own=HOMES[TH.indexOf(Z)];if(own)return own(c,i,Z.roofs[i]);
 const roof=Z.roofs[i],W=62,DX=30,DY=-17,H=50;
 poly(c,[[-W-5,1],[W,1],[W+DX+3,DY+1],[W+DX+3,DY-7],[W,-7],[-W-5,-7]],lin(c,-W,0,W+DX,0,'#b7b3ac','#6d6b75'));
 poly(c,[[W,-5],[W+DX,DY-5],[W+DX,DY-H],[W+DX/2,DY/2-H-42],[W,-H]],lin(c,W,0,W+DX,0,'#c79a68','#8d6549'));
 poly(c,[[-W,-5],[W,-5],[W,-H],[-W,-H]],lin(c,-W,-H,W,0,'#fff0cf','#f1d3a0','#d9ae78'));
 // belki
 const beam=(a,b,d,e,w=6)=>{c.strokeStyle=INK;c.lineWidth=w+3;c.lineCap='butt';c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.stroke();c.strokeStyle='#8a5638';c.lineWidth=w-1;c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.stroke()};
 for(const x of [-W+3,-20,20,W-3])beam(x,-5,x,-H+2);beam(-W+3,-9,-23,-9,5);beam(23,-9,W-3,-9,5);
 // drzwi
 c.beginPath();c.moveTo(-15,-3);c.lineTo(-15,-30);c.quadraticCurveTo(0,-48,15,-30);c.lineTo(15,-3);c.closePath();c.fillStyle=lin(c,-15,0,15,0,'#a5673c','#6d4030');c.fill();c.strokeStyle=INK;c.lineWidth=3.5;c.stroke();c.lineWidth=1.6;c.strokeStyle='#4a2c2499';for(const x of [-7,0,7]){c.beginPath();c.moveTo(x,-4);c.lineTo(x,-37);c.stroke()}oval(c,9,-20,2.6,2.6,'#ffd970');
 poly(c,[[-19,2],[19,2],[16,-4],[-16,-4]],'#cfcac0',INK,2.5);
 for(const x of [-41,41]){oval(c,x,-28,24,20,rad(c,x,-28,24,'#ffe28a66','#ffe28a00'));poly(c,[[x-12,-18],[x+12,-18],[x+12,-38],[x-12,-38]],lin(c,x-12,-38,x+12,-18,'#fff7c2','#ffcf62','#f0963e'));c.strokeStyle='#6d4030';c.lineWidth=2.6;c.beginPath();c.moveTo(x,-38);c.lineTo(x,-18);c.moveTo(x-12,-28);c.lineTo(x+12,-28);c.stroke();
  poly(c,[[x-15,-12],[x+15,-12],[x+13,-19],[x-13,-19]],'#99623d',INK,2.2);for(let j=0;j<6;j++){oval(c,x-11+j*4.4,-19-(j%2)*2,3.4,3.2,'#3f8f45');oval(c,x-11+j*4.4,-21-(j%2)*2,2.4,2.4,['#ff7f9f','#ffe06b','#ffffff'][(j+i)%3])}}
 // komin stoi za kalenicą
 poly(c,[[30,-90],[30,-128],[46,-128],[46,-90]],lin(c,30,0,46,0,'#b99f94','#75636a'));poly(c,[[46,-90],[46,-128],[55,-133],[55,-95]],'#5d4d59');poly(c,[[27,-126],[27,-133],[36,-139],[59,-139],[59,-132],[50,-126]],'#d0bbae');
 // dach
 const A=[-W-11,-H+7],B=[W+4,-H+7],C=[W+DX/2+4,DY/2-H-48],D=[-W+DX/2-9,DY/2-H-48];
 poly(c,[B,[W+DX+8,DY-H+5],[C[0],C[1]],[W+DX/2+1,DY/2-H-36]],roof[1]);
 poly(c,[A,B,C,D],lin(c,D[0],D[1],B[0],B[1],mix(roof[0],'#ffffff',.22),roof[0],mix(roof[0],roof[1],.7)));
 c.save();c.beginPath();c.moveTo(...A);c.lineTo(...B);c.lineTo(...C);c.lineTo(...D);c.clip();
 const R=7;for(let j=0;j<R;j++){const t=j/R,y=A[1]+(D[1]-A[1])*t,x0=A[0]+(D[0]-A[0])*t,x1=B[0]+(C[0]-B[0])*t,hh=(A[1]-D[1])/R;for(let n=0;n<12;n++){const x=x0+(x1-x0)*(n+(j%2?.5:0))/12;c.beginPath();c.moveTo(x-6.2,y-hh);c.lineTo(x-6.2,y-4);c.quadraticCurveTo(x,y+3,x+6.2,y-4);c.lineTo(x+6.2,y-hh);c.strokeStyle=roof[1]+'aa';c.lineWidth=2;c.stroke();if((n*7+j*5)%6===0){c.fillStyle='#ffffff2a';c.fill()}}}
 c.fillStyle=lin(c,0,A[1]-10,0,A[1]+2,'#0000','#2a152a66');c.fillRect(-90,A[1]-10,190,12);c.restore();
 c.strokeStyle=INK;c.lineWidth=8;c.lineCap='round';c.beginPath();c.moveTo(D[0]+2,D[1]);c.lineTo(C[0]-1,C[1]);c.stroke();c.strokeStyle=mix(roof[0],'#ffffff',.4);c.lineWidth=4;c.stroke();
 if(Z.snow){poly(c,[[D[0]-2,D[1]-5],[C[0],C[1]-5],[C[0]-1,C[1]+13],[20,C[1]+9],[0,C[1]+18],[-24,C[1]+10],[D[0]-6,D[1]+16]],'#f7fcff',INK,2.4)}
 if(PLAIN)return;
 // szyld
 c.strokeStyle=INK;c.lineWidth=2.5;c.beginPath();c.moveTo(-9,-60);c.lineTo(-9,-66);c.moveTo(9,-60);c.lineTo(9,-66);c.stroke();
 oval(c,0,-68,18,18,INK);oval(c,0,-68,15,15,lin(c,-12,-80,12,-56,'#f7d693','#b77b46'));
 c.save();c.translate(0,-68);c.strokeStyle='#4c2d28';c.fillStyle='#4c2d28';c.lineWidth=3.4;
 if(i===0){c.rotate(-.7);c.fillRect(-2,-7,4,17);c.fillRect(-8,-11,16,7)}
 else if(i===1){c.beginPath();for(let j=0;j<8;j++){const a=j*Math.PI/4,q=j%2?3.6:11;c.lineTo(Math.sin(a)*q,-Math.cos(a)*q)}c.closePath();c.fill()}
 else{c.beginPath();c.roundRect(-7,-8,11,16,2);c.fill();c.beginPath();c.arc(5,0,4.5,-1.5,1.5);c.stroke();oval(c,-2,-8,7,3.4,'#fff8df')}c.restore()}
function mill(c){
 poly(c,[[-34,2],[-23,-92],[21,-92],[36,2],[0,9]],lin(c,-34,0,36,0,'#fff4d9','#ead0a0','#a98362'));
 c.strokeStyle='#b28c6455';c.lineWidth=2.5;for(let i=0;i<13;i++){const y=-6-i*6.8,x=((i*37)%46)-23;c.beginPath();c.moveTo(x-6,y);c.lineTo(x+6,y);c.stroke()}
 c.beginPath();c.moveTo(-11,5);c.lineTo(-11,-22);c.quadraticCurveTo(0,-36,11,-22);c.lineTo(11,5);c.closePath();c.fillStyle='#8a5236';c.fill();c.strokeStyle=INK;c.lineWidth=3;c.stroke();
 oval(c,1,-52,9,9,INK);oval(c,1,-52,6.4,6.4,'#ffd976');
 poly(c,[[-33,-88],[-4,-134],[8,-134],[32,-88],[0,-82]],lin(c,-30,-130,30,-88,'#ef8a5f','#c64f3d','#7d2f36'));oval(c,1,-94,6,6,INK)}
function sails(c){for(let i=0;i<4;i++){c.save();c.rotate(i*Math.PI/2);poly(c,[[-2.5,0],[-2.5,-66],[2.5,-66],[2.5,0]],'#8a5a3c',INK,2);poly(c,[[3,-14],[3,-65],[20,-62],[17,-14]],lin(c,3,0,20,0,'#fffbe8','#e5cfa0'),INK,2.4);c.strokeStyle='#a9805688';c.lineWidth=1.6;for(let j=1;j<5;j++){c.beginPath();c.moveTo(3,-14-j*10);c.lineTo(19,-14-j*10);c.stroke()}c.restore()}oval(c,0,0,7,7,INK);oval(c,-1,-1,4,4,'#ffd976')}
function cave(c,r){
 crown(c,r,0,-62,74,34,24,Z.oak,19);
 const b=[[-70,4],[-79,-24],[-60,-60],[-34,-78],[0,-86],[36,-79],[62,-58],[79,-22],[70,4]];poly(c,b,lin(c,-70,-80,70,0,'#b8bfbd','#7f8892','#454d5f'));
 for(let i=0;i<13;i++){const a=Math.PI*(1.03+i/12*.94),x=Math.cos(a)*54,y=-16+Math.sin(a)*48,w=11+r()*4;c.save();c.translate(x,y);c.rotate(a+Math.PI/2+(r()-.5)*.3);c.beginPath();c.roundRect(-w,-9,w*2,19,6);c.fillStyle=mix(i<7?'#cfd5d0':'#9aa2aa','#6b7482',r()*.5);c.fill();c.strokeStyle=INK;c.lineWidth=2.6;c.stroke();c.restore()}
 c.beginPath();c.moveTo(-34,5);c.lineTo(-34,-22);c.bezierCurveTo(-32,-58,32,-58,34,-22);c.lineTo(34,5);c.closePath();c.fillStyle=lin(c,0,-50,0,5,'#070b18','#101a2f','#28506a');c.fill();c.strokeStyle=INK;c.lineWidth=4;c.stroke();
 oval(c,0,2,30,8,Z.ore[1]+'33');for(let i=0;i<4;i++)poly(c,[[-27+i*2,5-i*7],[27-i*2,5-i*7],[25-i*2,-1-i*7],[-25+i*2,-1-i*7]],mix('#8b95a1','#1a2436',i*.24),'#0b1220',1.6);
 for(const [x,h] of [[-60,30],[-50,20],[57,26],[67,17]]){poly(c,[[x-7,2],[x-8,-h*.7],[x,-h],[x+7,-h*.6],[x+6,2]],lin(c,x-8,0,x+7,0,...Z.ore),INK,2.6)}
 for(let i=0;i<16;i++){const x=-60+i*8;oval(c,x,-70+Math.abs(x)*.42+r()*7,8,4.5,i%2?Z.moss[1]:Z.moss[2],r()-.5)}}

// tekstury brył: [szerokość, wysokość, stopa] w jednostkach mapy
const BOX={oak:[136,150,142],birch:[104,160,152],pine:[118,170,160],bush:[84,58,48],rock:[92,66,52],pillar:[64,124,114],lantern:[40,94,86],sign:[56,52,46],fence:[66,40,32],house:[210,154,146],mill:[92,154,140],sails:[148,148,74],cave:[196,130,118],fruit:[136,150,142],palm:[128,140,130],cactus:[62,96,88],dead:[136,140,132],shroom:[112,140,130],crystal:[88,96,86],stal:[52,70,62],ring:[112,160,126],stall:[180,150,132],work:[196,160,142],mark:[180,186,164],tower:[160,290,272]};
const cache=new Map();
let kept=-1;
function tex(name,v=0,k=0,scale=2){if(kept!==k){cache.clear();kept=k}const key=name+v+'/'+k+'@'+scale;if(cache.has(key))return cache.get(key);const [w,h,f]=BOX[name],c=mk(w*scale,h*scale),x=c.getContext('2d');x.scale(scale,scale);x.translate(w/2-(name==='house'?12:0),f);
 Z=TH[k]||TH[0];const r=rng(name.length*977+v*131+5);if(name==='house')house(x,v);else if(name==='mill')mill(x);else if(name==='sails')sails(x);else if(name==='cave')cave(x,r);else ART[name](x,r,v);cache.set(key,c);return c}

// ---- mieszkańcy: gładkie figurki w stylu pupili ----
const P=(d,f='none',w=3.4)=>'<path d="'+d+'" fill="'+f+'" stroke-width="'+w+'"/>',O=(x,y,a,b,f,w=0)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'" stroke-width="'+w+'"/>';
function person(o){const {skin,coat,dark,hair,hat='',back='',extra='',beard='',front=''}=o;
 return '<svg viewBox="0 0 120 138" aria-hidden="true" stroke="#1b2233" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">'+O(60,130,36,7,'#0a182655')+back
 +P('M41 112V127Q42 131 57 130L58 112Z',dark)+P('M79 112V127Q78 131 63 130L62 112Z',dark)
 +P('M34 116Q32 82 46 74H74Q88 82 86 116Q60 126 34 116Z',coat)+P('M75 77Q86 88 83 116Q75 120 68 120Q80 98 75 77Z','#0002',0)+front
 +P('M40 80Q24 92 26 106Q31 112 36 105Q36 97 44 91Z',coat)+P('M80 80Q96 92 94 106Q89 112 84 105Q84 97 76 91Z',coat)+O(30,108,6,6,skin,3)+O(90,108,6,6,skin,3)
 +P('M28 48Q28 14 60 14T92 48Q92 80 60 80T28 48Z',skin)+P('M80 24Q92 34 90 52Q86 76 62 79Q84 62 80 24Z','#7a321a18',0)+hair
 +O(47,52,5,7,'#1b2233')+O(73,52,5,7,'#1b2233')+O(45,49,2,2.4,'#fff')+O(71,49,2,2.4,'#fff')+O(38,62,5,3,'#ff7f7266')+O(82,62,5,3,'#ff7f7266')
 +(beard||P('M53 64Q60 71 67 64','none',3))+hat+extra+'</svg>'}
const shortHair=c=>P('M28 47Q24 12 60 11T92 47Q86 31 72 28Q58 38 42 30Q32 36 28 47Z',c),longBack=c=>P('M27 44Q18 82 30 92Q60 100 90 92Q102 82 93 44Z',c),apron=c=>P('M46 82H74L78 118Q60 123 42 118Z',c,2.6);
const cap=(c,d)=>P('M27 34Q26 4 60 4T93 34Q60 24 27 34Z',c)+P('M24 35Q60 21 96 35Q95 43 90 42Q60 30 30 42Q24 42 24 35Z',d);
const straw=(c,b)=>P('M12 37Q60 14 108 37Q104 47 60 38Q16 47 12 37Z',c)+P('M34 31Q34 3 60 3T86 31Q60 23 34 31Z',c)+P('M34 31Q60 21 86 31L86 25Q60 16 34 25Z',b,2.4);
const FOLK={
 // kowal, Mira, gospodyni
 t0:()=>person({skin:'#e9ab7d',coat:'#c9583f',dark:'#4a3b45',hair:shortHair('#5a3226'),beard:P('M34 58Q36 92 60 92T86 58Q78 66 70 62Q60 58 50 62Q42 66 34 58Z','#7a4029')+P('M54 68Q60 72 66 68','none',2.6),front:apron('#7c5140'),extra:P('M91 112L103 70 109 72 97 114Z','#a8713f')+P('M92 62L115 69 111 82 88 75Z','#8f9bb0')+P('M93 65L113 71 112 74 92 68Z','#dfe8f2',0)}),
 t1:()=>person({skin:'#ffd2a6',coat:'#3fa198',dark:'#385065',back:longBack('#7a4a33'),hair:shortHair('#8c573b'),hat:cap('#45b0a2','#2a7f7c')+P('M80 12Q92 -4 98 4Q96 16 82 19Z','#ffe07a',2.6),front:P('M50 78L60 92 70 78Z','#fff3d8',2.4)+O(60,96,4,4,'#ffd766',2.4),extra:P('M88 92L108 88 111 110 91 114Z','#fff6dc')+P('M94 96l11-2M95 102l11-2M96 108l8-2','none',2)}),
 t2:()=>person({skin:'#f6bf96',coat:'#8a63b8',dark:'#4b3a5e',back:O(60,8,14,12,'#c9793f',3.4),hair:shortHair('#d98a48'),front:apron('#fff4e2')+P('M52 98H68V108H52Z','#f0d3b0',2),extra:P('M12 98H28V116H12Z','#d79a55')+P('M12 102H6V111H12','none',3)+O(20,97,10,5,'#fffbe8',2.6)}),
 '0n0':()=>person({skin:'#f8c596',coat:'#f0bd48',dark:'#7a4a2c',back:longBack('#a5532c'),hair:shortHair('#b9632f'),hat:straw('#f6de96','#c2643a'),front:apron('#fff5dd'),extra:P('M84 101H107V121Q95 126 84 121Z','#f29c33')+P('M82 96H109V103H82Z','#fff1c0',2.8)+O(15,34,6,4,'#ffd23f',2.4)+O(12,29,4,3,'#eaf8ff',1.8)+O(104,16,6,4,'#ffd23f',2.4)+O(107,11,4,3,'#eaf8ff',1.8)}),
 '0n1':()=>person({skin:'#ffd2a6',coat:'#4f7fd0',dark:'#35507f',hair:shortHair('#e0763a'),hat:cap('#3d6dba','#254680')+O(60,20,6,6,'#ffd766',2.4),front:P('M44 78L82 116','none',5),extra:P('M72 100H104V122H72Z','#c38350')+P('M72 100L88 113 104 100Z','#a0653a')+O(88,112,3.4,3.4,'#ffd766',2)+P('M8 96L30 91 33 106 11 111Z','#fffbe8')+O(21,101,3,3,'#dd4b45',0)}),
 '0n2':()=>person({skin:'#e8b088',coat:'#6d929e',dark:'#465765',hair:'',beard:P('M31 54Q30 100 60 104T89 54Q82 67 71 63Q60 57 49 63Q38 67 31 54Z','#f1f3f4')+P('M54 68Q60 72 66 68','none',2.6),hat:straw('#4c8b64','#2f6448')+P('M80 20Q92 4 97 12Q94 23 82 26Z','#ff955a',2.4)+P('M39 43Q46 39 52 43M68 43Q74 39 81 43','none',4),extra:P('M98 130L107 14','none',7)+P('M98 130L107 14','#c98f55',3)+P('M107 15Q123 50 113 82','none',1.6)+O(113,86,5,7,'#ff6464',2.4)}),
 '1n0':()=>person({skin:'#f3c49c',coat:'#4f8f6a',dark:'#3a4a4a',back:longBack('#6e4a5c'),hair:shortHair('#8a5c70'),hat:P('M10 38Q14 0 60 0T110 38Q60 22 10 38Z','#c9553f')+O(36,17,7,5,'#fff3e0',0)+O(66,11,8,5,'#fff3e0',0)+O(90,25,5,4,'#fff3e0',0),front:P('M34 78Q60 100 86 78L80 74H40Z','#7fc09a',2.6),extra:P('M84 102H110V120Q97 126 84 120Z','#b98250')+P('M86 102Q97 84 108 102','none',3)+O(92,100,6,4,'#e8614a',2.2)+O(103,100,5,4,'#f1e4cc',2.2)}),
 '1n1':()=>person({skin:'#e6b088',coat:'#8a6a4a',dark:'#4a3c3c',hair:shortHair('#a9744a'),beard:P('M36 62Q38 88 60 88T84 62Q72 68 60 64Q48 68 36 62Z','#a9744a')+P('M54 70Q60 74 66 70','none',2.6),front:apron('#c9a06c')+P('M52 100H68V110H52Z','#a87a4a',2),extra:P('M92 116L104 78','none',7)+P('M92 116L104 78','#d9a868',3.4)+O(106,70,8,10,'#e2b67a')+P('M8 100H32V108H8Z','#d9a868')}),
 '1n2':()=>person({skin:'#ffd8b4',coat:'#6a7fd0',dark:'#3c4478',back:O(24,40,11,15,'#f3d06a')+O(96,40,11,15,'#f3d06a'),hair:shortHair('#f7dc80'),front:P('M52 80L60 90 68 80Z','#fff3d8',2.4),extra:P('M82 92H108V120Q95 126 82 120Z','#bff6ff99')+P('M84 86H106V93H84Z','#b98250')+O(90,106,3.5,3.5,'#fff176',0)+O(100,112,3.5,3.5,'#d8ff7a',0)+O(97,100,2.6,2.6,'#fff7b0',0)+O(16,24,3.4,3.4,'#e8ff8a',0)+O(106,30,3.4,3.4,'#e8ff8a',0)}),
 '2n0':()=>person({skin:'#c98a5c',coat:'#d9574a',dark:'#7a3040',back:P('M26 40Q10 96 28 108L92 108Q110 96 94 40Z','#f0b44a'),hair:'',hat:P('M24 44Q18 2 60 2T96 44Q82 26 60 28Q36 28 24 44Z','#f0b44a')+P('M27 30Q60 14 93 30','none',2.6)+O(60,16,6,7,'#4fd8c8',2.6),front:P('M40 80L80 112 84 104 48 76Z','#ffd98a',2.4),extra:P('M82 98L110 92 113 114 85 120Z','#fff1cc')+P('M88 102l8 6 10-9','none',2)}),
 '2n1':()=>person({skin:'#f2bf94',coat:'#c9a86a',dark:'#7a5f3c',hair:shortHair('#d8d8d8'),beard:P('M44 66Q60 58 76 66Q70 72 60 69Q50 72 44 66Z','#e8e8e8')+P('M55 74Q60 77 65 74','none',2.4),hat:P('M10 34Q60 18 110 34Q104 44 60 34Q16 44 10 34Z','#f1e2ba')+P('M30 29Q32 0 60 0T90 29Q60 20 30 29Z','#fff2d0')+P('M30 28Q60 19 90 28L89 21Q60 12 31 21Z','#a8764a',2.4),extra:O(47,52,10,10,'#ffffff44',2.6)+O(73,52,10,10,'#ffffff44',2.6)+P('M57 52H63','none',2.6)+P('M98 126V74','none',7)+P('M98 126V76','#b98250',3)+P('M88 76Q88 50 98 48Q108 50 108 76Z','#a8b4c4')}),
 '2n2':()=>person({skin:'#b87a50',coat:'#46a8b8',dark:'#2c5f78',hair:shortHair('#33262c'),hat:P('M28 40Q60 26 92 40L91 31Q60 17 29 31Z','#fff3da')+P('M92 36L104 46 98 52 90 41Z','#fff3da',2.6),front:P('M42 98Q60 106 80 98V106Q60 114 40 106Z','#ffd166',2.4),extra:P('M6 98Q4 122 20 122T34 98L28 92H12Z','#d98a52')+O(20,92,9,3.5,'#7fe6f0',2.4)+P('M86 98Q84 122 100 122T114 98L108 92H92Z','#d98a52')+O(100,92,9,3.5,'#7fe6f0',2.4)}),
 '3n0':()=>person({skin:'#f6c8a4',coat:'#2f5a94',dark:'#23344f',back:longBack('#c8562f'),hair:shortHair('#dd6c3a'),hat:P('M22 32Q18 6 60 4T98 32Q60 18 22 32Z','#f7fafc')+P('M26 34Q60 18 94 34Q96 44 60 34Q24 44 26 34Z','#1f3558')+O(60,20,6,6,'#ffd766',2.4),front:P('M60 76V118','none',2.4)+O(52,90,2.6,2.6,'#ffd766',1.6)+O(68,90,2.6,2.6,'#ffd766',1.6)+O(52,104,2.6,2.6,'#ffd766',1.6)+O(68,104,2.6,2.6,'#ffd766',1.6),extra:P('M80 104L108 88 112 95 84 111Z','#c9a05a')+P('M105 86L114 82 119 92 110 97Z','#8fe4ff')}),
 '3n1':()=>person({skin:'#f0c0a0',coat:'#7a94a8',dark:'#445668',hair:'',beard:P('M34 60Q36 90 60 90T86 60Q74 68 60 64Q46 68 34 60Z','#eef6fa')+P('M55 70Q60 73 65 70','none',2.4),hat:P('M24 38Q20 2 60 2T96 38Q60 20 24 38Z','#8a5a44')+P('M20 40Q60 18 100 40L98 28Q60 10 22 28Z','#f4eadc')+P('M20 36Q14 62 24 72Q34 70 32 42Z','#f4eadc')+P('M100 36Q106 62 96 72Q86 70 88 42Z','#f4eadc'),extra:P('M88 104L102 66 116 60 118 74 98 108Z','#ffd27a')}),
 '3n2':()=>person({skin:'#ffd0ac',coat:'#e0608a',dark:'#51426c',back:O(60,48,46,44,'#fff6ee'),hair:shortHair('#4c3444'),front:P('M60 76V118','none',2.4)+P('M42 112Q60 120 82 112V118Q60 126 38 118Z','#fff6ee',2.4),extra:O(20,116,14,11,'#dfe8f0')+O(16,100,11,10,'#f7fbff')+P('M7 95L6 82 15 91ZM18 91L27 83 25 96Z','#8a9cb0',2.6)+O(12,99,1.8,2.2,'#1b2233',0)+O(20,99,1.8,2.2,'#1b2233',0)+O(15,104,2.6,2,'#1b2233',0)}),
 '4n0':()=>person({skin:'#e2a078',coat:'#6a4a54',dark:'#38282f',back:P('M26 60Q14 88 22 102Q32 104 34 72Z','#e2622e')+P('M94 60Q106 88 98 102Q88 104 86 72Z','#e2622e'),hair:shortHair('#f0783a'),hat:P('M28 34Q60 20 92 34','none',7)+O(46,28,10,8,'#7fd8f0')+O(74,28,10,8,'#7fd8f0'),front:apron('#a8683c'),extra:P('M92 122L102 66 109 67 99 123Z','#a8713f')+P('M86 48L122 54 118 76 82 70Z','#8f9bb0')+P('M89 53L117 58 116 62 88 57Z','#e8eef6',0)}),
 '4n1':()=>person({skin:'#d99a6c',coat:'#fff3e6',dark:'#4c3a48',hair:shortHair('#2c2228'),beard:P('M42 65Q50 58 60 64Q70 58 78 65Q70 71 60 67Q50 71 42 65Z','#2c2228',2)+P('M55 73Q60 76 65 73','none',2.4),hat:P('M32 32Q14 20 28 6Q42 -4 60 4Q78 -4 92 6Q106 20 88 32Z','#ffffff')+P('M32 34Q60 24 88 34L87 24Q60 15 33 24Z','#ffe1cc',2.6),front:P('M48 76L60 88 72 76Z','#e0483c',2.6),extra:O(100,96,17,7,'#4a4656')+P('M86 98L70 110','none',6)+P('M94 92Q92 80 100 74Q99 82 106 80Q112 88 106 93Z','#ff9a3c',2.6)}),
 '4n2':()=>person({skin:'#e8bfa4',coat:'#8a8492',dark:'#4a4654',back:P('M22 52Q18 2 60 2T98 52L94 96H26Z','#5f5a6c'),hair:shortHair('#c9c4cc'),front:P('M36 82Q60 100 84 82L78 74H42Z','#5f5a6c',2.6),extra:P('M84 96H110V120Q97 126 84 120Z','#e8f4f899')+P('M86 110H108V119Q97 124 86 119Z','#7a7480',2)+P('M86 90H108V97H86Z','#c98a52')+O(18,30,2.6,2.6,'#ffb04a',0)+O(104,22,2.6,2.6,'#ffb04a',0)}),
 '5n0':()=>person({skin:'#efc7ac',coat:'#7a5a94',dark:'#403450',back:O(60,6,15,13,'#c8c4d0',3.4),hair:shortHair('#dcd8e2'),front:P('M46 78L60 92 74 78Z','#fff3e6',2.4),extra:O(47,53,10,9,'#ffffff44',2.6)+O(73,53,10,9,'#ffffff44',2.6)+P('M57 53H63','none',2.6)+P('M78 94L96 98 114 92V114L96 121 78 116Z','#a8483c')+P('M81 92L96 96 111 90V110L96 116 81 111Z','#fff6e0',2.4)+P('M96 96V116','none',2)}),
 '5n1':()=>person({skin:'#dcae8c',coat:'#3f4660',dark:'#292d42',back:P('M30 66Q14 110 22 122H98Q106 110 90 66Z','#2c3148'),hair:shortHair('#1f1c2a'),front:P('M44 78Q60 92 76 78L72 72H48Z','#8a5fb8',2.6),extra:O(98,72,13,10,'#2a2c40')+O(102,58,8,8,'#2a2c40')+P('M109 56L119 60 109 63Z','#ffb03c',2)+O(104,56,2,2.4,'#fff',0)+P('M88 72L78 82 92 80Z','#2a2c40',2.4)+P('M8 104L28 100 30 108 10 113Z','#e2c08a',2.6)}),
 '5n2':()=>person({skin:'#e6b792',coat:'#9a4a4c',dark:'#4a3a4c',back:longBack('#8a4a34'),hair:shortHair('#a85a3c'),hat:P('M24 44Q18 2 60 2T96 44L84 38Q60 26 36 38Z','#b0b4c4')+P('M56 2H64V34H56Z','#d98a4a',2.4)+P('M60 2Q70 -10 90 0Q82 10 64 10Z','#d2484a',2.6),front:P('M40 78Q60 90 80 78L76 102Q60 110 44 102Z','#b0b4c4',2.8)+P('M52 90L60 98 70 84','none',2.6),extra:P('M104 132V40','none',7)+P('M104 132V42','#b98250',3)+P('M104 14L114 38 104 48 94 38Z','#d4dae6')+P('M104 48Q92 44 90 56Q98 60 104 56Z','#b0b4c4',2.4)}),
 '6n0':()=>person({skin:'#d8a47c',coat:'#e8ecfa',dark:'#7a84b8',back:longBack('#33306c'),hair:shortHair('#443f8c'),hat:P('M26 42Q26 4 60 4T94 42','none',5)+O(26,50,7,10,'#7ff0ff')+O(94,50,7,10,'#7ff0ff')+P('M27 56Q32 74 46 72','none',2.6),front:P('M44 84H76V98H44Z','#4f62c0',2.6)+O(52,91,3,3,'#ff8a7a',0)+O(61,91,3,3,'#ffe27a',0)+O(70,91,3,3,'#7ff0c0',0),extra:P('M82 92L112 88 115 112 85 116Z','#283070')+P('M87 97L107 94M88 104L102 102','none',2.4)+O(107,106,3,3,'#7ff0ff',0)}),
 '6n1':()=>'<svg viewBox="0 0 120 138" aria-hidden="true" stroke="#1b2233" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">'+O(60,130,34,7,'#0a182655')+P('M44 110V126H56V110M64 110V126H76V110','#7a86b0')+P('M36 76H84Q90 96 84 114H36Q30 96 36 76Z','#d6def4')+P('M44 86H76V104H44Z','#2a3468',2.6)+P('M48 98L55 91 61 99 67 90 73 96','none',2.6)+P('M36 82Q20 90 24 108M84 82Q100 90 96 108','none',9)+P('M36 82Q20 90 24 108M84 82Q100 90 96 108','none',3)+O(24,110,7,7,'#8f9ccc')+O(96,110,7,7,'#8f9ccc')+P('M60 20V8','none',4)+O(60,7,6,6,'#ff7a6a')+P('M26 32Q26 20 38 20H82Q94 20 94 32V60Q94 72 82 72H38Q26 72 26 60Z','#eef2ff')+P('M34 34Q34 28 42 28H78Q86 28 86 34V54Q86 62 78 62H42Q34 62 34 54Z','#1f2a58')+O(48,43,6,7,'#7ff0ff',0)+O(72,43,6,7,'#7ff0ff',0)+'<path d="M52 54Q60 60 68 54" fill="none" stroke="#7ff0ff" stroke-width="3"/>'+O(22,46,5,9,'#8f9ccc')+O(98,46,5,9,'#8f9ccc')+'</svg>',
 '6n2':()=>person({skin:'#f2c4a8',coat:'#5a3f9c',dark:'#2f2660',back:longBack('#c04fa0'),hair:shortHair('#e46cc0'),hat:P('M28 34Q60 20 92 34','none',6)+O(47,28,10,8,'#ffd27a')+O(73,28,10,8,'#ffd27a'),front:P('M60 76V118','none',2.6)+P('M42 78L60 90 78 78L74 72H46Z','#7ff0ff',2.6),extra:P('M84 104L98 88 104 94 112 84 116 100 100 116Z','#ffe27a')}),
 '7n0':()=>person({skin:'#f4c090',coat:'#d8603c',dark:'#5a6a34',back:longBack('#7a4a2c'),hair:shortHair('#94592f'),hat:straw('#f8dc86','#6aa03c')+O(88,26,6,6,'#e8493c',2.4),front:apron('#fff0cf'),extra:P('M82 100H112V120Q97 127 82 120Z','#b98250')+O(88,98,6,6,'#e8493c',2.4)+O(98,95,6,6,'#f5b02c',2.4)+O(107,98,5.5,5.5,'#a8cc3c',2.4)}),
 '7n1':()=>person({skin:'#f5cdb0',coat:'#2f3348',dark:'#23263a',hair:P('M28 47Q24 12 60 11T92 47Q88 30 60 24Q32 30 28 47Z','#8a8a98'),front:P('M46 76L60 112 74 76Z','#ffffff',2.4)+P('M50 80L60 85 70 80V91L60 86 50 91Z','#c8384c',2.4),extra:O(73,52,10,10,'#ffffff44',2.4)+P('M82 58Q88 68 84 78','none',1.8)+P('M78 92H118V98H78Z','#d9dfea')+P('M90 80H106Q106 92 98 92T90 80Z','#ffffff',2.6)+P('M94 74Q92 70 96 66M101 74Q99 70 103 66','none',2)}),
 '7n2':()=>person({skin:'#cdb4a4',coat:'#7c8290',dark:'#484d5a',back:P('M18 58Q12 0 60 0T102 58L98 122H22Z','#5c6270'),hair:P('M26 48Q24 8 60 8T94 48Q84 22 60 22T26 48Z','#5c6270'),front:P('M58 78L46 120M62 78L74 120','none',2.4)+O(60,78,5,5,'#c8d88a',2.4),extra:P('M100 130V62Q100 50 110 52','none',7)+P('M100 130V62Q100 50 110 52','#9a7a5c',3)})
};
const npc=(key,k=0)=>{const f=FOLK[key[0]==='t'?key:k+key];return f?f():null};

// ---- teren ----
function build(o){
 const {N,H,cells,seed}=o,B=TH[o.theme||0]||TH[0],W=N*S,T=H*S,Q=4,FW=N*Q,FH=H*Q,cell=(x,y)=>x<0||y<0||x>=N||y>=H?'e':cells[y*N+x];
 const n1=noise(seed%9973+1,4,4),n2=noise(seed%9973+9,16,3);
 const field=(test,passes=2)=>{let a=new Float32Array(FW*FH);for(let y=0;y<FH;y++)for(let x=0;x<FW;x++)a[y*FW+x]=test(cell(x>>2,y>>2))?1:0;
  for(let p=0;p<passes;p++){const b=new Float32Array(FW*FH);for(let y=0;y<FH;y++)for(let x=0;x<FW;x++){let s=0;for(let d=-1;d<=1;d++)s+=a[y*FW+Math.max(0,Math.min(FW-1,x+d))];b[y*FW+x]=s/3}for(let y=0;y<FH;y++)for(let x=0;x<FW;x++){let s=0;for(let d=-1;d<=1;d++)s+=b[Math.max(0,Math.min(FH-1,y+d))*FW+x];a[y*FW+x]=s/3}}return a};
 const road=field(c=>c==='l'||c==='a'||c==='p'||c==='b'||c==='H',3),wet=field(c=>c==='r'||c==='w'||c==='b',3),town=field(c=>c==='p'||c==='H',2),wood=field(c=>c==='t'||c==='e'||c==='v',9),mist=cells.includes('v')?field(c=>c==='v',6):null;
 const get=(f,x,y)=>{x=x*Q/S-.5;y=y*Q/S-.5;x=x<0?0:x>FW-1.001?FW-1.001:x;y=y<0?0:y>FH-1.001?FH-1.001:y;const a=x|0,b=y|0,u=x-a,v=y-b,i=b*FW+a,p=f[i],q=f[i+1],r=f[i+FW],s=f[i+FW+1];return p+(q-p)*u+(r-p+(p-q-r+s)*u)*v};
 const C={g0:hex(B.g[0]),g1:hex(B.g[1]),g2:hex(B.g[2]),wood:hex(B.g[3]),r0:hex(B.r[0]),r1:hex(B.r[1]),w0:hex(B.w[0]),w1:hex(B.w[1]),w2:hex(B.w[2]),bank:hex(B.bank[0]),bank2:hex(B.bank[1]),sand:hex(B.sand),town:hex(B.town),foam:hex(B.foam),rip:hex(B.rip),wall:hex(B.rock[2]),face:hex(B.rock[1])};
 const wall=B.cave?field(c=>c==='e',1):null,wallAt=(x,y)=>get(wall,x+wob(x+11,y)*20,y+wob(y+5,x)*14)-.5;
 // jedna próbka gruntu; światło pada z lewej z góry
 const wob=(x,y)=>(at(n2,x*.42,y*.42)-.5);
 const wetAt=(x,y)=>get(wet,x+wob(x,y)*16,y+wob(y+90,x)*16)-.5;
 const roadAt=(x,y)=>get(road,x+wob(x+40,y)*26,y+wob(y,x+70)*26)-.5+wob(x*2.3,y*2.3)*.12;
 function ground(px,x,y,i){
  const a=at(n1,x*.13,y*.13),b=at(n2,x*.5,y*.5),f=at(n2,x*2.3+31,y*1.2),wd=get(wood,x,y);
  let t=ease(.25,.8,a*.62+b*.38),r=C.g0[0]+(C.g1[0]-C.g0[0])*t,g=C.g0[1]+(C.g1[1]-C.g0[1])*t,l=C.g0[2]+(C.g1[2]-C.g0[2])*t;
  t=ease(.62,.95,a*.5+f*.5)*.5;r+=(C.g2[0]-r)*t;g+=(C.g2[1]-g)*t;l+=(C.g2[2]-l)*t;
  t=ease(.2,.75,wd)*.55;r+=(C.wood[0]-r)*t;g+=(C.wood[1]-g)*t;l+=(C.wood[2]-l)*t;
  // łagodne pagórki
  let sh=1+(at(n1,x*.13-1.5,y*.13-1.5)-a)*-1.5+(f-.5)*.12;
  const R=roadAt(x,y);t=ease(-.05,.03,R);
  if(t>0){const pb=at(n2,x*1.7,y*1.7),u=ease(.2,.85,pb*.6+a*.4),tw=ease(.45,.6,get(town,x,y)),c0=C.r0[0]+(C.r1[0]-C.r0[0])*u,c1=C.r0[1]+(C.r1[1]-C.r0[1])*u,c2=C.r0[2]+(C.r1[2]-C.r0[2])*u;
   let q0=c0+(C.town[0]-c0)*tw,q1=c1+(C.town[1]-c1)*tw,q2=c2+(C.town[2]-c2)*tw;
   // trawa leży wyżej niż droga: cień pod górnym brzegiem, jasny dolny
   const up=ease(.06,-.05,roadAt(x-4,y-9))*.42,lo=ease(.06,-.05,roadAt(x+3,y+8))*.13;const k=1-up+lo;q0*=k;q1*=k;q2*=k;
   r+=(q0-r)*t;g+=(q1-g)*t;l+=(q2-l)*t}
  const w=wetAt(x,y);
  if(w>-.2){t=ease(-.2,-.05,w)*(R>0?.2:.85);r+=(C.sand[0]-r)*t;g+=(C.sand[1]-g)*t;l+=(C.sand[2]-l)*t}
  if(w>-.02){const north=wetAt(x,y-21),wall=ease(.03,-.02,north),dp=ease(.02,.5,w)*.8+(b-.5)*.3;let q0,q1,q2;
   if(dp<.5){const z=Math.max(0,dp*2);q0=C.w0[0]+(C.w1[0]-C.w0[0])*z;q1=C.w0[1]+(C.w1[1]-C.w0[1])*z;q2=C.w0[2]+(C.w1[2]-C.w0[2])*z}else{const z=dp*2-1;q0=C.w1[0]+(C.w2[0]-C.w1[0])*z;q1=C.w1[1]+(C.w2[1]-C.w1[1])*z;q2=C.w1[2]+(C.w2[2]-C.w1[2])*z}
   // fale i piana przy brzegu
   const rip=at(n2,x*.55+9,y*1.7);if(rip>.7){const z=(rip-.7)*1.7;q0+=(C.rip[0]-q0)*z;q1+=(C.rip[1]-q1)*z;q2+=(C.rip[2]-q2)*z}
   const foam=ease(.11,.05,w)*ease(-.01,.03,w)*(.55+b*.5);q0+=(C.foam[0]-q0)*foam;q1+=(C.foam[1]-q1)*foam;q2+=(C.foam[2]-q2)*foam;
   // skarpa pod północnym brzegiem
   if(wall>0){const d=wetAt(x,y-10),z=ease(.04,-.03,d),e=.75+f*.5;const h0=(C.bank2[0]+(C.bank[0]-C.bank2[0])*z)*e,h1=(C.bank2[1]+(C.bank[1]-C.bank2[1])*z)*e,h2=(C.bank2[2]+(C.bank[2]-C.bank2[2])*z)*e;q0+=(h0-q0)*wall;q1+=(h1-q1)*wall;q2+=(h2-q2)*wall}
   else{const s=ease(.05,-.02,wetAt(x-6,y-32))*.28;q0*=1-s;q1*=1-s;q2*=1-s}
   t=ease(-.02,.012,w);r+=(q0-r)*t;g+=(q1-g)*t;l+=(q2-l)*t;sh=1+(sh-1)*(1-t)}
  if(wall){const v=wallAt(x,y);if(v>-.02){const down=wallAt(x,y+34),face=ease(.04,-.04,down),n=.72+a*.35+f*.3,y0=ease(.05,-.3,down);let q0=C.wall[0]*n*.8,q1=C.wall[1]*n*.8,q2=C.wall[2]*n*.8;const z=(.62+b*.5)*(1.05-y0*.45)*(at(n2,x*1.6,y*.35)>.72?.72:1);q0+=(C.face[0]*z-q0)*face;q1+=(C.face[1]*z-q1)*face;q2+=(C.face[2]*z-q2)*face;const rim=ease(.09,.02,Math.abs(down-.03))*.35*(1-ease(-.02,-.12,down));q0+=(255-q0)*rim*.5;q1+=(255-q1)*rim*.5;q2+=(255-q2)*rim*.5;const u=ease(-.02,.03,v);r+=(q0-r)*u;g+=(q1-g)*u;l+=(q2-l)*u;sh=1+(sh-1)*(1-u)}else{const z=ease(-.1,.1,wallAt(x-5,y-20))*.42;sh*=1-z}}
  // poza brzegiem krainy teren ginie w ciemnej mgle
  if(mist){const m=ease(.12,.8,get(mist,x,y)+(a-.5)*.25);r=r*sh*(1-m)+13*m;g=g*sh*(1-m)+30*m;l=l*sh*(1-m)+40*m;sh=1}
  px[i]=r*sh;px[i+1]=g*sh;px[i+2]=l*sh;px[i+3]=255}

 // ---- bryły ----
 const objs=[],round=new Map(),put=(name,v,x,y,s=1,extra={})=>{const [w,h,f]=BOX[name];const ob={name,v,x,y,w:w*s,h:h*s,oy:f/h,ox:name==='house'?(w/2-12)/w:.5,z:y-47,tall:h*s>70,...extra};objs.push(ob);return ob};
 for(let y=0;y<H;y++)for(let x=0;x<N;x++){const c=cell(x,y),r=rng(seed%65521+y*311+x*17),u=x*S+27,v=y*S+46;
  if(c==='t'||c==='e'){const q=r(),fx=u+(r()-.5)*24,fy=v+(r()-.5)*14,s=.86+r()*.34,edge=c==='e';
   if(edge&&r()<.12&&x&&y&&x<N-1&&y<H-1)continue;
   const set=edge?B.edge||B.trees:B.trees;if(!set.length)continue;const [kind,vn]=set.find(a=>q<a[2])||set.at(-1),vv=vn>1?Math.floor(r()*vn):0;put(kind,vv,fx,fy,s);round.set(y*N+x,[fx,fy-19,14])}
  else if(c==='s'){const fx=u+(r()-.5)*14,fy=v+(r()-.5)*8;put('rock',Math.floor(r()*3),fx,fy,.85+r()*.3);round.set(y*N+x,[fx,fy-21,20])}
  else if(c==='x'){const fx=u+(r()-.5)*12,fy=v+(r()-.5)*8;put('crystal',Math.floor(r()*3),fx,fy,.85+r()*.25);round.set(y*N+x,[fx,fy-19,20])}
  else if(c==='c'){put('pillar',r()<.55?0:1,u,v,1);round.set(y*N+x,[u,v-20,16])}
  else if(c==='g'){let q=r();for(const [kind,pr,sc] of B.under){if(q<pr){const z=r();put(kind,kind==='bush'?(z<.35?1:0):kind==='cactus'?Math.floor(z*2):kind==='stal'?0:Math.floor(z*3),u+(r()-.5)*26,v-8+(r()-.5)*24,(sc||1)*(.75+r()*.35));break}q-=pr}}}
 for(const h of o.houses||[])put('house',h.v,h.x,h.y,h.v>2?.86:1);
 for(const l of o.lanterns||[])put('lantern',0,l[0],l[1]);
 for(const l of o.signs||[])put('sign',0,l[0],l[1]);
 for(const [name,v,x,y,sc] of o.props||[])put(name,v,x,y,sc||1);
 for(const l of o.stalls||[])put(l.name,0,l.x,l.y);
 if(o.gate)put('cave',0,o.gate[0],o.gate[1]);
 if(o.exit)put('ring',0,o.exit[0],o.exit[1],1,{z:-1e5,tall:false});
 if(o.relic)put('crystal',0,o.relic[0],o.relic[1],1.55);
 if(o.mill){const own=o.theme||0,m=put(own?'mark':'mill',own,o.mill[0],o.mill[1]);round.set(o.mill[2],[o.mill[0],o.mill[1]-20,30]);if(!own)objs.push({name:'sails',v:0,x:m.x+1,y:m.y-94,w:148,h:148,ox:.5,oy:.5,z:m.z+.2,spin:true})}

 const shade=(c,x,y,rx,ry,a)=>{c.save();c.translate(x,y);c.scale(rx,ry);c.fillStyle=rad(c,0,0,1,'rgba(10,32,38,'+a+')','rgba(10,32,38,'+a*.75+')','rgba(10,32,38,0)');c.fillRect(-1,-1,2,2);c.restore()};
 const castOf={oak:[30,4,58,20,.42],birch:[24,3,44,15,.36],pine:[28,4,52,17,.42],bush:[9,-1,30,11,.32],rock:[12,-2,40,14,.4],pillar:[20,-2,38,11,.38],lantern:[10,-1,20,7,.3],sign:[8,-1,24,7,.3],house:[40,-2,118,30,.46],mill:[34,2,76,23,.44],cave:[18,0,112,26,.46],stall:[22,2,98,20,.42],work:[26,0,106,24,.44],mark:[26,2,96,24,.44],tower:[34,2,120,24,.46],palm:[26,4,48,15,.34],cactus:[14,0,30,9,.32],dead:[22,2,42,12,.32],shroom:[20,3,46,15,.38],crystal:[12,0,42,13,.4],stal:[8,0,22,8,.36]};castOf.fruit=castOf.oak;
 const tuft=(c,x,y,s,col)=>{c.strokeStyle=col;c.lineWidth=1.9;c.lineCap='round';c.beginPath();for(const [d,h] of [[-4,7],[-1.5,10],[1.5,9],[4.5,6]]){c.moveTo(x+d*.35*s,y);c.quadraticCurveTo(x+d*.5*s,y-h*.6*s,x+d*s,y-h*s)}c.stroke()};
 const petals=B.petals;
 function details(c,x0,y0,x1,y1){
  const a=Math.max(0,Math.floor(x0/S)-1),b=Math.min(N-1,Math.floor(x1/S)+1),d=Math.max(0,Math.floor(y0/S)-1),e=Math.min(H-1,Math.floor(y1/S)+1);
  for(let y=d;y<=e;y++)for(let x=a;x<=b;x++){const t=cell(x,y);if(t==='v')continue;const r=rng(seed%4093+y*733+x*29+7),u=x*S,v=y*S,rand=()=>[u+r()*S,v+r()*S];
   if(t==='p'||t==='H'){ // bruk: owalne kamienie
    for(let j=0;j<4;j++)for(let i=0;i<3;i++){const sx=u+i*18+(j%2?9:0)+4+r()*4,sy=v+j*13.5+5+r()*3,k=r();if(get(town,sx,sy)<.6||roadAt(sx,sy)<.08)continue;oval(c,sx+1,sy+1.8,8.6,5.9,B.cob[2]+'99');oval(c,sx,sy,8.2,5.4,mix(B.cob[0],B.cob[1],k));oval(c,sx-1.6,sy-1.4,5,2.5,'#ffffff30')}
    continue}
   for(let i=0;i<8;i++){const [px,py]=rand(),R=roadAt(px,py),w=wetAt(px,py),k=r();if(w>-.1)continue;
    if(R<-.12){if(r()<B.grass)tuft(c,px,py,.8+k*.6,k<.5?B.tuft[0]+'b0':B.tuft[1]+'99')}
    else if(R>.05&&i<3){oval(c,px+.8,py+1.2,2.6+k*2,1.8+k,B.peb[0]+'88');oval(c,px,py,2.5+k*2,1.6+k,k<.5?B.peb[1]:B.peb[2])}
    else if(R<.02&&R>-.07&&k<B.grass*2-.2)tuft(c,px,py+2,1.05,B.tuft[2])}
   if(t==='g'){const zone=o.zones[y*N+x],k=r();
    if(B.crack&&r()<B.crack){let px=u+8+r()*30,py=v+10+r()*30,a=r()*TAU;const pts=[[px,py]];for(let i=0;i<4;i++){a+=(r()-.5)*1.5;px+=Math.cos(a)*11;py+=Math.sin(a)*7;pts.push([px,py])}if(pts.every(q=>roadAt(...q)<-.08&&wetAt(...q)<-.1&&(!wall||wallAt(...q)<-.1)))for(const [col,lw] of [['#ff7a2a44',9],['#c8361c',4.5],['#ffd65a',1.8]]){c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';c.lineJoin='round';c.beginPath();pts.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke()}}
    if(B.spark&&r()<B.spark[1]){const px=u+8+r()*38,py=v+8+r()*38,z=2.5+r()*3;c.fillStyle=B.spark[0]+'cc';c.beginPath();for(let i=0;i<8;i++){const q=i%2?z*.28:z;c.lineTo(px+Math.cos(i*Math.PI/4)*q,py+Math.sin(i*Math.PI/4)*q)}c.fill()}
    if(k<(zone==='laka'?.62:.16)*B.bloom){const col=petals[Math.floor(r()*5)],n=3+Math.floor(r()*4);for(let i=0;i<n;i++){const px=u+12+r()*32,py=v+12+r()*32;if(roadAt(px,py)>-.1||wetAt(px,py)>-.1)continue;c.strokeStyle=B.tuft[0];c.lineWidth=1.8;c.beginPath();c.moveTo(px,py+8);c.lineTo(px,py);c.stroke();oval(c,px+3,py+5,3,1.5,B.tuft[2],-.5);for(let j=0;j<5;j++)oval(c,px+Math.cos(j*1.257)*3,py+Math.sin(j*1.257)*2.6,2.5,2.2,col);oval(c,px,py,1.8,1.6,col==='#ffe066'?'#e8813a':'#ffd34d')}}
    else if(B.fungi&&(B.cave?k<.09:zone==='las'&&k<.36)){const px=u+14+r()*26,py=v+20+r()*24;if(roadAt(px,py)<-.1&&wetAt(px,py)<-.1)for(const [dx,z] of [[0,1],[9,.65]]){shade(c,px+dx+2,py+1,8*z,3*z,.35);c.beginPath();c.roundRect(px+dx-2.6*z,py-8*z,5.2*z,9*z,2);c.fillStyle='#f7edd8';c.fill();c.beginPath();c.ellipse(px+dx,py-8*z,8*z,6.5*z,0,Math.PI,TAU);c.closePath();c.fillStyle=B.fungi;c.fill();c.strokeStyle='#5e1f2a';c.lineWidth=1.6;c.stroke();oval(c,px+dx-3*z,py-11*z,1.5*z,1.2*z,'#fff');oval(c,px+dx+3*z,py-10.4*z,1.2*z,1*z,'#fff')}}}
   if(B.floe&&(t==='w'||t==='r')&&r()<.4){const px=u+12+r()*30,py=v+16+r()*24,z=7+r()*7;if(wetAt(px,py)>.12){const pt=Array.from({length:7},(_,i)=>[px+Math.cos(i*.9)*z*(.8+r()*.4),py+Math.sin(i*.9)*z*.6*(.8+r()*.4)]);poly(c,pt.map(([a,b])=>[a,b+3]),'#5f9cc0',null);poly(c,pt,'#f4fbff','#8fc0da',1.5)}}
   if(t==='w'&&B.lily){const k=r();if(k<.3){const [px,py]=rand();if(wetAt(px,py)>.2){shade(c,px+2,py+3,13,7,.3);c.beginPath();c.ellipse(px,py,11,7,0,.35,TAU-.1);c.lineTo(px,py);c.closePath();c.fillStyle='#57b25a';c.fill();c.strokeStyle='#2d7a48';c.lineWidth=1.6;c.stroke();if(k<.13){for(let j=0;j<6;j++)oval(c,px-2+Math.cos(j)*3.4,py-3+Math.sin(j)*2.4,3.4,2,j%2?'#ffd3e6':'#ff9dc6',j);oval(c,px-2,py-4,1.8,1.5,'#ffe27a')}}}}
   if(B.reed&&(t==='w'||t==='r')&&r()<.75)for(let i=0;i<6;i++){const [px,py]=rand(),w=wetAt(px,py);if(w>-.02&&w<.1&&wetAt(px,py-16)>0){c.strokeStyle=i%2?'#3a7d45':'#7db34f';c.lineWidth=2.2;for(const q of [-3,0,3]){c.beginPath();c.moveTo(px+q,py);c.quadraticCurveTo(px+q,py-9,px+q*1.8,py-17-Math.abs(q));c.stroke()}if(i%3===0){c.strokeStyle='#7a4a30';c.lineWidth=4;c.beginPath();c.moveTo(px,py-15);c.lineTo(px,py-21);c.stroke()}}}}
  if(o.arena)arena(c,o.arena,x0,y0,x1,y1);
  // mosty: łączymy sąsiednie pola w jeden pomost
  for(let y=d;y<=e;y++)for(let x=Math.max(0,a-3);x<=b;x++)if(cell(x,y)==='b'&&cell(x-1,y)!=='b'){let q=x;while(cell(q+1,y)==='b')q++;bridge(c,x*S-13,(q+1)*S+13,y*S)}
  for(const q of objs){const k=castOf[q.name];if(!k||q.x+150<x0||q.x-90>x1||q.y+50<y0||q.y-50>y1)continue;const z=q.w/BOX[q.name][0];shade(c,q.x+k[0]*z,q.y+k[1]*z,k[2]*z,k[3]*z,k[4]);shade(c,q.x+2,q.y-1,Math.min(26,k[2]*.45)*z,8*z,.4)}
  if(B.cave)for(const l of objs){if(l.name!=='crystal'&&l.name!=='shroom'||l.x+100<x0||l.x-100>x1||l.y+80<y0||l.y-80>y1)continue;c.save();c.globalCompositeOperation='screen';c.translate(l.x,l.y-6);c.scale(l.w/88,.6*l.w/88);c.fillStyle=rad(c,0,0,86,B.ore[1]+'66',B.ore[1]+'26',B.ore[1]+'00');c.fillRect(-86,-86,172,172);c.restore()}
  for(const l of o.lanterns||[]){if(l[0]+90<x0||l[0]-90>x1||l[1]+70<y0||l[1]-70>y1)continue;c.save();c.globalCompositeOperation='soft-light';c.translate(l[0],l[1]-8);c.scale(1,.62);c.fillStyle=rad(c,0,0,84,'#ffd873','#ffb84a88','#ffb84a00');c.fillRect(-84,-84,168,168);c.restore()}}
 // kamienny krąg do walki: płyty ułożone w pierścienie i znak krainy pośrodku
 function arena(c,[x,y,rx,ry],x0,y0,x1,y1){if(x+rx+30<x0||x-rx-30>x1||y+ry+40<y0||y-ry-30>y1)return;
  const r=rng(77+(o.theme||0)),at=(a,t)=>[x+Math.cos(a)*rx*t,y+Math.sin(a)*ry*t];shade(c,x+5,y+12,rx*1.12,ry*1.14,.5);oval(c,x,y+9,rx,ry,B.cob[2]);oval(c,x,y,rx,ry,B.cob[2]);
  for(const [t0,t1,n] of [[.8,.98,30],[.58,.775,22],[.36,.555,14]]){const off=r();for(let i=0;i<n;i++){const a=(i+off)/n*TAU,b=(i+.94+off)/n*TAU,p=[];for(let j=0;j<=4;j++)p.push(at(a+(b-a)*j/4,t1));for(let j=4;j>=0;j--)p.push(at(a+(b-a)*j/4,t0));const m=mix(B.cob[0],B.cob[1],r()*.9);poly(c,p,m,mix(m,'#101828',.35),1.6);poly(c,p.slice(0,5).concat([at(b,t1-.03),at(a,t1-.03)]),Math.sin((a+b)/2)<0?'#ffffff33':'#0a142426',null)}}
  oval(c,x,y,rx*.34,ry*.34,mix(B.cob[0],B.cob[1],.7));c.strokeStyle=B.ore[1]+'cc';c.lineWidth=3.5;c.beginPath();c.ellipse(x,y,rx*.29,ry*.29,0,0,TAU);c.stroke();
  c.beginPath();for(let i=0;i<16;i++){const q=at(i*Math.PI/8-Math.PI/2,i%2?.09:i%4?.17:.25);i?c.lineTo(...q):c.moveTo(...q)}c.closePath();c.fillStyle=B.ore[1];c.fill();c.strokeStyle=B.ore[2];c.lineWidth=2;c.stroke();oval(c,x,y,rx*.05,ry*.05,B.ore[0])}
 function bridge(c,a,b,y){const top=y+6,bot=y+48,n=Math.max(3,Math.round((b-a)/11)),w=(b-a)/n,arch=x=>-9*Math.sin((x-a)/(b-a)*Math.PI);
  c.save();c.beginPath();c.moveTo(a,bot+4);c.quadraticCurveTo((a+b)/2,bot-4,b,bot+4);c.lineTo(b,bot+16);c.quadraticCurveTo((a+b)/2,bot+10,a,bot+16);c.fillStyle='#0b2b3a66';c.fill();
  for(let i=0;i<n;i++){const x=a+i*w,h=arch(x+w/2),k=(i*37%10)/10;c.beginPath();c.roundRect(x+.6,top+h,w-1.2,bot-top+5,2.5);c.fillStyle=lin(c,x,0,x+w,0,mix('#e0ab70','#c98d56',k),mix('#b57a49','#a56b40',k));c.fill();c.strokeStyle='#5d3a2a';c.lineWidth=1.8;c.stroke();c.fillStyle='#5d3a2a';c.fillRect(x+w/2-1,top+h+5,2,2);c.fillRect(x+w/2-1,bot+h-4,2,2)}
  for(const [yy,up] of [[top,13],[bot+3,15]]){const rail=(dy,col,lw)=>{c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';c.beginPath();c.moveTo(a+2,yy-dy);c.quadraticCurveTo((a+b)/2,yy-dy-18,b-2,yy-dy);c.stroke()};
   for(const t of [0,.34,.66,1]){const x=a+3+(b-a-6)*t,h=arch(x);c.beginPath();c.roundRect(x-3.6,yy+h-up-4,7.2,up+7,2.5);c.fillStyle='#a06a43';c.fill();c.strokeStyle=INK;c.lineWidth=2.2;c.stroke()}
   rail(up-3,INK,8);rail(up-3,'#d29a62',4)}c.restore()}

 const pause=()=>WORK?null:new Promise(r=>setTimeout(r));
 // rysuje wycinek mapy; praca jest dzielona na paski, żeby nie przycinać gry
 async function paint(x,y,w,h,pw,ph,coarse){
  const q=coarse||.75,gw=Math.max(2,Math.round(w*q)),gh=Math.max(2,Math.round(h*q)),g=mk(gw,gh),gc=g.getContext('2d'),im=gc.createImageData(gw,gh),px=im.data;let t=performance.now();
  for(let j=0;j<gh;j++){const wy=y+(j+.5)*h/gh;for(let i=0;i<gw;i++)ground(px,x+(i+.5)*w/gw,wy,(j*gw+i)*4);if(!WORK&&performance.now()-t>7){await pause();t=performance.now()}}
  gc.putImageData(im,0,0);const cv=mk(pw,ph),c=cv.getContext('2d');c.imageSmoothingQuality='high';c.drawImage(g,0,0,pw,ph);
  if(!coarse){await pause();c.setTransform(pw/w,0,0,ph/h,-x*pw/w,-y*ph/h);details(c,x,y,x+w,y+h)}return cv}
 return {paint,objs,round,W,T,theme:o.theme||0}}
// Rysowanie terenu w osobnym wątku, żeby chód był płynny. Gdy się nie da, liczymy na miejscu w małych porcjach.
function threaded(o){const map=build(o);let w=null,no=0;const wait=new Map();
 const quit=()=>{try{w?.terminate()}catch{}w=null;for(const j of wait.values())map.paint(...j.args).then(j.ok,j.bad);wait.clear()};
 try{if(window.Worker&&window.OffscreenCanvas&&window.createImageBitmap){
  w=new Worker(URL.createObjectURL(new Blob(['('+zp3+')()'],{type:'text/javascript'})));w.postMessage({o});
  w.onmessage=e=>{const j=wait.get(e.data.id);if(!j)return;if(!e.data.bmp)return quit();wait.delete(e.data.id);const b=e.data.bmp,c=mk(b.width,b.height);c.getContext('2d').drawImage(b,0,0);b.close();j.ok(c)};
  w.onerror=e=>{e.preventDefault?.();quit()}}}catch{w=null}
 // miniatura całej mapy z bryłami, do minimapy
 const mini=async(w,h)=>{const c=await ask(0,0,map.W,map.T,w,h,Math.min(.2,w/map.W)),x=c.getContext('2d'),z=w/map.W;x.imageSmoothingQuality='high';for(const q of [...map.objs].sort((a,b)=>a.z-b.z)){const g=1.12;x.drawImage(tex(q.name,q.v,map.theme,.5),(q.x-q.w*g*q.ox)*z,(q.y-q.h*g*q.oy)*z,q.w*g*z,q.h*g*z)}return c};
 const ask=(...args)=>w?new Promise((ok,bad)=>{const id=++no;wait.set(id,{ok,bad,args});w.postMessage({id,args})}):map.paint(...args);
 return {...map,mini,paint:ask,threaded:()=>!!w,stop(){wait.clear();try{w?.terminate()}catch{}w=null}}}
if(WORK){let map=null;self.onmessage=async e=>{const m=e.data;if(m.o){map=build(m.o);return}try{const bmp=(await map.paint(...m.args)).transferToImageBitmap();self.postMessage({id:m.id,bmp},[bmp])}catch{self.postMessage({id:m.id})}};return}
// tło walki z bossem: polana z kamiennym kręgiem, budowlą i roślinami krainy
async function scene(k,w,h,floor,dpr=1){
 const z=Math.max(.9,Math.min(1.35,Math.min(w/1000,h/620))),W=w/z,T=h/z,N=Math.ceil(W/S)+2,H=Math.ceil(T/S)+3,ox=(N*S-W)/2,oy=54,cx=ox+W/2,cy=oy+floor/z-16,rx=Math.min(W*.47,480),ry=Math.min(rx*.34,T*.17),r=rng(31+k*17),cells=[],B=TH[k]||TH[0];
 for(let y=0;y<H;y++)for(let x=0;x<N;x++){const u=x*S+27,v=y*S+27,d=((u-cx)/(rx+60))**2+((v-cy)/(ry+62))**2,far=v<cy-ry-20,side=Math.abs(u-cx)>rx+20;
  cells.push(d<1?'a':v>cy+ry+20?'g':(far?r()<.62:side&&r()<.45)?(k===4||k===6?(r()<.5?'x':'s'):r()<.86?'t':'s'):'g')}
 const m=[cx+(W<700?0:-W*.17),cy-ry-46],cell=(x,y)=>Math.floor(y/S)*N+Math.floor(x/S);for(let b=-1;b<=2;b++)for(let a=-2;a<=2;a++){const i=cell(m[0]+a*S,m[1]+b*S);if(cells[i]&&cells[i]!=='a')cells[i]='g'}
 const map=threaded({N,H,cells,theme:k,seed:4001+k*53,zones:[],arena:[cx,cy,rx,ry],mill:[m[0],m[1],-1],lanterns:[[cx-rx*.93,cy-ry*.62],[cx+rx*.93,cy-ry*.62]],props:[['pillar',0,cx-rx*.7,cy-ry*.98,1.1],['pillar',1,cx+rx*.72,cy-ry*.96,1.1]]});
 const pw=Math.round(w*dpr),ph=Math.round(h*dpr);try{const cv=await map.paint(ox,oy,W,T,pw,ph),c=cv.getContext('2d');c.setTransform(pw/W,0,0,ph/T,-ox*pw/W,-oy*ph/T);c.imageSmoothingQuality='high';
  for(const q of map.objs.sort((a,b)=>a.z-b.z))c.drawImage(tex(q.name,q.v,k),q.x-q.w*q.ox,q.y-q.h*q.oy,q.w,q.h);return cv}finally{map.stop()}}
window.ZP3={build:threaded,scene,tex,BOX,npc,worlds:[0,1,2,3,4,5,6,7],caves:true};
})();
