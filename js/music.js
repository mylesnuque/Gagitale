"use strict";
(()=>{
 const audio=document.querySelector('#home-music'),button=document.querySelector('#music-toggle'),root=document.documentElement;
 if(!audio||!button)return;
 let fade=0,request=0,relax=location.pathname.split('/').pop()==='relax.html',wanted=true;
 function label(){button.textContent=audio.paused?'♫ Play music':'♫ Mute music';button.setAttribute('aria-label',audio.paused?'Play background music':'Mute background music');}
 function pause(){++request;cancelAnimationFrame(fade);audio.pause();label();}
 async function play(){
  if(relax||!wanted)return;
  const token=++request;cancelAnimationFrame(fade);audio.volume=0;
  try{
   await audio.play();
   if(token!==request||relax||!wanted){if(relax||!wanted)audio.pause();return;}
   const start=performance.now();
   function tick(now){if(audio.paused||relax||token!==request)return;const p=Math.min(1,(now-start)/1800);audio.volume=.35*p;if(p<1)fade=requestAnimationFrame(tick);}
   fade=requestAnimationFrame(tick);
  }catch{}label();
 }
 button.addEventListener('click',()=>{if(relax)return;if(audio.paused){wanted=true;play();}else{wanted=false;pause();}});
 audio.addEventListener('play',()=>{if(relax||!wanted)audio.pause();label();});audio.addEventListener('pause',label);
 window.setRelaxMusicMode=enabled=>{
  if(relax===enabled)return;
  relax=enabled;root.classList.toggle('relax-active',relax);button.disabled=relax;
  if(relax)pause();else if(wanted)play();
 };
 root.classList.toggle('relax-active',relax);button.disabled=relax;
 function ready(){if(root.classList.contains('loading-incoming')||root.classList.contains('iris-incoming'))return;observer.disconnect();if(!relax)play();else pause();}
 const observer=new MutationObserver(ready);observer.observe(root,{attributes:true,attributeFilter:['class']});ready();
})();
