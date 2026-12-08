const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync(require('node:path').join(__dirname,'../lab.js'),'utf8');
function harness(){
 let now=0,next=0,frames=new Map(),scroll=600;
 const wheel={style:{},get scrollTop(){return scroll;},scrollTo({top}){scroll=top;}};
 const c={q:()=>wheel,requestAnimationFrame:fn=>{frames.set(++next,fn);return next;},cancelAnimationFrame:id=>frames.delete(id),matchMedia:()=>({matches:false}),performance:{now:()=>now}};
 vm.createContext(c);vm.runInContext('let flightScrollFrame=0,flightScrollTarget=null;'+source.slice(source.indexOf(' function cancelFlightScroll(){'),source.indexOf(' function focusFlight('))+';this.pending=()=>flightScrollTarget;',c);
 return {c,wheel,tick(ms){now+=ms;const work=[...frames.values()];frames.clear();work.forEach(f=>f(now));}};
}
test('Overall remains the requested destination until its controlled scroll reaches zero, including delayed frames',()=>{
 const h=harness();h.c.scrollFlightTo(h.wheel,0,true);assert.equal(h.c.pending(),0);
 h.tick(150);assert(h.wheel.scrollTop>0);assert.equal(h.c.pending(),0,'intermediate model positions cannot become selections');
 h.tick(900);assert.equal(h.wheel.scrollTop,0);assert.equal(h.c.pending(),null);assert.equal(h.wheel.style.scrollSnapType,'');
});
test('a new target replaces the previous scroll and manual interruption releases its guard',()=>{
 const h=harness();h.c.scrollFlightTo(h.wheel,0,true);h.tick(100);h.c.scrollFlightTo(h.wheel,1800,true);h.tick(500);
 assert.equal(h.wheel.scrollTop,1800);assert.equal(h.c.pending(),null);
 h.c.scrollFlightTo(h.wheel,0,true);h.tick(100);h.c.cancelFlightScroll();const stopped=h.wheel.scrollTop;h.tick(1000);
 assert.equal(h.wheel.scrollTop,stopped);assert.equal(h.c.pending(),null);assert.equal(h.wheel.style.scrollSnapType,'');
});
