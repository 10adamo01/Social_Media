const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const src=fs.readFileSync('pets-game.js','utf8');
let pc=src;
for(const [a,b] of JSON.parse(fs.readFileSync('pets-pc/pliki/pc/latki.json')).latki['pets-game.js']){
 assert(pc.includes(a));pc=pc.replace(a,()=>b)
}
for(const s of [src,pc]){
 new vm.Script(s);
 const ctx={slots:Array(6).fill(0),setOf:()=>({mult:1}),trainedStat:()=>0,blow:()=>10,critP:()=>0,pace:()=>2000,vital:()=>1000,armor:()=>1,dodgeP:()=>0,Math:Object.assign(Object.create(Math),{random:()=>.5}),BOSS:{hp:Array(8).fill(1000),arm:Array(8).fill(0),atk:Array(8).fill(10)}};
 vm.runInNewContext(s.slice(s.indexOf('function sparring('),s.indexOf('const ROUND=2000'))+s.slice(s.indexOf('const seals29='),s.indexOf('function book29')),ctx);
 assert.equal(new Set(Array.from({length:8},(_,i)=>ctx.sealArt29(i,false))).size,8);
 for(let k=0;k<8;k++)for(const hit of [true,false]){
 const f=ctx.sparring(k,{},50);for(let n=0;n<3;n++)f.round(false,n);
 assert.equal(f.pulse29,1);f.bhp=500;const r=f.round(hit,4);
 assert.equal(f.pulse29,3);assert.equal(r.bhp,hit?475:[530,494,490,495,490,492,513,494][k]);
 assert.equal(r.took,Math.round(11.5*(hit?.4:[1,1.1,1.55,1,1.8,1.45,1.2,1.6][k])))
 }
}
console.log('Boss 29 web and PC OK')
