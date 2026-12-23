/* Research narrative, catalog and evaluation method. */
const params=new URLSearchParams(location.search);
const state={...TaskFilters.normalize({...Object.fromEntries(params),track:'all'}),search:(params.get('q')||'').slice(0,160),selected:TASKS.some(t=>t.id===params.get('task'))?params.get('task'):TASKS[0].id};
// Home keeps its own preview selection, including tasks without reference footage.
const HOME_WALL_MEDIA=Object.freeze(Object.fromEntries([
 ...TASKS.flatMap(t=>{const clip=window.TaskMedia?.demonstrations(t.id)[0];return clip?[[t.id,clip]]:[];}),
 ...Results.official.episodes.filter(e=>e.video).map(e=>[e.task_id,e.video])
]));
const HOME_WALL_COLUMNS=[
 ['A01','B04','C01','D01'],['A02','B07','C05','E01'],
 ['A03','D03','C11','F02'],['A05','B09','C21','D05'],
 ['A11','F03','C30','E02'],['A12','D04','D08','F05']
];
const HOME_PREVIEW_BASE='https://github.com/racingemperor/embodied-generalist-exam/releases/download/home-previews-v1';
function homeWallTile(id,copy) {
 const t=task(id),clip=HOME_WALL_MEDIA[id];
 return `<a class="wall-tile" data-wall-task="${id}" href="${Site.href('tasks',{task:id})}" aria-label="Open ${id}: ${esc(t.name)}" ${copy?'tabindex="-1" aria-hidden="true"':''} style="--task-color:${group(t.group).color}">
  ${thumbnail(t,`wall-${id}-${copy}`)}
  <img class="wall-poster" src="assets/home-posters/${id.toLowerCase()}.webp" alt="" width="480" height="310" loading="lazy" decoding="async">
  ${clip?`<video data-home-video data-src="${HOME_PREVIEW_BASE}/${id.toLowerCase()}.mp4" muted loop playsinline preload="none" disablepictureinpicture aria-hidden="true"></video>`:''}
  <span class="wall-tile-top"><span>${id} / ${esc(t.robot)}</span><span class="wall-tile-arrow" aria-hidden="true">↗</span></span>
  <span class="wall-tile-caption"><strong>${esc(t.name)}</strong><span data-wall-media-label>${clip?'TASK VIDEO':'TASK'}</span></span>
 </a>`;
}
function homeHero(){return `<section class="hero hero-cinema" aria-labelledby="hero-title" data-motion="paused">
 <div class="hero-wall" aria-label="Task previews: open any tile to explore its task"><div class="wall-plane">${HOME_WALL_COLUMNS.map(ids=>`<div class="wall-column"><div class="wall-track">${[0,1].map(copy=>`<div class="wall-cycle" ${copy?'aria-hidden="true"':''}>${ids.map(id=>homeWallTile(id,copy)).join('')}</div>`).join('')}</div></div>`).join('')}</div></div>
 <div class="hero-shade" aria-hidden="true"></div>
 <div class="hero-copy"><h1 id="hero-title">Embodied Generalist Exam</h1><p class="hero-question">Evaluating Embodied Generalists Beyond Robot Control</p><dl class="home-hero-statistics" aria-label="Benchmark scale"><div><dt>Tasks</dt><dd>${window.CATALOG?.taskCount||TASKS.length}</dd></div><div><dt>Models</dt><dd>${Results.roster.length}</dd></div><div><dt>Harnesses</dt><dd>${new Set(Results.roster.map(model=>model.agent)).size}</dd></div></dl></div>
 </section>`;}
function home(){return homeHero()+HomeOverview.introduction()+HomeOverview.shell()+HomeOverview.citation();}
function taskCard(t) {
 const cover=window.TaskMedia.forModel(t.id,'reference').length
  ?`<img class="task-thumbnail" src="assets/task-posters/${t.id.toLowerCase()}.webp" alt="" loading="lazy" decoding="async" width="480" height="300">`
  :thumbnail(t);
 return `<button class="task-card" data-select="${t.id}" aria-haspopup="dialog" aria-controls="task-focus" aria-label="Open ${t.id}: ${t.name}" style="--task-color:${group(t.group).color}">
  <span class="task-card-image">${cover}<span class="task-card-id">${t.id}</span><span class="task-card-open" aria-hidden="true">↗</span></span>
  <span class="task-card-body"><span class="task-card-category">${t.robot}</span><strong class="task-card-title">${t.name}</strong><span class="task-card-goal">${t.goal}</span>
  </span>
 </button>`;
}
function explorer() {
 return `<section class="task-gallery" aria-label="Task explorer">
  ${TaskFilters.render({id:'task',values:state,count:TASKS.length,search:state.search,delivery:false})}
  <div id="task-collection" class="task-suites"></div>
  <dialog id="task-focus" class="task-focus" aria-labelledby="task-title"><div class="task-window-bar"><span id="task-window-label">TASK EXPLORER</span><button type="button" data-close-task aria-label="Close task" title="Close task"><span aria-hidden="true">×</span></button></div><div class="task-focus-scroll"><article id="task-detail" class="task-article" aria-labelledby="task-title"></article></div></dialog>
  <span id="task-selection-status" class="sr-only" role="status" aria-live="polite"></span>
 </section>`;
}
function filteredTasks() {
 const query=state.search.toLowerCase().trim();
 const matching=TASKS.filter(t=>TaskFilters.matches(t,state)&&
  `${t.id} ${t.name} ${t.robot} ${t.goal} ${category(t.category).name} ${tracks[t.track].output}`.toLowerCase().includes(query));
 return TaskFilters.suites(matching).flatMap(suite=>suite.tasks);
}
function collection() {
 const ts=filteredTasks();
 $('#task-scope-count').textContent=`${ts.length} / ${TASKS.length} tasks`;
 $('#task-collection').innerHTML=ts.length?TaskFilters.suites(ts).map(suite=>`<section class="task-suite" data-suite="${suite.id}" aria-labelledby="suite-${suite.id}-title"><header class="task-suite-header"><div class="task-suite-heading">${suite.prefix?`<span class="task-suite-letter" aria-hidden="true">${suite.prefix}</span>`:''}<h2 id="suite-${suite.id}-title">${esc(suite.name)}</h2><span class="task-suite-count">${suite.range?`${suite.range} · `:''}${suite.tasks.length===suite.count?suite.count:`${suite.tasks.length} / ${suite.count}`} ${suite.count===1?'task':'tasks'}</span></div></header><div class="task-card-grid">${suite.tasks.map(taskCard).join('')}</div></section>`).join(''):'<div class="task-gallery-empty"><h2>No matching tasks.</h2><p>Try a task ID, category or robot such as “Go2”.</p><button class="button" data-action="reset-search">Clear filters</button></div>';
 if(ts.length&&!ts.some(t=>t.id===state.selected))state.selected=ts[0].id;
}
function taskDemonstration(t) {
 const best=window.TaskMedia.bestDemonstration(t.id);
 if(!best)return '<p class="layout-preview-note">No scored demonstration is available for this task.</p>';
 const {model,score,clips}=best;
 const [clip]=clips,points=(score*100).toLocaleString('en-US',{maximumFractionDigits:4});
 if(!clip)return `<p class="layout-preview-note">No recording is available from the highest-scoring source (${esc(model.name)} · ${points} / 100).</p>`;
 const views=clips.filter(c=>/\/(?:video_\w+_hd|engineering(?:-[\w]+)?|hero|front|detail)\.mp4$/.test(c.id));
 const caption=`${model.name} · Top task score: ${points} / 100`;
 return `<figure class="task-demo" aria-label="${esc(t.id)} task demonstration">
  <figcaption class="task-demo-heading"><div><strong>Task demonstration</strong><span>${esc(caption)}</span></div>${views.length>1&&views[0]===clip?`<label class="task-footage-picker">View<select id="task-demo-view">${views.map(c=>`<option value="${esc(c.src)}">${esc(c.label)}</option>`).join('')}</select></label>`:''}</figcaption>
  <div class="task-demo-stage${clip.sceneOnly?' is-scene-crop':''}"><video id="task-demo-video" src="${esc(clip.src)}"${clip.sceneOnly?'':' controls'} muted playsinline preload="metadata" aria-label="${esc(t.name)} demonstration by ${esc(model.name)}"></video></div>
  ${clip.sceneOnly?`<div class="task-demo-controls"><button type="button" id="task-demo-play" class="lab-button" aria-label="Play">${Evidence.playbackIcon(false)}</button><input id="task-demo-seek" type="range" min="0" max="0" step="0.01" value="0" aria-label="Video time" disabled></div>`:''}
 </figure>`;
}
function wireTaskDemonstration(){
 const button=$('#task-demo-play');
 if(!button)return;
 const video=$('#task-demo-video'),seek=$('#task-demo-seek');
 button.onclick=()=>{
  if(video.paused)video.play().catch(()=>{});
  else video.pause();
 };
 seek.oninput=()=>{video.currentTime=Number(seek.value);};
 const sync=()=>{
  if(Number.isFinite(video.duration)&&video.duration>0){seek.max=video.duration;seek.disabled=false;}
  seek.value=video.currentTime;
  const playing=!video.paused&&!video.ended;
  const label=playing?'Pause':'Play';
  if(button.getAttribute('aria-label')!==label){button.setAttribute('aria-label',label);button.innerHTML=Evidence.playbackIcon(playing);}
 };
 for(const event of ['loadedmetadata','timeupdate','play','pause','ended'])video.addEventListener(event,sync);
 sync();
}
function pauseTaskDemonstration(){ $('#task-demo-video')?.pause(); }
function playTaskDemonstration(){
 if(!document.hidden&&!$('#task-replay video'))$('#task-demo-video')?.play().catch(()=>{});
}
function detail() {
 const t=task(state.selected),ts=filteredTasks(),index=ts.findIndex(item=>item.id===t.id);
 pauseTaskDemonstration();TaskReplay.suspend();
 $('#task-window-label').textContent=`${t.id} / ${category(t.category).name.toUpperCase()}`;
 $('#task-detail').innerHTML=`<header class="task-article-header"><div class="task-identity"><span>${t.id}</span><span>${category(t.category).name}</span></div>
  <h2 id="task-title" tabindex="-1">${t.name}</h2><p class="task-objective">${t.goal}</p></header>
 ${taskDemonstration(t)}
 <dl class="task-facts"><div><dt>Embodiment / scene</dt><dd>${t.robot}</dd></div><div><dt>Model deliverable</dt><dd>${esc(t.deliverable||tracks[t.track].output)}</dd></div><div><dt>Main evaluation instances</dt><dd>${t.layouts??'—'}</dd></div>${t.budget?`<div><dt>Session budget</dt><dd>${esc(t.budget)}</dd></div>`:''}</dl>
 <section id="task-replay" class="task-integrated-replay" aria-label="Model performance and synchronized task demonstrations"></section>
 <section class="task-article-section task-completion" aria-labelledby="task-completion-title"><h3 id="task-completion-title">Evaluation criteria</h3><p>${esc(t.proof)}</p><ul>${t.checks.map(check=>`<li>${esc(check)}</li>`).join('')}</ul>${t.scoring?`<h4 class="task-scoring-title">Scoring breakdown</h4><dl class="task-scoring">${t.scoring.map(([name,points])=>`<div><dt>${esc(name)}</dt><dd>${points}<small> points</small></dd></div>`).join('')}</dl>`:''}${t.scoringNote?`<p class="task-scoring-note">${esc(t.scoringNote)}</p>`:''}</section>
 <section class="task-procedure task-article-section" aria-labelledby="task-procedure-title"><h3 id="task-procedure-title">From input to verification</h3><div class="task-input"><h4>Task input</h4><p>${esc(t.input)}</p></div><ol class="task-sequence">${t.beats.map((beat,index)=>`<li><span class="task-step-description">${esc(beat)}</span><div class="task-step-evidence" role="img" aria-label="${esc(t.id)} step ${index+1} image evidence: ${esc(beat)}"></div></li>`).join('')}</ol></section>
 ${t.paperFigure?`<section class="task-evidence-details task-article-section" aria-labelledby="task-evidence-title"><h3 id="task-evidence-title">Task execution sequence</h3><figure class="task-paper-figure"><a href="${esc(t.paperFigure)}" target="_blank" rel="noopener" aria-label="Open ${esc(t.name)} evaluation sequence at full resolution"><img src="${esc(t.paperFigure)}" alt="${esc(t.name)} execution sequence" loading="lazy" width="2808" height="1410"></a></figure></section>`:''}
 ${t.source?`<div class="task-specification-link"><a class="text-link" href="${esc(t.source)}" target="_blank" rel="noopener">Task specification on GitHub ↗</a>${(t.sourceDetails||[]).map(source=>`<a class="text-link" href="${esc(source.url)}" target="_blank" rel="noopener">${esc(source.label)} ↗</a>`).join('')}</div>`:''}
 <nav class="task-pagination" aria-label="Previous and next task"><button data-select="${ts[index-1]?.id||''}" ${index<=0?'disabled':''}><span>Previous task</span><strong>${ts[index-1]?`${ts[index-1].id} · ${ts[index-1].name}`:'Start of selection'}</strong></button><span>${index+1} / ${ts.length}</span><button data-select="${ts[index+1]?.id||''}" ${index===ts.length-1?'disabled':''}><span>Next task</span><strong>${ts[index+1]?`${ts[index+1].id} · ${ts[index+1].name}`:'End of selection'}</strong></button></nav>`;
 wireTaskDemonstration();
 TaskReplay.mount($('#task-replay'),t,{autoplay:true});
}
function saveTaskView(){const p=new URLSearchParams(location.search);for(const [key,value]of Object.entries({task:state.taskOpen?state.selected:'',...TaskFilters.normalize(state),q:state.search}))if(value&&value!=='all')p.set(key,value);else p.delete(key);p.delete('page');p.delete('view');p.delete('group');if(!state.taskOpen){p.delete('episode');p.delete('episodeModel');}history.replaceState({},'',location.pathname+(p.size?'?'+p:'')+location.hash);Site.refreshLinks();}
function syncFilters(){for(const key of ['category','robot','track'])if($('#task-'+key))$('#task-'+key).value=state[key];}
const infoPage=document.body.dataset.page;
let taskWindow;
state.taskOpen=false;
if(infoPage==='home'){$('#page-content').innerHTML=home();Motion.revealHome($('#page-content'));Motion.videoWall($('.hero-cinema'));HomeOverview.mount();}
if(infoPage==='tasks'){
 $('#page-content').innerHTML=explorer();
 taskWindow=Motion.taskWindow($('#task-focus'),()=>{pauseTaskDemonstration();TaskReplay.unmount();state.taskOpen=false;saveTaskView();$('#task-collection [data-select="'+state.selected+'"]')?.focus({preventScroll:true});});
 const loadSelection=()=>{
  const p=new URLSearchParams(location.search);
  Object.assign(state,TaskFilters.normalize({...Object.fromEntries(p),track:'all'}));
  state.search=(p.get('q')||'').slice(0,160);
  let linked=TASKS.some(t=>t.id===p.get('task'))?p.get('task'):null;
  if(!linked&&p.has('episode')){
   const activeReport=Results[Results.sourceFor(p.get('data'))];
   linked=activeReport.episodes.find(e=>e.id===p.get('episode'))?.task_id||TASKS[0].id;
  }
  if(linked){state.selected=linked;if(!filteredTasks().some(t=>t.id===linked)){Object.assign(state,TaskFilters.normalize({}));state.search='';}}
  collection();syncFilters();$('#task-search').value=state.search;
  if(linked){state.taskOpen=true;detail();taskWindow.open();playTaskDemonstration();}else taskWindow.close(true);
  saveTaskView();
 };
 loadSelection();window.addEventListener('popstate',loadSelection);
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.select){
  TaskReplay.suspend();const source=b.closest('.task-card');state.selected=b.dataset.select;state.taskOpen=true;
  const url=new URL(location.href);for(const key of ['episode','episodeModel'])url.searchParams.delete(key);history.replaceState({},'',url);
  saveTaskView();detail();$('#task-selection-status').textContent=`${state.selected}: ${task(state.selected).name}`;
  if(source)taskWindow.open(source);else{$('.task-focus-scroll').scrollTop=0;$('#task-title').focus({preventScroll:true});}
  playTaskDemonstration();
 }
 if(b.dataset.action==='reset-search'||b.hasAttribute('data-scope-reset')){state.search='';Object.assign(state,TaskFilters.normalize({}));$('#task-search').value='';collection();syncFilters();saveTaskView();}
});
document.addEventListener('input',e=>{if(e.target.id==='task-search'){state.search=e.target.value;collection();saveTaskView();}});
document.addEventListener('change',e=>{if(e.target.dataset.scopeFilter){state[e.target.dataset.scopeFilter]=e.target.value;collection();saveTaskView();}});
document.addEventListener('change',e=>{
 if(e.target.id!=='task-demo-view')return;
 const video=$('#task-demo-video');video.pause();video.src=e.target.value;video.load();video.play().catch(()=>{});
});
document.addEventListener('play',e=>{
 if(!e.target.matches?.('#task-detail video'))return;
 document.querySelectorAll('#task-detail video').forEach(video=>{if(video!==e.target)video.pause();});
},true);

document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseTaskDemonstration();});
window.addEventListener('pagehide',pauseTaskDemonstration);
