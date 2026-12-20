"use strict";
const relaxScenes = {
 tea: {title:'Tea Shop', icon:'🍵', path:'video/relax/tea-shop.mp4'},
 greenhouse: {title:'Cozy Green House', icon:'🌿', path:'video/relax/cozy-green-house.mp4'},
 rain: {title:'Spring Rain', icon:'🌧️', path:'video/relax/spring-rain.mp4'}
};
const relaxFiles = new Map();
let stopRelax = ()=>{};
function initRelax(){
 stopRelax();
 const video=document.getElementById('relax-video');
 if(!video)return;
 const buttons=[...document.querySelectorAll('.relax-choice')];
 const title=document.getElementById('relax-scene-title');
 const empty=document.getElementById('relax-empty');
 const emptyIcon=document.getElementById('relax-empty-icon');
 const emptyText=document.getElementById('relax-empty-text');
 const input=document.getElementById('relax-file');
 const status=document.getElementById('relax-status');
 const upload=document.getElementById('relax-upload');
 const path=document.getElementById('relax-path');
 let scene=null, attempt=0;
 function select(key){
  scene=key;
  const config=relaxScenes[key], local=relaxFiles.get(key), token=++attempt;
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.scene===key)));
  title.textContent=config.title; emptyIcon.textContent=config.icon;
  upload.hidden=false; input.value='';
  path.textContent='Permanent video slot: '+config.path;
  status.textContent=local?'Selected: '+local.name:'Loading video…';
  video.pause(); video.hidden=false; empty.hidden=true;
  video.muted=false; video.volume=1;
  video.src=local?.url||config.path;
  video.play().catch(()=>{
   if(token===attempt&&!video.error)status.textContent='Press Play to start the video.';
  });
 }
 video.addEventListener('error',()=>{
  if(!scene||!video.error)return;
  video.hidden=true; empty.hidden=false;
  emptyText.textContent=relaxFiles.has(scene)?'This video could not be played. Choose a supported MP4 or WebM file.':'This slot is ready for your video. Choose a file below.';
  status.textContent='';
 });
 video.addEventListener('playing',()=>{
  if(!scene)return;
  video.hidden=false;empty.hidden=true;
  status.textContent='Now playing · '+relaxScenes[scene].title;
 });
 buttons.forEach(b=>b.addEventListener('click',()=>select(b.dataset.scene)));
 input.addEventListener('change',()=>{
  const file=input.files?.[0]; if(!file||!scene)return;
  const previous=relaxFiles.get(scene);
  video.pause(); video.removeAttribute('src'); video.load();
  if(previous)URL.revokeObjectURL(previous.url);
  relaxFiles.set(scene,{url:URL.createObjectURL(file),name:file.name});
  select(scene);
 });
 stopRelax=()=>{
  ++attempt; scene=null;
  video.pause();video.removeAttribute('src');video.load();
  stopRelax=()=>{};
 };
}
initRelax();
