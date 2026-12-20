"use strict";
(()=>{
  const root=document.documentElement;
  if(!root.classList.contains('loading-incoming')) return;
  const overlay=document.querySelector('#loading-overlay');
  const iris=document.querySelector('#loading-iris');
  const fill=document.querySelector('.loading-hearts');
  const bar=document.querySelector('#loading-bar');
  const percent=document.querySelector('#loading-percent');
  const progress=document.querySelector('#loading-progress');
  const shell=document.querySelector('.site-shell');
  overlay.hidden=false;
  const content=[...shell.children];
  content.forEach(el=>el.inert=true);
  const waitSound=new Audio("audio/loading-wait.wav");
  waitSound.volume=.65;
  waitSound.play().catch(()=>{});

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const start=performance.now();

  function cleanup(){
    overlay.hidden=true;
    iris.classList.remove('pre-open','opening');
    iris.style.visibility='hidden';
    root.classList.remove('loading-incoming');
    shell.style.opacity='1';
    content.forEach(el=>el.inert=false);
    history.replaceState(null,'',location.pathname+location.search);
  }

  function openHome(){
    shell.style.opacity='1';
    iris.classList.add('pre-open');
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      iris.classList.add('opening');
      if(reduce){cleanup(); return;}
      let done=false;
      const finish=()=>{if(done) return; done=true; cleanup();};
      iris.addEventListener('transitionend',finish,{once:true});
      setTimeout(finish,1100);
    }));
  }

  function closeLoading(){
    waitSound.pause();
    if(reduce){
      overlay.hidden=true;
      openHome();
      return;
    }
    overlay.classList.add('iris-close');
    let done=false;
    const finish=()=>{
      if(done) return;
      done=true;
      overlay.hidden=true;
      openHome();
    };
    overlay.addEventListener('transitionend',finish,{once:true});
    setTimeout(finish,1100);
  }

  function tick(now){
    const p=Math.min(1,(now-start)/5000);
    const n=Math.floor(p*100);
    fill.style.setProperty('--fill', `${p*100}%`);
    bar.style.width = `${p*100}%`;
    percent.textContent = `${n}%`;
    progress.setAttribute('aria-valuenow', n);
    if(p<1){
      requestAnimationFrame(tick);
      return;
    }
    closeLoading();
  }
  requestAnimationFrame(tick);
})();
