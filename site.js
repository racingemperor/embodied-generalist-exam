/* Each URL owns one page. Shared navigation and task dossiers. */
const $=(s,root=document)=>root.querySelector(s);
const $$=(s,root=document)=>[...root.querySelectorAll(s)];
const tracks={A:{name:'Execute a program',en:'CONTROL',output:'Control program',count:TASKS.filter(t=>t.track==='A').length},B:{name:'Train a policy',en:'TRAIN',output:'Code + weights',count:TASKS.filter(t=>t.track==='B').length},C:{name:'Build an artifact',en:'BUILD',output:'Scene / motion files',count:TASKS.filter(t=>t.track==='C').length},E:{name:'Interact through the robot GUI',en:'LEARN',output:'Physical execution',count:TASKS.filter(t=>t.track==='E').length},D:{name:'Collect training data',en:'COLLECT',output:'Trajectory dataset',count:TASKS.filter(t=>t.track==='D').length}};
const task=id=>TASKS.find(t=>t.id===id);
const group=id=>GROUPS.find(g=>g.id===id);
const category=id=>CATEGORIES.find(c=>c.id===id);
const arrow='<span aria-hidden="true">↗</span>';
const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const RESEARCH_REPO='https://github.com/ALEXander22568/AI4Robot';
const RESEARCH_NOTES='https://app.notion.com/p/gpt-robotllm-as-policy-benchmark-3f3238c5ee428004a459fc5962a8af85';
// These aliases refer to the original 22-task website, not the release's intermediate T numbering.
const previousTaskLinks={T01:'A01',T02:'A02',T03:'A03',T04:'A04',T05:'A05',T06:'A06',T07:'A07',T08:'A08',T09:'A09',T10:'A10',T11:'A11',T17:'D05',T19:'A12',T20:'A13',T21:'E01',T22:'E02'};
const previousCategoryLinks={T12:'embodied_learning_adaptation',T13:'world_modeling_reconstruction',T14:'world_modeling_reconstruction',T15:'world_modeling_reconstruction',T16:'robot_policy_training',T23:'data_collection_experiment_management'};
function currentTaskLink(params){
 const old=params.get('task');
 if(!window.CATALOG||!old?.startsWith('T'))return;
 if(previousTaskLinks[old])params.set('task',previousTaskLinks[old]);
 else if(previousCategoryLinks[old]){params.delete('task');params.set('category',previousCategoryLinks[old]);}
}
window.Site=(()=>{
 const pages={
  home:['index.html','Home','AI4Robot','Code meets the physical world.','LLM EMBODIMENT BENCHMARK'],
  tasks:['tasks.html','Task','Explore the task suites.',`Six task suites, ${TASKS.length} embodied tasks. Explore each suite, then open a task to inspect its demonstration, model scores and synchronized recordings.`,'THE TASK COLLECTION'],
  leaderboard:['leaderboard.html','Leaderboard','Leaderboard',`Compare eight foundation models across six task suites and ${TASKS.length} tasks. Select a model to inspect its results.`,'MODEL PERFORMANCE'],
  report:['report.html','Report','Report','The Embodied Generalist Exam research paper.','RESEARCH PAPER'],
  contribute:['contribute.html','Contribute','Contribute','Bring a new task, method or model to the Embodied Generalist Exam.','CONTRIBUTE'],
  community:['community.html','Community','Community','Connect with the Embodied Generalist Exam team and community.','COMMUNITY']
 };
 const page=document.body.dataset.page,resultPages=['tasks','leaderboard'];
 function href(id,overrides={}){
  const original=id;
  const aliases={episodes:'tasks',documents:'report',compare:'leaderboard',matrix:'leaderboard',method:'report',run:'report',about:'report'};
  id=aliases[id]||id;
  const current=new URLSearchParams(location.search),p=new URLSearchParams();
  if(['home','tasks','leaderboard'].includes(id)){
   if(current.has('data'))p.set('data',current.get('data'));
   if(resultPages.includes(id))for(const key of ['category','group','robot','track'])if(current.has(key))p.set(key,current.get(key));
  }
  for(const [key,value]of Object.entries(overrides))if(value===null||value===undefined||value==='')p.delete(key);else p.set(key,String(value));
  if(original==='episodes'){
   const taskId=p.get('episodeTask')||p.get('task')||'T06';
   p.set('task',taskId);p.delete('episodeTask');
   for(const key of ['category','group','robot','track'])p.delete(key);
  }
  if(id==='tasks')currentTaskLink(p);
  p.delete('section');
  return pages[id][0]+(p.size?'?'+p:'');
 }
 const canonical=new URL(location.href);
 if(page==='tasks'&&canonical.searchParams.get('section')==='matrix'){
  canonical.pathname=canonical.pathname.replace(/tasks\.html$/,'leaderboard.html');canonical.searchParams.delete('section');canonical.hash='';location.replace(canonical.href);
 }else if(canonical.searchParams.has('section')||canonical.searchParams.has('episodeTask')){
  if(page==='tasks'&&canonical.searchParams.get('section')==='episodes'&&!canonical.searchParams.has('task')&&!canonical.searchParams.has('episode'))canonical.searchParams.set('task',canonical.searchParams.get('episodeTask')||'T06');
  if(page==='tasks'&&/^T\d{2}$/.test(canonical.searchParams.get('episodeTask')||''))canonical.searchParams.set('task',canonical.searchParams.get('episodeTask'));
  canonical.searchParams.delete('section');canonical.searchParams.delete('episodeTask');
  if(page==='report')canonical.search='';
  history.replaceState({},'',canonical);
 }
 if(page==='tasks'&&window.CATALOG){
  const target=new URL(location.href),episode=target.searchParams.get('episode');
  if(episode?.startsWith('gpt6-')){
   const oldId='T'+episode.match(/t(\d{2})/)?.[1];
   if(/^T\d{2}$/.test(oldId))target.searchParams.set('task',oldId);
   target.searchParams.delete('episode');target.searchParams.delete('episodeModel');
  }
  currentTaskLink(target.searchParams);history.replaceState({},'',target);
 }
 function link(id,label){return `<a data-site-page="${id}" href="${esc(href(id))}" ${page===id?'aria-current="page"':''}>${label||({method:'Method',run:'Run',about:'Resources'})[id]||pages[id][1]}</a>`;}
 function refreshLinks(){$$('[data-site-page]').forEach(a=>a.href=href(a.dataset.sitePage));}
 const legacy=new URLSearchParams(location.search),old={board:'leaderboard',compare:'compare',matrix:'matrix',episodes:'episodes',run:'run',about:'about'};
 if(page==='home'&&Object.hasOwn(old,legacy.get('lab'))){const target=old[legacy.get('lab')];legacy.delete('lab');legacy.delete('variant');location.replace(href(target,Object.fromEntries(legacy))+location.hash);}
 const nav=['home','tasks','leaderboard','report','contribute'];
 $('#app').innerHTML=`<header class="site-header"><span class="brand">Embodied Generalist Exam</span><nav class="header-resource-links" aria-label="Project links"><a href="${RESEARCH_REPO}" target="_blank" rel="noopener" aria-label="Code on GitHub"><img class="header-github-icon" src="assets/icons/github.svg" width="16" height="16" alt="">Code</a><span class="dataset-link" role="link" aria-disabled="true"><img src="assets/icons/huggingface.svg" width="16" height="16" alt="">Datasets</span>${link('community')}</nav><button class="nav-toggle" aria-expanded="false" aria-controls="primary-nav">Menu <span aria-hidden="true">☰</span></button><nav id="primary-nav" aria-label="Primary navigation">${nav.map(id=>link(id)).join('')}</nav><button type="button" class="theme-toggle" aria-label="Switch to dark theme" aria-pressed="false"><svg class="theme-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"/></svg><svg class="theme-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg></button></header><main id="main" tabindex="-1">${page==='home'?'':`<div class="page-heading">${page==='tasks'?'':`<div class="page-heading-meta"><span>${pages[page][4]}</span><span>AI4ROBOT / ${page.toUpperCase()}</span></div>`}<h1>${pages[page][2]}</h1>${['tasks','leaderboard'].includes(page)?'':`<p>${pages[page][3]}</p>`}</div>`}<div id="page-content"></div></main><footer class="site-footer"><div><span class="brand">AI for Robots</span><p>Embodied Generalist Exam · Beyond robot control.</p></div><div class="footer-right"><div class="footer-links">${['tasks','leaderboard','report','contribute','community'].map(id=>link(id)).join('')}<a href="${RESEARCH_REPO}" target="_blank" rel="noopener">Research repository ↗</a></div><span>EMBODIED GENERALIST EXAM · 2026</span><p>${window.CATALOG?.taskCount||TASKS.length} tasks · ${CATEGORIES.length} suites · 8 models</p></div></footer>`;
 window.Theme.mount($('.theme-toggle'));
 window.addEventListener('popstate',refreshLinks);
 const navEl=$('#primary-nav'),toggle=$('.nav-toggle');
 const close=()=>{navEl.classList.remove('is-open');toggle.setAttribute('aria-expanded','false');};
 toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));navEl.classList.toggle('is-open',open);});
 navEl.addEventListener('click',e=>{if(e.target.closest('a'))close();});
 $('.site-header').addEventListener('keydown',e=>{if(e.key==='Escape'){close();toggle.focus();}});
 function news(id){return `<section id="${id}" class="project-news" aria-labelledby="${id}-title"><h2 id="${id}-title">News</h2><div class="project-news-list"><ul><li><time datetime="2026-12-04">Dec 4, 2026</time><p>The task collection now contains 73 independent tasks across six suites, covering 235 main evaluation instances.</p></li><li><time datetime="2026-12-03">Dec 3, 2026</time><p>Explore manipulation, learning and adaptation, world modeling, policy training, navigation, and data collection.</p></li><li><time datetime="2026-10-29">Oct 29, 2026</time><p>Each task keeps model scores, videos, inputs, outputs and code tied to its evaluation record.</p></li></ul></div></section>`;}
 return {href,refreshLinks,page,news};
})();
function showDialog(html){$('#dialog-content').innerHTML=`<button class="dialog-close" data-action="close-dialog" aria-label="Close dialog">×</button>${html}`;$('#dossier').showModal();}
function showTask(id){const t=task(id);showDialog(`<p class="eyebrow">${t.id} / TASK DOSSIER</p><h2 id="dialog-title">${t.name}</h2><p class="dialog-subtitle">${category(t.category).name} · ${t.robot} · ${tracks[t.track].output}</p><div class="dossier-grid"><div><h3>The goal</h3><p>${t.goal}</p><h3>Evidence to capture</h3><p>${t.video}</p><h3>What the viewer should verify</h3><p>${t.proof}</p></div><div class="shot-sheet"><span class="mono">SHOT LIST / ${t.id}</span>${t.beats.map((b,i)=>`<div><span>${String(i+1).padStart(2,'0')}</span><strong>${b}</strong></div>`).join('')}<p>Target edit: 12–25 seconds. Keep the full episode and all original camera streams. Label success, failure and incomplete outcomes from the actual judgment.</p></div></div><div class="task-crosslinks"><a href="${Site.href('episodes',{episodeTask:t.id})}">Episode evidence ↗</a><a href="${RESEARCH_REPO}" target="_blank" rel="noopener">Research code ↗</a></div><p class="source-path">Task specification and filming plan · Research snapshot: October 23, 2026</p>`);}
function showProtocol(){showDialog(`<p class="eyebrow">EVALUATION PROTOCOL</p><h2 id="dialog-title">Separate the agent from the judge.</h2><div class="protocol-notes"><article><h3>Two evaluation routes</h3><p>A coding agent can submit a control program. In the direct-policy route, the model repeatedly reads observations and issues a bounded action. Results from the two routes require distinct protocol labels.</p></article><article><h3>Visible inputs</h3><p>The current ARX direct-policy harness supplies RGB, measured body state and camera calibration. It withholds depth, object poses, layout metadata and judge internals. T12 explicitly supplies demonstrations as task context.</p></article><article><h3>Hidden evaluation</h3><p>The manuscript specifies three independent trials per task and model under matched initial states, tools, time limits and attempt budgets. Failures and timeouts remain in the results.</p></article><article><h3>Task scores</h3><p>Each trial receives a task-specific score out of 100. A task score averages its trial scores. Category scores average the corresponding task scores. Overall uses the reported manuscript score for the full benchmark; filtered scopes average their selected task scores. Task coverage is shown explicitly.</p></article></div><a class="text-link" href="${RESEARCH_REPO}">View the research repository ↗</a>`);}
function showResources(){showDialog(`<p class="eyebrow">RESEARCH MATERIALS</p><h2 id="dialog-title">Go to the research sources.</h2><div class="resource-list"><a href="${RESEARCH_REPO}" target="_blank" rel="noopener">Research repository <span>GitHub ↗</span></a><a href="${RESEARCH_NOTES}" target="_blank" rel="noopener">Project research notes <span>Notion ↗</span></a><a href="${Site.href('about')}">Project publications <span>Report ↗</span></a></div><p>The research repository currently requires access. Notion may require a workspace sign-in. Website source: github.com/racingemperor/embodied-generalist-exam.</p>`);}
 document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.task&&task(b.dataset.task)){if($('#dossier').open)$('#dossier').close();showTask(b.dataset.task);}const actions={protocol:showProtocol,resources:showResources,'close-dialog':()=>$('#dossier').close()};if(actions[b.dataset.action])actions[b.dataset.action]();});
$('#dossier').addEventListener('click',e=>{if(e.target===$('#dossier')){const r=$('#dossier').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('#dossier').close();}});
