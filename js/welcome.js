"use strict";
const video=document.querySelector('#intro-video'),start=document.querySelector('#start'),replay=document.querySelector('#replay'),mute=document.querySelector('#mute'),enter=document.querySelector('#enter-story'),status=document.querySelector('#sound-status'),iris=document.querySelector('#iris-transition');
let leaving=false;
function resetEnter(){enter.hidden=true;enter.classList.remove('ready');}
function play(){
  if(leaving)return;
  resetEnter();
  status.textContent='';
  video.hidden=false;
  replay.hidden=false;
  mute.hidden=false;
  document.body.classList.add('playing');
  video.currentTime=0;
  video.play().catch(()=>{status.textContent='Use the video controls to start playback.';});
}
start.addEventListener('click',play);
replay.addEventListener('click',play);
mute.addEventListener('click',()=>{video.muted=!video.muted;});
video.addEventListener('volumechange',()=>{mute.textContent=video.muted?'Unmute':'Mute';});
video.addEventListener('ended',()=>{
  enter.hidden=false;
  requestAnimationFrame(()=>enter.classList.add('ready'));
  status.textContent='Ready to explore?';
  enter.focus({preventScroll:true});
});
enter.addEventListener('click',e=>{
  e.preventDefault();
  if(leaving||enter.hidden)return;
  leaving=true;
  video.pause();
  const sound=document.querySelector('#enter-sound');
  sound.currentTime=0;
  sound.play().catch(()=>{});
  iris.classList.add('closing');
  const go=()=>location.assign('home.html#loading');
  
  let done=false;
  const finish=()=>{if(!done){done=true;go();}};
  // Keep the document alive until the two-second click sound finishes.
  sound.addEventListener('ended',finish,{once:true});
  setTimeout(finish,2100);
});
addEventListener('pageshow',()=>{leaving=false;iris.classList.remove('closing');document.body.classList.remove('playing');video.hidden=true;replay.hidden=true;mute.hidden=true;video.pause();resetEnter();status.textContent='';});
