const fs=require('fs'),vm=require('vm'),assert=require('assert');
let web=fs.readFileSync('pets-game.js','utf8'),pc=web;
for(const [a,b] of JSON.parse(fs.readFileSync('pets-pc/pliki/pc/latki.json')).latki['pets-game.js'])pc=pc.replace(a,()=>b);
(async()=>{for(const src of [web,pc]){
 const el=(tag,name)=>({tag,name,style:{},insertBefore(e,b){this.childNodes.splice(this.childNodes.indexOf(b),0,e)},setAttribute(){},childNodes:[],setAttribute(){},append(...a){this.childNodes.push(...a)},replaceChildren(...a){this.childNodes=a}});
 let calls=[],bag=el('bag'),home={active:'cat',pets:{cat:{xp:0,name:'Kot'}},game:{},balance:300};
 const ctx={el,home,bag,btn:(n,f)=>({...el('button',n),f}),user:{id:'test'},level:()=>1,goodNote:'',busy:false,sb:{rpc:async(n,p)=>{calls.push(p);return {data:{...home,clock:1}}}},gearSync(){},hudRefresh(){},renderCollection(){},sfx(){},reloadHome(){throw Error('unexpected')}};
 vm.runInNewContext(src.slice(src.indexOf('const subjects='),src.indexOf('function academyPanel'))+';collectionPanel(bag,()=>{})',ctx);
 const flat=e=>[e,...e.childNodes.flatMap(flat)];
 assert.equal(flat(bag).filter(e=>e.innerHTML?.includes('<svg')).length,9);
 const buy=flat(bag).find(e=>e.name==='Kup i aktywuj');assert(!buy.disabled);buy.f();assert.equal(calls.length,0);
 const confirm=flat(bag).find(e=>e.name==='Zapłać 250 ZC');await Promise.all([confirm.f(),confirm.f()]);assert.equal(calls.length,1);assert.equal(calls[0].p_price,250);
 console.log('OK')
}})()