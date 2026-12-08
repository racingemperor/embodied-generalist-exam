const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const Three=require('../assets/vendor/three-0.160.1.min.js');

// Run the real mount, input handlers and frame loop with actual Three.js geometry.
// Only browser surfaces and the GPU renderer are replaced for deterministic checks.
function harness({width=850,reduced=false,webgl=true,models=[{id:'a',name:'Model A',rank:1,score:.67,logo:'a.svg'}]}={}){
 const frames=new Map(),renderers=[],intersections=[],listeners=new Map();let next=0,now=0,draws=0;
 class Surface{
  constructor(data={}){this.dataset=data;this.style={setProperty(){}};this.classList={add(){},remove(){},toggle(){}};this.handlers=new Map();}
  addEventListener(type,fn){this.handlers.set(type,fn);}
  setAttribute(){} setPointerCapture(){} releasePointerCapture(){} hasPointerCapture(){return true;}
  querySelector(){return this;}
  getBoundingClientRect(){return {left:0,top:0,width,height:700};}
  fire(type,event={}){this.handlers.get(type)?.({target:this,preventDefault(){},pointerType:'mouse',pointerId:1,button:0,...event});}
 }
 const host=new Surface(),canvas=new Surface(),buttons=models.map(m=>new Surface({flightModel:m.id}));
 const labels=['Mercury','Venus','Earth','Mars','Jupiter','Saturn','Uranus','Neptune','Halfway'].map(name=>new Surface({flightPlanet:name}));
 const root={innerHTML:'',querySelector:s=>s==='canvas'?canvas:host,querySelectorAll:s=>s==='[data-flight-model]'?buttons:labels};
 const ctx=new Proxy({createRadialGradient:()=>({addColorStop(){}})}, {get:(target,key)=>key in target?target[key]:()=>{}});
 const document={hidden:false,createElement:()=>({getContext:()=>ctx}),addEventListener:(name,fn)=>listeners.set(name,fn)};
 class Renderer{
  constructor(){if(!webgl)throw Error('WebGL unavailable');this.info={render:{calls:0,triangles:0},memory:{geometries:0,textures:0}};renderers.push(this);}
  setPixelRatio(r){this.ratio=r;} setSize(w,h){this.width=w;this.height=h;} setClearColor(){}
  render(scene,camera){draws++;this.scene=scene;this.camera=camera;scene.updateMatrixWorld(true);}
  dispose(){this.disposed=true;} forceContextLoss(){this.contextLost=true;}
 }
 const context={window:{addEventListener:(name,fn)=>listeners.set(name,fn)},document,THREE:{...Three,WebGLRenderer:Renderer},devicePixelRatio:3,navigator:{hardwareConcurrency:8,deviceMemory:8},matchMedia:query=>({matches:query.includes('reduced-motion')?reduced:width<=650,addEventListener(){}}),AbortController,
  ResizeObserver:class{constructor(fn){this.fn=fn;}observe(){}disconnect(){this.disconnected=true;}},
  IntersectionObserver:class{constructor(fn){this.fn=fn;intersections.push(this);}observe(){}disconnect(){this.disconnected=true;}},
  performance:{now:()=>now},requestAnimationFrame:fn=>{frames.set(++next,fn);return next;},cancelAnimationFrame:id=>frames.delete(id)};
 context.window.THREE=context.THREE;
 vm.createContext(context);vm.runInContext(fs.readFileSync(path.join(__dirname,'../rocket-leaderboard.js'),'utf8'),context);context.FlightScale=context.window.FlightScale;context.FlightSites=context.window.FlightSites;
 const component=context.window.RocketLeaderboard.mount(root,{models});
 function tick(count=1){for(let i=0;i<count;i++){now+=1000/60;const work=[...frames.values()];frames.clear();work.forEach(fn=>fn(now));}}
 function visible(value){intersections[0]?.fn([{isIntersecting:value}]);}
 return {root,host,canvas,component,renderers,frames,context,tick,visible,draws:()=>draws,tabHidden(value){document.hidden=value;listeners.get('visibilitychange')?.();}};
}

test('planet orbits remain visible while the Moon and its satellite orbit are removed',()=>{
 const h=harness({reduced:true});h.visible(true);h.tick(1);
 const orbits=[];h.renderers[0].scene.traverse(o=>{if(o.isLine)orbits.push(o);});
 const solar=orbits.filter(o=>o.userData.solarOrbit);
 assert.equal(solar.length,9);
 assert.ok(solar.filter(o=>!o.material.isLineDashedMaterial).every(o=>o.material.opacity>=.4));
 assert.equal(orbits.filter(o=>o.material.isLineDashedMaterial).length,1,'only the halfway score guide remains dashed');
 assert.doesNotMatch(h.root.innerHTML,/Moon|Earth orbit|rocket-pin-name/);
 assert.match(h.root.innerHTML,/title="Model A/);
 h.component.destroy();
});

test('crowded mobile labels avoid every rocket and each other while staying in bounds',()=>{
 const h=harness({reduced:true});
 const points=[[314.6,268.3],[272.4,271.7],[250.1,287.9],[186.1,276],[173.5,301.3],[125.3,298.6],[135.7,328.5],[110,337.5]];
 const slots=points.map(([anchorX,anchorY])=>({anchorX,anchorY}));
 const obstacles=points.map(([x,y])=>({x,y,halfWidth:17,halfHeight:22}));
 obstacles.push({x:130,y:43,halfWidth:125,halfHeight:30},{x:215,y:322,halfWidth:25,halfHeight:25});
 h.context.window.RocketLeaderboard.layoutLabels(slots,obstacles,331,600);
 const overlaps=(a,b)=>Math.abs(a.x-b.x)<34+b.halfWidth&&Math.abs(a.y-b.y)<22+b.halfHeight;
 slots.forEach((slot,i)=>{
  assert(slot.x>=42&&slot.x<=289);assert(slot.y>=80&&slot.y<=542);
  for(const obstacle of obstacles)assert(!overlaps(slot,obstacle),'label must leave the protected object clear');
  for(const other of slots.slice(0,i))assert(!overlaps(slot,{...other,halfWidth:34,halfHeight:22}),'labels must have separate hit areas');
 });
 h.component.destroy();
});

test('upward drag keeps the camera and its near plane outside the ground',()=>{
 const h=harness();h.visible(true);h.tick(120);
 h.canvas.fire('pointerdown',{clientX:740,clientY:650});
 h.host.fire('pointermove',{target:h.canvas,clientX:740,clientY:50});h.tick(120);
 const {camera,scene}=h.renderers[0],ray=new Three.Raycaster(camera.position,new Three.Vector3(0,-1,0));
 let solid;scene.traverse(o=>{if(o.userData.solidRadius)solid=o;});
 if(solid){
  assert(camera.position.distanceTo(solid.getWorldPosition(new Three.Vector3()))>solid.userData.solidRadius+camera.near*2,'camera and near clipping plane must remain outside the planet');
  h.component.destroy();return;
 }
 const terrain=[];scene.traverse(o=>{if(o.isMesh&&o.geometry?.attributes.position.count>10000)terrain.push(o);});
 const above=ray.intersectObjects(terrain,false);
 assert(above.length,'camera must remain above visible terrain after the full upward drag');
 assert(above[0].distance>camera.near*2,'near clipping plane must clear the ground');
 h.component.destroy();
});

test('scene stops drawing offscreen or hidden, resumes, and releases GPU resources on destroy',()=>{
 const h=harness();h.visible(true);h.tick(120);assert(h.draws()>5);
 h.visible(false);const offscreen=h.draws();h.tick(60);assert.equal(h.draws(),offscreen);
 h.visible(true);h.tick(10);assert(h.draws()>offscreen);
 h.tabHidden(true);const hidden=h.draws();h.tick(60);assert.equal(h.draws(),hidden);
 h.tabHidden(false);h.tick(10);assert(h.draws()>hidden);
 const renderer=h.renderers[0],disposed=new Set(),instanced=[];
 renderer.scene.traverse(o=>{
  if(o.isInstancedMesh){instanced.push(o);o.addEventListener('dispose',()=>disposed.add(o));}
  if(o.geometry)o.geometry.addEventListener('dispose',()=>disposed.add(o.geometry));
 });
 h.component.destroy();h.tick(10);assert.equal(h.frames.size,0);assert(renderer.disposed);
 assert(instanced.length>0);assert(instanced.every(o=>disposed.has(o)),'instance buffers must be disposed along with shared geometry');
});

test('reduced motion renders a settled frame without a perpetual loop',()=>{
 const h=harness({reduced:true});h.visible(true);h.tick(10);const settled=h.draws();h.tick(120);assert.equal(h.draws(),settled);h.component.destroy();
});

test('WebGL fallback supports all planet labels and model selection',()=>{
 const h=harness({webgl:false});assert.equal(h.host.dataset.render,'fallback');h.component.selectModel('a');h.component.destroy();
});

test('bounded camera clears the planet at every drag extreme and on a narrow viewport',()=>{
 for(const width of [360,850]){
  const h=harness({width});h.visible(true);h.tick(120);
  for(const [x,y]of [[-10000,-10000],[10000,10000],[-10000,10000],[10000,-10000]]){
   h.canvas.fire('pointerdown',{clientX:width/2,clientY:350});h.host.fire('pointermove',{target:h.canvas,clientX:x,clientY:y});h.tick(100);h.canvas.fire('pointerup',{clientX:x,clientY:y});
   const {scene,camera}=h.renderers[0];let solid;scene.traverse(o=>{if(o.userData.solidRadius)solid=o;});
   for(const nx of [-1,1])for(const ny of [-1,1]){
    const nearCorner=new Three.Vector3(nx,ny,-1).unproject(camera);
    assert(nearCorner.distanceTo(solid.getWorldPosition(new Three.Vector3()))>solid.userData.solidRadius,'entire near plane must remain outside land');
   }
  }
  h.component.destroy();
 }
});

test('the midpoint and Neptune calibrate every curved flight lane on the same orbital scale',()=>{
 const h=harness({reduced:true}),scale=h.context.FlightScale,radius=p=>Math.hypot(p.x-scale.center.x,p.y-scale.center.y,p.z-scale.center.z);
 const earth=radius(scale.orbitPoint(0,1)),neptune=radius(scale.orbitPoint(1,1));
 for(const lane of [-.78,0,.78])for(const score of [0,.2,.5,.8,1]){
  assert(Math.abs((radius(scale.point(score,lane))-earth)/(neptune-earth)-score)<1e-10,'rocket must use the same Earth–Neptune scale as the reference orbits');
 }
 assert(Math.abs((radius(scale.orbitPoint(.5,1))-earth)/(neptune-earth)-.5)<1e-10);h.component.destroy();
});

test('separated score lanes converge while their calibrated orbital distance increases',()=>{
 const h=harness({reduced:true}),scale=h.context.FlightScale;
 for(const lane of [-.78,0,.78]){
  const start=scale.point(0,lane);
  let last=start;
  for(let t=.05;t<=.75;t+=.05){const point=scale.point(t,lane);assert(Math.hypot(point.x-scale.center.x,point.y-scale.center.y,point.z-scale.center.z)>Math.hypot(last.x-scale.center.x,last.y-scale.center.y,last.z-scale.center.z),'higher scores always advance on the orbital distance scale');last=point;}
 }
 const spread=t=>{const a=scale.point(t,-.78),b=scale.point(t,.78),aa=scale.point(0,-.78),bb=scale.point(0,.78);return Math.abs(Math.atan2(a.y-aa.y,a.x-aa.x)-Math.atan2(b.y-bb.y,b.x-bb.x));};
 assert(spread(.8)<spread(.2),'direction differences must converge as flights advance');
 h.component.destroy();
});

test('idle frame rate and drawing buffer have explicit budgets; model details pause the scene',()=>{
 for(const width of [360,850,3840]){
  const h=harness({width});h.visible(true);h.tick(180);const renderer=h.renderers[0],before=h.draws();h.tick(60);
  assert(h.draws()-before<=31,'idle scene is limited to 30 renders per second');
  assert(renderer.width*renderer.height*renderer.ratio**2<=1300001,'drawing buffer stays within pixel budget');
  h.component.setPaused(true);const paused=h.draws();h.tick(60);assert.equal(h.draws(),paused);
  h.component.setPaused(false);h.tick(10);assert(h.draws()>paused);h.component.destroy();assert(renderer.contextLost);
 }
});

test('filtering updates trajectories without creating another renderer or retaining replaced geometry',()=>{
 const h=harness();h.visible(true);h.tick(120);const renderer=h.renderers[0],geometries=()=>{const all=new Set();renderer.scene.traverse(o=>{if(o.geometry)all.add(o.geometry);});return all;};
 const initial=geometries();let disposed=0;
 for(const g of initial)g.addEventListener('dispose',()=>disposed++);
 for(let i=0;i<12;i++){
  assert(h.component.updateModels([{id:'a',name:'Model A',rank:1,score:.3+i*.03,logo:'a.svg'}]));h.tick(2);
  assert.equal(h.renderers.length,1);assert.equal(geometries().size,initial.size);
 }
 assert.equal(disposed,0,'geographic trails update their existing buffers without reallocating geometry');
 assert.equal(h.component.updateModels([{id:'different'}]),false);
 h.component.destroy();assert(renderer.disposed);
});


test('dragging turns Earth and its geographic launch paths without moving the camera or solar system',()=>{
 const h=harness();h.visible(true);h.tick(150);const {scene,camera}=h.renderers[0];
 const earth=scene.getObjectByName('Earth rotation'),rocket=scene.getObjectByName('Rocket a');
 const initial={earth:earth.quaternion.clone(),rocket:rocket.position.clone(),camera:camera.matrixWorld.clone(),orbits:[]};
 scene.traverse(o=>{if(o.userData.solarOrbit)initial.orbits.push([o,o.matrixWorld.clone(),o.geometry.attributes.position.array.slice()]);});
 const trajectory=scene.children[0].children.find(o=>o.isLine&&!o.userData.solarOrbit),start=new Three.Vector3().fromBufferAttribute(trajectory.geometry.attributes.position,0);
 assert(Math.abs(start.distanceTo(scene.getObjectByName('Earth').position)-19.32)<1e-4,'trajectory starts at the real geographic surface');
 h.canvas.fire('pointerdown',{clientX:400,clientY:500});h.host.fire('pointermove',{target:h.canvas,clientX:650,clientY:420});h.tick(150);h.canvas.fire('pointerup',{clientX:650,clientY:420});
 assert(!earth.quaternion.equals(initial.earth));assert(rocket.position.distanceTo(initial.rocket)>.1);
 assert(camera.matrixWorld.equals(initial.camera));
 for(const [orbit,matrix,positions]of initial.orbits){assert(orbit.matrixWorld.equals(matrix));assert.deepEqual(orbit.geometry.attributes.position.array,positions);}
 h.component.destroy();
});

test('the eight planet orbits are evenly spaced and city coordinates retain their geographic hemisphere',()=>{
 const h=harness({reduced:true}),scale=h.context.FlightScale,sites=h.context.FlightSites;
 const radii=Array.from(scale.milestones,p=>{const v=scale.orbitPoint(p.score/100,0);return v.x-scale.center.x;}).sort((a,b)=>a-b);
 assert.equal(radii.length,8);for(let i=1;i<radii.length;i++)assert(Math.abs(radii[i]-radii[i-1]-8)<1e-10);
 for(const [brand,city,lat,lon]of [['glm','Beijing',39.9,116.4],['openai','San Francisco',37.8,-122.4],['deepseek','Hangzhou',30.3,120.2]]){
  const site=sites.forModel({brand}),n=sites.normal(site);assert.equal(site.city,city);
  assert(Math.abs(Math.asin(n.y)*180/Math.PI-lat)<.1);assert(Math.abs(Math.atan2(-n.z,n.x)*180/Math.PI-lon)<.1);
 }
 h.component.destroy();
});

test('close-ups advance the camera to the original rocket without changing its size or creating a duplicate',()=>{
 const h=harness();h.visible(true);h.tick(150);const renderer=h.renderers[0],earth=renderer.scene.getObjectByName('Earth'),rocket=renderer.scene.getObjectByName('Rocket a');
 const position=rocket.position.clone(),size=rocket.scale.clone(),earthPosition=earth.position.clone(),camera=renderer.camera.position.clone(),initialDistance=camera.distanceTo(position);
 const geometryCount=()=>{const geometries=new Set();renderer.scene.traverse(o=>{if(o.geometry)geometries.add(o.geometry);});return geometries.size;},before=geometryCount();
 h.component.focusModel('a');h.tick(15);
 assert(renderer.camera.position.distanceTo(position)<initialDistance,'the eye starts moving toward the actual rocket');
 assert(renderer.camera.position.distanceTo(position)>11,'normal motion retains a continuous approach');
 h.tick(135);
 assert(renderer.camera.position.distanceTo(position)<11);assert(rocket.position.distanceTo(position)<1e-7);assert(rocket.scale.equals(size));
 assert(earth.position.equals(earthPosition));assert.equal(geometryCount(),before);assert.equal(renderer.scene.getObjectByName('Rocket close-up'),undefined);
 h.component.focusModel('');h.tick(180);assert(renderer.camera.position.distanceTo(camera)<.01);assert.equal(h.renderers.length,1);h.component.destroy();
});

test('every orbital ring is centered on the real Earth on desktop and narrow layouts',()=>{
 for(const width of [360,850]){
  const h=harness({width,reduced:true});h.visible(true);h.tick(1);const scene=h.renderers[0].scene,earth=scene.getObjectByName('Earth').getWorldPosition(new Three.Vector3());
  const rings=[];scene.traverse(o=>{if(o.userData.solarOrbit)rings.push(o);});
  assert.equal(rings.length,9);
  for(const ring of rings){
   const p=ring.geometry.attributes.position,a=new Three.Vector3().fromBufferAttribute(p,0).applyMatrix4(ring.matrixWorld),b=new Three.Vector3().fromBufferAttribute(p,72).applyMatrix4(ring.matrixWorld);
   assert(a.add(b).multiplyScalar(.5).distanceTo(earth)<1e-5,'opposite orbit points must share the globe’s center');
  }
  const scale=h.context.FlightScale,neptune=scene.getObjectByName('Neptune').getWorldPosition(new Three.Vector3());
  assert(Math.abs(neptune.distanceTo(earth)-75)<1e-5);assert.doesNotMatch(h.root.innerHTML,/Moon/);h.component.destroy();
 }
});

test('reduced motion goes directly to the actual rocket and close-up camera always clears Earth',()=>{
 for(const width of [360,850]){
  const h=harness({width,reduced:true});h.visible(true);h.tick(1);h.component.focusModel('a');h.tick(1);
  const {camera,scene}=h.renderers[0],rocket=scene.getObjectByName('Rocket a'),earth=scene.getObjectByName('Earth').getWorldPosition(new Three.Vector3());
  assert(camera.position.distanceTo(rocket.position)<11.1);
  assert(camera.position.distanceTo(earth)>19+camera.near*2);
  const settled=h.draws();h.tick(120);assert.equal(h.draws(),settled);h.component.destroy();
 }
});

test('switching among rocket close-ups keeps every camera transition outside the planet',()=>{
 const models=[['openai',.88],['claude',.74],['gemini',.63],['grok',.49],['deepseek',.38],['glm',.29],['kimi',.21],['minimax',.13]].map(([brand,score],i)=>({id:brand,brand,name:brand,score,rank:i+1,logo:brand+'.svg'}));
 for(const width of [360,850]){
  const h=harness({width,models});h.visible(true);h.tick(150);const {scene,camera}=h.renderers[0],earth=scene.getObjectByName('Earth').getWorldPosition(new Three.Vector3());
  for(const model of models){
   const rocket=scene.getObjectByName('Rocket '+model.id),scale=rocket.scale.clone();h.component.focusModel(model.id);
   for(let i=0;i<90;i++){
    h.tick(1);assert(camera.position.distanceTo(earth)>19+camera.near*2);
    assert(rocket.scale.equals(scale),'selection cannot resize a rocket');
   }
   assert(camera.position.distanceTo(rocket.position)<12,'the selected original rocket is within close-up range');
  }
  h.component.destroy();
 }
});


test('pointer hover and exit never rotate the globe; release holds the exact dragged angle',()=>{
 const h=harness();h.visible(true);h.tick(180);const {scene,camera}=h.renderers[0],earth=scene.getObjectByName('Earth rotation'),rocket=scene.getObjectByName('Rocket a');
 const initial={earth:earth.quaternion.clone(),rocket:rocket.position.clone(),camera:camera.matrixWorld.clone()};
 for(const [x,y]of [[10,10],[800,650],[400,100]]){h.host.fire('pointermove',{target:h.canvas,clientX:x,clientY:y});h.tick(30);assert(earth.quaternion.equals(initial.earth));assert(rocket.position.equals(initial.rocket));assert(camera.matrixWorld.equals(initial.camera));}
 h.host.fire('pointerleave');h.tick(30);assert(earth.quaternion.equals(initial.earth));
 h.canvas.fire('pointerdown',{clientX:300,clientY:400});h.host.fire('pointermove',{target:h.canvas,clientX:450,clientY:340});h.tick(1);
 assert(!earth.quaternion.equals(initial.earth));const released=earth.quaternion.clone(),position=rocket.position.clone();h.canvas.fire('pointerup',{clientX:450,clientY:340});
 h.host.fire('pointermove',{target:h.canvas,clientX:780,clientY:600});h.host.fire('pointerleave');h.tick(180);
 assert(earth.quaternion.equals(released),'no follow-through or hover reset after releasing the drag');assert(rocket.position.equals(position));h.component.destroy();
});
