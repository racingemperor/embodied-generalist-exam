/* One continuous Leaderboard: chart, task table, model details and report tools. */
window.Lab=(()=>{
 const q=(s,r=document)=>r.querySelector(s),h=esc;
 const query=new URLSearchParams(location.search);
 const source=Results.sourceFor(query.get('data'));
 let message='',flightFocus='',wheelFrame=0,wheelUntil=0,wheelAmount=0,flightScrollFrame=0,flightScrollTarget=null;
 let selectedModel=(query.get('model')||'').slice(0,160),taskCategory=query.get('taskCategory')||'all',expandedTask=(query.get('replayTask')||'');
 let tableSort=query.get('tableSort')||'overall',tableDirection=query.get('tableOrder')==='asc'?1:-1,view,galaxy;
 const scope=TaskFilters.normalize({...Object.fromEntries(query),track:'all'});
 let search=(query.get('q')||'').slice(0,160);
 if(!['overall',...TASKS.map(t=>t.id)].includes(tableSort))tableSort='overall';
 const report=()=>Results[source];
 const tasks=()=>{const term=search.trim().toLowerCase();return TASKS.filter(t=>TaskFilters.matches(t,scope)&&`${t.id} ${t.name} ${t.robot} ${t.goal} ${CATEGORIES.find(c=>c.id===t.category).name}`.toLowerCase().includes(term));};
 const dialog=q('#model-focus'),modelWindow=Motion.taskWindow(dialog,()=>{TaskReplay.unmount();galaxy?.setPaused(false);expandedTask='';const url=new URL(location.href);url.searchParams.delete('replayTask');url.searchParams.delete('detail');history.replaceState({},'',url);},{title:'#model-breakdown-title',preview:false});
 function syncURL(){
  const url=new URL(location.href);for(const key of ['section','sort','order','models','task','episodeTask','episodeModel','episode','modelQuery','group'])url.searchParams.delete(key);
  for(const [key,value]of Object.entries({...scope,q:search,data:source,model:selectedModel,taskCategory,replayTask:expandedTask,tableSort,tableOrder:tableDirection===1?'asc':'desc'}))value&&value!=='all'?url.searchParams.set(key,value):url.searchParams.delete(key);
  history.replaceState({},'',url);Site.refreshLinks();
 }
 function filters(){return TaskFilters.render({id:'leaderboard',values:scope,count:tasks().length,search,delivery:false});}
 function tools(){return `<div class="lab-source"><details class="leaderboard-data-tools"><summary>Data &amp; exports</summary><div class="lab-actions"><button class="lab-button" data-lab-action="share">Copy view link</button><button class="lab-button" data-lab-action="csv">Export CSV</button><button class="lab-button" data-lab-action="json">Download report</button><button class="lab-button" data-lab-action="template">Report template</button></div></details></div>`;}
 function board(){
  view=Leaderboard.render({report:report(),rows:Results.summarize(report(),tasks().map(t=>t.id)),tasks:tasks(),source,selectedModel,taskCategory,tableSort,tableDirection,href:Site.href});
  selectedModel=view.selectedModel;taskCategory=view.taskCategory;
  return view.html;
 }
 function draw(updateFilters=true){
  cancelFlightScroll();
  const scroll=q('.task-comparison-scroll')?.scrollLeft||0;
  q('#leaderboard-tools').innerHTML=tools();if(updateFilters)q('#lab-filters').innerHTML=filters();else q('#leaderboard-scope-count').textContent=`${tasks().length} / ${TASKS.length} tasks`;
  q('#lab-panel').innerHTML=board();q('#lab-message').textContent=message;
  const sceneModels=Leaderboard.sceneStandings(view.rankedModels,!report().results.length);
  q('#galaxy-rankings').innerHTML=Leaderboard.rankings(report().results.length?view.rankedModels:sceneModels,selectedModel);
  if(q('.task-comparison-scroll'))q('.task-comparison-scroll').scrollLeft=scroll;
  const flightModels=sceneModels.map(m=>({...m,logo:Results.logoPath(m),brand:Results.roster.find(r=>r.id===m.id)?.brand}));
  if(!galaxy?.updateModels?.(flightModels)){
   galaxy?.destroy();
   galaxy=RocketLeaderboard.mount(q('#stellar-leaderboard'),{models:flightModels,selectedModel,onSelect:(_id,target)=>openModel(target),onFocus:id=>focusFlight(id),onHover:id=>q('#galaxy-rankings').querySelectorAll('[data-board-model]').forEach(b=>b.classList.toggle('is-hovered',b.dataset.boardModel===id))});
  }else galaxy.selectModel(selectedModel);
  focusFlight(flightFocus,false);
  if(dialog.open)renderDetails();
  syncURL();
 }
 function cancelFlightScroll(){
  cancelAnimationFrame(flightScrollFrame);flightScrollFrame=0;flightScrollTarget=null;
  const wheel=q('.flight-wheel');if(wheel)wheel.style.scrollSnapType='';
 }
 function scrollFlightTo(wheel,offset,animate){
  cancelFlightScroll();
  if(Math.abs(wheel.scrollTop-offset)<=2)return;
  if(!animate||matchMedia('(prefers-reduced-motion: reduce)').matches){wheel.scrollTo({top:offset,behavior:'instant'});return;}
  const start=wheel.scrollTop,begin=performance.now();flightScrollTarget=offset;wheel.style.scrollSnapType='none';
  function frame(now){
   const t=Math.min(1,(now-begin)/460),eased=1-Math.pow(1-t,3);
   wheel.scrollTo({top:start+(offset-start)*eased,behavior:'instant'});
   if(t<1)flightScrollFrame=requestAnimationFrame(frame);
   else{flightScrollFrame=0;flightScrollTarget=null;wheel.style.scrollSnapType='';}
  }
  flightScrollFrame=requestAnimationFrame(frame);
 }
 function focusFlight(id='',animate=true,scroll=true){
  const wheel=q('.flight-wheel'),panels=[...wheel.querySelectorAll('[data-flight-panel]')];
  const index=Math.max(0,panels.findIndex(p=>p.dataset.flightPanel===id));flightFocus=panels[index]?.dataset.flightPanel||'';
  const offset=panels[index]?.offsetTop-panels[0]?.offsetTop;
  if(scroll)scrollFlightTo(wheel,offset,animate);
  galaxy?.focusModel?.(flightFocus,false);
  q('[data-flight-counter]').textContent=`${String(index+1).padStart(2,'0')} / ${panels.length}`;
  q('[data-flight-stop-name]').textContent=flightFocus?view.rankedModels.find(m=>m.id===flightFocus)?.name||'Model':'Overall';
  q('[data-flight-prev]').disabled=index===0;q('[data-flight-next]').disabled=index===panels.length-1;
  panels.forEach((p,i)=>{p.classList.toggle('is-active',i===index);p.inert=i!==index;});
 }
 function stepFlight(direction){
  const panels=[...q('.flight-wheel').querySelectorAll('[data-flight-panel]')],index=panels.findIndex(p=>p.dataset.flightPanel===flightFocus),next=Math.max(0,Math.min(panels.length-1,index+direction));
  if(next===index)return false;focusFlight(panels[next].dataset.flightPanel);return true;
 }
 function flightWheel(event){
  if(event.ctrlKey||Math.abs(event.deltaX)>Math.abs(event.deltaY)||event.target.closest('.flight-model-card'))return;
  const now=performance.now(),direction=Math.sign(event.deltaY);if(!direction)return;
  const content=event.target.closest('.flight-stop');if(content&&content.scrollHeight>content.clientHeight+2&&((direction>0&&content.scrollTop+content.clientHeight<content.scrollHeight-2)||(direction<0&&content.scrollTop>2)))return;
  const panels=[...q('.flight-wheel').querySelectorAll('[data-flight-panel]')],index=panels.findIndex(p=>p.dataset.flightPanel===flightFocus);
  if((direction<0&&index===0)||(direction>0&&index===panels.length-1)){if(now<wheelUntil)event.preventDefault();return;}
  event.preventDefault();if(now<wheelUntil)return;
  if(Math.sign(wheelAmount)!==direction)wheelAmount=0;
  wheelAmount+=event.deltaY*(event.deltaMode===1?18:event.deltaMode===2?600:1);
  if(Math.abs(wheelAmount)<32)return;
  stepFlight(direction);wheelAmount=0;wheelUntil=now+520;
 }
 function syncRankingSelection(){
  q('#galaxy-rankings').querySelectorAll('[data-board-model]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.boardModel===selectedModel)));
 }
 function renderDetails(){
  TaskReplay.unmount();q('#model-focus-content').innerHTML=view.detailHTML;
  if(expandedTask)showTaskRecording(expandedTask);
 }
 function showTaskRecording(id){
  TaskReplay.unmount();
  dialog.querySelectorAll('[data-board-task-replay]').forEach(host=>{host.innerHTML='';});
  dialog.querySelectorAll('[data-model-task-toggle]').forEach(button=>button.setAttribute('aria-expanded',String(button.dataset.modelTaskToggle===id)));
  dialog.querySelectorAll('.model-task-recording-row').forEach(row=>row.hidden=row.id!==`model-task-panel-${id}`);
  dialog.querySelectorAll('[data-model-task]').forEach(row=>row.classList.toggle('is-expanded',row.dataset.modelTask===id));
  const host=q(`[data-board-task-replay="${CSS.escape(id)}"]`,dialog),task=tasks().find(t=>t.id===id);
  expandedTask=host&&task?id:'';
  if(expandedTask){TaskReplay.mountRecording(host,task,{modelId:selectedModel,report:report(),source});q('.model-task-scroll',dialog).scrollLeft=0;}
 }
 function toggleTask(id){
  showTaskRecording(expandedTask===id?'':id);syncURL();
  q(`[data-model-task-toggle="${CSS.escape(id)}"]`,dialog)?.focus({preventScroll:true});
 }
 function openModel(target){
  const id=target.dataset.boardModel;
  expandedTask=target.dataset.focusTask||(id===selectedModel?expandedTask:'');
  if(target.dataset.focusTask)taskCategory='all';selectedModel=id;board();
  if(!view.detailHTML)return;galaxy?.selectModel(id);focusFlight(id);galaxy?.setPaused(true);syncRankingSelection();renderDetails();modelWindow.open(target);
  const url=new URL(location.href);url.searchParams.set('detail','1');history.replaceState({},'',url);syncURL();
  if(target.dataset.focusTask){const row=q(`[data-model-task="${CSS.escape(target.dataset.focusTask)}"]`,dialog);row?.scrollIntoView({block:'start',behavior:'instant'});}
 }
 function download(name,text,type='application/json'){
  const url=URL.createObjectURL(new Blob([text],{type})),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
 }
 async function share(){try{await navigator.clipboard.writeText(location.href);message='View link copied.';}catch{message='Copy the current address from your browser to share this view.';}q('#lab-message').textContent=message;}
 function render(){
  q('#page-content').innerHTML=Site.news('leaderboard-news')+'<section class="galaxy-overview" aria-labelledby="galaxy-overview-title"><h2 id="galaxy-overview-title">Overall leaderboard</h2><div class="galaxy-overview-grid"><div id="stellar-leaderboard" class="stellar-leaderboard" aria-label="Model flights from Earth to Neptune"></div><aside id="galaxy-rankings" class="galaxy-rankings" aria-labelledby="galaxy-rankings-title"></aside></div></section><section class="research page-workspace" id="research"><div id="leaderboard-tools"></div><p id="lab-message" role="status"></p><div id="lab-filters"></div><div id="lab-panel"></div></section>';
  draw();const root=q('#research');
  q('#galaxy-rankings').addEventListener('click',event=>{
   const model=event.target.closest('[data-board-model]');if(model){openModel(model);return;}
   const stop=event.target.closest('[data-flight-goto]');if(stop)focusFlight(stop.dataset.flightGoto);
   if(event.target.closest('[data-flight-prev]'))stepFlight(-1);
   if(event.target.closest('[data-flight-next]'))stepFlight(1);
  });
  q('#galaxy-rankings').addEventListener('keydown',event=>{
   if(event.target.closest('[data-board-model]'))return;
   if(event.key==='ArrowDown'||event.key==='ArrowUp'){event.preventDefault();stepFlight(event.key==='ArrowDown'?1:-1);}
   if(event.key==='Home'){event.preventDefault();focusFlight('');}
  });
  q('#galaxy-rankings').addEventListener('pointerdown',event=>{if(event.target.closest('.flight-wheel'))cancelFlightScroll();});
  q('#stellar-leaderboard').addEventListener('wheel',flightWheel,{passive:false});
  q('#galaxy-rankings').addEventListener('wheel',flightWheel,{passive:false});
  q('#galaxy-rankings').addEventListener('scroll',event=>{
   if(!event.target.matches('.flight-wheel'))return;
   if(wheelFrame)cancelAnimationFrame(wheelFrame);
   wheelFrame=requestAnimationFrame(()=>{
    wheelFrame=0;if(flightScrollTarget!==null)return;const wheel=event.target,panels=[...wheel.querySelectorAll('[data-flight-panel]')];
    const closest=panels.reduce((best,p)=>Math.abs(p.offsetTop-panels[0].offsetTop-wheel.scrollTop)<Math.abs(best.offsetTop-panels[0].offsetTop-wheel.scrollTop)?p:best,panels[0]);
    if(closest&&closest.dataset.flightPanel!==flightFocus)focusFlight(closest.dataset.flightPanel,false,false);
   });
  },true);
  root.addEventListener('click',e=>{
   const model=e.target.closest('[data-board-model]');if(model){openModel(model);return;}
   const b=e.target.closest('button');if(!b)return;
   if(b.dataset.tableSort){tableDirection=tableSort===b.dataset.tableSort?-tableDirection:-1;tableSort=b.dataset.tableSort;draw();q(`[data-table-sort="${tableSort}"]`)?.focus({preventScroll:true});return;}
   const action=b.dataset.labAction;
   if(b.hasAttribute('data-scope-reset')){search='';Object.assign(scope,TaskFilters.normalize({}));draw();q('[data-scope-reset]')?.focus({preventScroll:true});}
   if(action==='share'){syncURL();share();}
   if(action==='json')download(`ai4robot-${source}-report.json`,JSON.stringify({...report(),website_data_source:source},null,2));
   if(action==='template')download('ai4robot-report-template.json',JSON.stringify({...Results.official,models:[{id:'your-model',name:'Your model',version:'Exact version',agent:'Exact harness'}],results:[],episodes:[],overall_scores:{}},null,2));
   if(action==='csv')download(`ai4robot-${source}-results.csv`,Results.csv([['source','protocol','model','coverage','average_score_0_100','mean_simulation_s'],...Results.summarize(report(),tasks().map(t=>t.id)).map(m=>['Model results',report().protocol,m.name,m.coverage,m.score==null?null:m.score*100,m.duration])]),'text/csv;charset=utf-8');
  });
  root.addEventListener('input',e=>{if(e.target.id==='leaderboard-search'){search=e.target.value.slice(0,160);draw(false);}});
  root.addEventListener('change',e=>{
   const el=e.target;
   if(el.dataset.scopeFilter){scope[el.dataset.scopeFilter]=el.value;const key=el.dataset.scopeFilter;draw();q(`[data-scope-filter="${key}"]`)?.focus({preventScroll:true});}
  });
  if(query.get('detail')==='1'){const target=q(`[data-board-model="${CSS.escape(selectedModel)}"]`);if(target)openModel(target);}
 }
 dialog.addEventListener('change',e=>{if(e.target.id==='leaderboard-model-select')selectedModel=e.target.value;else if(e.target.id==='leaderboard-task-category')taskCategory=e.target.value;else return;const id=e.target.id;board();galaxy?.selectModel(selectedModel);focusFlight(selectedModel);syncRankingSelection();renderDetails();syncURL();q('#'+id)?.focus({preventScroll:true});});
 dialog.addEventListener('click',e=>{const row=e.target.closest('[data-model-task]');if(row){toggleTask(row.dataset.modelTask);return;}if(e.target.closest('a[href]'))modelWindow.close(true);});
 return {render};
})();
Lab.render();
