"use strict";
const duration=5000;
const start=performance.now();
const hearts=document.querySelector('#hearts'),bar=document.querySelector('#bar'),progress=document.querySelector('#progress'),percent=document.querySelector('#percent'),curtain=document.querySelector('#curtain');
let finished=false;
function update(now){const p=Math.min(1,(now-start)/duration),n=Math.floor(p*100);hearts.style.setProperty('--fill',`${p*100}%`);bar.style.width=`${p*100}%`;percent.textContent=`${n}%`;progress.setAttribute('aria-valuenow',n);if(p<1)requestAnimationFrame(update);else if(!finished){finished=true;curtain.classList.add('closing');location.replace('home.html#welcome');}}
requestAnimationFrame(update);
