const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const web=fs.readFileSync('pets-game.js','utf8');
let pc=web;
for(const [a,b] of JSON.parse(fs.readFileSync('pets-pc/pliki/pc/latki.json')).latki['pets-game.js']){assert(pc.includes(a));pc=pc.replace(a,()=>b)}
for(const src of [web,pc]){
 const ctx={};vm.runInNewContext(src.slice(src.indexOf('const subjects='),src.indexOf('function collectionPanel')),ctx);
 const icons=Array.from({length:36},(_,i)=>ctx.loot27(i,64));
 assert.equal(new Set(icons).size,36);
 assert(icons.every(s=>s.includes('<path')&&!/undefined|NaN/.test(s)));
 assert.equal(ctx.rewards27({owned:{9:true}},12),2);
 assert.equal(ctx.rewards27({},2),0);
 assert.equal(ctx.compare27({0:1},{0:0}),'Wytrzymałość -2 · Zręczność +2 · Moc bez zmian');
 assert.equal(ctx.compare27({},{0:0,1:2,2:4}).endsWith('Moc +84'),true);
}
console.log('Icons and comparisons OK')
