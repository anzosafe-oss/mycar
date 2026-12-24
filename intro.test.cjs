const {test}=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const source=fs.readFileSync(__dirname+'/intro.js','utf8');
function fixture({type='navigate',url='https://example.invalid/mycar/',reduced=false,cached=null,hidden=false}={}){
 let time=0,next=1;const timers=new Map(),frames=new Map(),events={},windowEvents={},storage=new Map(),seen=[];
 if(cached)storage.set('mycar-intro-theme',cached);
 function el(){
  const styles=new Map(),classes=new Set(),handlers={},style={setProperty:(k,v)=>styles.set(k,v)};
  return {style,styles,classes,handlers,hidden:true,inert:false,children:[],dataset:{},
   classList:{add:k=>classes.add(k),remove:(...keys)=>keys.forEach(k=>classes.delete(k)),toggle:(k,on)=>on?classes.add(k):classes.delete(k)},
   addEventListener:(k,fn)=>handlers[k]=fn,append(x){this.children.push(x)},querySelector:()=>null,getBoundingClientRect:()=>({width:42,left:0,top:0})};
 }
 const overlay=el(),app=el(),header=el(),root=el(),ticks=el(),skip=el(),center=el(),sweep=el(),orbit=el();
 const nodes={'mycar-intro':overlay,'mycar-intro-logo':center,'mycar-intro-sweep':sweep,'mycar-intro-orbit':orbit,'mycar-intro-ticks':ticks,'mycar-intro-skip':skip};
 const document={documentElement:root,visibilityState:hidden?'hidden':'visible',getElementById:id=>nodes[id],querySelector:s=>s==='.app'?app:header,createElement:()=>el(),addEventListener:(k,fn)=>events[k]=fn};
 const window={addEventListener:(k,fn)=>windowEvents[k]=fn};
 const sandbox={document,window,URL,location:{href:url},history:{state:null,replaceState:(state,title,path)=>seen.push(path)},localStorage:{getItem:key=>storage.get(key),setItem:(k,v)=>storage.set(k,v)},matchMedia:()=>({matches:reduced}),performance:{getEntriesByType:()=>[{type}],now:()=>time},setTimeout:(fn,delay)=>{const id=next++;timers.set(id,{fn,at:time+delay});return id},clearTimeout:id=>timers.delete(id),requestAnimationFrame:fn=>{const id=next++;frames.set(id,fn);return id},cancelAnimationFrame:id=>frames.delete(id)};
 vm.createContext(sandbox);vm.runInContext(source,sandbox);
 function advance(to){
  for(;;){const due=[...timers].filter(([,v])=>v.at<=to).sort((a,b)=>a[1].at-b[1].at)[0];if(!due)break;time=due[1].at;timers.delete(due[0]);due[1].fn()}
  time=to;const pending=[...frames];frames.clear();for(const [,fn] of pending)fn(time);
 }
 return {intro:window.MyCarIntro,overlay,app,root,ticks,skip,seen,storage,document,events,advance,windowEvents};
}
test('cold launch shows intro, waits for app readiness and minimum duration, then clears overlay',()=>{
 const s=fixture();assert.equal(s.intro.active,true);assert.equal(s.overlay.hidden,false);assert.equal(s.app.inert,true);
 s.intro.ready();s.advance(1000);assert.equal(s.overlay.classes.has('leave'),false);
 s.advance(1370);assert.equal(s.overlay.classes.has('leave'),true);
 s.advance(1740);assert.equal(s.overlay.hidden,true);assert.equal(s.app.inert,false);assert.equal(s.intro.active,false);
});
test('slow loading keeps intro until app ready; timeout prevents trapping user',()=>{
 const s=fixture();s.advance(3000);assert.equal(s.overlay.hidden,false);s.intro.ready();s.advance(3370);assert.equal(s.overlay.hidden,true);
 const late=fixture();late.advance(8370);assert.equal(late.overlay.hidden,true);assert.equal(late.app.inert,false);
});
test('update install consumes update marker and preserves other query parameters and hash',()=>{
 const s=fixture({url:'https://example.invalid/mycar/index.html?update=7&view=invitations#keep'});
 assert.equal(s.intro.active,false);assert.equal(s.overlay.hidden,true);assert.deepEqual(s.seen,['/mycar/index.html?view=invitations#keep']);
});
test('reload, back/forward, hidden and reduced-motion launches never start intro',()=>{
 for(const option of [{type:'reload'},{type:'back_forward'},{hidden:true},{reduced:true}]){const s=fixture(option);assert.equal(s.intro.active,false);assert.equal(s.overlay.hidden,true);assert.equal(s.app.inert,false)}
});
test('returning from background does not replay; skip releases the app',()=>{
 const s=fixture();s.document.visibilityState='hidden';s.events.visibilitychange();assert.equal(s.overlay.hidden,true);
 s.document.visibilityState='visible';s.events.visibilitychange();s.intro.ready();s.advance(9000);assert.equal(s.overlay.hidden,true);
 const skip=fixture();skip.skip.handlers.click();skip.advance(370);assert.equal(skip.intro.active,false);assert.equal(skip.app.inert,false);
});
test('theme cache is limited to light and dark',()=>{
 const s=fixture({cached:'light'});assert.equal(s.root.dataset.theme,'light');s.intro.rememberTheme('dark');assert.equal(s.storage.get('mycar-intro-theme'),'dark');s.intro.rememberTheme('other');assert.equal(s.storage.get('mycar-intro-theme'),'dark');
});
test('wave travels around dial, stretches and returns to a neutral scale',()=>{
 const s=fixture();assert.equal(s.ticks.children.length,45);
 const scale=i=>Number(s.ticks.children[i].styles.get('--wave-scale'));
 s.advance(200);assert(scale(5)>2);assert.equal(scale(35),1);
 s.advance(500);assert(scale(22)>2.5);
 s.advance(800);assert(scale(39)>2);assert.equal(scale(5),1);
 s.advance(1000);assert(s.ticks.children.every(t=>Number(t.styles.get('--wave-scale'))===1));
 assert.match(fs.readFileSync(__dirname+'/intro.css','utf8'),/transform-origin:50% 100%/);
});
test('release boot wiring and version metadata stay aligned',()=>{
 const html=fs.readFileSync(__dirname+'/index.html','utf8'),app=fs.readFileSync(__dirname+'/app.js','utf8'),version=JSON.parse(fs.readFileSync(__dirname+'/version.json','utf8')).version;
 assert(html.includes('Mașina ta. Istoria ei.'));assert(html.indexOf('intro.js?v='+version)<html.indexOf('app.js?v='+version));
 assert(html.includes('intro.css?v='+version));assert(html.includes('version.js?v='+version));assert.match(app,/finally\{window\.MyCarIntro\?\.ready\(\)\}/);
});
