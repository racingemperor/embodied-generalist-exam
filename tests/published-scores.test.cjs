const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {load}=require('./helpers.cjs');

const context=load(['score-data','results','leaderboard']);
const {Results,Leaderboard,TASKS}=context;
const result=(model,task)=>Results.official.results.find(r=>r.model_id===model&&r.task_id===task);

test('the supplied task scores retain numeric zero, unknown scores and independent success flags',()=>{
 assert.equal(Results.official.models.length,8);
 assert.equal(Results.official.results.length,403);
 assert.equal(Results.reference.results.length,58);
 assert.equal(Results.official.generated_at,'2026-12-18T08:09Z');
 assert.equal(Results.taskScore(result('gpt6-astra','A05')),.3123);
 assert.equal(Results.taskScore(result('gpt6-astra','F01')),.975688);
 assert.equal(result('gpt6-astra','F01').success,true);
 assert.ok(Math.abs(Results.taskScore(result('gpt6-astra','C24'))-.99706)<1e-12);
 assert.equal(result('gpt6-astra','C24').success,false);
 assert.equal(Results.taskScore(result('gpt6-astra','B02')),0);
 assert.equal(Results.taskScore(result('gpt6-astra','B03')),null);
 assert.equal(result('opus5-5','A11'),undefined);
 assert.ok(Results.official.results.every(r=>r.trials===undefined&&r.duration_sum_s===undefined));
 assert.equal(Results.official.episodes.length,0);
});

test('null scores do not complete coverage or create ranks, while complete suites have exact averages',()=>{
 const rows=Results.summarize(Results.official,TASKS.map(t=>t.id));
 assert.deepEqual(Array.from(rows,r=>[r.id,r.coverage]),[
  ['gpt6-astra',71],['opus5-5',49],['gemini-4',0],['grok-4-7',0],
  ['deepseek-v4-1-flash',71],['glm-5-3-flash',61],['kimi-k3-1-pro',71],['minimax-m3-1-flash',71]
 ]);
 assert.ok(rows.every(r=>r.score===null&&!r.complete));
 assert.ok(rows.filter(r=>r.coverage).every(r=>r.trials===null&&r.duration===null));
 assert.ok(Leaderboard.rankModels(rows).every(r=>r.rank===null));
 const a=Results.summarize(Results.official,TASKS.filter(t=>t.id.startsWith('A')).map(t=>t.id))[0];
 assert.ok(Math.abs(a.score-.41839375)<1e-12);
 assert.equal(a.complete,true);
 assert.equal(Results.summarize(Results.official,['B02','B03'])[0].score,null);
});

test('score-only reports validate their range, preserve null and reject fabricated episode links or counts',()=>{
 const report=JSON.parse(JSON.stringify(context.PUBLISHED_RESULTS));
 assert.throws(()=>Results.validate({...report,overall_scores:{'gpt6-astra':.9}}),/complete task coverage/);
 for(const value of [-.1,1.01,NaN,'0.5']){
  const bad=structuredClone(report);bad.results[0].score=value;
  assert.throws(()=>Results.validate(bad),/score/);
 }
 for(const [field,value] of [['trials',1],['score_sum',.5],['success','yes']]){
  const bad=structuredClone(report);bad.results[0][field]=value;
  assert.throws(()=>Results.validate(bad));
 }
 report.episodes=[{id:'unmatched',model_id:'gpt6-astra',task_id:'A01',status:'failure',duration_s:1,seed:0,layout:0,events:[{time_s:0,type:'Input',text:'unmatched'}]}];
 assert.throws(()=>Results.validate(report),/same evaluation/);
});

test('live comparisons show scores and reference values without creating reference model ranks or unknown trials',()=>{
 const rows=Results.summarize(Results.official,TASKS.map(t=>t.id));
 const view=Leaderboard.render({report:Results.official,rows,tasks:TASKS,source:'official',selectedModel:'gpt6-astra',href:()=>''});
 assert.equal(view.rankedModels.length,8);
 assert.ok(!view.rankedModels.some(m=>m.id==='reference'));
 assert.match(view.html,/reference-results/);
 assert.match(view.html,/Reference solution <small>Not ranked/);
 assert.match(view.html,/Scores updated 2026-12-18/);
 assert.match(view.detailHTML,/data-model-task="A05"[\s\S]*?31\.2/);
 assert.doesNotMatch(view.detailHTML,/undefined|NaN/);
 const unknown=view.detailHTML.match(/data-model-task="B03"[\s\S]*?<\/tr>/)[0];
 assert.match(unknown,/overall-track is-pending/);
 assert.match(unknown,/<td>—<\/td>/);
 assert.match(view.html,/Success/);assert.match(view.html,/Failure/);
});

test('the three live score views load the supplied snapshot before Results',()=>{
 for(const name of ['index','tasks','leaderboard']){
  const html=fs.readFileSync(path.join(__dirname,`../${name}.html`),'utf8');
  assert.ok(html.indexOf('score-data.js?')<html.indexOf('results.js?'));
 }
});
