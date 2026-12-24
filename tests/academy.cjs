// Run from repository root with node tests/academy.cjs
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync('pets-game.js','utf8');
let pc=src;
for(const [a,b] of JSON.parse(fs.readFileSync('pets-pc/pliki/pc/latki.json','utf8')).latki['pets-game.js']){
 assert(pc.includes(a),a);pc=pc.replace(a,()=>b)
}
for(const s of [src,pc]){
 new vm.Script(s);
 const part=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i);assert(i>=0&&j>i,a);return s.slice(i,j)};
 const code=[part('const slots=', '// ile XP'),part('const SERIES=', 'function safe('),part('const gemRank=', 'function gemPicture('),part('const bonus=n=>','let user=null,home='),part('const lessonPrices=', 'function drawEq(')].join('\n');
 const home={active:'cat',game:{academy:{cat:{0:1,6:3},dog:{0:4}},forge:{0:15},gems:{0:6}}};
 const ctx={home,level:()=>1};
 vm.runInNewContext(code+';Object.assign(this,{training,trainedStat,stats,subjects,lessonPrices})',ctx);
 home.game.collection24={cat:{points:{0:6}}};
 assert.equal(ctx.trainedStat(0,0,1.3),36);
 assert.equal(ctx.training(0),1);
 delete home.game.collection24;
 assert.equal(ctx.trainedStat(0,0,1.3),30);
 assert.equal(ctx.trainedStat(null,0,1),1);
 assert.equal(ctx.lessonPrices.reduce((a,b)=>a+b),5100);
 assert.equal(new Set(ctx.subjects.map(a=>a[2])).size,7);
 home.active='dog';assert.equal(ctx.training(0),4);assert.equal(ctx.training(6),0);
 home.active='new';assert.equal(ctx.training(0),0);
 for(let n=0;n<180;n++)for(let rank=0;rank<=10;rank++){
  const k=Math.floor(n%30/5),r={[k]:rank};home.game.academy.new=r;
  const gear={[k]:n};
  const stat=ctx.trainedStat(n,k,1);
  const a=ctx.stats(0,gear,home.game.forge,home.game.gems,home.game.gems,r);
  assert(a.includes('Moc '+(50+12*stat)+'</b>'));
  const b=ctx.stats(0,gear,{0:21},{},home.game.gems,r);
  assert.equal(a,b);
 }
}
console.log('Academy: web and PC OK');