/* MyCar glass navigation and accessible Light/Dark switch. */
window.MyCarGlass=(()=>{
 const nav=document.querySelector('#nav'),cars=document.querySelector('#car');
 const keys=new WeakMap();
 function themeMarkup(id){
   return `<span class="theme-mode" aria-hidden="true">Dark</span><div class="theme-switch">
    <input id="${id}" class="theme-toggle" type="checkbox" role="switch" aria-label="Temă luminoasă">
    <label class="switch-track" for="${id}" aria-hidden="true">
      <span class="switch-thumb">
        <span class="switch-shine night"></span>
        <span class="switch-shine day"></span>
        <span class="switch-icon">
          <i style="--mx: -10.2px; --my: -12.8px; --sx: -12.8px; --sy: -12.8px; --dx: -17.4px; --dy: -1.0px"></i>
          <i style="--mx: -15.3px; --my: -10.2px; --sx: -15.3px; --sy: -15.3px; --dx: -3.7px; --dy: -8.2px"></i>
          <i style="--mx: -12.8px; --my: -10.2px; --sx: -7.6px; --sy: -5.1px; --dx: -14.9px; --dy: 5.4px"></i>
          <i style="--mx: -17.8px; --my: -7.6px; --sx: -15.3px; --sy: 0.0px; --dx: 1.5px; --dy: -1.8px"></i>
          <i style="--mx: -15.3px; --my: -7.6px; --sx: -7.6px; --sy: -2.5px; --dx: -5.8px; --dy: -12.0px"></i>
          <i style="--mx: -12.8px; --my: -7.6px; --sx: -5.1px; --sy: -7.6px; --dx: -21.4px; --dy: -8.9px"></i>
          <i style="--mx: -17.8px; --my: -5.1px; --sx: -17.8px; --sy: 0.0px; --dx: -6.8px; --dy: -16.1px"></i>
          <i style="--mx: -15.3px; --my: -5.1px; --sx: -10.2px; --sy: 0.0px; --dx: 3.2px; --dy: -10.6px"></i>
          <i style="--mx: -12.8px; --my: -5.1px; --sx: -5.1px; --sy: -5.1px; --dx: -13.6px; --dy: -18.6px"></i>
          <i style="--mx: -10.2px; --my: -5.1px; --sx: -5.1px; --sy: -2.5px; --dx: 13.2px; --dy: 5.9px"></i>
          <i style="--mx: -17.8px; --my: -2.5px; --sx: -20.4px; --sy: 0.0px; --dx: 2.3px; --dy: 3.2px"></i>
          <i style="--mx: -15.3px; --my: -2.5px; --sx: -7.6px; --sy: 0.0px; --dx: -21.8px; --dy: -6.6px"></i>
          <i style="--mx: -12.8px; --my: -2.5px; --sx: -7.6px; --sy: 2.5px; --dx: -5.3px; --dy: -13.1px"></i>
          <i style="--mx: -10.2px; --my: -2.5px; --sx: -5.1px; --sy: 0.0px; --dx: 11.6px; --dy: -5.2px"></i>
          <i style="--mx: -17.8px; --my: 0.0px; --sx: -7.6px; --sy: 5.1px; --dx: -18.5px; --dy: 12.3px"></i>
          <i style="--mx: -15.3px; --my: 0.0px; --sx: -5.1px; --sy: 2.5px; --dx: -18.0px; --dy: 15.3px"></i>
          <i style="--mx: -12.8px; --my: 0.0px; --sx: -5.1px; --sy: 5.1px; --dx: -6.1px; --dy: 3.3px"></i>
          <i style="--mx: -10.2px; --my: 0.0px; --sx: -2.5px; --sy: 0.0px; --dx: -8.3px; --dy: -0.5px"></i>
          <i style="--mx: -7.6px; --my: 0.0px; --sx: -2.5px; --sy: -2.5px; --dx: -12.9px; --dy: -16.5px"></i>
          <i style="--mx: -17.8px; --my: 2.5px; --sx: -12.8px; --sy: 12.8px; --dx: 4.2px; --dy: -4.5px"></i>
          <i style="--mx: -15.3px; --my: 2.5px; --sx: -5.1px; --sy: 7.6px; --dx: 4.3px; --dy: -6.9px"></i>
          <i style="--mx: -12.8px; --my: 2.5px; --sx: -2.5px; --sy: 2.5px; --dx: 12.2px; --dy: 14.9px"></i>
          <i style="--mx: -10.2px; --my: 2.5px; --sx: -2.5px; --sy: 5.1px; --dx: 5.7px; --dy: 11.2px"></i>
          <i style="--mx: -7.6px; --my: 2.5px; --sx: 0.0px; --sy: 2.5px; --dx: 1.2px; --dy: 9.3px"></i>
          <i style="--mx: -5.1px; --my: 2.5px; --sx: 0.0px; --sy: 0.0px; --dx: -13.6px; --dy: -0.1px"></i>
          <i style="--mx: -17.8px; --my: 5.1px; --sx: -15.3px; --sy: 15.3px; --dx: 2.1px; --dy: -4.2px"></i>
          <i style="--mx: -15.3px; --my: 5.1px; --sx: -2.5px; --sy: 7.6px; --dx: 9.9px; --dy: 16.9px"></i>
          <i style="--mx: -12.8px; --my: 5.1px; --sx: 0.0px; --sy: 5.1px; --dx: -6.1px; --dy: -1.6px"></i>
          <i style="--mx: -10.2px; --my: 5.1px; --sx: 0.0px; --sy: 7.6px; --dx: -3.9px; --dy: -0.1px"></i>
          <i style="--mx: -7.6px; --my: 5.1px; --sx: 0.0px; --sy: 10.2px; --dx: 15.3px; --dy: 0.6px"></i>
          <i style="--mx: -5.1px; --my: 5.1px; --sx: 2.5px; --sy: 5.1px; --dx: -16.1px; --dy: -10.8px"></i>
          <i style="--mx: -2.5px; --my: 5.1px; --sx: 2.5px; --sy: 2.5px; --dx: 8.2px; --dy: 19.0px"></i>
          <i style="--mx: 0.0px; --my: 5.1px; --sx: 2.5px; --sy: 7.6px; --dx: 1.4px; --dy: 3.5px"></i>
          <i style="--mx: 2.5px; --my: 5.1px; --sx: 5.1px; --sy: 5.1px; --dx: 4.7px; --dy: 11.4px"></i>
          <i style="--mx: 5.1px; --my: 5.1px; --sx: 7.6px; --sy: 5.1px; --dx: -5.0px; --dy: 6.7px"></i>
          <i style="--mx: 7.6px; --my: 5.1px; --sx: 7.6px; --sy: 2.5px; --dx: 7.2px; --dy: 6.4px"></i>
          <i style="--mx: -17.8px; --my: 7.6px; --sx: 0.0px; --sy: 15.3px; --dx: -15.4px; --dy: -4.5px"></i>
          <i style="--mx: -15.3px; --my: 7.6px; --sx: -2.5px; --sy: -5.1px; --dx: -9.7px; --dy: 15.3px"></i>
          <i style="--mx: -12.8px; --my: 7.6px; --sx: 0.0px; --sy: -2.5px; --dx: -8.2px; --dy: 4.8px"></i>
          <i style="--mx: -10.2px; --my: 7.6px; --sx: 0.0px; --sy: 17.8px; --dx: -8.8px; --dy: -6.0px"></i>
          <i style="--mx: -7.6px; --my: 7.6px; --sx: 5.1px; --sy: 7.6px; --dx: -14.8px; --dy: 15.2px"></i>
          <i style="--mx: -5.1px; --my: 7.6px; --sx: 2.5px; --sy: 0.0px; --dx: 9.4px; --dy: -2.0px"></i>
          <i style="--mx: -2.5px; --my: 7.6px; --sx: 5.1px; --sy: 2.5px; --dx: 7.7px; --dy: 9.0px"></i>
          <i style="--mx: 0.0px; --my: 7.6px; --sx: 5.1px; --sy: 0.0px; --dx: 15.8px; --dy: 17.8px"></i>
          <i style="--mx: 2.5px; --my: 7.6px; --sx: 7.6px; --sy: 0.0px; --dx: 0.6px; --dy: 18.9px"></i>
          <i style="--mx: 5.1px; --my: 7.6px; --sx: 12.8px; --sy: 12.8px; --dx: 21.7px; --dy: 9.1px"></i>
          <i style="--mx: 7.6px; --my: 7.6px; --sx: 10.2px; --sy: 0.0px; --dx: 19.0px; --dy: 1.9px"></i>
          <i style="--mx: -15.3px; --my: 10.2px; --sx: 0.0px; --sy: 20.4px; --dx: -8.0px; --dy: 0.4px"></i>
          <i style="--mx: -12.8px; --my: 10.2px; --sx: 2.5px; --sy: -2.5px; --dx: 10.5px; --dy: -9.2px"></i>
          <i style="--mx: -10.2px; --my: 10.2px; --sx: 0.0px; --sy: -5.1px; --dx: -16.9px; --dy: 11.9px"></i>
          <i style="--mx: -7.6px; --my: 10.2px; --sx: 5.1px; --sy: -2.5px; --dx: 9.3px; --dy: 1.7px"></i>
          <i style="--mx: -5.1px; --my: 10.2px; --sx: 2.5px; --sy: -5.1px; --dx: 11.5px; --dy: -13.7px"></i>
          <i style="--mx: -2.5px; --my: 10.2px; --sx: 7.6px; --sy: -2.5px; --dx: -6.0px; --dy: -4.9px"></i>
          <i style="--mx: 0.0px; --my: 10.2px; --sx: 15.3px; --sy: 15.3px; --dx: 2.5px; --dy: -3.7px"></i>
          <i style="--mx: 2.5px; --my: 10.2px; --sx: 15.3px; --sy: 0.0px; --dx: -8.6px; --dy: -2.5px"></i>
          <i style="--mx: 5.1px; --my: 10.2px; --sx: 17.8px; --sy: 0.0px; --dx: 21.1px; --dy: 19.4px"></i>
          <i style="--mx: -12.8px; --my: 12.8px; --sx: -2.5px; --sy: -7.6px; --dx: 4.6px; --dy: 0.8px"></i>
          <i style="--mx: -10.2px; --my: 12.8px; --sx: 0.0px; --sy: -7.6px; --dx: -10.7px; --dy: 17.1px"></i>
          <i style="--mx: -7.6px; --my: 12.8px; --sx: 5.1px; --sy: -5.1px; --dx: 0.9px; --dy: 10.0px"></i>
          <i style="--mx: -5.1px; --my: 12.8px; --sx: 7.6px; --sy: -5.1px; --dx: -14.5px; --dy: -7.5px"></i>
          <i style="--mx: -2.5px; --my: 12.8px; --sx: 2.5px; --sy: -7.6px; --dx: 12.3px; --dy: 11.5px"></i>
          <i style="--mx: 0.0px; --my: 12.8px; --sx: 5.1px; --sy: -7.6px; --dx: 15.2px; --dy: 4.9px"></i>
          <i style="--mx: 2.5px; --my: 12.8px; --sx: 20.4px; --sy: 0.0px; --dx: 5.0px; --dy: 6.5px"></i>
          <i style="--mx: -10.2px; --my: 15.3px; --sx: 0.0px; --sy: -10.2px; --dx: 9.6px; --dy: -5.0px"></i>
          <i style="--mx: -7.6px; --my: 15.3px; --sx: 0.0px; --sy: -15.3px; --dx: -0.3px; --dy: -7.6px"></i>
          <i style="--mx: -5.1px; --my: 15.3px; --sx: 12.8px; --sy: -12.8px; --dx: 12.1px; --dy: -15.9px"></i>
          <i style="--mx: -2.5px; --my: 15.3px; --sx: 0.0px; --sy: -17.8px; --dx: 6.3px; --dy: 14.7px"></i>
          <i style="--mx: 0.0px; --my: 15.3px; --sx: 15.3px; --sy: -15.3px; --dx: -11.0px; --dy: 3.2px"></i>
          <i style="--mx: 15.3px; --my: -17.8px; --sx: 0.0px; --sy: -20.4px; --dx: 10.1px; --dy: 0.7px"></i>
          <i style="--mx: 12.8px; --my: -17.8px; --sx: 15.3px; --sy: -15.3px; --dx: 11.9px; --dy: -18.0px"></i>
          <i style="--mx: 17.8px; --my: -17.8px; --sx: 15.3px; --sy: -15.3px; --dx: 7.3px; --dy: 5.8px"></i>
          <i style="--mx: 15.3px; --my: -20.4px; --sx: 15.3px; --sy: -15.3px; --dx: 23.5px; --dy: -23.0px"></i>
          <i style="--mx: 15.3px; --my: -15.3px; --sx: 15.3px; --sy: -15.3px; --dx: -4.0px; --dy: -22.8px"></i>
          <i style="--mx: 7.6px; --my: -12.8px; --sx: 12.8px; --sy: -12.8px; --dx: -9.4px; --dy: -9.3px"></i>
          <i style="--mx: 20.4px; --my: -5.1px; --sx: 20.4px; --sy: 0.0px; --dx: 0.5px; --dy: 11.0px"></i>
        </span>
      </span>
    </label>
  </div>`;
 }
 function position(host){
   const active=host.querySelector('button.active'),bubble=host.querySelector('.glass-selection');
   if(!bubble)return;
   if(!active||host.closest('[hidden]')||!host.clientWidth){bubble.hidden=true;bubble.classList.remove('ready');return}
   bubble.hidden=false;
   bubble.style.setProperty('--selection-x',(active.offsetLeft-5)+'px');
   bubble.style.setProperty('--selection-width',active.offsetWidth+'px');
   if(!bubble.classList.contains('ready'))requestAnimationFrame(()=>requestAnimationFrame(()=>{if(bubble.isConnected&&!bubble.hidden)bubble.classList.add('ready')}));
 }
 function paint(host,key,html,value,attribute){
   if(keys.get(host)!==key||!host.querySelector('.glass-selection')){
     host.innerHTML='<span class="glass-selection" aria-hidden="true" hidden></span>'+html;
     keys.set(host,key);
   }
   host.querySelectorAll('button').forEach(button=>{
     const active=button.getAttribute(attribute)===value;
     button.classList.toggle('active',active);
     if(attribute==='data-go'){if(active)button.setAttribute('aria-current','page');else button.removeAttribute('aria-current')}
     else button.setAttribute('aria-pressed',String(active));
   });
   position(host);
 }
 function syncTheme(value){
   const light=value==='light';
   document.querySelectorAll('.theme-toggle').forEach(input=>{input.checked=light});
   document.querySelectorAll('.theme-mode').forEach(label=>{label.textContent=light?'Light':'Dark'});
 }
 function bindTheme(value,change){
   syncTheme(value);
   document.querySelectorAll('.theme-toggle').forEach(input=>{input.onchange=()=>change(input.checked?'light':'dark')});
 }
 // The selector remains independent of application data and retains native radio/button semantics.
 const choiceStates=new Map();
 let choiceFrame=0;
 const scheduleChoices=()=>{if(!choiceFrame)choiceFrame=requestAnimationFrame(()=>{choiceFrame=0;syncChoices()})};
 const choiceResize=typeof ResizeObserver==='function'?new ResizeObserver(scheduleChoices):null;
 function choiceGroups(){
   return [...document.querySelectorAll('.event-type-options,.filters,.day-options,.fuel-options')].map(host=>{
     let key,active;
     if(host.matches('.event-type-options')){key='event-type';active=host.querySelector('input:checked')?.parentElement}
     else if(host.matches('.filters')){key='history-filter';active=host.querySelector('button.active')}
     else if(host.matches('.day-options')){key='reminder-days';active=host.querySelector('button.active')}
     else if(host.querySelector('[data-grade]')){key='fuel-grade';active=host.querySelector('[data-grade][aria-pressed="true"]')}
     else if(host.querySelector('[data-refuel-fuel]')){key='refuel-fuel';active=host.querySelector('[data-refuel-fuel][aria-pressed="true"]')}
     return key?{host,key,active}:null
   }).filter(Boolean)
 }
 function choiceGeometry(item){return [item.offsetLeft,item.offsetTop,item.offsetWidth,item.offsetHeight]}
 function setChoiceGeometry(pill,geometry){['x','y','w','h'].forEach((key,i)=>pill.style.setProperty('--choice-'+key,geometry[i]+'px'))}
 function syncChoices(){
   const groups=choiceGroups(),present=new Set(groups.map(g=>g.key));
   for(const [key,state] of choiceStates)if(!present.has(key)){choiceResize?.unobserve(state.host);choiceStates.delete(key)}
   for(const {host,key,active} of groups){
     if(!active||!host.clientWidth)continue;
     host.classList.add('glass-choice-group');
     const geometry=choiceGeometry(active),previous=choiceStates.get(key);
     let pill=host.querySelector(':scope > .glass-choice-pill');
     if(!pill){
       pill=document.createElement('span');pill.className='glass-choice-pill';pill.setAttribute('aria-hidden','true');
       host.prepend(pill);
       // Preserve the last position when a normal application render replaces the group.
       setChoiceGeometry(pill,previous?.geometry||geometry);void pill.offsetWidth;
       pill.classList.add('ready');if(previous?.host!==host){if(previous)choiceResize?.unobserve(previous.host);choiceResize?.observe(host)}
     }
     setChoiceGeometry(pill,geometry);choiceStates.set(key,{host,geometry});
   }
 }
 const choiceObserver=new MutationObserver(scheduleChoices);
 for(const root of [document.querySelector('#content'),document.querySelector('#documentDialog')])if(root)choiceObserver.observe(root,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed','hidden']});
 document.addEventListener('change',e=>{if(e.target.matches('input[name="type"]'))scheduleChoices()});
 window.addEventListener('resize',scheduleChoices,{passive:true});
 function sync(){position(nav);position(cars)}
 window.addEventListener('resize',sync,{passive:true});
 if('ResizeObserver' in window){const ro=new ResizeObserver(sync);ro.observe(nav);ro.observe(cars)}
 return {themeMarkup,paintNav:(key,html,value)=>paint(nav,key,html,value,'data-go'),paintCars:(key,html,value)=>paint(cars,key,html,value,'data-car'),sync,syncTheme,bindTheme};
})();
