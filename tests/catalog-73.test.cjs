const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=file=>fs.readFileSync(path.join(__dirname,'..',file),'utf8');
function load(){
 const c={window:{},Site:{href:(page,p={})=>`${page}.html?${new URLSearchParams(p)}`}};
 vm.createContext(c);
 for(const [file,exports] of [['tasks',['TASKS','CATEGORIES','GROUPS','CATALOG']],['task-filters',['TaskFilters']],['results',['Results']],['leaderboard',['Leaderboard']],['home-overview',['HomeOverview']]]){
  vm.runInContext(read(file+'.js'),c);
  for(const name of exports)c[name]=c.window[name];
 }
 return c;
}
test('release catalog has all 73 tasks once in the six published ranges',()=>{
 const c=load(),suites=c.TaskFilters.suites(c.TASKS);
 assert.deepEqual(Array.from(suites,s=>[s.prefix,s.range,s.tasks.length]),[
  ['A','A01–A16',16],['B','B01–B10',10],['C','C01–C30',30],
  ['D','D01–D10',10],['E','E01–E02',2],['F','F01–F05',5]
 ]);
 assert.equal(new Set(c.TASKS.map(t=>t.id)).size,73);
 assert.equal(c.TASKS.reduce((n,t)=>n+t.layouts,0),235);
 assert.equal(c.TASKS.reduce((n,t)=>n+t.controls,0),31);
 for(const t of c.TASKS){
  assert.match(t.source,/d5e0c5c31ace568758e12b27f4d568b3cc6a972f\/ai4robot\/tasks\/[A-F]\d{2}_.+\/TASK\.md$/);
  for(const key of ['goal','input','proof'])assert.ok(t[key].length>10,`${t.id} ${key}`);
  assert.equal(t.beats.length,3);assert.ok(t.checks.length>=3);
 }
 assert.match(c.TASKS.find(t=>t.id==='A10').goal,/can.*doorway/);
 assert.match(c.TASKS.find(t=>t.id==='C30').goal,/left-hand/);
});
test('new suite, robot and deliverable filters intersect and GUI learning stays distinct',()=>{
 const c=load(),ids=v=>Array.from(c.TASKS.filter(t=>c.TaskFilters.matches(t,c.TaskFilters.normalize(v))),t=>t.id);
 assert.deepEqual(ids({category:'embodied_learning_adaptation',track:'E'}),['B01','B02','B03','B04','B05','B06','B07','B08','B09','B10']);
 assert.deepEqual(ids({category:'navigation_spatial_understanding',robot:'Unitree Go2'}),['E01']);
 assert.deepEqual(ids({category:'robot_policy_training',track:'A'}),[]);
 assert.deepEqual(ids({track:'D'}),['F01','F02','F03','F04','F05']);
 assert.equal(c.TaskFilters.suites([]).length,0);
});
test('new public report stays empty even through old demo links and has a release protocol',()=>{
 const c=load();
 assert.equal(c.Results.version,'ege-2026-12-03');
 assert.match(c.Results.official.protocol,/equal-category-weight/);
 for(const query of [null,'demo','official','local'])assert.equal(c.Results.sourceFor(query),'official');
 assert.equal(c.Results.official.results.length,0);assert.equal(c.Results.official.episodes.length,0);
 assert.equal(c.Results.demo.results.length,0);assert.equal(c.Results.demo.episodes.length,0);
 const home=c.HomeOverview.board(c.Results.official);
 assert.equal((home.match(/home-rank-number">—/g)||[]).length,8);
 assert.equal((home.match(/data-overall-model=/g)||[]).length,8);
 assert.match(home,/73 tasks/);assert.doesNotMatch(home,/width:\d/);
 const view=c.Leaderboard.render({report:c.Results.official,rows:[],tasks:c.TASKS,source:'official',visualization:'galaxy',href:c.Site.href});
 assert.equal(view.rankedModels.length,8);assert.ok(view.rankedModels.every(m=>m.score===null&&m.rank===null));
 assert.equal((view.html.match(/data-table-sort="[A-F]\d{2}"/g)||[]).length,73);
 assert.equal((view.detailHTML.match(/data-model-task=/g)||[]).length,73);
 assert.doesNotMatch(view.html+view.detailHTML,/data-model-task="T|Synthetic|forthcoming|unreviewed/i);
});
const model={id:'measured',name:'Measured',agent:'Harness',version:'v1'};
test('Overall weights suites equally, independently of their task counts and trial counts',()=>{
 const c=load();
 const report={models:[model],results:c.TASKS.map(t=>({model_id:model.id,task_id:t.id,trials:t.id==='A01'?100:1,score_sum:t.id.startsWith('A')?(t.id==='A01'?100:1):0})),episodes:[],overall_scores:{measured:1}};
 const s=c.Results.summarize(report,c.TASKS.map(t=>t.id))[0];
 assert.ok(Math.abs(s.score-1/6)<1e-12);assert.equal(s.complete,true);assert.equal(s.coverage,73);
 assert.equal(c.Results.summarize(report,c.TASKS.filter(t=>t.id.startsWith('A')).map(t=>t.id))[0].score,1);
});
test('incomplete scopes have no Overall or rank while measured zero and task scores remain visible',()=>{
 const c=load();
 const report={models:[model],results:[{model_id:model.id,task_id:'A01',trials:10,score_sum:6},{model_id:model.id,task_id:'E01',trials:1,score_sum:0}],episodes:[]};
 const row=c.Results.summarize(report,c.TASKS.map(t=>t.id))[0];
 assert.equal(row.score,null);assert.equal(row.complete,false);assert.equal(row.coverage,2);
 assert.equal(c.Results.summarize(report,['A01'])[0].score,.6);
 assert.equal(c.Results.summarize(report,['E01'])[0].score,0);
 const v=c.Leaderboard.render({report,rows:[row],tasks:c.TASKS,source:'official',visualization:'galaxy',href:c.Site.href});
 assert.equal(v.rankedModels[0].rank,null);assert.match(v.html,/width:60%/);assert.match(v.html,/width:0%/);
 assert.equal(c.Results.summarize(report,[])[0].score,null);
});
test('old task reports cannot be validated against the new catalog and public pages do not load them',()=>{
 const c=load();
 const raw={schema_version:1,benchmark_version:'old',protocol:'old',environment:'simulation',models:[model],results:[{model_id:model.id,task_id:'T01',trials:1,score_sum:.6}],episodes:[]};
 assert.throws(()=>c.Results.validate(raw),/unknown model or task/);
 for(const page of ['index','tasks','leaderboard','report','community','contribute']){
  const html=read(page+'.html');
  assert.match(html,/src="tasks\.js/);
  assert.doesNotMatch(html,/src="(?:legacy-tasks|gpt6-results|manuscript-results|catalog-context)\.js/);
 }
});
