/* A task owns its model results, episode recordings and synchronized traces. */
window.TaskReplay=(()=>{
 const h=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const points=v=>v==null?'—':(v*100).toFixed(1);
 const videoTime=seconds=>{
  const whole=Math.floor(seconds),minutes=Math.floor(whole/60),hours=Math.floor(minutes/60);
  return `${hours?`${hours}:${String(minutes%60).padStart(2,'0')}`:minutes}:${String(whole%60).padStart(2,'0')}`;
 };
 const playerIcon=paths=>`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
 const soundIcon=muted=>playerIcon(`<path d="M3 9h4l5-5v16l-5-5H3z"/>${muted?'<path d="m16 9 5 6m0-6-5 6"/>':'<path d="M15 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/>'}`);
 const screenIcon=expanded=>playerIcon(expanded?'<path d="M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5"/>':'<path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>');
 const positions=new Map(),selections=new Map(),footageSelections=new Map();
 const timelines=new Map();
 const displayedTrace=new WeakMap();
 let activeRecording=null,timelineRequest=null,autoplay=false;
 let selectedEvent=null,channels={input:[],output:[]};
 let host=null,activeTask=null,recordingContext=null,mountVersion=0,playVersion=0,activeModel='',activeEpisode='',modelOpen=false,source='official',playing=false,raf=0,last=0,speed=1,time=0;
 const report=()=>recordingContext?.report||Results[source];
 const models=()=>source==='official'&&!report().models.length?Leaderboard.roster:report().models;
 const key=e=>`${source}:${e.footage?'video':'episode'}:${e.model_id}:${e.id}`;
 const taskKey=()=>`${source}:${activeTask.id}`;
 const modelKey=()=>`${taskKey()}:${activeModel}`;
 function episodes(){
  return report().episodes.filter(e=>e.task_id===activeTask.id&&e.model_id===activeModel);
 }
 const episode=()=>episodes().find(e=>e.id===activeEpisode)||null;
 const footage=()=>source==='official'?(window.TaskMedia?.forModel(activeTask.id,activeModel)||[]):[];
 const logsFor=model=>source==='official'?(window.TaskMedia?.logsFor?.(activeTask.id,model)||[]):[];
 const canOpen=model=>models().some(m=>m.id===model);
 function recording(){
  const e=episode();if(e)return e;
  const clips=footage();
  const clip=clips.find(c=>c.id===footageSelections.get(modelKey()))||clips[0];
  return clip?{id:clip.id,model_id:activeModel,video:clip,events:[],duration_s:0,footage:true,logs:logsFor(activeModel)}:null;
 }
 function suspend(){
  playVersion++;if(!host)return;const e=activeRecording,video=host.querySelector('video');
  if(e&&video?.readyState>=2)time=Math.min(video.currentTime,e.duration_s);
  if(e)positions.set(key(e),time);
  playing=false;cancelAnimationFrame(raf);video?.pause();
  updatePlayButtons();
 }
 function unmount(){suspend();timelineRequest?.abort();mountVersion++;host=null;activeTask=null;activeRecording=null;recordingContext=null;}
 function syncURL(){
  if(recordingContext)return;
  const url=new URL(location.href);url.searchParams.set('task',activeTask.id);url.searchParams.delete('section');
  url.searchParams.set('data',source);
  modelOpen&&activeModel?url.searchParams.set('episodeModel',activeModel):url.searchParams.delete('episodeModel');
  const e=episode();modelOpen&&e&&!e.preview?url.searchParams.set('episode',e.id):url.searchParams.delete('episode');
  history.replaceState({},'',url);Site.refreshLinks();
 }
 function chooseEpisode(id){
  suspend();selectedEvent=null;const rows=episodes();activeEpisode=rows.some(e=>e.id===id)?id:rows[0]?.id||'';
  selections.set(taskKey(),{model:activeModel,open:modelOpen});selections.set(modelKey(),{episode:activeEpisode});draw();syncURL();
 }
 function chooseModel(id){
  activeModel=canOpen(id)?id:models()[0]?.id||'';chooseEpisode(selections.get(modelKey())?.episode||'');
 }
 function toggleModel(id){
  if(modelOpen&&id===activeModel){suspend();modelOpen=false;selections.set(taskKey(),{model:activeModel,open:false});draw();syncURL();}
  else{modelOpen=true;chooseModel(id);}
  const button=[...host.querySelectorAll('[data-replay-model]')].find(b=>b.dataset.replayModel===id);
  button?.focus({preventScroll:true});button?.scrollIntoView({block:'nearest',behavior:'instant'});
 }
 function modelList(replay){
  const stats=Results.summarize(report(),[activeTask.id]);
  const referenceResult=source==='official'?Results.reference?.results.find(r=>r.task_id===activeTask.id):null;
  const referenceScore=referenceResult?`<p class="reference-score">Reference solution score: <strong>${points(Results.taskScore(referenceResult))}</strong> / 100${typeof referenceResult.success==='boolean'?` · ${referenceResult.success?'Success':'Failure'}`:''}</p>`:'';
  return `<section class="task-model-results" aria-labelledby="task-model-results-title">${referenceScore}<div class="task-model-results-heading"><h3 id="task-model-results-title">Model performance</h3></div><div class="task-model-columns" aria-hidden="true"><span>Model / harness</span><span>Average score</span><span>Trials</span><span>Recordings</span><span></span></div><div class="task-model-list">${models().map((m,index)=>{
   const s=stats.find(x=>x.id===m.id),count=report().episodes.filter(e=>e.task_id===activeTask.id&&e.model_id===m.id).length+(source==='official'?(window.TaskMedia?.forModel(activeTask.id,m.id).length||0):0),open=modelOpen&&m.id===activeModel;
   const result=report().results.find(r=>r.model_id===m.id&&r.task_id===activeTask.id),outcome=typeof result?.success==='boolean'?`Reported outcome: ${result.success?'Success':'Failure'}`:'';
   const pending=s?.score==null,fill=pending?'':`<i style="width:${Math.max(0,Math.min(100,s.score*100))}%"></i>`,panel=`task-model-panel-${index}`,button=`task-model-toggle-${index}`;
   return `<article class="task-model-item${open?' is-expanded':''}"><h4 class="task-model-heading"><button type="button" class="task-model-summary" title="${outcome}" id="${button}" data-replay-model="${h(m.id)}" aria-expanded="${open}" aria-controls="${panel}"><span class="task-model-identity">${Results.logo(m)}<span><strong>${h(m.name)}</strong><small>${h(m.agent)}</small></span></span><span class="task-model-success"><span class="sr-only">Average score: </span><span class="task-success-track${pending?' is-pending':''}" aria-hidden="true">${fill}</span><strong>${pending?'—':points(s.score)}</strong></span><span class="task-model-stat task-model-trials"><span class="sr-only">Trials: </span>${s?.trials||'—'}</span><span class="task-model-recordings">${count?`${count} recording${count===1?'':'s'}`:'—'}</span><svg class="task-model-chevron" viewBox="0 0 20 20" aria-hidden="true"><path d="m5 7 5 5 5-5"/></svg></button></h4><div class="task-model-panel" id="${panel}" role="region" aria-labelledby="${button}"${open?'':' hidden'}><div class="task-model-panel-content">${open?replay:''}</div></div></article>`;
  }).join('')||'<p class="task-recording-empty">No models in this report.</p>'}</div></section>`;
 }
 function logLinks(logs){
  if(!logs?.length)return '';
  return `<details class="replay-source-logs"><summary>Recording logs</summary><ul>${logs.map(log=>`<li><a href="${h(log.href)}" target="_blank" rel="noopener">${h(log.name)} ↗</a></li>`).join('')}</ul></details>`;
 }
 function viewer(e){
  const {src,poster,label}=e.video||{};
  const reference=e.model_id==='reference';
  const sceneOnly=!!e.video?.sceneOnly;
  const hasTrace=e.events.length>0||!e.footage;
  channels=Evidence.timeline(e);
  const lane=kind=>{
   const marks=channels[kind];
   const timestamps=[...new Set(marks.map(event=>event.time_s))];
   return `<div class="replay-event-lane replay-${kind}">
    <span class="replay-lane-label">${kind==='input'?'Input':'Output'}${hasTrace?`<small>${marks.length}</small>`:''}</span>
    <div class="replay-event-track" data-replay-channel="${kind}" role="slider" tabindex="${marks.length?'0':'-1'}" aria-label="Model ${kind} events" aria-valuemin="0" aria-valuemax="${marks.length}" aria-valuenow="0"${marks.length?'':' aria-disabled="true"'}>
     <div class="replay-marker-field" aria-hidden="true">${timestamps.map(t=>`<i class="replay-event-mark" data-marker-time="${t}" style="left:${t/e.duration_s*100}%"></i>`).join('')}<i class="replay-lane-cursor"></i></div>
    </div>
   </div>`;
  };
  const stepArrow=direction=>`<svg viewBox="0 0 20 20" aria-hidden="true"><path d="${direction==='previous'?'m12 5-5 5 5 5':'m8 5 5 5-5 5'}"/></svg>`;
  const picker=!e.footage
   ?`<label>Episode<select id="task-episode-select">${episodes().map(r=>`<option value="${h(r.id)}"${r.id===e.id?' selected':''}>${h(r.preview?r.id:`${r.id} · ${r.status}`)}</option>`).join('')}</select></label><p>${e.preview?'':`${h(e.status)} · seed ${e.seed} · layout ${e.layout}`}</p>`
   :`<label>Recording<select id="task-footage-select">${footage().map(clip=>`<option value="${h(clip.id)}"${clip.id===e.id?' selected':''}>${h(clip.label)}</option>`).join('')}</select></label>`;
  const scrubber=(id,label)=>`<input id="${id}" data-replay-seek type="range" min="0" max="${e.duration_s}" step="0.01" value="${time}" aria-label="${label}"${e.duration_s?'':' disabled'}>`;
  const playButton=()=>`<button type="button" class="lab-button playback-toggle" data-replay-action="play" aria-label="Play" title="Play">${Evidence.playbackIcon(false)}</button>`;
  const speedOptions=[0.5,1,2,4].map(v=>`<option value="${v}"${v===speed?' selected':''}>${v}×</option>`).join('');
  const controls=sceneOnly&&src?`<div class="replay-video-controls" role="group" aria-label="Video controls">
   <div class="replay-video-toolbar">
    ${playButton()}<span class="replay-video-clock" id="task-video-clock"></span>
    <button type="button" data-replay-action="mute" aria-label="Mute" title="Mute">${soundIcon(false)}</button>
    <button type="button" data-replay-action="fullscreen" aria-label="Full screen" title="Full screen"${document.fullscreenEnabled?'':' hidden'}>${screenIcon(false)}</button>
    <label class="replay-video-menu" title="Playback speed">${playerIcon('<path d="M12 5h.01m-.01 7h.01m-.01 7h.01" stroke-width="3.5"/>')}<select id="task-video-speed" aria-label="Video playback speed">${speedOptions}</select></label>
   </div>
   ${scrubber('task-video-seek','Recording position')}
  </div>`:'';
  const stage=`<div class="episode-stage${sceneOnly?' is-scene-crop':''}"${sceneOnly&&Number.isFinite(e.video.sceneOffset)?` style="--scene-offset:${-e.video.sceneOffset}%"`:''}>${src?`<video id="task-episode-video" src="${h(src)}"${poster?` poster="${h(poster)}"`:''}${label?` aria-label="${h(label)}"`:''} preload="metadata" playsinline${sceneOnly?'':' controls'}></video>`:Evidence.slot('VIDEO','Model episode recording','','episode-video-slot')}${controls}</div>`;
  return `<div class="replay-recording-heading">${picker}</div>
   <div class="episode-timeline replay-timeline">
    <div class="replay-toolbar">
     ${playButton()}
     <output id="task-episode-clock"></output>
     <div class="replay-timeline-legend"><span class="replay-input"><i aria-hidden="true"></i>${reference?'Run input':'Model input'}</span><span class="replay-output"><i aria-hidden="true"></i>${reference?'Run output':'Model output'}</span></div>
     <label>Speed<select id="task-episode-speed">${speedOptions}</select></label>
    </div>
    <div class="replay-event-lanes">${lane('input')}${lane('output')}
     <div class="replay-scrubber">${scrubber('task-episode-seek',hasTrace?'Episode time':'Video time')}</div>
     <div class="replay-ruler" aria-hidden="true">${[0,.25,.5,.75,1].map(f=>`<span style="left:${f*100}%"></span>`).join('')}</div>
    </div>
   </div>
   <div class="episode-synchronized task-recording-layout${e.footage?' is-footage':''}">
    <section class="episode-visuals${e.events.some(ev=>ev.images?.length)?' has-observations':''}">
     <div class="evidence-panel-heading"><h4>${hasTrace?'Episode video':'Recording video'}</h4></div>
     ${controls?`<div class="replay-video-frame">${stage}</div>`:stage}
     <p id="task-video-status" role="status"></p><div id="task-observations" class="task-replay-observations"></div>
    </section>
    <div class="episode-replay-side">
     <section class="episode-trace" aria-label="Model input and output">
      <div class="evidence-panel-heading"><h4>${reference?'Reference trace':'Model trace'}</h4>${hasTrace?`<div class="replay-step-controls"><button type="button" data-replay-action="previous" aria-label="Previous step" title="Previous step">${stepArrow('previous')}</button><span id="task-step-label"></span><button type="button" data-replay-action="next" aria-label="Next step" title="Next step">${stepArrow('next')}</button></div>`:''}</div>
      <div id="task-event" class="current-event">${hasTrace?'':e.logs?.length?'No synchronized events available':'Logs unavailable for this recording'}</div>
      <div id="task-sync-content"></div>
     </section>
     <section id="task-code-content" class="trace-code-block" aria-label="Submitted code"></section>
    </div>
   </div>
   <div class="replay-steps">${hasTrace?`<details class="episode-step-directory"><summary>All steps and code revisions · ${e.events.length}</summary><div class="event-list">${e.events.map((ev,i)=>`<button type="button" data-replay-event="${i}"><time>${ev.time_s.toFixed(1)}s</time><strong>${h(ev.type)}</strong><span>${h(ev.code?.filename||ev.text)}</span></button>`).join('')}</div></details>`:''}</div>
   ${logLinks(e.logs)}<span class="sr-only" id="task-copy-status" role="status"></span>`;
 }
 function draw(){
  timelineRequest?.abort();
  const e=activeRecording=modelOpen?recording():null;
  time=e?positions.get(key(e))||0:0;
  if(e?.duration_s)time=Math.min(time,e.duration_s);
  const replay=e?viewer(e):'<p class="task-recording-empty">No recordings for this model on this task.</p>';
  host.innerHTML=recordingContext?replay:modelList(replay);
  if(e){
   updateClock(e);updateTrace(e);wireVideo();
   const video=host.querySelector('video');
   if(autoplay&&video&&!document.hidden){video.muted=true;play(true);}
  }
 }
 function updatePlayButtons(){
  const label=playing?'Pause':'Play';
  for(const button of host.querySelectorAll('[data-replay-action="play"]')){
   if(button.getAttribute('aria-label')===label)continue;
   button.innerHTML=Evidence.playbackIcon(playing);button.setAttribute('aria-label',label);button.title=label;
  }
 }
 function updateClock(e){
  const duration=e.duration_s;
  const elapsed=duration?time:0;
  const progress=`${duration?elapsed/duration*100:0}%`;
  for(const seek of host.querySelectorAll('[data-replay-seek]')){
   seek.max=duration;seek.disabled=!duration;seek.value=elapsed;
   seek.setAttribute('aria-valuetext',duration?`${elapsed.toFixed(1)} of ${duration.toFixed(1)} seconds`:'Video duration unavailable');
  }
  host.querySelector('#task-episode-clock').textContent=`${elapsed.toFixed(2)} / ${duration?duration.toFixed(2)+'s':'—'}`;
  host.querySelector('.replay-timeline').style.setProperty('--timeline-progress',progress);
  const clock=host.querySelector('#task-video-clock');
  if(clock){
   const value=`${videoTime(elapsed)} / ${videoTime(duration)}`;
   if(clock.textContent!==value)clock.textContent=value;
   host.querySelector('#task-video-seek').style.setProperty('--video-played',progress);
  }
  updatePlayButtons();
 }
 function setRuler(duration){
  host.querySelectorAll('.replay-ruler span').forEach((mark,index)=>{mark.textContent=duration?`${(duration*index/4).toFixed(1)}s`:'';});
 }
 function updateTime(){
  const e=activeRecording;if(!e)return;
  const duration=e.duration_s;
  if(duration){
   time=Math.min(Math.max(time,0),duration);
   // Media clocks can land a fraction of a frame before an explicitly selected step.
   if(selectedEvent!==null){const selectedTime=e.events[selectedEvent].time_s;if(Math.abs(selectedTime-time)>.02)selectedEvent=null;else time=selectedTime;}
   positions.set(key(e),time);
  }
  updateClock(e);updateTrace(e);
 }
 function traceCard(title,field,record){
  const timestamp=record?`${record.time_s.toFixed(2)}s`:'';
  return `<section class="trace-text-block replay-${field}">
   <div><h4><i class="replay-trace-key" aria-hidden="true"></i>${title}</h4><span class="trace-time">${timestamp}</span>
    <button type="button" class="trace-copy" data-replay-copy aria-label="Copy ${title.toLowerCase()}"${record?'':' disabled'}>Copy</button>
   </div>
   ${record?`<pre tabindex="0" aria-label="${title} at ${timestamp}"><code>${h(record[field])}</code></pre>`:'<p class="trace-unavailable" aria-label="Unavailable">—</p>'}
  </section>`;
 }
 async function copyTrace(button){
  const text=button.closest('.trace-text-block')?.querySelector('pre')?.textContent;
  if(!text)return;
  const label=button.getAttribute('aria-label');
  const status=host.querySelector('#task-copy-status');
  try{
   await navigator.clipboard.writeText(text);
   if(!button.isConnected)return;
   button.textContent='Copied';status.textContent=`${label.replace(/^Copy /,'')} copied to clipboard.`;
  }catch{
   if(!button.isConnected)return;
   button.textContent='Failed';status.textContent='Clipboard unavailable. Select and copy the text manually.';
  }
 }
 function updateTrace(e){
  const actor=e.model_id==='reference'?'Run':'Model';
  if(e.footage&&!e.events.length){
   const content=host.querySelector('#task-sync-content');
   if(content.innerHTML)return;
   content.innerHTML=['input','output'].map(kind=>traceCard(`${actor} ${kind}`,kind)).join('');
   host.querySelector('#task-code-content').innerHTML='<div><h4>Code / tool call</h4></div><p class="trace-unavailable" aria-label="Unavailable">—</p>';
   return;
  }
  const snapshot=Evidence.atTime(e,time,selectedEvent);
  for(const kind of ['input','output']){
   const track=host.querySelector(`[data-replay-channel="${kind}"]`),record=snapshot[kind];
   const position=record?channels[kind].findIndex(ev=>e.events[ev.index]===record)+1:0;
   track.setAttribute('aria-valuenow',position);
   track.setAttribute('aria-valuetext',position?`${kind==='input'?'Input':'Output'} ${position} of ${channels[kind].length}, ${record.time_s.toFixed(2)} seconds, step ${channels[kind][position-1].index+1}`:`No model ${kind} at this time`);
   track.querySelectorAll('[data-marker-time]').forEach(mark=>mark.classList.toggle('is-current',!!record&&Number(mark.dataset.markerTime)===record.time_s));
  }
  host.querySelector('[data-replay-action="previous"]').disabled=snapshot.index<=0;
  host.querySelector('[data-replay-action="next"]').disabled=snapshot.index>=e.events.length-1;
  host.querySelector('#task-step-label').textContent=snapshot.index<0?'Before first step':`Step ${snapshot.index+1} / ${e.events.length}`;
  host.querySelector('#task-event').textContent='';
  host.querySelector('#task-event').title='';
  const content=host.querySelector('#task-sync-content'),stamp=`${e.id}:${snapshot.index}`;
  if(content.dataset.step!==stamp){
   content.dataset.step=stamp;
   const frames=snapshot.images;host.querySelector('#task-observations').innerHTML=frames?`<h4>Model observations</h4><div class="replay-frame-grid">${frames.images.map(frame=>`<figure><img src="${h(frame.src)}" alt="${h(frame.alt)}" loading="lazy"><figcaption>${h(frame.alt)}</figcaption></figure>`).join('')}</div>`:'';
   const fields=['input','output'];
   const cards=content.querySelectorAll('.trace-text-block');
   const previous=displayedTrace.get(content);
   if(!previous||!cards.length)content.innerHTML=fields.map(field=>traceCard(`${actor} ${field}`,field,snapshot[field])).join('');
   else fields.forEach((field,i)=>{
    if(previous[field]!==snapshot[field])cards[i].outerHTML=traceCard(`${actor} ${field}`,field,snapshot[field]);
   });
   displayedTrace.set(content,snapshot);
   host.querySelector('#task-code-content').innerHTML=`<div><h4>Code / tool call</h4></div>${snapshot.code?`<pre tabindex="0" aria-label="Code snapshot at ${snapshot.code.time_s} seconds"><code>${h(snapshot.code.code.content)}</code></pre>`:Evidence.slot('CODE','Submitted code','','trace-missing')}`;
  }
  host.querySelectorAll('[data-replay-event]').forEach(b=>{if(Number(b.dataset.replayEvent)===snapshot.index)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});
 }
 function seek(value,eventIndex=null){
  const e=activeRecording;if(!e?.duration_s)return;selectedEvent=eventIndex;time=Math.min(Math.max(Number(value)||0,0),e.duration_s);
  const video=host.querySelector('video');if(video?.readyState>=1)video.currentTime=time;updateTime();
 }
 function selectStep(index){
  const e=activeRecording;if(!e||index<0||index>=e.events.length)return;
  suspend();seek(e.events[index].time_s,index);
 }
 async function attachTimeline(e,video){
  const log=e.logs?.find(log=>log.name==='timeline.jsonl');
  if(!log)return;
  const controller=timelineRequest=new AbortController();
  const status=host.querySelector('#task-event');
  status.textContent='Loading synchronized events…';
  try{
   const timeline=timelines.get(log.src)||await window.TaskMedia.loadTimeline(log,controller.signal);
   if(controller.signal.aborted||activeRecording!==e)return;
   timelines.set(log.src,timeline);
   if(Math.abs(timeline.duration-video.duration)>.12){
    status.textContent='Timeline duration differs from this video';
    return;
   }
   e.events=timeline.events.map(event=>event.time_s>e.duration_s?{...event,time_s:e.duration_s}:event);
   const template=document.createElement('template');
   template.innerHTML=viewer(e);
   for(const selector of ['.replay-event-lanes','.episode-trace','.replay-steps'])host.querySelector(selector).replaceWith(template.content.querySelector(selector));
   host.querySelector('.task-recording-layout').classList.add('has-timeline');
   setRuler(e.duration_s);updateTime();
  }catch(error){
   if(!controller.signal.aborted&&activeRecording===e)status.textContent='Could not load the video timeline';
  }
 }
 function updateVideoButton(button,label,icon){
  if(!button||button.getAttribute('aria-label')===label)return;
  button.setAttribute('aria-label',label);button.title=label;button.innerHTML=icon;
 }
 function syncFullscreen(){
  const frame=host?.querySelector('.replay-video-frame');
  if(!frame)return;
  const expanded=document.fullscreenElement===frame;
  updateVideoButton(frame.querySelector('[data-replay-action="fullscreen"]'),expanded?'Exit full screen':'Full screen',screenIcon(expanded));
 }
 async function toggleFullscreen(button){
  try{
   const frame=button.closest('.replay-video-frame');
   if(document.fullscreenElement===frame)await document.exitFullscreen();
   else await frame.requestFullscreen();
  }catch{
   if(button.isConnected)host.querySelector('#task-video-status').textContent='Full screen is unavailable for this video.';
  }
 }
 function wireVideo(){
  const video=host.querySelector('video'),e=activeRecording;
  setRuler(e.duration_s);
  if(!video)return;
  let restoring=true;const active=()=>host?.querySelector('video')===video;
  if(e.video?.sceneOnly){
   const mute=host.querySelector('[data-replay-action="mute"]'),slider=host.querySelector('#task-video-seek');
   video.addEventListener('volumechange',()=>{if(active())updateVideoButton(mute,video.muted?'Unmute':'Mute',soundIcon(video.muted));});
   const updateBuffer=()=>{
    if(!active())return;
    const ranges=video.buffered;
    let end=0;
    for(let i=0;i<ranges.length;i++){
     if(ranges.start(i)<=video.currentTime&&ranges.end(i)>=video.currentTime){end=ranges.end(i);break;}
    }
    slider.style.setProperty('--video-buffered',`${e.duration_s?Math.min(1,end/e.duration_s)*100:0}%`);
   };
   for(const name of ['progress','loadedmetadata','seeked','playing'])video.addEventListener(name,updateBuffer);
  }
  function loadMetadata(){
   if(!active())return;
   if(e.footage&&Number.isFinite(video.duration)&&video.duration>0){
    e.duration_s=video.duration;
    setRuler(e.duration_s);
    attachTimeline(e,video);
   }
   video.playbackRate=speed;
   if(e.duration_s)video.currentTime=Math.min(time,video.duration);
   restoring=false;updateTime();
   if(!e.footage&&Math.abs(video.duration-e.duration_s)>1)host.querySelector('#task-video-status').textContent=`Video duration ${video.duration.toFixed(1)}s differs from the episode’s ${e.duration_s}s. Use a recording on the same clock.`;
  }
  if(video.readyState>=1)loadMetadata();else video.addEventListener('loadedmetadata',loadMetadata,{once:true});
  video.addEventListener('timeupdate',()=>{if(active()&&!restoring){time=video.currentTime;if(!e.footage&&time>=e.duration_s){video.pause();playing=false;}updateTime();}});
  video.addEventListener('play',()=>{if(active()){playing=true;updateTime();}});
  for(const name of ['pause','ended'])video.addEventListener(name,()=>{if(active()){playing=false;updateTime();}});
  video.addEventListener('error',()=>{if(active())host.querySelector('#task-video-status').textContent='Video could not be loaded.';});
 }
 function play(automatic=false){
  if(playing){suspend();updateTime();return;}const e=activeRecording;if(!e)return;
  if(e.duration_s&&time>=e.duration_s)seek(0);playing=true;
  const video=host.querySelector('video');
  if(video){const attempt=++playVersion,version=mountVersion;if(!e.footage||video.readyState>=1)video.currentTime=time;video.playbackRate=speed;video.play().catch(()=>{if(attempt!==playVersion||version!==mountVersion||host?.querySelector('video')!==video)return;playing=false;updateTime();if(!automatic)host.querySelector('#task-video-status').textContent='Playback failed. Check the recording or use its video controls.';});updateTime();return;}
  last=performance.now();const tick=now=>{if(!playing||!host?.isConnected)return;time+=(now-last)/1000*speed;last=now;if(time>=e.duration_s){time=e.duration_s;playing=false;}updateTime();if(playing)raf=requestAnimationFrame(tick);};raf=requestAnimationFrame(tick);updateTime();
 }
 function mountView(element,task,context=null,auto=false){
  suspend();selectedEvent=null;mountVersion++;host=element;activeTask=task;recordingContext=context;autoplay=auto;
  const p=new URLSearchParams(context?'':location.search);source=context?.source||Results.sourceFor(p.get('data'));
  const selection=selections.get(taskKey());activeModel=context?.modelId||p.get('episodeModel')||selection?.model||models()[0]?.id||'';
  if(!canOpen(activeModel))activeModel=models()[0]?.id||'';
  const linkedEpisode=report().episodes.find(e=>e.task_id===activeTask.id&&e.id===p.get('episode'));
  if(linkedEpisode)activeModel=linkedEpisode.model_id;
  modelOpen=!!activeModel&&(!!context||p.has('episodeModel')||!!linkedEpisode||selection?.open===true);
  const id=p.get('episode')||selections.get(modelKey())?.episode;activeEpisode=episodes().some(e=>e.id===id)?id:episodes()[0]?.id||'';
  host.onclick=event=>{
   const m=event.target.closest('[data-replay-model]');if(m){toggleModel(m.dataset.replayModel);return;}
   const track=event.target.closest('[data-replay-channel]');
   if(track){
    const rows=channels[track.dataset.replayChannel];if(!rows.length)return;
    const field=track.querySelector('.replay-marker-field').getBoundingClientRect();
    const target=Math.max(0,Math.min(1,(event.clientX-field.left)/field.width))*activeRecording.duration_s;
    const nearest=rows.reduce((best,row)=>Math.abs(row.time_s-target)<Math.abs(best.time_s-target)?row:best,rows[0]);
    selectStep(nearest.index);track.focus({preventScroll:true});return;
   }
   const b=event.target.closest('button');if(!b)return;
   if(b.dataset.replayCopy!==undefined){copyTrace(b);return;}
   if(b.dataset.replayEvent!==undefined){selectStep(Number(b.dataset.replayEvent));return;}
   const action=b.dataset.replayAction;
   if(action==='play')play();
   if(action==='mute'){const video=host.querySelector('video');video.muted=!video.muted;}
   if(action==='fullscreen')toggleFullscreen(b);
   if(action==='previous'||action==='next')selectStep(Evidence.atTime(activeRecording,time,selectedEvent).index+(action==='next'?1:-1));
  };
  host.onkeydown=event=>{
   const track=event.target.closest('[data-replay-channel]');if(!track)return;
   const rows=channels[track.dataset.replayChannel];if(!rows.length)return;
   const keys=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'];if(!keys.includes(event.key))return;
   event.preventDefault();
   const current=Evidence.atTime(activeRecording,time,selectedEvent).index,position=rows.findLastIndex(row=>row.index<=current);
   const target=event.key==='Home'?0:event.key==='End'?rows.length-1:Math.max(0,Math.min(rows.length-1,position+(['ArrowRight','ArrowUp'].includes(event.key)?1:-1)));
   selectStep(rows[target].index);
  };
  host.oninput=event=>{if(event.target.id==='task-episode-seek'||event.target.id==='task-video-seek')seek(event.target.value);};
  host.onchange=event=>{
   const el=event.target;
   if(el.id==='task-footage-select'){suspend();footageSelections.set(modelKey(),el.value);draw();host.querySelector('#task-footage-select')?.focus({preventScroll:true});}
   if(el.id==='task-episode-select')chooseEpisode(el.value);
   if(el.id==='task-episode-speed'||el.id==='task-video-speed'){
    speed=Number(el.value);const video=host.querySelector('video');if(video)video.playbackRate=speed;
    const other=host.querySelector(el.id==='task-episode-speed'?'#task-video-speed':'#task-episode-speed');if(other)other.value=el.value;
   }
   if(el.id==='task-episode-select')host.querySelector('#'+el.id)?.focus({preventScroll:true});
  };
  draw();syncURL();
 }
 const mount=(element,task,{autoplay=false}={})=>mountView(element,task,null,autoplay);
 const mountRecording=(element,task,context)=>mountView(element,task,context,true);
 document.addEventListener('fullscreenchange',syncFullscreen);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)suspend();});
 window.addEventListener('pagehide',suspend);
 return {mount,mountRecording,suspend,unmount};
})();
