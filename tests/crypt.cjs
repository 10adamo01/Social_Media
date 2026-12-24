const fs=require('fs'),vm=require('vm'),assert=require('assert');
let web=fs.readFileSync('pets-game.js','utf8'),pc=web;
for(const [a,b] of JSON.parse(fs.readFileSync('pets-pc/pliki/pc/latki.json')).latki['pets-game.js'])pc=pc.replace(a,()=>b);
(async()=>{for(const src of [web,pc]){
 const el=(tag,name)=>({tag,name,style:{},setAttribute(){},childNodes:[],setAttribute(){},append(...a){this.childNodes.push(...a)},replaceChildren(...a){this.childNodes=a}});
 let calls=[],bag=el('bag'),home={active:'cat',pets:{cat:{xp:0,name:'Kot'}},game:{},balance:300};
 const ctx={el,home,bag,btn:(n,f)=>({...el('button',n),f}),user:{id:'test'},level:()=>1,goodNote:'',busy:false,sb:{rpc:async(n,p)=>{calls.push(p);return {data:{...home,game:{collection24:{cat:{crypt:{state:'run'}}}},clock:1}}}},gearSync(){},hudRefresh(){},renderCollection(){},sfx(){},reloadHome(){throw Error('unexpected')}};

 const code=src.slice(src.indexOf('function cryptPanel'),src.indexOf('function academyPanel'));
 const render=()=>{bag.childNodes=[];vm.runInNewContext(code+';cryptPanel(bag,()=>{})',ctx)};
 const flat=e=>[e,...e.childNodes.flatMap(flat)];
 const button=n=>flat(bag).find(e=>e.name===n);
 render();assert(button('Wejdź'));await button('Wejdź').f();assert.equal(calls[0].p_move,'1');
 ctx.home.game.collection24={cat:{rev:1,crypt:{tier:1,room:1,hp:90,foe:32,intent:15,atk:12,state:'run',charge:0}}};
 render();assert(button('Furia · 36').disabled);await button('Blok').f();assert.equal(calls[1].p_rev,1);
 console.log('crypt OK')
}})()