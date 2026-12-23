/* Original, bounded Three.js flight scene. Scores never depend on camera position. */
// City centers locate provider offices; score calibration is independent of Earth rotation.
window.FlightSites=(()=>{
 const sites={
  openai:{company:'OpenAI',city:'San Francisco',lat:37.7749,lon:-122.4194,description:'OpenAI’s general-purpose model, evaluated with the Codex agent.'},
  claude:{company:'Anthropic',city:'San Francisco',lat:37.7749,lon:-122.4194,description:'Anthropic’s Claude model, evaluated with Claude Code.'},
  gemini:{company:'Google',city:'Mountain View',lat:37.3861,lon:-122.0839,description:'Google’s Gemini model, evaluated with the Argon agent.'},
  grok:{company:'xAI',city:'Palo Alto',lat:37.4419,lon:-122.1430,description:'xAI’s Grok model, evaluated with Grok Build.'},
  deepseek:{company:'DeepSeek',city:'Hangzhou',lat:30.2741,lon:120.1551,description:'DeepSeek’s general-purpose model, evaluated with DSH.'},
  glm:{company:'Zhipu AI',city:'Beijing',lat:39.9042,lon:116.4074,description:'Zhipu AI’s GLM model, evaluated with ZCode.'},
  kimi:{company:'Moonshot AI',city:'Beijing',lat:39.9042,lon:116.4074,description:'Moonshot AI’s Kimi model, evaluated with Kimi Code.'},
  minimax:{company:'MiniMax',city:'Shanghai',lat:31.2304,lon:121.4737,description:'MiniMax’s general-purpose model, evaluated with MiniMax Code.'}
 };
 const forModel=model=>sites[model.brand]||sites[Object.keys(sites).find(key=>(model.logo||'').includes('/'+key+'.'))]||{company:model.name,city:'Earth',lat:0,lon:0,description:`${model.name}, evaluated across embodied tasks.`};
 function normal(site,out={}){const lat=site.lat*Math.PI/180,lon=site.lon*Math.PI/180;out.x=Math.cos(lat)*Math.cos(lon);out.y=Math.sin(lat);out.z=-Math.cos(lat)*Math.sin(lon);return out;}
 return {forModel,normal};
})();
window.FlightScale=(()=>{
 const tilt=.87,depth=Math.sqrt(1-tilt*tilt),center=Object.freeze({x:-28,y:-15,z:6}),earthRadius=19,span=56;
 const progress=value=>Math.max(0,Math.min(1,value));
 const milestones=Object.freeze([
  {name:'Mercury',radius:.55,color:'#a9a39a',angle:110},
  {name:'Venus',radius:.9,color:'#e0bf7d',angle:32},
  {name:'Earth',radius:0,color:'#75c8ff',angle:90},
  {name:'Mars',radius:.8,color:'#de9164',angle:68},
  {name:'Jupiter',radius:1.9,color:'#d8b995',angle:32},
  {name:'Saturn',radius:1.4,color:'#ddc99a',angle:68},
  {name:'Uranus',radius:1.15,color:'#9ddcde',angle:31},
  {name:'Neptune',radius:1.35,color:'#5285ed',angle:52}
 ].map((p,i)=>Object.freeze({...p,score:p.name==='Earth'?0:(i<2?i+1:i)*100/7})));
 function orbitPoint(score,angle,out={},origin=center){const radius=earthRadius+span*score;out.x=origin.x+Math.cos(angle)*radius;out.y=origin.y+Math.sin(angle)*radius*tilt;out.z=origin.z-Math.sin(angle)*radius*depth;return out;}
 function point(score,lane=0,out={}){const t=progress(score),x=26+lane*23+(48-lane*23)*t,y=70-lane*15-(38-lane*15)*t;return orbitPoint(t,Math.atan2(y,x),out);}
 return {milestones,progress,point,orbitPoint,center,earthRadius};
})();

window.RocketLeaderboard=(()=>{
 const h=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const colors=['#75c3ff','#ffb178','#9de9c9','#bdabff','#ff91be','#dce98f','#ffdc83','#9edbe5'];
 const logoFor=m=>m.brand==='grok'?'assets/model-logos/grok-transparent.png':m.logo;
 const scoreLabel=m=>m.sceneScoreType==='observed'?'Scored-task mean / 100':m.score==null?'No scored tasks':'Overall score / 100';
 const scorePoints=m=>m.score==null?'—':(m.score*100).toFixed(1);
 const labelOffsets=Array.from({length:64},(_,i)=>{
  const ring=Math.floor(i/8)+1,angle=i%8*Math.PI/4;
  return [Math.cos(angle)*(48+ring*19),Math.sin(angle)*(26+ring*13)];
 });
 // Label ink bounds are fixed; use nearby free slots instead of covering scene objects.
 function layoutLabels(slots,obstacles,width,height){
  const halfWidth=40,halfHeight=24,occupied=obstacles.slice();
  for(const slot of slots){
   if(slot.hidden)continue;
   let bestCost=Infinity,bestX=slot.anchorX,bestY=slot.anchorY;
   for(const [dx,dy] of labelOffsets){
    const x=Math.max(halfWidth+8,Math.min(width-halfWidth-8,slot.anchorX+dx));
    const y=Math.max(80,Math.min(height-58,slot.anchorY+dy));
    let cost=(x-slot.anchorX)**2+(y-slot.anchorY)**2;
    for(const box of occupied){
     const overlapX=halfWidth+box.halfWidth+7-Math.abs(x-box.x);
     const overlapY=halfHeight+box.halfHeight+7-Math.abs(y-box.y);
     if(overlapX>0&&overlapY>0)cost+=overlapX*overlapY*1000;
    }
    if(cost<bestCost){bestCost=cost;bestX=x;bestY=y;}
   }
   slot.x=bestX;slot.y=bestY;occupied.push({x:bestX,y:bestY,halfWidth,halfHeight});
  }
  return slots;
 }
 function mount(root,{models=[],selectedModel='',onSelect,onHover,onFocus}={}){
  const events=new AbortController(),signal=events.signal,reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const compact=matchMedia('(max-width: 650px)').matches;
  const economical=compact||(navigator.deviceMemory&&navigator.deviceMemory<=4)||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4);
  let destroyed=false,raf=0,inView=false,visible=!document.hidden,paused=false,contextLost=false,selected=selectedModel,hovered='',focused='',cardModel='';
  let width=1,height=1,time=0,last=0,intro=0,activeUntil=0,rect;
  const cities=[...new Map(models.map(model=>{const site=FlightSites.forModel(model);return [site.city,site];})).values()].filter(site=>site.city!=='Earth');
  root.innerHTML=`<div class="flight-scene" role="group" aria-label="Interactive 3D model flights. Earth is zero, Neptune is 100. Higher scores fly farther from Earth. Drag to turn Earth. Scroll to step between the overview and model close-ups. Select a rocket for its model card; use the card link for task results." tabindex="0"><canvas class="flight-canvas" aria-hidden="true"></canvas><svg class="flight-leaders" aria-hidden="true">${models.map(m=>`<line data-flight-leader="${h(m.id)}"/>`).join('')}</svg><div class="flight-labels">${models.map((m,i)=>`<button type="button" class="rocket-pin" data-flight-model="${h(m.id)}" data-board-model="${h(m.id)}" title="${h(m.name)} · ${scoreLabel(m)} ${scorePoints(m)}" aria-controls="flight-model-card" aria-expanded="false" aria-pressed="${m.id===selected}" aria-label="${h(m.name)}, ${scoreLabel(m)} ${scorePoints(m)}; ${m.coverage??0} of ${m.scopeSize??0} tasks scored. Show model overview" style="--flight-color:${m.color||colors[i%colors.length]}"><span class="rocket-pin-mark"><img src="${h(logoFor(m))}" alt="" width="20" height="20"><b>${scorePoints(m)}</b></span></button>`).join('')}</div><svg class="flight-city-leaders" aria-hidden="true">${cities.map(site=>`<line data-city-leader="${h(site.city)}"/>`).join('')}</svg><div class="flight-city-labels" aria-label="Provider launch cities">${cities.map(site=>`<span data-flight-city="${h(site.city)}">${h(site.city)}</span>`).join('')}</div><div class="flight-planet-labels" aria-hidden="true">${[...FlightScale.milestones,{name:'Halfway'}].map(p=>`<span data-flight-planet="${p.name}"><strong>${p.name==='Halfway'?'50 points':p.name}</strong>${p.name==='Earth'||p.name==='Neptune'?`<b>${p.score}</b>`:''}</span>`).join('')}</div><div class="flight-scene-caption" aria-hidden="true"><strong>Beyond Earth.</strong></div><div class="flight-scale-key"><span>EARTH <b>0</b></span><span>NEPTUNE <b>100</b></span></div><div class="flight-stop-rail" role="group" aria-label="Flight stops"><button type="button" data-flight-stop="" class="flight-overall-stop" aria-label="Overall overview" aria-pressed="true"><span aria-hidden="true">◎</span></button>${models.map((m,i)=>`<button type="button" data-flight-stop="${h(m.id)}" aria-label="${m.rank?`Rank ${m.rank}`:'Unranked'}: ${h(m.name)} close-up" aria-pressed="false"><img src="${h(logoFor(m))}" alt="" width="17" height="17"></button>`).join('')}</div><div class="flight-closeup-caption" hidden></div><section id="flight-model-card" class="flight-model-card" hidden aria-label="Model overview"></section><span class="sr-only" data-flight-status role="status" aria-live="polite"></span><span class="sr-only">All orbital rings share Earth’s center. Orbital spacing and planet sizes are illustrative. The score scale is linear from Earth at zero to Neptune at 100. Drag or use the left and right arrow keys to rotate Earth; use the flight stops to choose a close-up.</span></div>`;
  const host=root.querySelector('.flight-scene'),canvas=root.querySelector('canvas'),buttons=[...root.querySelectorAll('[data-flight-model]')];
  const baseYaw=2.68,orbit={x:0,y:0};
  const cityLabels=[...root.querySelectorAll('[data-flight-city]')].filter(label=>label.dataset.flightCity);
  const planetLabels=[...root.querySelectorAll('[data-flight-planet]')];
  function syncLabels(){buttons.forEach(b=>{b.classList.toggle('is-hovered',b.dataset.flightModel===hovered);b.setAttribute('aria-pressed',String(b.dataset.flightModel===selected));});}
  function hoverModel(id=''){
   if(hovered===id)return;hovered=models.some(m=>m.id===id)?id:'';host.classList.toggle('has-hover',Boolean(hovered));syncLabels();onHover?.(hovered);wake();
  }
  function showCard(id){
   const model=models.find(m=>m.id===id);if(!model)return;
   focusModel(id);cardModel=id;
   const site=FlightSites.forModel(model),card=root.querySelector('.flight-model-card');
   if(!card)return;
   card.hidden=false;card.style.setProperty('--model-color',model.color||colors[models.indexOf(model)%colors.length]);
   card.innerHTML=`<button type="button" class="flight-card-close" data-close-flight-card aria-label="Close model overview">×</button><div class="flight-card-identity"><img src="${h(logoFor(model))}" width="36" height="36" alt=""><div><h3>${h(model.name)}</h3><span>${h(site.company)}</span></div></div><p>${h(site.description)}</p><div class="flight-card-score"><span>#${model.rank??'—'}</span><div><strong>${scorePoints(model)}</strong><span>${scoreLabel(model)}</span></div></div><dl><div><dt>Harness</dt><dd>${h(model.agent||'—')}</dd></div><div><dt>Scored tasks</dt><dd>${model.coverage??0} / ${model.scopeSize??0}</dd></div><div><dt>Launch city</dt><dd>${h(site.city)}</dd></div></dl><button class="flight-card-results" type="button" data-flight-results="${h(id)}" data-board-model="${h(id)}">View task results <span aria-hidden="true">↗</span></button>`;
   buttons.forEach(b=>b.setAttribute('aria-expanded',String(b.dataset.flightModel===id)));
  }
  function closeCard(){cardModel='';const card=root.querySelector('.flight-model-card');if(card)card.hidden=true;buttons.forEach(b=>b.setAttribute('aria-expanded','false'));}
  function focusModel(id='',notify=true){
   focused=models.some(m=>m.id===id)?id:'';if(focused){selected=focused;intro=1;}
   if(cardModel&&cardModel!==focused)closeCard();
   host.classList.toggle('is-focused',Boolean(focused));
   root.querySelectorAll('[data-flight-stop]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.flightStop===focused)));
   const caption=root.querySelector('.flight-closeup-caption'),model=models.find(m=>m.id===focused);
   if(caption){caption.hidden=!model;caption.innerHTML=model?`<span>#${model.rank??'—'} · ${h(FlightSites.forModel(model).company)}</span><strong>${h(model.name)}</strong>`:'';}
   const status=root.querySelector('[data-flight-status]');if(status)status.textContent=model?`${model.name}, ${scoreLabel(model)} ${scorePoints(model)}, ${model.coverage??0} of ${model.scopeSize??0} tasks scored, launch city ${FlightSites.forModel(model).city}`:'Overall overview';
   syncLabels();if(notify)onFocus?.(focused);wake();
  }
  host.addEventListener('click',e=>{
   const stop=e.target.closest('[data-flight-stop]');if(stop){focusModel(stop.dataset.flightStop);return;}
   const close=e.target.closest('[data-close-flight-card]');if(close){closeCard();buttons.find(b=>b.dataset.flightModel===selected)?.focus({preventScroll:true});return;}
   const result=e.target.closest('[data-flight-results]');if(result){onSelect?.(result.dataset.flightResults,result);return;}
   const b=e.target.closest('[data-flight-model]');if(b)showCard(b.dataset.flightModel);
  },{signal});
  buttons.forEach(b=>{
   b.addEventListener('pointerenter',()=>hoverModel(b.dataset.flightModel),{signal});b.addEventListener('pointerleave',()=>hoverModel(),{signal});
   b.addEventListener('focus',()=>hoverModel(b.dataset.flightModel),{signal});b.addEventListener('blur',()=>hoverModel(),{signal});
  });
  function fallback(){
   cityLabels.forEach(label=>label.style.visibility='hidden');
   host.classList.add('flight-fallback');host.dataset.render='fallback';
   buttons.forEach((b,i)=>{b.style.left=`${20+models[i].score*63}%`;b.style.top=`${20+(i%4)*15}%`;});
   planetLabels.forEach((label,i)=>{label.style.left=`${8+i*11}%`;label.style.top='86%';});
  }
  let renderer;
  try{
   if(!window.THREE)throw Error('Three.js did not load.');
   renderer=new THREE.WebGLRenderer({canvas,antialias:!economical,alpha:false,powerPreference:'low-power'});
  }catch(error){fallback();return {selectModel(id){selected=id;syncLabels();},focusModel,showCard,hoverModel,updateModels(next){if(next.length!==models.length||next.some(m=>!models.some(old=>old.id===m.id)))return false;models=next;buttons.forEach((b,i)=>{b.style.left=`${20+models[i].score*63}%`;b.querySelector('b').textContent=(models[i].score*100).toFixed(1);});if(cardModel)showCard(cardModel);return true;},setPaused(){},destroy(){destroyed=true;events.abort();}};}
  host.dataset.render='webgl';
  const T=THREE,scene=new T.Scene(),world=new T.Group(),camera=new T.PerspectiveCamera(42,1,.2,420);
  scene.add(world);renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.16;renderer.setClearColor('#030611',1);
  scene.add(new T.HemisphereLight('#c3dfff','#19281c',2.25));
  const sun=new T.DirectionalLight('#ffe6ba',3.5);sun.position.set(-20,45,45);scene.add(sun);
  const rim=new T.DirectionalLight('#67a7ff',1.8);rim.position.set(30,20,-25);scene.add(rim);
  const resources=new Set(),textures=new Set(),instances=[],planets=[],rockets=[],pickables=[];
  const own=value=>(resources.add(value),value),vec=p=>new T.Vector3(p.x,p.y,p.z);
  const random=(()=>{let n=721091;return()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;};})();
  const material=(color,extra={})=>own(new T.MeshStandardMaterial({color,roughness:.75,...extra}));
  function mesh(geometry,mat,parent=world){const m=new T.Mesh(own(geometry),mat);parent.add(m);return m;}
  function texture(c){const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;textures.add(tex);return tex;}
  function canvas2d(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return [c,c.getContext('2d')];}
  const [gc,gctx]=canvas2d(64,64),gradient=gctx.createRadialGradient(32,32,0,32,32,32);
  gradient.addColorStop(0,'#ffffffff');gradient.addColorStop(.12,'#ffffffd0');gradient.addColorStop(.4,'#ffffff28');gradient.addColorStop(1,'#ffffff00');gctx.fillStyle=gradient;gctx.fillRect(0,0,64,64);const glowMap=texture(gc);
  function glow(color,size,parent=world,opacity=.4){const s=new T.Sprite(own(new T.SpriteMaterial({map:glowMap,color,transparent:true,opacity,depthWrite:false,blending:T.AdditiveBlending})));s.scale.set(size,size,1);parent.add(s);return s;}
  // One painted, original dust field plus two point batches replace dozens of large glow sprites.
  const [nc,nctx]=canvas2d(economical?512:1024,economical?256:512),nw=nc.width,nh=nc.height;
  for(let i=0;i<110;i++){
   const x=random()*nw,y=nh*(.8-.65*x/nw)+(random()-.5)*nh*.45,r=(.03+random()*.14)*nw;
   const g=nctx.createRadialGradient(x,y,0,x,y,r),rgb=['64,103,185','133,75,154','62,137,166','202,125,101'][i%4];
   g.addColorStop(0,`rgba(${rgb},.16)`);g.addColorStop(.45,`rgba(${rgb},.055)`);g.addColorStop(1,`rgba(${rgb},0)`);nctx.fillStyle=g;nctx.fillRect(x-r,y-r,r*2,r*2);
  }
  // Feather every edge so the backdrop stays seamless from close-up camera angles.
  nctx.save();nctx.globalCompositeOperation='destination-in';nctx.translate(nw/2,nh/2);nctx.scale(1,nh/nw);
  const dustMask=nctx.createRadialGradient(0,0,0,0,0,nw*.5);dustMask.addColorStop(0,'#ffffff');dustMask.addColorStop(.62,'#ffffff');dustMask.addColorStop(1,'#ffffff00');nctx.fillStyle=dustMask;nctx.fillRect(-nw/2,-nw/2,nw,nw);nctx.restore();
  const nebula=mesh(new T.PlaneGeometry(600,360),own(new T.MeshBasicMaterial({map:texture(nc),transparent:true,depthWrite:false,opacity:.9})));nebula.position.set(0,25,-145);
  const starPositions=[],starColors=[],stellarPalette=['#aacaff','#f1f5ff','#ffd6a6','#ccaeff'].map(c=>new T.Color(c));
  for(let i=0;i<(economical?2600:5200);i++){
   starPositions.push((random()-.5)*290,(random()-.25)*160,-65-random()*150);const c=stellarPalette[i%4];starColors.push(c.r,c.g,c.b);
  }
  function points(positions,colors,size,opacity){
   const geometry=own(new T.BufferGeometry());geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));
   const object=new T.Points(geometry,own(new T.PointsMaterial({map:glowMap,size,vertexColors:true,transparent:true,opacity,depthWrite:false,blending:T.AdditiveBlending})));world.add(object);return object;
  }
  const stars=points(starPositions,starColors,1.2,.82),galaxyPositions=[],galaxyColors=[];
  for(const [cx,cy,cz,size,count]of [[-26,32,-105,35,economical?2100:4000],[60,58,-155,14,600],[-82,64,-160,12,450]]){
   for(let i=0;i<count;i++){
    const r=Math.pow(random(),.7)*size,a=i%3*Math.PI*2/3+r/size*6.5+(random()-.5)*.65;
    const x=Math.cos(a)*r,z=Math.sin(a)*r;
    galaxyPositions.push(cx+x,cy+z*.46+(random()-.5)*size*.06,cz+z*.87);
    const c=new T.Color(r<size*.2?'#ffe1aa':i%4?'#8bbaff':'#de8cb9');galaxyColors.push(c.r,c.g,c.b);
   }
   glow('#ffe2b4',size*.28).position.set(cx,cy,cz);
  }
  points(galaxyPositions,galaxyColors,1.05,.82);
  // Real geographic surface: NASA Blue Marble. Only this group rotates.
  const earthCenter=vec(FlightScale.center),earthRadius=FlightScale.earthRadius,up=new T.Vector3(0,1,0);
  const orbitalSystem=new T.Group();orbitalSystem.name='Earth-centered orbits';orbitalSystem.position.copy(earthCenter);world.add(orbitalSystem);
  const earth=new T.Group(),earthSpin=new T.Group();earth.position.copy(earthCenter);earth.add(earthSpin);world.add(earth);earth.name='Earth';earthSpin.name='Earth rotation';
  const ground=mesh(new T.SphereGeometry(earthRadius,80,56),material('#247ab2',{roughness:.77,metalness:.05}),earthSpin);ground.userData.solidRadius=earthRadius;ground.name='Geographic Earth';
  const images=[];
  function imageTexture(src,apply){
   const tex=new T.Texture();textures.add(tex);
   if(typeof Image==='function'){
    const image=new Image();images.push(image);image.onload=()=>{if(destroyed)return;const max=src.includes('/earth/')?(src.includes('normal')||economical?1024:2048):256;if(image.width>max){const [small,ctx]=canvas2d(max,Math.round(image.height*max/image.width));ctx.drawImage(image,0,0,small.width,small.height);tex.image=small;}else tex.image=image;tex.needsUpdate=true;apply(tex);wake();};image.src=src;
   }return tex;
  }
  imageTexture('assets/earth/blue-marble.webp',tex=>{tex.colorSpace=T.SRGBColorSpace;ground.material.map=tex;ground.material.color.set('#ffffff');ground.material.needsUpdate=true;});
  imageTexture('assets/earth/surface-normal.webp',tex=>{ground.material.normalMap=tex;ground.material.normalScale.set(.33,.33);ground.material.needsUpdate=true;});
  const atmosphere=mesh(new T.SphereGeometry(earthRadius+.6,64,40),own(new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,
   vertexShader:'varying vec3 n; varying vec3 v; void main(){vec4 p=modelViewMatrix*vec4(position,1.0);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',
   fragmentShader:'varying vec3 n; varying vec3 v; void main(){float edge=pow(1.0-abs(dot(normalize(n),normalize(v))),3.0);gl_FragColor=vec4(0.27,0.62,1.0,edge*0.55);}'
  })),earth);
  const [cc,cctx]=canvas2d(1024,512);
  for(let i=0;i<190;i++){
   const x=random()*cc.width,y=55+random()*400,r=5+random()*21;
   // Wrap each cloud across the longitude seam, preserving the same shape and opacity.
   for(const offset of [-cc.width,0,cc.width]){
    const cx=x+offset,g=cctx.createRadialGradient(cx,y,0,cx,y,r);
    g.addColorStop(0,'#ffffffc0');g.addColorStop(.42,'#ffffff6a');g.addColorStop(1,'#ffffff00');cctx.fillStyle=g;
    cctx.save();cctx.translate(cx,y);cctx.scale(1.45,.8);cctx.translate(-cx,-y);cctx.fillRect(cx-r,y-r,r*2,r*2);cctx.restore();
   }
  }
  const cloudMap=texture(cc);cloudMap.wrapS=T.RepeatWrapping;
  const clouds=mesh(new T.SphereGeometry(earthRadius+.22,64,40),material('#ffffff',{map:cloudMap,transparent:true,opacity:.7,depthWrite:false,roughness:1}),earthSpin);clouds.name='Cloud layer';
  const markers=new T.InstancedMesh(own(new T.SphereGeometry(.15,10,8)),material('#ffffff',{emissive:'#76d8ff',emissiveIntensity:1.4}),Math.max(models.length,1));instances.push(markers);earthSpin.add(markers);markers.name='Provider launch sites';
  const dummy=new T.Object3D();models.forEach((model,i)=>{dummy.position.copy(vec(FlightSites.normal(FlightSites.forModel(model)))).multiplyScalar(earthRadius+.28);dummy.updateMatrix();markers.setMatrixAt(i,dummy.matrix);markers.setColorAt(i,new T.Color(model.color||colors[i%colors.length]));});
  const cityPins=cities.map(site=>({site,label:cityLabels.find(label=>label.dataset.flightCity===site.city),leader:root.querySelector(`[data-city-leader="${site.city}"]`),local:vec(FlightSites.normal(site)).multiplyScalar(earthRadius+.28),point:new T.Vector3()}));
  // Concentric Earth-centered score rings share the flight distance calibration.
  const planetLabel=name=>planetLabels.find(p=>p.dataset.flightPlanet===name);
  function addOrbit(score,color,opacity=.42,dashed=false){
   const vertices=Array.from({length:145},(_,i)=>vec(FlightScale.orbitPoint(score,i/144*Math.PI*2)).sub(vec(FlightScale.center)));
   const mat=own(dashed?new T.LineDashedMaterial({color,opacity,transparent:true,depthWrite:false,dashSize:.5,gapSize:.65}):new T.LineBasicMaterial({color,opacity,transparent:true,depthWrite:false}));
   const line=new T.Line(own(new T.BufferGeometry().setFromPoints(vertices)),mat);if(dashed)line.computeLineDistances();line.userData.solarOrbit=true;orbitalSystem.add(line);
  }
  function planetTexture(kind,color){
   const [c,ctx]=canvas2d(256,128);ctx.fillStyle=color;ctx.fillRect(0,0,256,128);
   if(kind==='Jupiter'||kind==='Saturn')for(let y=0;y<128;y++){
    const wave=Math.sin(y*.34)+Math.sin(y*.09+1.4)*.7;ctx.fillStyle=wave>0?`rgba(255,236,203,${wave*.18})`:`rgba(77,42,36,${-wave*.17})`;ctx.fillRect(0,y,256,1);
   }
   for(let i=0;i<700;i++){const x=random()*256,y=random()*128,r=random()*3;ctx.fillStyle=i%2?'#ffffff18':'#00000020';ctx.beginPath();ctx.ellipse(x,y,r,r*.65,0,0,Math.PI*2);ctx.fill();}
   return texture(c);
  }
  FlightScale.milestones.forEach(p=>{
   if(p.name==='Earth'){addOrbit(0,'#d4e5ff',.4);planets.push({label:planetLabel('Earth'),position:earthCenter.clone().add(new T.Vector3(-1,9,20))});return;}
   const position=vec(FlightScale.orbitPoint(p.score/100,p.angle*Math.PI/180)),localPosition=position.clone().sub(vec(FlightScale.center)),body=mesh(new T.SphereGeometry(p.radius,32,22),material('#ffffff',{map:planetTexture(p.name,p.color)}),orbitalSystem);body.position.copy(localPosition);body.rotation.z=.12;body.name=p.name;
   addOrbit(p.score/100,'#d4e5ff',p.name==='Neptune'?.6:.4);
   if(p.name==='Saturn'){const ring=mesh(new T.RingGeometry(p.radius*1.35,p.radius*2.2,64),material('#cbb892',{side:T.DoubleSide,transparent:true,opacity:.75}),body);ring.rotation.set(-.8,.3,-.2);}
   if(p.name==='Neptune')glow('#598bff',5,body,.22);
   planets.push({label:planetLabel(p.name),position,localPosition,radius:p.radius,offset:[p.radius*8+9,-9]});
  });
  addOrbit(.5,'#ffffff',.38,true);planets.push({label:planetLabel('Halfway'),position:vec(FlightScale.orbitPoint(.5,1.72)),localPosition:vec(FlightScale.orbitPoint(.5,1.72)).sub(vec(FlightScale.center)),offset:[0,-13]});
  // Merge the static parts once and share their final buffers across all rockets.
  function merge(parts){
   const arrays={position:[],normal:[],uv:[]};
   for(const part of parts){const g=part.index?part.toNonIndexed():part;for(const key of Object.keys(arrays))arrays[key].push(...g.attributes[key].array);if(g!==part)g.dispose();part.dispose();}
   const result=new T.BufferGeometry();for(const [key,value]of Object.entries(arrays))result.setAttribute(key,new T.Float32BufferAttribute(value,key==='uv'?2:3));return own(result);
  }
  const bodyGeo=merge([new T.CylinderGeometry(.23,.25,1.8,20),new T.ConeGeometry(.23,.68,20).translate(0,1.24,0)]);
  const darkGeo=own(new T.CylinderGeometry(.15,.22,.35,16).translate(0,-1.02,0));
  const finShape=new T.Shape();finShape.moveTo(.18,-.18);finShape.lineTo(.63,-1.12);finShape.lineTo(.21,-.86);finShape.closePath();
  const accentGeo=merge([new T.CylinderGeometry(.253,.253,.13,20).translate(0,-.68,0),new T.CylinderGeometry(.253,.253,.13,20).translate(0,.7,0),...Array.from({length:4},(_,i)=>new T.ExtrudeGeometry(finShape,{depth:.045,bevelEnabled:false}).rotateY(i*Math.PI/2))]);
  const windowGeo=own(new T.SphereGeometry(.12,12,8)),flameGeo=own(new T.ConeGeometry(.17,1.3,14).rotateZ(Math.PI).translate(0,-.65,0));
  const metal=material('#e0e9f0',{metalness:.58,roughness:.28}),dark=material('#192536',{metalness:.65,roughness:.32}),glass=material('#9feaff',{metalness:.5,roughness:.1,emissive:'#13587c',emissiveIntensity:1.2});
  const flameMat=own(new T.MeshBasicMaterial({color:'#95d8ff',transparent:true,opacity:.78,depthWrite:false,blending:T.AdditiveBlending}));
  function flightCurve(item){
   earthSpin.updateWorldMatrix(true,false);
   item.start.copy(vec(FlightSites.normal(FlightSites.forModel(item.model)))).multiplyScalar(earthRadius+.32).applyMatrix4(earthSpin.matrixWorld);
   const normal=item.normal.copy(item.start).sub(earthCenter).normalize();
   item.control1.copy(item.start).addScaledVector(normal,14);
   FlightScale.point(item.score,item.lane,item.end);
   const angle=Math.atan2((item.end.y-FlightScale.center.y)/.87,item.end.x-FlightScale.center.x)+Math.sin(earthSpin.rotation.y-baseYaw)*.12+Math.sin(earthSpin.rotation.x)*.06;
   FlightScale.orbitPoint(item.score,angle,item.end,earthCenter);
   if(!item.score)item.end.copy(item.start);
   item.control2.copy(item.end).add(new T.Vector3(-6,-10,7));
   for(let j=0;j<=64;j++){
    item.curve.getPoint(j/64,item.sample);for(const object of [item.trail,item.halo])object.geometry.attributes.position.setXYZ(j,item.sample.x,item.sample.y,item.sample.z);
   }
   for(const object of [item.trail,item.halo]){object.geometry.attributes.position.needsUpdate=true;object.geometry.computeBoundingSphere();}
  }
  function trailLine(color,opacity){const geo=own(new T.BufferGeometry());geo.setAttribute('position',new T.BufferAttribute(new Float32Array(65*3),3));const line=new T.Line(geo,own(new T.LineBasicMaterial({color,transparent:true,opacity,depthWrite:false,blending:T.AdditiveBlending})));world.add(line);return line;}
  models.forEach((model,index)=>{
   const group=new T.Group(),color=model.color||colors[index%colors.length];world.add(group);group.name='Rocket '+model.id;
   mesh(bodyGeo,metal,group);mesh(darkGeo,dark,group);const accent=mesh(accentGeo,material(color,{metalness:.32,roughness:.3}),group);
   const window=mesh(windowGeo,glass,group);window.scale.z=.4;window.position.set(0,.3,.235);
   const decal=mesh(new T.PlaneGeometry(.35,.35),own(new T.MeshBasicMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1})),group);decal.position.set(0,-.17,.255);decal.visible=false;decal.name='Provider logo';
   if(logoFor(model))imageTexture(logoFor(model),tex=>{tex.colorSpace=T.SRGBColorSpace;decal.material.map=tex;decal.material.needsUpdate=true;decal.visible=true;});
   const flame=mesh(flameGeo,flameMat,group);flame.position.y=-1.18;const fire=glow('#95d5ff',2.4,flame,.3);fire.position.y=-.4;
   group.traverse(o=>{if(o.isMesh&&o!==flame){o.userData.modelId=model.id;pickables.push(o);}});
   const lanes=[-.78,0,.78,-.35,.4,-.6,.6,.2],lane=lanes[index%lanes.length],score=FlightScale.progress(model.score);
   const trail=trailLine(color,.55),halo=trailLine(color,.12);
   const particlePositions=new Float32Array(12*3),particleGeo=own(new T.BufferGeometry());particleGeo.setAttribute('position',new T.BufferAttribute(particlePositions,3));
   const motes=new T.Points(particleGeo,own(new T.PointsMaterial({color,map:glowMap,size:.32,transparent:true,opacity:.7,depthWrite:false,blending:T.AdditiveBlending})));world.add(motes);
   const item={model,group,accent,decal,flame,lane,score,trail,halo,motes,particles:particlePositions,button:buttons[index],position:new T.Vector3(),start:new T.Vector3(),end:new T.Vector3(),control1:new T.Vector3(),control2:new T.Vector3(),sample:new T.Vector3(),normal:new T.Vector3()};
   item.curve=new T.CubicBezierCurve3(item.start,item.control1,item.control2,item.end);rockets.push(item);flightCurve(item);
  });
  let lastEarthX=NaN,lastEarthY=NaN,cameraReady=false;
  const aim=new T.Vector3(0,10,0),projected=new T.Vector3(),target=new T.Vector3(),scratch=new T.Vector3(),next=new T.Vector3(),previous=new T.Vector3(),safety=new T.Vector3(),desiredAim=new T.Vector3(),cameraFront=new T.Vector3(),cameraRight=new T.Vector3();
  const zeroOffset=[0,0],labelSlots=rockets.map(item=>({label:item.button,leader:root.querySelector(`[data-flight-leader="${item.model.id}"]`),x:0,y:0,anchorX:0,anchorY:0,hidden:false}));
  const ray=new T.Raycaster(),ndc=new T.Vector2(),hits=[];let drag=null,pickEvent=null;
  function hit(event){
   const bounds=host.getBoundingClientRect();ndc.set((event.clientX-bounds.left)/bounds.width*2-1,-(event.clientY-bounds.top)/bounds.height*2+1);ray.setFromCamera(ndc,camera);hits.length=0;
   return ray.intersectObjects(pickables,false,hits)[0]?.object.userData.modelId||'';
  }
  host.addEventListener('pointermove',event=>{
   if(event.pointerType==='touch'&&!drag)return;
   if(drag){const dx=event.clientX-drag.x,dy=event.clientY-drag.y;if(event.pointerType==='touch'&&Math.abs(dy)>Math.abs(dx)&&Math.abs(dy)>6){drag=null;host.classList.remove('is-dragging');return;}drag.moved ||= Math.hypot(dx,dy)>5;orbit.x=drag.yaw+dx*.006;orbit.y=Math.max(-1.1,Math.min(1.1,drag.pitch+dy*.004));}
   else if(event.target===canvas)pickEvent={clientX:event.clientX,clientY:event.clientY};wake();
  },{signal});
  canvas.addEventListener('pointerdown',event=>{if(event.button!==0)return;drag={x:event.clientX,y:event.clientY,yaw:orbit.x,pitch:orbit.y,moved:false};if(event.pointerType!=='touch')canvas.setPointerCapture(event.pointerId);host.classList.add('is-dragging');},{signal});
  function endDrag(event){if(drag&&!drag.moved){const id=hit(event);if(id)showCard(id);}drag=null;host.classList.remove('is-dragging');if(canvas.hasPointerCapture?.(event.pointerId))canvas.releasePointerCapture(event.pointerId);}
  canvas.addEventListener('pointerup',endDrag,{signal});canvas.addEventListener('pointercancel',()=>{drag=null;host.classList.remove('is-dragging');},{signal});
  canvas.addEventListener('lostpointercapture',()=>{drag=null;host.classList.remove('is-dragging');},{signal});
  host.addEventListener('pointerleave',()=>{pickEvent=null;hoverModel();wake();},{signal});
  host.addEventListener('keydown',event=>{
   if(event.key==='Escape'&&cardModel){closeCard();return;}if(event.target!==host)return;
   if(event.key==='Home'){orbit.x=orbit.y=0;}
   else if(event.key==='ArrowLeft'||event.key==='ArrowRight')orbit.x+=(event.key==='ArrowLeft'?-.25:.25);
   else if(event.key==='ArrowUp'||event.key==='ArrowDown')orbit.y=Math.max(-1.1,Math.min(1.1,orbit.y+(event.key==='ArrowUp'?-.15:.15)));
   else return;event.preventDefault();wake();
  },{signal});
  function positionLabel(label,point,offset=zeroOffset,slot){
   if(!label)return;projected.copy(point).project(camera);
   // Hide labels behind the planet as well as behind the camera.
   scratch.copy(point).sub(camera.position);safety.copy(earthCenter).sub(camera.position);
   const along=safety.dot(scratch)/scratch.lengthSq(),blocked=along>0&&along<1&&safety.addScaledVector(scratch,-along).lengthSq()<earthRadius*earthRadius;
   const hidden=blocked||projected.z>1||projected.z< -1||Math.abs(projected.x)>1.12||Math.abs(projected.y)>1.12;
   const rawX=(projected.x+1)*width/2+offset[0],x=slot?rawX:Math.max(8,Math.min(width-100,rawX)),y=(1-projected.y)*height/2+offset[1];
   if(slot){slot.anchorX=(projected.x+1)*width/2;slot.anchorY=(1-projected.y)*height/2;slot.hidden=hidden;}
   else{label.style.visibility=hidden?'hidden':'';label.style.left=`${x}px`;label.style.top=`${y}px`;}
  }
  function render(delta=0){
   if(destroyed||contextLost)return;
   const quiet=reduced.matches;
   const narrow=width<600,distance=narrow?Math.max(104,82/camera.aspect):96;
   const earthY=narrow?-35:FlightScale.center.y;if(earthCenter.y!==earthY){earthCenter.y=earthY;earth.position.copy(earthCenter);orbitalSystem.position.copy(earthCenter);lastEarthX=NaN;}
   earthSpin.rotation.set(orbit.y,baseYaw+orbit.x,0);
   if(Math.abs(earthSpin.rotation.x-lastEarthX)+Math.abs(earthSpin.rotation.y-lastEarthY)>0.00005||Number.isNaN(lastEarthX)){
    rockets.forEach(flightCurve);lastEarthX=earthSpin.rotation.x;lastEarthY=earthSpin.rotation.y;
   }
   intro=quiet?1:Math.min(1,intro+delta/1.65);const eased=1-Math.pow(1-intro,3);
   rockets.forEach((item,index)=>{
    const t=item.score?eased:0;item.curve.getPoint(t,item.position);item.group.position.copy(item.position);
    item.curve.getPoint(Math.min(1,t+.001),next);item.curve.getPoint(Math.max(0,t-.001),previous);item.group.quaternion.setFromUnitVectors(up,next.sub(previous).normalize());
    const active=item.model.id===(hovered||focused);item.group.scale.setScalar(1.35*(item.model.rank===1?1.06:1));
    item.trail.visible=item.halo.visible=item.score>0;item.flame.visible=item.score>0;item.flame.scale.y=quiet?1:1+Math.sin(time*14+index)*.1;
    item.trail.geometry.setDrawRange(0,Math.max(2,Math.floor(65*eased)));item.halo.geometry.setDrawRange(0,Math.max(2,Math.floor(65*eased)));
    item.trail.material.opacity=hovered&&!active?.15:active?.86:.43;item.halo.material.opacity=active?.11:.035;
    for(let j=0;j<12;j++){const q=quiet?j/12:((time*.14+j/12+index*.09)%1);item.curve.getPoint(q*eased,scratch);item.particles[j*3]=scratch.x;item.particles[j*3+1]=scratch.y;item.particles[j*3+2]=scratch.z;}
    item.motes.geometry.attributes.position.needsUpdate=true;item.motes.visible=item.score>0;
   });
   // Move the eye to the actual rocket. Its geometry, world position and size are unchanged.
   target.set(0,10,distance);desiredAim.set(narrow?-3:0,10,0);
   const focusedItem=rockets.find(item=>item.model.id===focused);
   if(focusedItem){
    cameraFront.set(0,0,1).applyQuaternion(focusedItem.group.quaternion).normalize();
    cameraRight.crossVectors(up,cameraFront).normalize();
    const nearDistance=narrow?11:10;
    target.copy(focusedItem.position).addScaledVector(cameraFront,nearDistance);
    desiredAim.copy(focusedItem.position).addScaledVector(cameraRight,narrow?-.7:-1.8);
   }
   safety.copy(target).sub(earthCenter);if(safety.length()<earthRadius+3)target.copy(earthCenter).add(safety.setLength(earthRadius+3));
   const cameraStep=quiet||!cameraReady?1:1-Math.exp(-delta*4.5);
   camera.position.lerp(target,cameraStep);aim.lerp(desiredAim,cameraStep);
   safety.copy(camera.position).sub(earthCenter);if(safety.length()<earthRadius+3)camera.position.copy(earthCenter).add(safety.setLength(earthRadius+3));
   camera.lookAt(aim);camera.updateMatrixWorld();cameraReady=true;
   rockets.forEach((item,index)=>{
    positionLabel(item.button,item.position,zeroOffset,labelSlots[index]);
    labelSlots[index].hidden ||= Boolean(focused&&item.model.id!==focused);item.button.classList.toggle('is-selected',item.model.id===selected);
   });
   const obstacles=labelSlots.filter(slot=>!slot.hidden).map(slot=>({x:slot.anchorX,y:slot.anchorY,halfWidth:17,halfHeight:22}));
   obstacles.push({x:130,y:43,halfWidth:125,halfHeight:30});
   planets.forEach(p=>{
    if(p.localPosition)p.position.copy(p.localPosition).add(earthCenter);
    if(p.label?.dataset.flightPlanet==='Earth')p.position.copy(earthCenter).add({x:-1,y:9,z:20});
    positionLabel(p.label,p.position,p.offset);
    if(!p.radius)return;
    projected.copy(p.position).project(camera);
    const x=(projected.x+1)*width/2,y=(1-projected.y)*height/2;
    const radius=p.radius*height/(2*Math.tan(camera.fov*Math.PI/360)*camera.position.distanceTo(p.position));
    obstacles.push({x,y,halfWidth:radius+7,halfHeight:radius+7});
    obstacles.push({x:x+(p.offset?.[0]||0)+48,y:y+(p.offset?.[1]||0),halfWidth:50,halfHeight:12});
   });
   // Project each unique city from its actual surface coordinate. Back-side labels stay hidden.
   earthSpin.updateWorldMatrix(true,false);
   const cityBoxes=[];
   for(const pin of cityPins){
    if(!pin.label)continue;
    pin.point.copy(pin.local).applyMatrix4(earthSpin.matrixWorld);projected.copy(pin.point).project(camera);
    scratch.copy(pin.point).sub(earthCenter);safety.copy(camera.position).sub(pin.point);
    const hidden=scratch.dot(safety)<=0||projected.z< -1||projected.z>1||Math.abs(projected.x)>.98||Math.abs(projected.y)>.96;
    pin.label.style.visibility=hidden?'hidden':'';pin.leader.style.visibility=hidden?'hidden':'';if(hidden)continue;
    const anchorX=(projected.x+1)*width/2,anchorY=(1-projected.y)*height/2,halfWidth=pin.site.city.length*4.5+10,halfHeight=13;
    let bestCost=Infinity,bestX=anchorX,bestY=anchorY;
    for(const [dx,dy]of [[0,-23],[0,23],[halfWidth+18,-15],[-halfWidth-18,-15],[halfWidth+18,18],[-halfWidth-18,18],[0,-50],[0,50],[halfWidth+18,-45],[-halfWidth-18,45]]){
     const x=Math.max(halfWidth+7,Math.min(width-halfWidth-55,anchorX+dx)),y=Math.max(92,Math.min(height-65,anchorY+dy));
     let cost=(x-anchorX)**2+(y-anchorY)**2;
     for(const box of cityBoxes){const ox=halfWidth+box.halfWidth+5-Math.abs(x-box.x),oy=halfHeight+box.halfHeight+5-Math.abs(y-box.y);if(ox>0&&oy>0)cost+=ox*oy*1000;}
     if(cost<bestCost){bestCost=cost;bestX=x;bestY=y;}
    }
    pin.label.style.left=`${bestX}px`;pin.label.style.top=`${bestY}px`;
    pin.leader.setAttribute('x1',anchorX);pin.leader.setAttribute('y1',anchorY);pin.leader.setAttribute('x2',bestX);pin.leader.setAttribute('y2',bestY);
    cityBoxes.push({x:bestX,y:bestY,halfWidth,halfHeight});
   }
   obstacles.push(...cityBoxes);
   layoutLabels(labelSlots,obstacles,width,height);
   for(const slot of labelSlots){
    slot.label.style.visibility=slot.hidden?'hidden':'';slot.label.style.left=`${slot.x}px`;slot.label.style.top=`${slot.y}px`;
    slot.leader.style.visibility=slot.hidden?'hidden':'';
    slot.leader.setAttribute('x1',slot.anchorX);slot.leader.setAttribute('y1',slot.anchorY);
    slot.leader.setAttribute('x2',slot.x);slot.leader.setAttribute('y2',slot.y);
   }
   stars.material.opacity=.79+(quiet?0:Math.sin(time*.65)*.035);
   renderer.render(scene,camera);
   if(pickEvent){const id=hit(pickEvent);pickEvent=null;hoverModel(id);host.style.cursor=id?'pointer':'grab';}
  }
  function running(){return !destroyed&&inView&&visible&&!paused&&!contextLost;}
  function frame(now){
   raf=0;if(!running())return;
   const elapsed=now-last,interactive=intro<1||now<activeUntil;
   // Cap idle animation at 30 fps; pointer interaction keeps a 60 fps budget.
   if(!reduced.matches&&elapsed<(interactive?1000/60:1000/30)-.8){raf=requestAnimationFrame(frame);return;}
   const delta=Math.min(elapsed/1000||.016,.05);last=now;if(!reduced.matches)time+=delta;render(delta);
   if(!reduced.matches&&running()&&!raf)raf=requestAnimationFrame(frame);
  }
  function requestFrame(){if(!raf&&running())raf=requestAnimationFrame(frame);}
  function wake(){activeUntil=performance.now()+700;requestFrame();}
  function stop(){cancelAnimationFrame(raf);raf=0;}
  function resize(){
   if(destroyed)return;rect=host.getBoundingClientRect();width=Math.max(1,rect.width);height=Math.max(1,rect.height);
   const pixelBudget=economical?750000:1300000;renderer.setPixelRatio(Math.min(devicePixelRatio||1,economical?1.25:1.5,Math.sqrt(pixelBudget/(width*height))));
   renderer.setSize(width,height,false);camera.aspect=width/height;camera.fov=width<600?53:42;camera.updateProjectionMatrix();if(inView&&visible&&!paused)render(.016);wake();
  }
  const observer=new ResizeObserver(resize);observer.observe(host);
  const intersection=new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;last=performance.now();if(!inView)stop();else requestFrame();});intersection.observe(host);
  document.addEventListener('visibilitychange',()=>{visible=!document.hidden;if(!visible)stop();else{last=performance.now();requestFrame();}},{signal});
  function destroy(){
   if(destroyed)return;destroyed=true;stop();events.abort();observer.disconnect();intersection.disconnect();
   images.forEach(image=>{image.onload=null;image.src='';});instances.forEach(o=>o.dispose());resources.forEach(o=>o.dispose());textures.forEach(t=>t.dispose());scene.clear();renderer.dispose();renderer.forceContextLoss();
  }
  window.addEventListener('pagehide',event=>{if(event.persisted)stop();else destroy();},{signal});
  window.addEventListener('pageshow',()=>{last=performance.now();requestFrame();},{signal});
  canvas.addEventListener('webglcontextlost',event=>{if(!destroyed){event.preventDefault();contextLost=true;stop();}},{signal});
  canvas.addEventListener('webglcontextrestored',()=>{if(!destroyed){contextLost=false;resize();requestFrame();}},{signal});
  reduced.addEventListener('change',()=>{intro=1;wake();},{signal});
  function updateModels(nextModels){
   if(nextModels.length!==models.length||nextModels.some(m=>!models.some(old=>old.id===m.id)))return false;
   for(const item of rockets){
    const model=nextModels.find(m=>m.id===item.model.id),score=FlightScale.progress(model.score);
    item.model=model;item.score=score;flightCurve(item);
    if(model.color){item.accent.material.color.set(model.color);item.trail.material.color.set(model.color);item.halo.material.color.set(model.color);item.motes.material.color.set(model.color);item.button.style.setProperty('--flight-color',model.color);}
    item.button.querySelector('b').textContent=scorePoints(model);
    item.button.setAttribute('title',`${model.name} · ${scoreLabel(model)} ${scorePoints(model)}`);
    item.button.setAttribute('aria-label',`${model.name}, ${scoreLabel(model)} ${scorePoints(model)}; ${model.coverage??0} of ${model.scopeSize??0} tasks scored. Show model overview`);
   }
   models=nextModels;intro=1;syncLabels();if(cardModel)showCard(cardModel);wake();return true;
  }
  resize();syncLabels();
  return {selectModel(id){if(models.some(m=>m.id===id)){selected=id;syncLabels();wake();}},focusModel,showCard,hoverModel,
   setPaused(value){paused=value;if(paused)stop();else{last=performance.now();wake();}},updateModels,destroy};
 }
 return {mount,layoutLabels};
})();
