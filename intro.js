/* Opening animation only. Never fetches or writes application data. */
(()=>{
'use strict';
const root=document.documentElement;
const overlay=document.getElementById('mycar-intro');
const app=document.querySelector('.app');
const headerLogo=document.querySelector('#logo-icon');
const center=document.getElementById('mycar-intro-logo');
const sweep=document.getElementById('mycar-intro-sweep');
const orbit=document.getElementById('mycar-intro-orbit');
const ticksHost=document.getElementById('mycar-intro-ticks');
const skip=document.getElementById('mycar-intro-skip');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let active=false,ready=false,minimum=false,leaving=false,raf=0,minTimer=0,maxTimer=0,removal=0,floating=null;
function rememberTheme(theme){if(theme==='dark'||theme==='light')try{localStorage.setItem('mycar-intro-theme',theme)}catch{}}
function appReady(){ready=true;if(active&&minimum)finish(false)}
window.MyCarIntro={get active(){return active},ready:appReady,rememberTheme};
const url=new URL(location.href);
const updating=url.searchParams.has('update');
if(updating){
  // The flag belongs to this install only; do not suppress a future cold opening.
  url.searchParams.delete('update');
  try{history.replaceState(history.state,'',url.pathname+url.search+url.hash)}catch{}
}
try{const cached=localStorage.getItem('mycar-intro-theme');if(cached==='dark'||cached==='light')root.dataset.theme=cached}catch{}
const nav=performance.getEntriesByType?.('navigation')?.[0]?.type;
if(updating||nav==='reload'||nav==='back_forward'||reduced.matches||document.visibilityState==='hidden'||!overlay||!app||!headerLogo||!center||!sweep||!orbit||!ticksHost||!skip)return;
const ticks=Array.from({length:45},(_,i)=>{
 const t=document.createElement('span');t.className='tick'+(i%5===0?' major':'');
 t.style.setProperty('--angle',(-140+i*280/44)+'deg');ticksHost.append(t);return t;
});
function waveScale(i,phase){
 const radius=7,center=-radius+phase*(44+2*radius);
 const distance=Math.abs(i-center)/radius;
 return distance>=1?1:1+1.6*(0.5+0.5*Math.cos(Math.PI*distance));
}
function progress(p,phase=p){
 sweep.style.setProperty('--progress',p*280+'deg');orbit.style.setProperty('--rotation',(-140+p*280)+'deg');
 ticks.forEach((t,i)=>{t.classList.toggle('on',i<=Math.floor(p*44));t.style.setProperty('--wave-scale',waveScale(i,phase).toFixed(3))});
}
function cleanup(){
 if(!active)return;
 cancelAnimationFrame(raf);clearTimeout(minTimer);clearTimeout(maxTimer);clearTimeout(removal);
 if(floating){floating.remove();floating=null}
 headerLogo.style.visibility='';center.style.visibility='';
 overlay.hidden=true;overlay.classList.remove('run','leave','ready');app.inert=false;active=false;
}
function finish(quick){
 if(!active||leaving)return;leaving=true;
 cancelAnimationFrame(raf);clearTimeout(minTimer);clearTimeout(maxTimer);
 if(!quick&&ready&&!reduced.matches&&headerLogo.querySelector('img')&&typeof center.animate==='function'){
  const s=center.getBoundingClientRect(),d=headerLogo.getBoundingClientRect();
  if(s.width>0&&d.width>0){
   floating=center.querySelector('img').cloneNode();floating.className='mycar-intro-handoff';
   Object.assign(floating.style,{left:s.left+'px',top:s.top+'px',width:s.width+'px',height:s.height+'px',borderRadius:'25px'});
   document.body.append(floating);headerLogo.style.visibility='hidden';center.style.visibility='hidden';
   try{floating.animate([{transform:'translate(0,0) scale(1)',borderRadius:'25px'},{transform:'translate('+(d.left-s.left)+'px,'+(d.top-s.top)+'px) scale('+(d.width/s.width)+')',borderRadius:'30px'}],{duration:360,easing:'cubic-bezier(.3,.75,.22,1)',fill:'forwards'})}catch{floating.remove();floating=null;headerLogo.style.visibility='';center.style.visibility=''}
  }
 }
 overlay.classList.add('leave');app.inert=false;removal=setTimeout(cleanup,370);
}
skip.addEventListener('click',()=>finish(true));
document.addEventListener('keydown',e=>{if(e.key==='Escape')finish(true)});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')cleanup()});
window.addEventListener('pagehide',cleanup);
active=true;overlay.hidden=false;app.inert=true;progress(0);void overlay.offsetWidth;overlay.classList.add('run');
const started=performance.now();
function frame(now){
 if(!active||leaving)return;
 const t=Math.max(0,Math.min(1,(now-started)/1000));
 progress(1-Math.pow(1-t,2.4),t);
 if(t<1)raf=requestAnimationFrame(frame);else overlay.classList.add('ready');
}
raf=requestAnimationFrame(frame);
minTimer=setTimeout(()=>{minimum=true;if(ready)finish(false)},1370);
// On slow/failed script or network, never trap the user behind the overlay.
maxTimer=setTimeout(()=>finish(true),8000);
})();
