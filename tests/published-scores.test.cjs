const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {load}=require('./helpers.cjs');

const context=load(['score-data','results','leaderboard','task-media']);
const {Results,Leaderboard,TASKS,TaskMedia}=context;
const result=(model,task)=>Results.official.results.find(r=>r.model_id===model&&r.task_id===task);

test('the supplied task scores retain numeric zero, unknown scores and independent success flags',()=>{
 assert.equal(Results.official.models.length,8);
 assert.equal(Results.official.results.length,438);
 assert.equal(Results.reference.results.length,73);
 assert.equal(Results.official.generated_at,'2026-12-25');
 assert.equal(Results.taskScore(result('opus5-5','F01')),.948501);
 assert.equal(result('opus5-5','F01').success,true);
 assert.equal(Results.taskScore(result('opus5-5','F03')),.333333);
 assert.equal(result('opus5-5','F03').success,false);
 assert.equal(Results.taskScore(result('gpt6-astra','A05')),.3123);
 assert.equal(Results.taskScore(result('gpt6-astra','F01')),.975688);
 assert.equal(result('gpt6-astra','F01').success,true);
 assert.ok(Math.abs(Results.taskScore(result('gpt6-astra','C24'))-.99706)<1e-12);
 assert.equal(result('gpt6-astra','C24').success,false);
 assert.equal(Results.taskScore(result('gpt6-astra','B02')),0);
 assert.equal(Results.taskScore(result('gpt6-astra','B03')),null);
 assert.equal(result('gpt6-astra','B03').success,false);
 assert.equal(Results.taskScore(result('opus5-5','A11')),.2306);
 assert.ok(Results.official.results.every(r=>r.trials===undefined&&r.duration_sum_s===undefined));
 assert.equal(Results.official.episodes.length,0);
});

test('null scores do not complete coverage or create ranks, while complete suites have exact averages',()=>{
 const rows=Results.summarize(Results.official,TASKS.map(t=>t.id));
 assert.deepEqual(Array.from(rows,r=>[r.id,r.coverage]),[
  ['gpt6-astra',71],['opus5-5',71],['gemini-4',0],['grok-4-7',0],
  ['deepseek-v4-1-flash',71],['glm-5-3-flash',71],['kimi-k3-1-pro',71],['minimax-m3-1-flash',71]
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
 assert.match(view.html,/Scores updated 2026-12-25/);
 assert.match(view.detailHTML,/data-model-task="A05"[\s\S]*?31\.2/);
 assert.doesNotMatch(view.detailHTML,/undefined|NaN/);
 const unknown=view.detailHTML.match(/data-model-task="B03"[\s\S]*?<\/tr>/)[0];
 assert.match(unknown,/overall-track is-pending/);
 assert.match(unknown,/<td>—<\/td>/);
 assert.match(view.html,/Success/);assert.match(view.html,/Failure/);
});

test('rocket flights use measured partial task means without granting an Overall rank or inventing zero scores',()=>{
 const rows=Results.summarize(Results.official,TASKS.map(t=>t.id));
 const view=Leaderboard.render({report:Results.official,rows,tasks:TASKS,source:'official',href:()=>''});
 const rockets=Leaderboard.sceneStandings(view.rankedModels);
 assert.equal(rockets.length,6,'only models with measured task scores should have positioned rockets');
 assert.ok(rockets.every(m=>m.score!=null&&m.rank==null&&m.coverage>0));
 assert.ok(view.rankedModels.filter(m=>!m.coverage).every(m=>m.score==null));
 assert.match(Leaderboard.rankings(view.rankedModels,'').toLowerCase(),/scored tasks/);
});

test('task demonstrations select the highest score across reference and models without substituting lower scores',()=>{
 const best=id=>TaskMedia.bestDemonstration(id);
 assert.equal(best('A02').clips[0].id,'reference/A02/video_head_hd.mp4','a reference clip wins a tie when available');
 assert.equal(best('C03').clips[0].id,'claude-opus-5.5/C03/video.mp4');
 assert.equal(best('B05').clips[0].id,'gpt-6.2-astra/B05/observations.mp4');
 assert.equal(best('B05').model.id,'gpt6-astra','exclude the unscored reference despite its footage');
 assert.equal(best('F04').score,0,'a measured zero can be the best score');
 assert.equal(best('F04').clips[0].id,'gpt-6.2-astra/F04/attempt-01-finished.mp4');
 assert.equal(best('B08').clips[0].id,'reference/B08/engineering.mp4');
 assert.equal(best('D10').clips[0].id,'glm-5.4/D10/replay-0.mp4');
 assert.equal(best('F03').clips[0].id,'gpt-6.2-astra/F03/attempt-05-finished.mp4');
 assert.equal(best('F05').clips[0].id,'gpt-6.2-astra/F05/attempt-04-finished.mp4');
 for(const {id} of TASKS){
  const scores=[...Results.official.results,...Results.reference.results].filter(row=>row.task_id===id&&row.score!==null);
  if(!scores.length){assert.equal(best(id),null);continue;}
  const choice=best(id),highest=Math.max(...scores.map(row=>row.score));
  assert.ok(scores.some(row=>row.model_id===choice.model.id&&row.score===highest),id);
  assert.ok(choice.clips.length&&choice.clips.every(clip=>clip.task_id===id&&clip.model_id===choice.model.id),id);
 }
 for(const task of ['B03','B06'])assert.equal(best(task),null);
});

test('the three live score views load the supplied snapshot before Results',()=>{
 for(const name of ['index','tasks','leaderboard']){
  const html=fs.readFileSync(path.join(__dirname,`../${name}.html`),'utf8');
  assert.ok(html.indexOf('score-data.js?')<html.indexOf('results.js?'));
 }
});
