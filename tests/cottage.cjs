const fs=require('fs'),vm=require('vm'),assert=require('assert');
let web=fs.readFileSync('pets-game.js','utf8'),pc=web;
for(const [a,b] of JSON.parse(fs.readFileSync('pets-pc/pliki/pc/latki.json')).latki['pets-game.js'])pc=pc.replace(a,()=>b);
(async()=>{for(const src of [web,pc]){
 const el=(tag,name)=>({tag,name,style:{},setAttribute(){},prepend(...a){this.childNodes.unshift(...a)},querySelector(){return null},replaceChildren(...a){this.childNodes=a},childNodes:[],setAttribute(){},append(...a){this.childNodes.push(...a)},replaceChildren(...a){this.childNodes=a}});
 let calls=[],bag=el('bag'),home={active:'cat',pets:{cat:{xp:0,name:'Kot'}},game:{},balance:300};
 const ctx={el,home,bag,btn:(n,f)=>({...el('button',n),f}),user:{id:'test'},level:()=>1,goodNote:'',busy:false,sb:{rpc:async(n,p)=>{calls.push(p);return {data:{...home,game:{collection24:{cat:{crypt:{state:'run'}}}},clock:1}}}},gearSync(){},hudRefresh(){},renderCollection(){},sfx(){},reloadHome(){throw Error('unexpected')}};

 Object.assign(ctx,{idx:()=>0,dressed:()=>'<svg/>',invPart:'cottage',goodNote:''});
 const flat=e=>[e,...e.childNodes.flatMap(flat)];
 const button=n=>flat(bag).find(e=>e.name===n);
 vm.runInNewContext(src.slice(src.indexOf('const subjects='),src.indexOf('function academyPanel'))+';cottage25(bag,()=>{})',ctx);
 assert(button('Pokaż w Kolekcji'));bag.replaceChildren();
 home.game.collection24={cat:{owned:{6:true},kit:{0:1}}};
 vm.runInNewContext('cottage25(bag,()=>{})',ctx);
 button('Szafa').f();assert(button('Ubranie · Płaszcz straży'));
 button('Trofea').f();assert(button('Wyrusz do lochów'));
 button('Pogłaszcz').f();assert(button('Przejdź do Akademii'));
 console.log('cottage OK')
}})()