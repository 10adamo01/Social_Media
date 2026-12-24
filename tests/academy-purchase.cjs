// node tests/academy-purchase.cjs — offline UI tests, no network or player accounts.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const web=fs.readFileSync('pets-game.js','utf8');
let pc=web;
for(const [a,b] of JSON.parse(fs.readFileSync('pets-pc/pliki/pc/latki.json','utf8')).latki['pets-game.js']){
 assert(pc.includes(a));pc=pc.replace(a,()=>b)
}
function el(tag,text){
 return {tag,text,children:[],style:{},isConnected:true,setAttribute(){},
 append(...nodes){this.children.push(...nodes)},replaceChildren(...nodes){this.children=nodes}}
}
async function run(source){
 const bag=el('div'),calls=[];
 let response,read=0;
 const ctx={el,btn:(text,click)=>({...el('button',text),click}),home:{active:'cat',pets:{cat:{name:'Mira',xp:0}},balance:50,game:{}},
 user:{id:'test'},level:()=>1,invPart:'academy',goodNote:'',busy:false,offset:0,gearSync(){},hudRefresh(){},renderCollection(){},sfx(){},
 reloadHome:async()=>{read++},sb:{rpc:async(name,args)=>{calls.push([name,{...args}]);return response()}}};
 const code=source.slice(source.indexOf('const lessonPrices='),source.indexOf('function drawEq('));
 vm.runInNewContext(code+';this.draw=academyPanel',ctx);
 function redraw(){bag.replaceChildren();ctx.draw(bag,redraw)}
 function actions(i=0){return bag.children[0].children[3].children[i].children.at(-1)}
 function confirm(i=0){const box=actions(i);assert(!box.children[0].disabled);box.children[0].click();return box.children[0]}
 redraw();
 assert.equal(bag.children[0].children[3].children.length,7);
 confirm();actions().children[1].click();assert.equal(calls.length,0);
 const old=confirm();ctx.home.active='dog';await old.click();assert.equal(calls.length,0);
 ctx.home.active='cat';ctx.home.balance=49;redraw();assert(actions().children[0].disabled);
 ctx.home.balance=50;ctx.home.game.trip={};redraw();assert(actions().children[0].disabled);
 delete ctx.home.game.trip;redraw();
 response=()=>({data:{...ctx.home,balance:0,clock:Date.now()/1000,game:{academy:{cat:{0:1}}}}});
 const c=confirm();await Promise.all([c.click(),c.click()]);
 assert.equal(calls.length,1);assert.deepEqual(calls[0],['pet_train_v1',{p_pet:'cat',p_stat:0,p_rank:0,p_price:50}]);
 assert.equal(ctx.home.balance,0);assert.equal(ctx.busy,false);assert.equal(actions().children[0].text,'Od poziomu 6');
 ctx.home.balance=500;redraw();response=()=>{throw Error('offline')};await confirm(6).click();
 assert.equal(calls[1][1].p_stat,6);assert.equal(read,1);assert.equal(ctx.home.balance,500);assert(!ctx.busy);
 response=()=>({error:{message:'stale'}});await confirm(6).click();assert.equal(read,2);assert.equal(ctx.home.balance,500);
 ctx.home.game.academy.cat[6]=10;redraw();assert.equal(actions(6).children[0].text,'Maksymalny poziom');
}
Promise.all([run(web),run(pc)]).then(()=>console.log('Academy purchase UI OK: web + PC')).catch(e=>{console.error(e);process.exitCode=1});
