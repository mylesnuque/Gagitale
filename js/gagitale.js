"use strict";
let stopGagitale=()=>{};
function initGagitale(){
 stopGagitale();
 const stage=document.getElementById('gagitale-stage');
 if(!stage)return;
 const cover=document.getElementById('gagitale-cover'),controls=document.getElementById('gagitale-reader');
 const photo=document.getElementById('gagitale-photo'),turn=document.getElementById('gagitale-turn'),turnPhoto=document.getElementById('gagitale-turn-photo');
 const prev=document.getElementById('gagitale-prev'),next=document.getElementById('gagitale-next'),close=document.getElementById('gagitale-close'),counter=document.getElementById('gagitale-counter');
 const thumbTrack=document.getElementById('gagitale-thumbs'),thumbs=[...thumbTrack.querySelectorAll('.gagitale-thumb')];
 const sources=thumbs.map(b=>b.querySelector('img').getAttribute('src'));
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const clamp=i=>Math.max(0,Math.min(sources.length-1,i));
 let active=0,opened=false,busy=false,timer=0,queued=null,start=null,wheelAt=-Infinity;
 const preload=i=>{if(i>=0&&i<sources.length){const img=new Image();img.src=sources[i];}};
 function render(i){
  active=i;photo.src=sources[i];photo.alt='Gagitale photo '+(i+1);
  counter.textContent='Page '+(i+1)+' / '+sources.length;
  prev.disabled=i===0;next.disabled=i===sources.length-1;
  thumbs.forEach((button,j)=>{if(j===i)button.setAttribute('aria-current','true');else button.removeAttribute('aria-current');});
  const rect=thumbs[i].getBoundingClientRect(),box=thumbTrack.getBoundingClientRect();
  if(rect.left<box.left||rect.right>box.right)thumbTrack.scrollTo({left:thumbTrack.scrollLeft+rect.left-box.left+(rect.width-box.width)/2,behavior:reduced?'instant':'smooth'});
  preload(i+1);preload(i-1);
 }
 function finishTurn(){
  turn.hidden=true;turn.classList.remove('turn-next','turn-prev');
  busy=false;
  if(queued!==null){const i=queued;queued=null;go(i);}
 }
 function go(i){
  if(!opened)return;
  i=clamp(i);
  if(busy){queued=i;return;}
  if(i===active)return;
  if(reduced){render(i);return;}
  busy=true;
  turnPhoto.src=sources[active];
  turn.hidden=false;
  turn.classList.add(i>active?'turn-next':'turn-prev');
  render(i);
  timer=setTimeout(finishTurn,640);
 }
 function step(dir){go((queued??active)+dir);}
 function openBook(){
  if(opened||busy)return;
  opened=true;busy=true;cover.setAttribute('aria-expanded','true');
  cover.classList.add('opening');controls.hidden=false;render(active);
  function done(){cover.hidden=true;cover.classList.remove('opening');busy=false;stage.focus({preventScroll:true});if(queued!==null){const i=queued;queued=null;go(i);}}
  if(reduced)done();else timer=setTimeout(done,870);
 }
 function closeBook(){
  if(!opened||busy)return;
  opened=false;busy=true;queued=null;cover.hidden=false;cover.setAttribute('aria-expanded','false');cover.classList.add('closing');
  function done(){controls.hidden=true;cover.classList.remove('closing');busy=false;render(0);cover.focus({preventScroll:true});}
  if(reduced)done();else timer=setTimeout(done,760);
 }
 cover.addEventListener('click',openBook);close.addEventListener('click',closeBook);
 prev.addEventListener('click',()=>step(-1));next.addEventListener('click',()=>step(1));
 thumbs.forEach((b,i)=>b.addEventListener('click',()=>go(i)));
 stage.addEventListener('wheel',e=>{
  if(!opened||e.ctrlKey)return;
  const delta=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;
  if(!delta||clamp(active+Math.sign(delta))===active)return;
  e.preventDefault();
  const now=performance.now();if(busy||now-wheelAt<670)return;
  wheelAt=now;step(Math.sign(delta));
 },{passive:false});
 stage.addEventListener('pointerdown',e=>{if(opened&&!busy&&e.isPrimary&&e.button===0){start={x:e.clientX,y:e.clientY,id:e.pointerId};stage.setPointerCapture?.(e.pointerId);}});
 stage.addEventListener('pointerup',e=>{
  if(!start||start.id!==e.pointerId)return;
  const dx=e.clientX-start.x,dy=e.clientY-start.y;start=null;
  if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.25)step(dx<0?1:-1);
 });
 stage.addEventListener('pointercancel',()=>{start=null;});
 stage.addEventListener('keydown',e=>{
  if(!opened||e.target===cover)return;
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(e.key==='ArrowLeft'?-1:1);}
  if(e.key==='Home'||e.key==='End'){e.preventDefault();go(e.key==='Home'?0:sources.length-1);}
  if(e.key==='Escape'){e.preventDefault();closeBook();}
 });
 stopGagitale=()=>{clearTimeout(timer);queued=null;stopGagitale=()=>{};};
 render(0);
}
initGagitale();
