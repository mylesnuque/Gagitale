'use strict';
let stopGuide = ()=>{};
const guideBackSound = new Audio('audio/UI_Cmn_Close.wav');
const guideNextSound = new Audio('audio/UI_Cmn_Open_Short.wav');
function playGuideSound(sound){sound.currentTime=0;sound.play().catch(()=>{});}
function initGuide(){
 stopGuide();
 if(!document.getElementById("guide-next"))return;
 const $ = id => document.getElementById(id);
 const page = location.pathname.split('/').pop();
 const stops = [
 {text:'Welcome to Gagitale! Tap either character or press Next to explore.',link:'dates.html#island-guide',label:'Visit Dates',speaker:'boy'},
 {text:'This is our date at the Bridgerton Candle Light show',photo:'images/memory-46.webp',alt:'Artic Dome Stage',link:'dates.html#bridgerton',label:'See this date',speaker:'girl'},
 {text:'This is our Oregon Road Trip',photo:'images/memory-2.png',alt:'Illustrated car ride',link:'dates.html#oregon',label:'See this trip',speaker:'boy'},
 {text:'Our halloween costumes',photo:'images/memory-4.png',alt:'Illustrated costume moment',link:'memories.html#halloween-album',label:'See our costumes',speaker:'girl'},
 {text:'There are more little moments in our scrapbook!',link:'memories.html#island-guide',label:'Visit Memories',speaker:'boy'}
 ].filter(stop=>page!=='dates.html'||stop.link!=='memories.html#halloween-album');
 let current = page === 'dates.html' ? 1 : page === 'memories.html' ? stops.length-1 : 0;
 let timer;
 const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
 function render(){
   clearInterval(timer);
   const stop=stops[current], text=$('guide-text'), bubble=$('thought');
   bubble.classList.remove('pop','from-girl'); void bubble.offsetWidth;
   bubble.classList.add('pop'); if(stop.speaker==='girl')bubble.classList.add('from-girl');
   $('boy-image').src=stop.speaker==='boy'?'images/boy-heart.png':'images/boy-wave.png';
   $('girl-image').src=stop.speaker==='girl'?'images/girl-happy.png':'images/girl-wave.png';
   $('boy').classList.toggle('speaking',stop.speaker==='boy'); $('girl').classList.toggle('speaking',stop.speaker==='girl');
   text.textContent=stop.text;
   if(!reduced){const letters=Array.from(stop.text);let i=0;text.textContent='';timer=setInterval(()=>{text.textContent=letters.slice(0,++i).join('');if(i>=letters.length)clearInterval(timer);},28);}
   const photo=$('guide-photo');photo.hidden=!stop.photo;if(stop.photo){photo.src=stop.photo;photo.alt=stop.alt;}else{photo.removeAttribute('src');photo.alt='';}
   const link=$('guide-link');link.hidden=!stop.link;link.href=stop.link;link.textContent=stop.label+' →';
   $('guide-progress').textContent=`${current+1} / ${stops.length}`;
   $('guide-back').disabled=current===0; $('guide-next').textContent=current===stops.length-1?'Replay ↻':'Next →';
 }
 function next(){playGuideSound(guideNextSound);current=(current+1)%stops.length;render();}
 $('guide-next').addEventListener('click',next);$('boy').addEventListener('click',next);$('girl').addEventListener('click',next);
 $('guide-back').addEventListener('click',()=>{if(current>0){playGuideSound(guideBackSound);current--;render();}});render();
 stopGuide=()=>clearInterval(timer);
}
initGuide();
