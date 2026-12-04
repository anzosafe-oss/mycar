const {test}=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
function updates(latest,offline=false,indexVersion=latest){
 const button={},message={},box={querySelector:s=>s==='button'?button:message},listeners={},form={};let dirty=false,replaced=null,remembered=0;
 const document={hidden:false,querySelector:s=>s==='#mycarUpdate'?box:s.includes('role=status')?message:null,querySelectorAll:()=>dirty?[form]:[],addEventListener:(n,f)=>listeners[n]=f};
 const c={document,window:{MYCAR_VERSION:'1.16.0',addEventListener(){}},location:{href:'https://example.invalid/mycar/',replace:u=>replaced=u},URL,Date,AbortSignal,busy:false,passwordSetup:false,confirm:()=>false,rememberNavigation:()=>remembered++,fetch:async url=>{if(offline)throw Error('offline');return {ok:true,json:async()=>({version:latest}),text:async()=>'<script src="version.js?v='+indexVersion+'"></script>'}}};vm.createContext(c);vm.runInContext(fs.readFileSync('updates.js','utf8'),c);
 return {c,button,message,publish:()=>{indexVersion=latest},done:()=>c.window.MyCarUpdates.check(true),replacement:()=>replaced,remembered:()=>remembered,mark(){dirty=true;listeners.input({target:{closest:()=>form}})}};
}
for(const version of ['1.16.0','1.15.9'])test('no update offered for '+version,async()=>{const s=updates(version);await s.done();assert.equal(s.button.hidden,true)});
test('new version is offered and update uses cache-busted URL preserving navigation',async()=>{const s=updates('1.17.0');await s.done();assert.equal(s.button.hidden,false);await s.button.onclick();assert.match(s.replacement(),/index.html\?update=/);assert.equal(s.remembered(),1)});
test('cancel on unsaved form prevents navigation',async()=>{const s=updates('1.17.0');await s.done();s.mark();await s.button.onclick();assert.equal(s.replacement(),null)});
test('offline check reports failure without navigating',async()=>{const s=updates('1.17.0',true);await s.done();assert.match(s.message.textContent,/Nu s-a putut/);assert.equal(s.replacement(),null)});
function pull(myCarUpdates={dirty:()=>false,check(){}}){const events={},label={},indicator={dataset:{},setAttribute(){},querySelector:()=>label};let loads=0,renders=0;const root={style:{setProperty(){}}};const c={document:{documentElement:root,body:{append(){}},head:{append(){}},scrollingElement:{scrollTop:0},visibilityState:'visible',querySelector:s=>s==='header'?{getBoundingClientRect:()=>({height:70})}:null,createElement:n=>n==='div'?indicator:{},addEventListener:(n,f)=>events[n]=f},window:{scrollY:0,addEventListener(){},MyCarUpdates:myCarUpdates},navigator:{maxTouchPoints:1},user:{id:'owner'},passwordSetup:false,busy:false,getComputedStyle:()=>({overflowY:'visible'}),setTimeout:()=>1,clearTimeout(){},load:async()=>loads++,render:()=>renders++};vm.createContext(c);vm.runInContext(fs.readFileSync('pull-refresh.js','utf8'),c);return {events,label,counts:()=>({loads,renders})};}
test('pull refresh reloads data without navigating',async()=>{const s=pull(),target={closest:()=>null,parentElement:null};s.events.touchstart({target,touches:[{clientX:0,clientY:0}]});let prevented=false;s.events.touchmove({touches:[{clientX:0,clientY:100}],cancelable:true,preventDefault:()=>prevented=true});assert(prevented);await s.events.touchend({touches:[]});assert.deepEqual(s.counts(),{loads:1,renders:1});assert.equal(s.label.textContent,'Date actualizate')});
test('short drag does not reload data',async()=>{const s=pull();s.events.touchstart({target:{closest:()=>null},touches:[{clientX:0,clientY:0}]});s.events.touchmove({touches:[{clientX:0,clientY:20}],cancelable:true,preventDefault(){}});await s.events.touchend({touches:[]});assert.equal(s.counts().loads,0)});

test('a pull installs the published update and preserves navigation',async()=>{
 const s=updates('1.17.3');
 const touch=pull(s.c.window.MyCarUpdates);
 await dragForUpdate(touch);
 assert.match(s.replacement(),/index.html\?update=/);
 assert.equal(s.remembered(),1);
 assert.deepEqual(touch.counts(),{loads:0,renders:0});
});

test('a pull retries safely when new version metadata arrives before the updated page',async()=>{
 const s=updates('1.17.3',false,'1.16.0');
 const touch=pull(s.c.window.MyCarUpdates);
 await dragForUpdate(touch);
 assert.equal(s.replacement(),null);
 assert.equal(touch.label.textContent,'Actualizarea nu a reușit');
 assert.equal(s.remembered(),0);
 s.publish();
 await dragForUpdate(touch);
 assert.match(s.replacement(),/index.html\?update=/);
});

async function dragForUpdate(touch){
 touch.events.touchstart({target:{closest:()=>null},touches:[{clientX:0,clientY:0}]});
 touch.events.touchmove({touches:[{clientX:0,clientY:100}],cancelable:true,preventDefault(){}});
 await touch.events.touchend({touches:[]});
}
