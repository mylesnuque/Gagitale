"use strict";
const get = id => document.getElementById(id);
function read(key, fallback){try{return JSON.parse(localStorage.getItem(key)) ?? fallback;}catch{return fallback;}}
function save(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true;}catch{alert('Browser storage is unavailable. Your changes may not be saved.');return false;}}
const saveDateSound = new Audio('audio/Event_Quest_Start.wav');
saveDateSound.preload = 'auto';
function playSaveDateSound(){saveDateSound.currentTime=0;saveDateSound.play().catch(()=>{});}
const addDateIdeaSound = new Audio('audio/UI_AppWipe_In.wav');
addDateIdeaSound.preload = 'auto';
const resetMemorySound = new Audio('audio/Manpu_33_SmugFace.wav');
resetMemorySound.preload = 'auto';
// The album picker keeps the original details and photo buttons intact.
let openMemoryAlbumFromHash=()=>false;
function initMemoryCarousel(){
 const picker=get('memory-picker'), list=document.querySelector('.album-list');
 if(!picker||!list)return;
 const track=get('memory-track'), cards=[...track.querySelectorAll('.album-card')];
 const albums=[...list.querySelectorAll('.memory-album')], back=get('memory-back'), count=get('memory-album-count');
 const previous=get('memory-album-prev'),next=get('memory-album-next');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let active=0,opened=-1,raf=0;
 const clamp=i=>Math.max(0,Math.min(cards.length-1,i));
 function sync(i){
  active=clamp(i);count.textContent=(active+1)+' / '+cards.length;
  previous.disabled=active===0;next.disabled=active===cards.length-1;
  cards.forEach((card,j)=>{if(j===active)card.setAttribute('aria-current','true');else card.removeAttribute('aria-current');});
 }
 function center(i, smooth=true){
  sync(i);
  const rect=cards[active].getBoundingClientRect(),box=track.getBoundingClientRect();
  track.scrollTo({left:track.scrollLeft+rect.left+rect.width/2-box.left-box.width/2,behavior:smooth&&!reduced?'smooth':'instant'});
 }
 function nearest(){
  raf=0;if(picker.hidden)return;
  const box=track.getBoundingClientRect(),mid=box.left+box.width/2;
  let index=active,dist=Infinity;
  cards.forEach((c,i)=>{const r=c.getBoundingClientRect(),d=Math.abs(r.left+r.width/2-mid);if(d<dist){dist=d;index=i;}});
  sync(index);
 }
 function open(i,{sound=true,focus=true}={}){
  if(i<0||i>=albums.length)return false;
  opened=i;active=i;picker.hidden=true;list.hidden=false;back.hidden=false;
  albums.forEach((a,j)=>{a.hidden=j!==i;a.open=j===i;});
  if(sound)playGuideSound(guideNextSound);
  if(focus){albums[i].querySelector('summary').focus({preventScroll:true});back.scrollIntoView({behavior:reduced?'instant':'smooth',block:'center'});}
  return true;
 }
 function showPicker({sound=true,focus=true}={}){
  if(opened<0&&!picker.hidden)return;
  if(raf)cancelAnimationFrame(raf);raf=0;
  albums.forEach(a=>{a.open=false;a.hidden=true;});
  list.hidden=true;back.hidden=true;picker.hidden=false;opened=-1;
  center(active,false);
  if(sound)playGuideSound(guideBackSound);
  if(focus){cards[active].focus({preventScroll:true});picker.scrollIntoView({block:'center',behavior:reduced?'instant':'smooth'});}
  if(albums.some(a=>'#'+a.id===location.hash))history.replaceState(null,'',location.pathname+location.search);
 }
 cards.forEach((card,i)=>card.addEventListener('click',()=>open(i)));
 albums.forEach((a,i)=>a.querySelector('summary').addEventListener('click',e=>{e.preventDefault();if(opened===i)showPicker();else open(i);}));
 back.addEventListener('click',()=>showPicker());
 previous.addEventListener('click',()=>{if(active>0){playGuideSound(guideBackSound);center(active-1);}});
 next.addEventListener('click',()=>{if(active<cards.length-1){playGuideSound(guideNextSound);center(active+1);}});
 track.addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(nearest);},{passive:true});
 track.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();center(active+(e.key==='ArrowLeft'?-1:1));}
  else if(e.key==='Home'||e.key==='End'){e.preventDefault();center(e.key==='Home'?0:cards.length-1);}
 });
 openMemoryAlbumFromHash=hash=>{
  const i=albums.findIndex(a=>'#'+a.id===hash);
  if(i<0)return false;
  return open(i,{sound:false,focus:false});
 };
 albums.forEach(a=>{a.hidden=true;a.open=false;});list.hidden=true;picker.hidden=false;
 sync(0);center(0,false);openMemoryAlbumFromHash(location.hash);
}

function initPage(){
openMemoryAlbumFromHash=()=>false;
if(get('anniversary')){
 const input=get('anniversary');
 const today=new Date();
 const dayKey=d=>Date.UTC(d.getFullYear(),d.getMonth(),d.getDate());
 input.max=`${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(today.getDate()).padStart(2,'0')}`;
 input.value=read('our-anniversary','');
 function update(){if(!input.value)return;const parts=input.value.split('-').map(Number);const days=Math.round((dayKey(new Date())-Date.UTC(parts[0],parts[1]-1,parts[2]))/86400000);get('counter').textContent=days>=0?days.toLocaleString():'♡';}
 get('save-date').addEventListener('click',()=>{if(!input.value||!input.checkValidity()){input.reportValidity();return;}if(save('our-anniversary',input.value)){playSaveDateSound();}update();});update();
}
if(get('date-form')){
 let storedPlans=read('our-date-plans',[]);
 let plans=Array.isArray(storedPlans)?storedPlans:[];
 function render(){
  const list=get('date-list');list.replaceChildren();
  if(!plans.length){const li=document.createElement('li');li.textContent='No plans added yet. Add your first adventure!';list.append(li);}
  plans.forEach((plan,i)=>{
   const li=document.createElement('li');
   const details=document.createElement('div');details.className='date-plan-details';
   const name=document.createElement('strong');name.textContent=plan.name;details.append(name);
   if(plan.day){const date=document.createElement('span');date.className='date-plan-meta';date.textContent='📅 '+new Date(plan.day+'T12:00:00').toLocaleDateString();details.append(date);}
   if(plan.location){const loc=document.createElement('span');loc.className='date-plan-meta';loc.textContent='📍 '+plan.location;details.append(loc);}
   if(plan.description){const description=document.createElement('p');description.className='date-plan-description';description.textContent=plan.description;details.append(description);}
   const remove=document.createElement('button');remove.type='button';remove.textContent='Remove';remove.setAttribute('aria-label','Remove '+plan.name);
   remove.addEventListener('click',()=>{plans.splice(i,1);save('our-date-plans',plans);render();});
   li.append(details,remove);list.append(li);
  });
 }
 get('date-form').addEventListener('submit',e=>{
  e.preventDefault();const name=get('date-name').value.trim();if(!name)return;
  plans.push({name,day:get('date-day').value,location:get('date-location').value.trim(),description:get('date-description').value.trim()});
  if(save('our-date-plans',plans)){addDateIdeaSound.currentTime=0;addDateIdeaSound.play().catch(()=>{});}e.target.reset();render();
 });render();
}
if(get('lightbox')){
 const photos=[...document.querySelectorAll('.photo')].sort((a,b)=>Number(a.dataset.index)-Number(b.dataset.index)),dialog=get('lightbox');let index=0;
 const stored=read('revealed-memories-v2',[]);
 const revealed=new Set((Array.isArray(stored)?stored:[]).filter(i=>Number.isInteger(i)&&i>=0&&i<photos.length));
 initMemoryCarousel();
 function progress(){const p=document.querySelector('.reveal-progress');if(p)p.textContent=revealed.size===photos.length?`All ${photos.length} memories revealed! ♡`:`${revealed.size} of ${photos.length} memories revealed ♡`;}
 function mark(photo,i){photo.classList.add('revealed');photo.setAttribute('aria-label','Open photo: '+photo.querySelector('img').alt);photo.querySelector('.memory-cover').setAttribute('aria-hidden','true');revealed.add(i);try{localStorage.setItem('revealed-memories-v2',JSON.stringify([...revealed]));}catch{}progress();}
 function reveal(photo,i){
  const sound=new Audio('audio/memory-reveal.wav');sound.volume=.8;sound.play().catch(()=>{});
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduced){mark(photo,i);return;}
  photo.classList.add('revealing');
  mark(photo,i);
  const layer=document.createElement('span');
  layer.className='sparkle-layer';layer.setAttribute('aria-hidden','true');
  photo.append(layer);
  const w=photo.clientWidth,h=photo.clientHeight;
  for(let n=0;n<28;n++){
   const star=document.createElement('span');star.className='memory-star';
   star.textContent=n%7===0?'♥':'✦';
   const angle=n*2.399963, radius=.3+(n%5)*.12;
   star.style.setProperty('--x',Math.cos(angle)*w*.45*radius+'px');
   star.style.setProperty('--y',Math.sin(angle)*h*.45*radius+'px');
   star.style.setProperty('--delay',(n%7)*45+'ms');
   star.style.setProperty('--size',(18+n%4*7)+'px');
   star.style.color=n%7===0?'#ff83b5':n%2?'#fff9d1':'#ffca38';
   layer.append(star);
  }
  photo.revealTimer=setTimeout(()=>{layer.remove();photo.classList.remove('revealing');},1800);
 }
 function show(i){index=i;const img=photos[i].querySelector('img');get('large-photo').src=img.src;get('large-photo').alt=img.alt;get('photo-caption').textContent=`${i+1} / ${photos.length} · ${img.alt}`;}
 function step(dir){for(let n=1;n<=photos.length;n++){const i=(index+dir*n+photos.length)%photos.length;if(revealed.has(i)&&photos[i].closest(".memory-album")===photos[index].closest(".memory-album")){show(i);return;}}}
 photos.forEach((photo,i)=>{photo.querySelector('span').classList.add('memory-caption');const cover=document.createElement('span');cover.className='memory-cover';cover.innerHTML='<span class="gift-heart">♥</span><strong>Tap to reveal</strong><small>Memory '+(i+1)+'</small>';photo.append(cover);photo.setAttribute('aria-label','Reveal memory '+(i+1));if(revealed.has(i))mark(photo,i);photo.addEventListener('click',()=>{if(photo.classList.contains('revealing'))return;if(!revealed.has(i)){reveal(photo,i);return;}show(i);dialog.showModal();});});progress();
 get('reset-memories')?.addEventListener('click',()=>{resetMemorySound.currentTime=0;resetMemorySound.play().catch(()=>{});if(dialog.open)dialog.close();revealed.clear();try{localStorage.removeItem('revealed-memories-v2');}catch{}photos.forEach((photo,i)=>{clearTimeout(photo.revealTimer);photo.classList.remove('revealed','revealing');photo.setAttribute('aria-label','Reveal memory '+(i+1));photo.querySelector('.memory-cover').removeAttribute('aria-hidden');photo.querySelectorAll('.memory-spark,.sparkle-layer').forEach(spark=>spark.remove());});progress();});
 dialog.querySelector('.close').addEventListener('click',()=>dialog.close());get('prev').addEventListener('click',()=>{playGuideSound(guideBackSound);step(-1);});get('next').addEventListener('click',()=>{playGuideSound(guideNextSound);step(1);});dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1);});
}

}
initPage();
