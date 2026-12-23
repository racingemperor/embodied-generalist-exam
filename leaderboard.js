/* The planned roster is presentation only. Measured values come from Results. */
window.Leaderboard = (() => {
 const roster=Results.roster.map(m=>({...m,scheduled:true,score:null,duration:null,trials:0,coverage:0,complete:false}));
 const colors=['#2374cf','#d06135','#128f7d','#8757c7','#d34882','#6f8428','#b08212','#54838e'];
 const colorFor=model=>model.color||colors[(roster.some(m=>m.id===model.id)?roster.findIndex(m=>m.id===model.id):[...model.id].reduce((sum,c)=>sum+c.charCodeAt(0),0))%colors.length];
 const h=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const points=value=>value==null?'—':(value*100).toFixed(1);
 const bar=value=>`<span class="overall-track${value==null?' is-pending':''}" aria-hidden="true">${value==null?'':`<i style="width:${Math.max(0,Math.min(100,value*100))}%"></i>`}</span>`;
 const scoreCell=(value,success)=>`<span class="table-score"><strong>${points(value)}</strong>${bar(value)}${typeof success==='boolean'?`<small>${success?'Success':'Failure'}</small>`:''}</span>`;
 const identity=model=>`${Results.logo(model)}<span class="overall-identity"><strong>${h(model.name)}</strong><span>${h(model.agent)}</span></span>`;

 const flightColors=['#0080f7','#d97757','#4285f4','#8993a3','#4d6bfe','#454950','#252d3d','#f23d79'];
 // Temporary display positions only; never write these values to the evaluation report.
 function sceneStandings(models,preview=false){
  const scores=[.88,.74,.63,.49,.38,.29,.21,.13];
  const sceneModels=preview?roster.map((model,index)=>({...model,score:scores[index],complete:true,rank:index+1,sceneScoreType:'overall'})):models.filter(model=>model.rank!=null||model.availableScore!=null).map(model=>({...model,score:model.score??model.availableScore,sceneScoreType:model.complete?'overall':'observed'}));
  return sceneModels.map(model=>{const index=roster.findIndex(item=>item.id===model.id);return {...model,color:index<0?colorFor(model):flightColors[index]};});
 }

 function rankModels(models){
  let previous,rank=0;
  return [...models].sort((a,b)=>Number(b.complete)-Number(a.complete)||(b.score??-1)-(a.score??-1)).map((model,index)=>{
   if(model.complete&&model.score!=null){if(index===0||model.score!==previous)rank=index+1;previous=model.score;return {...model,rank};}
   return {...model,rank:null};
  });
 }

 function rankings(models,selectedModel){
  const logo=model=>{const src=Results.logoPath(model);return src==='assets/model-logos/grok.png'?'assets/model-logos/grok-transparent.png':src;};
  const shownScore=model=>model.score??model.availableScore??null,shownLabel=model=>model.score!=null?'Overall score':model.availableScore!=null?'Scored-task mean':'No scored tasks';
  return `<div class="galaxy-rankings-heading"><h3 id="galaxy-rankings-title">Mission standings</h3><span data-flight-counter>01 / ${models.length+1}</span></div><div class="flight-wheel" tabindex="0" role="region" aria-label="Overall and model close-ups; scroll or use up and down arrow keys"><article class="flight-stop flight-overall-card" data-flight-panel=""><div class="flight-stop-heading"><span>ALL MODELS</span><h4>Overall</h4><p>Earth to Neptune.</p></div><ol class="flight-overall-list">${models.map(model=>{const value=shownScore(model);return `<li><button type="button" data-flight-goto="${h(model.id)}" style="--model-color:${colorFor(model)}" aria-label="Focus ${h(model.name)}, ${shownLabel(model)} ${points(value)}; ${model.coverage??0} of ${model.scopeSize??0} tasks scored"><span>${model.rank??'—'}</span>${logo(model)?`<img src="${h(logo(model))}" width="22" height="22" alt="">`:''}<strong>${h(model.name)}</strong><b>${points(value)}</b><small>${value==null?'No scored tasks':model.score!=null?'Overall':`${model.coverage} / ${model.scopeSize} scored tasks`}</small><i aria-hidden="true" style="--score:${(value||0)*100}%"></i></button></li>`;}).join('')}</ol></article>${models.map(model=>{
   const site=window.FlightSites?.forModel({...model,logo:Results.logoPath(model)})||{company:model.name,description:`${model.name}, evaluated with ${model.agent}.`};
   const value=shownScore(model),scope=model.scopeSize??0;
   return `<article class="flight-stop flight-model-stop" data-flight-panel="${h(model.id)}" style="--model-color:${colorFor(model)}"><div class="flight-model-stop-top"><span class="galaxy-ranking-number" aria-hidden="true">${model.rank??'—'}</span><span>${h(site.company)}</span></div>${logo(model)?`<img class="flight-stop-logo" src="${h(logo(model))}" width="58" height="58" alt="">`:''}<h4>${h(model.name)}</h4><p class="flight-model-description">${h(site.description)}</p><div class="flight-stop-score"><strong class="galaxy-ranking-score">${points(value)}</strong><span>${shownLabel(model)} / 100</span><i aria-hidden="true" style="--score:${(value||0)*100}%"></i></div><dl><div><dt>Harness</dt><dd>${h(model.agent)}</dd></div><div><dt>Scored tasks</dt><dd>${model.coverage??0} / ${scope}</dd></div>${site.city&&site.city!=='Earth'?`<div><dt>Launch city</dt><dd>${h(site.city)}</dd></div>`:''}</dl><button type="button" class="flight-stop-results" data-board-model="${h(model.id)}" aria-haspopup="dialog" aria-pressed="${model.id===selectedModel}">View task results <span aria-hidden="true">↗</span></button></article>`;
  }).join('')}</div><div class="flight-wheel-footer"><button type="button" data-flight-prev aria-label="Previous flight stop">↑</button><span data-flight-stop-name>Overall</span><button type="button" data-flight-next aria-label="Next flight stop">↓</button></div>`;
 }

 function render({report,rows,tasks,source,selectedModel='',taskCategory='all',tableSort='overall',tableDirection=-1,href}){
  const scheduled=source==='official'&&!report.models.length;
  const allModels=(scheduled?roster:rows).map(m=>({...m,color:colorFor(m),scopeSize:tasks.length}));
  const models=allModels;
  const chosen=models.find(m=>m.id===selectedModel)||models[0];
  const categories=CATEGORIES.filter(c=>tasks.some(t=>t.category===c.id));
  if(!categories.some(c=>c.id===taskCategory))taskCategory='all';
  const taskResult=(m,id)=>report.results.find(r=>r.model_id===m.id&&r.task_id===id);
  const metric=m=>tableSort==='overall'?m.score:((r)=>Results.taskScore(r))(taskResult(m,tableSort));
  const tableModels=[...models].sort((a,b)=>{const av=metric(a),bv=metric(b);return av==null?bv==null?0:1:bv==null?-1:(av-bv)*tableDirection;});
  const rankedModels=rankModels(allModels),ranks=new Map(rankedModels.filter(m=>m.rank!=null).map(m=>[m.id,m.rank]));
  const sortHead=(id,label,title='')=>`<th scope="col"${tableSort===id?` aria-sort="${tableDirection===1?'ascending':'descending'}"`:''}><button type="button" data-table-sort="${id}"${title?` title="${h(title)}"`:''}>${h(label)}${tableSort===id?` <span aria-hidden="true">${tableDirection===1?'↑':'↓'}</span>`:''}</button></th>`;
  const reference=source==='official'?Results.reference:null;
  const referenceHTML=reference?`<tbody class="reference-results"><tr><td class="rank-column">—</td><th scope="row" class="model-column">Reference solution <small>Not ranked</small></th><td>${scoreCell(Results.summarize(reference,tasks.map(t=>t.id))[0].score)}</td>${tasks.map(t=>{const row=reference.results.find(r=>r.task_id===t.id);return `<td>${scoreCell(Results.taskScore(row),row?.success)}</td>`;}).join('')}<td>—</td></tr></tbody>`:'';
  const scoreNote=report.generated_at?`<p class="chart-help">Scores updated ${h(report.generated_at.slice(0,10))}. Missing scores remain —. Overall requires scores for all selected tasks; the six suites are weighted equally.</p>`:'';
  const html=`<section id="task-results" class="board-section" aria-labelledby="task-comparison-title"><div class="board-section-heading"><div><h2 id="task-comparison-title">Task comparison</h2>${scoreNote}</div></div><div class="task-comparison-scroll" role="region" aria-label="Model scores across ${tasks.length} tasks; horizontally scrollable" tabindex="0"><table class="task-comparison-table"><caption class="sr-only">Model scores across the selected tasks and Overall.</caption><thead><tr><th scope="col" class="rank-column">#</th><th scope="col" class="model-column">Model / Harness</th>${sortHead('overall','Overall')}${tasks.map(t=>sortHead(t.id,t.id,t.name)).join('')}<th scope="col">Details</th></tr></thead><tbody>${tableModels.map(m=>`<tr style="--model-color:${m.color}"><td class="rank-column">${ranks.has(m.id)?ranks.get(m.id):'—'}</td><th scope="row" class="model-column"><button type="button" class="table-model" data-board-model="${h(m.id)}" aria-haspopup="dialog">${identity(m)}</button></th><td class="overall-cell"><button type="button" class="score-cell-button" data-board-model="${h(m.id)}" aria-haspopup="dialog" aria-label="${h(m.name)} Overall score ${points(m.score)} out of 100. Open model results">${scoreCell(m.score)}</button></td>${tasks.map(t=>{const r=taskResult(m,t.id),value=Results.taskScore(r);return `<td><button type="button" class="score-cell-button" data-board-model="${h(m.id)}" data-focus-task="${t.id}" aria-haspopup="dialog" aria-label="${h(m.name)} · ${t.id} ${h(t.name)} · Score ${points(value)} out of 100. Open task results">${scoreCell(value,r?.success)}</button></td>`;}).join('')}<td><button type="button" data-board-model="${h(m.id)}" aria-label="Open ${h(m.name)} results" aria-haspopup="dialog">↗</button></td></tr>`).join('')||`<tr><td colspan="${tasks.length+4}">No matching models.</td></tr>`}</tbody>${referenceHTML}</table></div><details class="task-column-key"><summary>Task column key · ${tasks.length} tasks</summary><div>${tasks.map(t=>`<a href="${h(href('tasks',{task:t.id}))}"><strong>${t.id}</strong><span>${h(t.name)}</span></a>`).join('')}</div></details></section>`;
  return {html,rankedModels,rankingsHTML:rankings(rankedModels,chosen?.id),selectedModel:chosen?.id||'',taskCategory,detailHTML:chosen?breakdown(chosen,models,report,tasks,categories,taskCategory,href):''};
 }

 function breakdown(model,models,report,tasks,categories,taskCategory,href){
  const forCategory=c=>tasks.filter(t=>t.category===c.id);
  const categoryStats=categories.map(c=>{
   const ids=forCategory(c).map(t=>t.id),summary=Results.summarize(report,ids).find(m=>m.id===model.id);
   return `<article><h4>${h(c.name)}</h4><strong>${points(summary?.score)}</strong><span>${summary?.coverage||0} / ${ids.length} tasks scored</span></article>`;
  }).join('');
  const taskGroups=categories.filter(c=>taskCategory==='all'||c.id===taskCategory).map(c=>`<tbody><tr class="model-task-group"><th colspan="5" scope="rowgroup">${h(c.name)}<span>${forCategory(c).length} task${forCategory(c).length===1?'':'s'}</span></th></tr>${forCategory(c).map(t=>{
   const result=report.results.find(r=>r.model_id===model.id&&r.task_id===t.id);
   const score=Results.taskScore(result);
   const episodes=report.episodes.filter(e=>e.model_id===model.id&&e.task_id===t.id);
   const recordingCount=episodes.length+(window.TaskMedia?.forModel(t.id,model.id).length||0);
   return `<tr data-model-task="${t.id}"><th scope="row"><button type="button" class="model-task-name" id="model-task-toggle-${t.id}" data-model-task-toggle="${t.id}" aria-expanded="false" aria-controls="model-task-panel-${t.id}"><span>${t.id}</span><strong>${h(t.name)}</strong><svg class="model-task-chevron" viewBox="0 0 20 20" aria-hidden="true"><path d="m5 7 5 5 5-5"/></svg></button><small>${h(t.robot)}</small></th><td><div class="task-score-bar">${scoreCell(score,result?.success)}</div></td><td>${result?.trials??'—'}</td><td>${result?.duration_sum_s!=null?`${(result.duration_sum_s/result.trials).toFixed(1)} s`:'—'}</td><td><span class="model-recording-count">${recordingCount?`${recordingCount} recording${recordingCount===1?'':'s'}`:'—'}</span></td></tr><tr class="model-task-recording-row" id="model-task-panel-${t.id}" hidden><td colspan="5"><section class="task-integrated-replay model-task-recording" data-board-task-replay="${t.id}" role="region" aria-labelledby="model-task-toggle-${t.id}"></section></td></tr>`;
  }).join('')}</tbody>`).join('');
  return `<section id="model-breakdown" class="model-breakdown" style="--model-color:${model.color}" aria-labelledby="model-breakdown-title">
   <div class="model-breakdown-heading"><div><p class="model-detail-kicker">MODEL PERFORMANCE</p><h2 id="model-breakdown-title" tabindex="-1">${Results.logo(model)}${h(model.name)}</h2><p>${h(model.agent)}</p></div><label>Selected model<select id="leaderboard-model-select">${models.map(m=>`<option value="${h(m.id)}"${m.id===model.id?' selected':''}>${h(m.name)}</option>`).join('')}</select></label></div>

   <div class="model-summary"><div><span>Overall score</span><strong>${points(model.score)}</strong></div><div><span>Scored tasks</span><strong>${model.coverage}<small> / ${tasks.length}</small></strong></div><div><span>Valid trials</span><strong>${model.scheduled?'—':model.trials||'—'}</strong></div></div>
   <div class="model-category-heading"><h3>Across task categories</h3><span>${categories.length} task suites in this scope</span></div><div class="model-category-grid">${categoryStats}</div>
   <div class="model-tasks-heading"><div><h3>Task by task</h3></div><label>Task category<select id="leaderboard-task-category"><option value="all">All categories</option>${categories.map(c=>`<option value="${c.id}"${taskCategory===c.id?' selected':''}>${h(c.name)}</option>`).join('')}</select></label></div>
   <div class="table-scroll model-task-scroll" role="region" aria-label="${h(model.name)} task performance; horizontally scrollable" tabindex="0"><table class="results-table model-task-table"><caption class="sr-only">${h(model.name)} task performance and recordings</caption><thead><tr><th scope="col">Task / Embodiment</th><th scope="col">Average score</th><th scope="col">Trials</th><th scope="col">Mean sim. time</th><th scope="col">Evidence</th></tr></thead>${taskGroups||'<tbody><tr><td colspan="5">No tasks match the selected scope.</td></tr></tbody>'}</table></div>
  </section>`;
 }
 return {render,rankModels,sceneStandings,rankings,roster:Object.freeze(roster.map(Object.freeze)),colorFor};
})();
