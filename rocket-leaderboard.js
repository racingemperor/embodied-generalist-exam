/* Original, bounded Three.js flight scene. Scores never depend on camera position. */
window.FlightScale=(()=>{
 const earthAU=1,neptuneAU=30.07,tilt=.87,depth=Math.sqrt(1-tilt*tilt);
 const progress=value=>Math.max(0,Math.min(1,value));
 const scoreAtOrbit=au=>(au-earthAU)/(neptuneAU-earthAU);
 const milestones=Object.freeze([
  {name:'Earth',au:1,color:'#75c8ff',radius:0,angle:52},
  {name:'Mars',au:1.524,color:'#de9164',radius:.65,angle:25},
  {name:'Jupiter',au:5.203,color:'#d8b995',radius:1.75,angle:52},
  {name:'Saturn',au:9.537,color:'#ddc99a',radius:1.2,angle:32},
  {name:'Uranus',au:19.191,color:'#9ddcde',radius:1.05,angle:78},
  {name:'Neptune',au:30.07,color:'#5285ed',radius:1.3,angle:48}
 ].map(p=>Object.freeze({...p,score:scoreAtOrbit(p.au)*100})));
 // Launch sites follow Earth's orbital arc. Changing their angle bends each lane
 // inward, while one shared radial increment calibrates every score and marker.
 function point(score,lane=0,out={}){
  const t=progress(score),x=26+lane*23+(48-lane*23)*t,y=70-lane*15-(38-lane*15)*t;
  return orbitPoint(t,Math.atan2(y,x),out);
 }
 function orbitPoint(score,angle,out={}){
  const radius=8+70*progress(score);
  out.x=-25+Math.cos(angle)*radius;out.y=-12+Math.sin(angle)*radius*tilt;out.z=10-Math.sin(angle)*radius*depth;return out;
 }
 return {milestones,progress,point,orbitPoint,scoreAtOrbit};
})();

window.RocketLeaderboard=(()=>{
 const h=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const colors=['#75c3ff','#ffb178','#9de9c9','#bdabff','#ff91be','#dce98f','#ffdc83','#9edbe5'];
 const logoFor=m=>m.brand==='grok'?'assets/model-logos/grok-transparent.png':m.logo;
 const labelOffsets=Array.from({length:64},(_,i)=>{
  const ring=Math.floor(i/8)+1,angle=i%8*Math.PI/4;
  return [Math.cos(angle)*(48+ring*19),Math.sin(angle)*(26+ring*13)];
 });
 // Label ink bounds are fixed; use nearby free slots instead of covering scene objects.
 function layoutLabels(slots,obstacles,width,height){
  const halfWidth=34,halfHeight=22,occupied=obstacles.slice();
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
 function mount(root,{models=[],selectedModel='',onSelect,onHover}={}){
  const events=new AbortController(),signal=events.signal,reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const compact=matchMedia('(max-width: 650px)').matches;
  const economical=compact||(navigator.deviceMemory&&navigator.deviceMemory<=4)||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4);
  let destroyed=false,raf=0,inView=false,visible=!document.hidden,paused=false,contextLost=false,selected=selectedModel,hovered='';
  let width=1,height=1,time=0,last=0,intro=0,activeUntil=0,rect;
  root.innerHTML=`<div class="flight-scene" role="group" aria-label="Interactive 3D model flights. Earth is zero, Neptune is 100. Higher scores fly farther from Earth. Move the pointer or drag to change the view; select a model to inspect its results." tabindex="0"><canvas class="flight-canvas" aria-hidden="true"></canvas><svg class="flight-leaders" aria-hidden="true">${models.map(m=>`<line data-flight-leader="${h(m.id)}"/>`).join('')}</svg><div class="flight-labels">${models.map((m,i)=>`<button type="button" class="rocket-pin" data-flight-model="${h(m.id)}" data-board-model="${h(m.id)}" title="${h(m.name)} · ${(m.score*100).toFixed(1)}" aria-haspopup="dialog" aria-pressed="${m.id===selected}" aria-label="${h(m.name)}, rank ${m.rank}, score ${(m.score*100).toFixed(1)}. Open model results" style="--flight-color:${m.color||colors[i%colors.length]}"><span class="rocket-pin-mark"><img src="${h(logoFor(m))}" alt="" width="20" height="20"><b>${(m.score*100).toFixed(1)}</b></span></button>`).join('')}</div><div class="flight-planet-labels" aria-hidden="true">${[...FlightScale.milestones,{name:'Halfway'}].map(p=>`<span data-flight-planet="${p.name}"><strong>${p.name==='Halfway'?'50 points':p.name}</strong>${p.score!=null?`<b>${p.score===0?'0':p.score.toFixed(1)}</b>`:''}</span>`).join('')}</div><div class="flight-scene-caption" aria-hidden="true"><strong>Beyond Earth.</strong></div><div class="flight-scale-key"><span>EARTH <b>0</b></span><span>NEPTUNE <b>100</b></span></div><span class="sr-only">Outward orbital distance is linear from Earth's orbit at zero to Neptune's orbit at 100. Planet distances use relative heliocentric orbits; their sizes are enlarged.</span></div>`;
  const host=root.querySelector('.flight-scene'),canvas=root.querySelector('canvas'),buttons=[...root.querySelectorAll('[data-flight-model]')];
  const planetLabels=[...root.querySelectorAll('[data-flight-planet]')];
  function syncLabels(){buttons.forEach(b=>{b.classList.toggle('is-hovered',b.dataset.flightModel===hovered);b.setAttribute('aria-pressed',String(b.dataset.flightModel===selected));});}
  function hoverModel(id=''){
   if(hovered===id)return;hovered=models.some(m=>m.id===id)?id:'';host.classList.toggle('has-hover',Boolean(hovered));syncLabels();onHover?.(hovered);wake();
  }
  function openModel(id){const button=buttons.find(b=>b.dataset.flightModel===id);if(button){selected=id;syncLabels();onSelect?.(id,button);}}
  host.addEventListener('click',e=>{const b=e.target.closest('[data-flight-model]');if(b)openModel(b.dataset.flightModel);},{signal});
  buttons.forEach(b=>{
   b.addEventListener('pointerenter',()=>hoverModel(b.dataset.flightModel),{signal});b.addEventListener('pointerleave',()=>hoverModel(),{signal});
   b.addEventListener('focus',()=>hoverModel(b.dataset.flightModel),{signal});b.addEventListener('blur',()=>hoverModel(),{signal});
  });
  function fallback(){
   host.classList.add('flight-fallback');host.dataset.render='fallback';
   buttons.forEach((b,i)=>{b.style.left=`${20+models[i].score*63}%`;b.style.top=`${20+(i%4)*15}%`;});
   planetLabels.forEach((label,i)=>{label.style.left=`${8+i*11}%`;label.style.top='86%';});
  }
  let renderer;
  try{
   if(!window.THREE)throw Error('Three.js did not load.');
   renderer=new THREE.WebGLRenderer({canvas,antialias:!economical,alpha:false,powerPreference:'low-power'});
  }catch(error){fallback();return {selectModel(id){selected=id;syncLabels();},hoverModel,setPaused(){},destroy(){destroyed=true;events.abort();}};}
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
  function cloudTexture(){
   const [c,ctx]=canvas2d(128,128);for(let i=0;i<15;i++){
    const x=25+random()*78,y=36+random()*58,r=16+random()*22,g=ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,'#ffffff80');g.addColorStop(.4,'#ffffff50');g.addColorStop(1,'#ffffff00');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);
   }return texture(c);
  }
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
  const nebula=mesh(new T.PlaneGeometry(270,150),own(new T.MeshBasicMaterial({map:texture(nc),transparent:true,depthWrite:false,opacity:.9})));nebula.position.set(0,25,-145);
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
  // A curved, stylized living planet in the lower-left. Repeated vegetation is instanced.
  const earthCenter=new T.Vector3(-34,-29,1),earthRadius=31,up=new T.Vector3(0,1,0),dummy=new T.Object3D();
  const groundGeo=new T.SphereGeometry(earthRadius,80,56),gp=groundGeo.attributes.position,groundColors=[];
  const groundLow=new T.Color('#295e45'),groundHigh=new T.Color('#72baa1'),seaDeep=new T.Color('#10486e'),seaShallow=new T.Color('#269eab'),sand=new T.Color('#b6b78a');
  const latitude=n=>Math.asin(n.y),longitude=n=>Math.atan2(n.x,n.z);
  const coast=u=>.51+.12*Math.sin(u*3+.5)+.055*Math.cos(u*7);
  const riverU=v=>.58+.12*Math.sin(v*8);
  function landAt(n){return latitude(n)-coast(longitude(n));}
  function surfaceRadius(n){return earthRadius+(landAt(n)>0?Math.sin(n.x*earthRadius*.23)*Math.cos(n.z*earthRadius*.17)*Math.sin(n.y*earthRadius*.13)*.42:-.12);}
  for(let i=0;i<gp.count;i++){
   const x=gp.getX(i),y=gp.getY(i),z=gp.getZ(i),normal=new T.Vector3(x,y,z).normalize(),land=landAt(normal),u=longitude(normal),v=latitude(normal);
   const scale=surfaceRadius(normal)/earthRadius;gp.setXYZ(i,x*scale,y*scale,z*scale);
   const c=land<0?seaDeep.clone().lerp(seaShallow,Math.max(0,1+land*4)):land<.045?sand.clone():groundLow.clone().lerp(groundHigh,.35+.25*Math.sin(u*5+v*8)+random()*.12);
   groundColors.push(c.r,c.g,c.b);
  }
  groundGeo.setAttribute('color',new T.Float32BufferAttribute(groundColors,3));groundGeo.computeVertexNormals();
  // Land and water share one sphere and two contiguous material groups.
  const landIndices=[],seaIndices=[],index=groundGeo.index.array;
  for(let i=0;i<index.length;i+=3){
   const normal=new T.Vector3();for(let j=0;j<3;j++)normal.add(new T.Vector3().fromBufferAttribute(gp,index[i+j]));normal.normalize();
   (landAt(normal)>=0?landIndices:seaIndices).push(index[i],index[i+1],index[i+2]);
  }
  groundGeo.setIndex([...landIndices,...seaIndices]);groundGeo.clearGroups();groundGeo.addGroup(0,landIndices.length,0);groundGeo.addGroup(landIndices.length,seaIndices.length,1);
  const ground=mesh(groundGeo,[material('#ffffff',{vertexColors:true,roughness:.94}),material('#ffffff',{vertexColors:true,roughness:.25,metalness:.28})]);ground.position.copy(earthCenter);ground.userData.solidRadius=earthRadius+9;
  // Fresnel atmosphere is a single shell, with no bloom buffers or shadow maps.
  const atmosphere=mesh(new T.SphereGeometry(earthRadius+1.1,64,40),own(new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,
   vertexShader:'varying vec3 n; varying vec3 v; void main(){vec4 p=modelViewMatrix*vec4(position,1.0);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',
   fragmentShader:'varying vec3 n; varying vec3 v; void main(){float edge=pow(1.0-abs(dot(normalize(n),normalize(v))),3.5);gl_FragColor=vec4(0.25,0.57,1.0,edge*0.42);}'
  })));atmosphere.position.copy(earthCenter);
  function instanced(geometry,mat,count){const m=new T.InstancedMesh(own(geometry),mat,count);instances.push(m);world.add(m);return m;}
  const treeCount=economical?170:320,pines=Math.floor(treeCount*.75),rounded=treeCount-pines;
  const trunks=instanced(new T.CylinderGeometry(.12,.22,1,8),material('#574132'),treeCount);
  const pine=instanced(new T.ConeGeometry(1,1,12),material('#ffffff'),pines*3);
  const canopy=instanced(new T.SphereGeometry(1,10,7),material('#ffffff'),rounded*2);
  const leafPalette=['#28553f','#37765b','#42764b','#62834a'].map(c=>new T.Color(c));
  function place(batch,index,normal,offset,sx,sy,sz,twist=0){
   dummy.position.copy(normal).multiplyScalar(surfaceRadius(normal)+offset).add(earthCenter);dummy.quaternion.setFromUnitVectors(up,normal);dummy.rotateY(twist);dummy.scale.set(sx,sy,sz);dummy.updateMatrix();batch.setMatrixAt(index,dummy.matrix);
  }
  for(let i=0;i<treeCount;i++){
   let normal,u,v;
   do{normal=new T.Vector3((random()-.5)*1.45,.36+random()*.8,.25+random()*.8).normalize();u=longitude(normal);v=latitude(normal);}while(landAt(normal)<.08||(u>-.34&&u<.46&&v>.92)||Math.abs(u-riverU(v))<.085);
   const size=.4+random()*.68,twist=random()*Math.PI*2;
   place(trunks,i,normal,size*1.3,size,size*2.6,size,twist);
   if(i<pines){for(let j=0;j<3;j++){place(pine,i*3+j,normal,size*(2+j*.78),size*(1.15-j*.22),size*(2.1-j*.22),size*(1.15-j*.22),twist);pine.setColorAt(i*3+j,leafPalette[i%4]);}}
   else for(let j=0;j<2;j++){place(canopy,(i-pines)*2+j,normal,size*(2.7+j*.9),size*(1.15-j*.2),size*(1.5-j*.2),size*(1.1-j*.15),twist);canopy.setColorAt((i-pines)*2+j,leafPalette[i%4]);}
  }
  const grassShape=new T.Shape();grassShape.moveTo(-.05,0);grassShape.quadraticCurveTo(.08,.5,.16,.8);grassShape.lineTo(.03,0);
  const grassCount=economical?1400:3200,grass=instanced(new T.ShapeGeometry(grassShape),material('#68af96',{side:T.DoubleSide}),grassCount);
  for(let i=0;i<grassCount;i++){
   let normal;do{normal=new T.Vector3((random()-.5)*1.5,.28+random(),.3+random()).normalize();}while(landAt(normal)<.04||Math.abs(longitude(normal)-riverU(latitude(normal)))<.065);
   const size=.35+random()*.75;place(grass,i,normal,.12,size,size,size,random()*Math.PI*2);
  }
  const sphereNormal=(u,v)=>new T.Vector3(Math.sin(u)*Math.cos(v),Math.sin(v),Math.cos(u)*Math.cos(v));
  // One ridgeline with rocky lower slopes and white snow, drawn as an instance batch.
  const mountainGeo=new T.ConeGeometry(1,1,12,7),mp=mountainGeo.attributes.position,mountainColors=[];
  for(let i=0;i<mp.count;i++){
   const y=mp.getY(i),jitter=1+Math.sin(mp.getX(i)*11+mp.getZ(i)*7+y*17)*.14;mp.setX(i,mp.getX(i)*jitter);mp.setZ(i,mp.getZ(i)*jitter);
   const snowLine=.11+.055*Math.sin(mp.getX(i)*8+mp.getZ(i)*5),c=new T.Color(y>snowLine?'#f0f6f5':y>-.15?'#7b8b8c':'#53695b');mountainColors.push(c.r,c.g,c.b);
  }
  mountainGeo.setAttribute('color',new T.Float32BufferAttribute(mountainColors,3));mountainGeo.computeVertexNormals();
  const mountains=instanced(mountainGeo,material('#ffffff',{vertexColors:true,roughness:1}),11);
  for(let i=0;i<11;i++){
   const u=-.48+i*.088,v=1.03+Math.sin(i*.8)*.12,normal=sphereNormal(u,v),height=3.3+random()*3.8,size=1.35+random()*1.35;
   place(mountains,i,normal,height*.42,size,height,size*.8,random()*Math.PI);
  }
  // A branching river follows the actual curved surface down to the coast.
  const riverMat=material('#62d2db',{roughness:.25,metalness:.2,emissive:'#1a596b',emissiveIntensity:.23}),bankMat=material('#a8bc9b');
  for(let branch=0;branch<2;branch++){
   const path=[];
   for(let i=0;i<=64;i++){
    const t=i/64,v=branch?1.04-t*.3:1.22-t*.83,u=riverU(v)+(branch?-.34*(1-t):0),normal=sphereNormal(u,v);
    path.push(normal.multiplyScalar(surfaceRadius(normal)+.2).add(earthCenter));
   }
   const curve=new T.CatmullRomCurve3(path),waterPath=path.map(point=>point.clone().sub(earthCenter).normalize().multiplyScalar(.24).add(point));
   mesh(new T.TubeGeometry(curve,64,branch?.19:.34,4,false),bankMat);mesh(new T.TubeGeometry(new T.CatmullRomCurve3(waterPath),64,branch?.13:.25,5,false),riverMat);
  }
  const wavePoints=[];
  for(let i=0;i<45;i++){
   const u=-.1+random()*1.5,v=.08+random()*.35,normal=sphereNormal(u,v);if(landAt(normal)>-.06)continue;
   for(let j=0;j<4;j++){for(const a of [j,j+1]){const n=sphereNormal(u+a*.008,v+.003*Math.sin(a));wavePoints.push(...n.multiplyScalar(earthRadius-.08).add(earthCenter).toArray());}}
  }
  const wavesGeo=own(new T.BufferGeometry());wavesGeo.setAttribute('position',new T.Float32BufferAttribute(wavePoints,3));world.add(new T.LineSegments(wavesGeo,own(new T.LineBasicMaterial({color:'#b9f3ff',transparent:true,opacity:.23}))));
  // Lit white puffs give clouds volume without any offscreen post-processing buffers.
  const cloudPuffs=instanced(new T.SphereGeometry(1,12,8),material('#f4f8ff',{transparent:true,opacity:.78,roughness:1,depthWrite:false}),42);
  const cloudCenters=[[-.55,.74],[.13,.8],[.73,.43],[-.1,1.23],[.95,.8],[.55,.18]];
  for(let i=0;i<42;i++){
   const [u,v]=cloudCenters[Math.floor(i/7)],normal=sphereNormal(u+(random()-.5)*.22,v+(random()-.5)*.07),size=.8+random()*1.2;
   place(cloudPuffs,i,normal,2.2+random()*.8,size*1.5,size*.55,size,random()*Math.PI);
  }
  const cloudMap=cloudTexture(),cloudMaterial=own(new T.SpriteMaterial({map:cloudMap,color:'#ffffff',transparent:true,opacity:.52,depthWrite:false}));
  for(let i=0;i<6;i++){const [u,v]=cloudCenters[i],normal=sphereNormal(u,v),cloud=new T.Sprite(cloudMaterial);cloud.position.copy(normal.multiplyScalar(earthRadius+2.8).add(earthCenter));cloud.scale.set(9,4,1);world.add(cloud);}
  // Brighter solar-orbit paths share the same linear score calibration as the rockets.
  const planetLabel=name=>planetLabels.find(p=>p.dataset.flightPlanet===name);
  function addOrbit(score,color,opacity=.42,dashed=false){
   const vertices=Array.from({length:145},(_,i)=>vec(FlightScale.orbitPoint(score,i/144*Math.PI*2)));
   const mat=own(dashed?new T.LineDashedMaterial({color,opacity,transparent:true,depthWrite:false,dashSize:.5,gapSize:.65}):new T.LineBasicMaterial({color,opacity,transparent:true,depthWrite:false}));
   const line=new T.Line(own(new T.BufferGeometry().setFromPoints(vertices)),mat);if(dashed)line.computeLineDistances();line.userData.solarOrbit=true;world.add(line);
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
   if(p.name==='Earth'){planets.push({label:planetLabel('Earth'),position:new T.Vector3(-25,-1,22)});return;}
   const position=vec(FlightScale.orbitPoint(p.score/100,p.angle*Math.PI/180)),body=mesh(new T.SphereGeometry(p.radius,32,22),material('#ffffff',{map:planetTexture(p.name,p.color)}));body.position.copy(position);body.rotation.z=.12;
   addOrbit(p.score/100,'#d4e5ff',p.name==='Neptune'?.6:.4);
   if(p.name==='Saturn'){const ring=mesh(new T.RingGeometry(p.radius*1.35,p.radius*2.2,64),material('#cbb892',{side:T.DoubleSide,transparent:true,opacity:.75}),body);ring.rotation.set(-.8,.3,-.2);}
   if(p.name==='Neptune')glow('#598bff',5,body,.22);
   planets.push({label:planetLabel(p.name),position,radius:p.radius,offset:[p.radius*8+9,-9]});
  });
  addOrbit(.5,'#ffffff',.48,true);planets.push({label:planetLabel('Halfway'),position:vec(FlightScale.orbitPoint(.5,1.85)),offset:[0,-13]});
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
  models.forEach((model,index)=>{
   const group=new T.Group(),color=model.color||colors[index%colors.length];world.add(group);
   mesh(bodyGeo,metal,group);mesh(darkGeo,dark,group);const accent=mesh(accentGeo,material(color,{metalness:.32,roughness:.3}),group);
   const window=mesh(windowGeo,glass,group);window.scale.z=.4;window.position.set(0,.3,.235);
   const flame=mesh(flameGeo,flameMat,group);flame.position.y=-1.18;const fire=glow('#95d5ff',2.4,flame,.3);fire.position.y=-.4;
   const lanes=[-.78,0,.78,-.35,.4,-.6,.6,.2],lane=lanes[index%lanes.length],score=FlightScale.progress(model.score);
   const samples=Array.from({length:65},(_,i)=>vec(FlightScale.point(score*i/64,lane))),path=new T.CatmullRomCurve3(samples);
   const trail=mesh(new T.TubeGeometry(path,64,.023,4,false),own(new T.MeshBasicMaterial({color,transparent:true,opacity:.55,depthWrite:false,blending:T.AdditiveBlending})));
   const halo=mesh(new T.TubeGeometry(path,64,.10,4,false),own(new T.MeshBasicMaterial({color,transparent:true,opacity:.07,depthWrite:false,blending:T.AdditiveBlending})));
   group.traverse(o=>{if(o.isMesh&&o!==flame){o.userData.modelId=model.id;pickables.push(o);}});
   const particlePositions=new Float32Array(12*3),particleGeo=own(new T.BufferGeometry());particleGeo.setAttribute('position',new T.BufferAttribute(particlePositions,3));
   const motes=new T.Points(particleGeo,own(new T.PointsMaterial({color,map:glowMap,size:.32,transparent:true,opacity:.7,depthWrite:false,blending:T.AdditiveBlending})));world.add(motes);
   rockets.push({model,group,accent,flame,lane,score,trail,halo,motes,particles:particlePositions,button:buttons[index],position:new T.Vector3()});
  });
  const aim=new T.Vector3(0,10,0),projected=new T.Vector3(),target=new T.Vector3(),scratch=new T.Vector3(),next=new T.Vector3(),previous=new T.Vector3(),safety=new T.Vector3();
  const zeroOffset=[0,0],labelSlots=rockets.map(item=>({label:item.button,leader:root.querySelector(`[data-flight-leader="${item.model.id}"]`),x:0,y:0,anchorX:0,anchorY:0,hidden:false}));
  const pointer={x:0,y:0},smooth={x:0,y:0},orbit={x:0,y:0},view={x:0,y:0};
  const ray=new T.Raycaster(),ndc=new T.Vector2(),hits=[];let drag=null,pickEvent=null;
  function hit(event){
   const bounds=host.getBoundingClientRect();ndc.set((event.clientX-bounds.left)/bounds.width*2-1,-(event.clientY-bounds.top)/bounds.height*2+1);ray.setFromCamera(ndc,camera);hits.length=0;
   return ray.intersectObjects(pickables,false,hits)[0]?.object.userData.modelId||'';
  }
  host.addEventListener('pointermove',event=>{
   if(event.pointerType==='touch'&&!drag)return;
   rect=host.getBoundingClientRect();pointer.x=Math.max(-.5,Math.min(.5,(event.clientX-rect.left)/rect.width-.5));pointer.y=Math.max(-.5,Math.min(.5,(event.clientY-rect.top)/rect.height-.5));
   if(drag){const dx=event.clientX-drag.x,dy=event.clientY-drag.y;drag.moved ||= Math.hypot(dx,dy)>5;orbit.x=Math.max(-.12,Math.min(.12,drag.yaw+dx*.0005));orbit.y=Math.max(-.045,Math.min(.055,drag.pitch+dy*.00018));}
   else if(event.target===canvas)pickEvent={clientX:event.clientX,clientY:event.clientY};wake();
  },{signal});
  canvas.addEventListener('pointerdown',event=>{if(event.button!==0||event.pointerType==='touch')return;drag={x:event.clientX,y:event.clientY,yaw:orbit.x,pitch:orbit.y,moved:false};canvas.setPointerCapture(event.pointerId);host.classList.add('is-dragging');},{signal});
  function endDrag(event){if(drag&&!drag.moved){const id=hit(event);if(id)openModel(id);}drag=null;host.classList.remove('is-dragging');if(canvas.hasPointerCapture?.(event.pointerId))canvas.releasePointerCapture(event.pointerId);}
  canvas.addEventListener('pointerup',endDrag,{signal});canvas.addEventListener('pointercancel',()=>{drag=null;host.classList.remove('is-dragging');},{signal});
  canvas.addEventListener('lostpointercapture',()=>{drag=null;host.classList.remove('is-dragging');},{signal});
  host.addEventListener('pointerleave',()=>{pointer.x=pointer.y=0;pickEvent=null;hoverModel();wake();},{signal});
  host.addEventListener('keydown',event=>{
   if(event.target!==host)return;
   if(event.key==='Home'){orbit.x=orbit.y=0;pointer.x=pointer.y=0;}
   else if(event.key==='ArrowLeft'||event.key==='ArrowRight')orbit.x=Math.max(-.12,Math.min(.12,orbit.x+(event.key==='ArrowLeft'?-.025:.025)));
   else if(event.key==='ArrowUp'||event.key==='ArrowDown')orbit.y=Math.max(-.045,Math.min(.055,orbit.y+(event.key==='ArrowUp'?-.015:.015)));
   else return;event.preventDefault();wake();
  },{signal});
  function positionLabel(label,point,offset=zeroOffset,slot){
   if(!label)return;projected.copy(point).project(camera);
   // Hide labels behind the planet as well as behind the camera.
   scratch.copy(point).sub(camera.position);safety.copy(earthCenter).sub(camera.position);
   const along=safety.dot(scratch)/scratch.lengthSq(),blocked=along>0&&along<1&&safety.addScaledVector(scratch,-along).lengthSq()<earthRadius*earthRadius;
   const hidden=blocked||projected.z>1||projected.z< -1;
   const rawX=(projected.x+1)*width/2+offset[0],x=slot?rawX:Math.max(8,Math.min(width-100,rawX)),y=(1-projected.y)*height/2+offset[1];
   if(slot){slot.anchorX=(projected.x+1)*width/2;slot.anchorY=(1-projected.y)*height/2;slot.hidden=hidden;}
   else{label.style.visibility=hidden?'hidden':'';label.style.left=`${x}px`;label.style.top=`${y}px`;}
  }
  function render(delta=0){
   if(destroyed||contextLost)return;
   const quiet=reduced.matches,step=quiet?1:1-Math.exp(-delta*7);
   smooth.x+=(pointer.x-smooth.x)*step;smooth.y+=(pointer.y-smooth.y)*step;view.x+=(orbit.x-view.x)*step;view.y+=(orbit.y-view.y)*step;
   const narrow=width<600,distance=narrow?Math.max(104,82/camera.aspect):88;
   // Rotation changes are deliberately small; vertical input cannot lower the eye into land.
   target.set(Math.sin(quiet?0:view.x)*distance+(quiet?0:smooth.x*2.5),10+(quiet?0:view.y*distance+smooth.y*1.5),Math.cos(quiet?0:view.x)*distance);
   safety.copy(target).sub(earthCenter);if(safety.length()<earthRadius+5)target.copy(earthCenter).add(safety.setLength(earthRadius+5));
   camera.position.copy(target);aim.x=narrow?-3:0;camera.lookAt(aim);camera.updateMatrixWorld();
   intro=quiet?1:Math.min(1,intro+delta/1.65);const eased=1-Math.pow(1-intro,3);
   rockets.forEach((item,index)=>{
    const t=item.score*eased;FlightScale.point(t,item.lane,item.position);item.group.position.copy(item.position);
    FlightScale.point(Math.min(1,t+.001),item.lane,next);FlightScale.point(Math.max(0,t-.001),item.lane,previous);item.group.quaternion.setFromUnitVectors(up,next.sub(previous).normalize());
    const active=item.model.id===(hovered||selected),scale=(active?1.65:1.35)*(item.model.rank===1?1.06:1);item.group.scale.setScalar(scale);
    item.flame.visible=item.score>0;item.flame.scale.y=quiet?1:1+Math.sin(time*14+index)*.1;
    item.trail.geometry.setDrawRange(0,Math.floor(item.trail.geometry.index.count*eased/3)*3);item.halo.geometry.setDrawRange(0,Math.floor(item.halo.geometry.index.count*eased/3)*3);
    item.trail.material.opacity=hovered&&!active?.15:active?.86:.43;item.halo.material.opacity=active?.11:.035;
    for(let j=0;j<12;j++){const q=quiet?j/12:((time*.14+j/12+index*.09)%1);FlightScale.point(item.score*q*eased,item.lane,scratch);item.particles[j*3]=scratch.x;item.particles[j*3+1]=scratch.y;item.particles[j*3+2]=scratch.z;}
    item.motes.geometry.attributes.position.needsUpdate=true;item.motes.visible=item.score>0;
    positionLabel(item.button,item.position,zeroOffset,labelSlots[index]);item.button.classList.toggle('is-selected',item.model.id===selected);
   });
   const obstacles=labelSlots.filter(slot=>!slot.hidden).map(slot=>({x:slot.anchorX,y:slot.anchorY,halfWidth:17,halfHeight:22}));
   obstacles.push({x:130,y:43,halfWidth:125,halfHeight:30});
   planets.forEach(p=>{
    positionLabel(p.label,p.position,p.offset);
    if(!p.radius)return;
    projected.copy(p.position).project(camera);
    const x=(projected.x+1)*width/2,y=(1-projected.y)*height/2;
    const radius=p.radius*height/(2*Math.tan(camera.fov*Math.PI/360)*camera.position.distanceTo(p.position));
    obstacles.push({x,y,halfWidth:radius+7,halfHeight:radius+7});
    obstacles.push({x:x+(p.offset?.[0]||0)+48,y:y+(p.offset?.[1]||0),halfWidth:50,halfHeight:12});
   });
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
   instances.forEach(o=>o.dispose());resources.forEach(o=>o.dispose());textures.forEach(t=>t.dispose());scene.clear();renderer.dispose();renderer.forceContextLoss();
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
    if(score!==item.score){
     const path=new T.CatmullRomCurve3(Array.from({length:65},(_,i)=>vec(FlightScale.point(score*i/64,item.lane))));
     for(const [object,radius]of [[item.trail,.023],[item.halo,.1]]){
      resources.delete(object.geometry);object.geometry.dispose();object.geometry=own(new T.TubeGeometry(path,64,radius,4,false));
     }
     item.score=score;
    }
    item.model=model;
    if(model.color){item.accent.material.color.set(model.color);item.trail.material.color.set(model.color);item.halo.material.color.set(model.color);item.motes.material.color.set(model.color);item.button.style.setProperty('--flight-color',model.color);}
    item.button.querySelector('b').textContent=(model.score*100).toFixed(1);
    item.button.setAttribute('title',`${model.name} · ${(model.score*100).toFixed(1)}`);
    item.button.setAttribute('aria-label',`${model.name}, rank ${model.rank}, score ${(model.score*100).toFixed(1)}. Open model results`);
   }
   models=nextModels;intro=1;syncLabels();wake();return true;
  }
  resize();syncLabels();
  return {selectModel(id){if(models.some(m=>m.id===id)){selected=id;syncLabels();wake();}},hoverModel,
   setPaused(value){paused=value;if(paused)stop();else{last=performance.now();wake();}},updateModels,destroy};
 }
 return {mount,layoutLabels};
})();
