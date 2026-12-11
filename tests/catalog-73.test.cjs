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
  assert.match(t.source,/e721dcb088ed5d02796926cff73d9fc202769f7c\/ai4robot\/tasks\/[A-F]\d{2}_.+\/TASK\.md$/);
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
test('task summaries retain the task-specific goals, constraints and scoring contracts',()=>{
 const c=load(),task=id=>c.TASKS.find(t=>t.id===id),copy=t=>JSON.stringify(t);
 assert.match(task('A08').goal,/white plate/);
 assert.match(copy(task('A08')),/0\.15 m\/s/);
 assert.equal(task('A08').scoring.reduce((sum,[,points])=>sum+points,0),100);
 for(const t of c.TASKS){
  assert.match(t.sourceHash,/^[a-f0-9]{64}$/);
  assert.doesNotMatch(copy(t),/Task-defined robot|Record the task input|placeholder|coming soon|forthcoming|TBD/i);
 }
 for(const t of c.TASKS.filter(t=>t.id.startsWith('B'))){
  assert.match(t.budget,/14,400/);assert.match(t.budget,/500 physical actions/);
  assert.match(t.proof,/valid failure scores 0/);
 }
 assert.match(task('B03').goal,/three groups of three/);assert.match(task('B03').goal,/station 2/);
 assert.match(task('B06').goal,/buttons/);assert.match(task('B10').goal,/first two cards from the left/);
 for(const [id,shape] of [['C11','1440 × 1920'],['C12','1920 × 1440'],['C20','1440 × 1920']]){
  assert.ok(task(id).input.includes(shape));assert.match(task(id).proof,/35J \+ 25O \+ 20L \+ 5A/);
  assert.match(task(id).scoringNote,/at least 75/);assert.match(task(id).deliverable,/scene_spec\.json/);
 }
 assert.match(task('C21').input,/268 synchronized frames/);assert.match(task('C30').input,/159 synchronized frames/);
 assert.match(task('C30').deliverable,/left_\*/);assert.match(copy(task('C21')),/13 of 17/);
 assert.match(task('D01').input,/12 joint-position-offset/);assert.match(task('D08').input,/126 float32 observation values and 46 float32 action values/);
 assert.match(task('D10').checks[0],/5 seconds/);
 assert.match(task('E01').checks.join(' '),/first ten reports/);assert.match(task('E02').checks.join(' '),/first six reports/);
 for(const [id,limit] of [['F01',200],['F02',550],['F03',500],['F04',1400],['F05',1900]]){
  assert.equal(task(id).stepLimit,limit);assert.match(task(id).proof,/B × \(1 \+ 0\.2/);
  assert.match(task(id).checks.join(' '),/done flag alone does not mean an accepted export/);
 }
 const app=read('app.js');
 assert.match(app,/t\.scoringNote/);
 assert.doesNotMatch(app,/Evidence\.slot\('IMAGE|Evidence\.slot\('OUTPUT|Full completion awards 100 points, replacing the partial score/);
});
test('new public report stays empty even through old demo links and has a release protocol',()=>{
 const c=load();
 assert.equal(c.Results.version,'ege-2026-12-03');
 assert.match(c.Results.official.protocol,/equal-category-weight/);
 for(const query of [null,'demo','official','local'])assert.equal(c.Results.sourceFor(query),'official');
 assert.equal(c.Results.official.results.length,0);assert.equal(c.Results.official.episodes.length,0);
 assert.equal(c.Results.demo,undefined);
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
