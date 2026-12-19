(()=>{
'use strict';
if(window.self!==window.top||window.obsstudio||new URLSearchParams(location.search).has('obs'))return;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const running=new Map();
function enter(node,dir=0){
 if(!node||reduce.matches||!node.animate||!node.getClientRects().length)return;
 running.get(node)?.cancel();
 const anim=node.animate([
  {opacity:.3,translate:dir?(dir*12)+'px 0':'0 8px'},
  {opacity:1,translate:'0 0'}
 ],{duration:245,easing:'cubic-bezier(.2,.72,.24,1)'});
 running.set(node,anim);
 anim.finished.catch(()=>{}).then(()=>{if(running.get(node)===anim)running.delete(node)});
}
reduce.addEventListener?.('change',()=>running.forEach(a=>a.cancel()));
const style=document.createElement('style');
style.textContent=`
@media(prefers-reduced-motion:no-preference){
 .zm-side .zm-link,.zm-dock a,.z-tabs a,.z-hub a,#switch button,.tabs button,.nv button,.nv summary,main .btn{
 transition:background-color .17s,color .17s,border-color .17s,box-shadow .19s,translate .18s,scale .14s
 }
 .zm-side .zm-fold summary::after{content:"＋";transition:rotate .22s}
 .zm-side .zm-fold[open] summary::after{content:"＋";rotate:45deg}
 @supports (interpolate-size:allow-keywords){
  .zm-side .zm-fold::details-content{
    interpolate-size:allow-keywords;block-size:0;overflow:clip;opacity:0;
    transition:block-size .23s cubic-bezier(.22,.75,.22,1),opacity .18s,content-visibility .23s allow-discrete
  }
  .zm-side .zm-fold[open]::details-content{block-size:auto;opacity:1}
 }
 @media(hover:hover) and (pointer:fine){
  .zm-side .zm-link:hover{translate:3px 0}
  .z-tabs a:hover,.z-hub a:hover,.nv button:enabled:hover,main .btn:enabled:hover,.tabs button:hover,#switch button:hover{translate:0 -2px}
  .nv-cards .nv{transition:border-color .22s,box-shadow .22s}
  .nv-cards .nv:hover{border-color:var(--tone);box-shadow:0 10px 28px color-mix(in srgb,var(--tone) 12%,transparent)}
 }
 .z-tabs a:active,.z-hub a:active,.zm-dock a:active,.tabs button:active,.nv button:enabled:active,main .btn:active,#switch button:active{scale:.97}
 .nv details[open] .nv-odds,.nv details[open] .nv-grid,.zm-fold[open] .zm-link{animation:zmAppear .21s ease-out}
 @keyframes zmAppear{from{opacity:.2;translate:0 -4px}to{opacity:1;translate:0 0}}
 .reward-dialog[open]{animation:zmAppear .2s ease-out}
}
`;document.head.append(style);
const nav=document.querySelector('.z-tabs');
let prev=nav?.querySelector('[aria-current]');
window.addEventListener('z-section',()=>{
 const next=nav?.querySelector('[aria-current]');
 if(!next||next===prev)return;
 const dir=prev&&(next.compareDocumentPosition(prev)&Node.DOCUMENT_POSITION_FOLLOWING)?-1:1;
 prev=next;
 const target=document.querySelector('#profile,#settings');
 if(target){
  for(const n of target.children)if(n!==nav&&!n.classList.contains('z-off'))enter(n,dir);
 }else enter(document.body.dataset.store==='nova'?document.getElementById('nova'):document.getElementById('shop'),dir)
});
document.addEventListener('click',e=>{
 const button=e.target.closest('button');
 if(!button)return;
 if(button.matches('.tabs [data-kind]'))enter(document.getElementById('items'),1);
 if(button.closest('.tc-pages'))enter(document.querySelector('.tc-list'),button===button.parentElement.firstElementChild?-1:1);
 if(button.closest('.nv-filter'))enter(button.closest('details')?.querySelector('.nv-grid'),1);
});
const view=document.querySelector('#zs #view');
if(view&&location.pathname.endsWith('/sezony.html')){
 let page=location.hash;
 new MutationObserver(()=>{if(page!==location.hash&&view.children.length){page=location.hash;enter(view,1)}}).observe(view,{childList:true});
}
})();