const {test}=require('node:test');
const assert=require('node:assert/strict');
const {load}=require('./helpers.cjs');

test('all published footage maps to real task IDs and roster models at a fixed HF revision',()=>{
 const {TaskMedia,Results,TASKS}=load(['task-media','results']);
 assert.equal(TaskMedia.videoCount,877);assert.equal(TaskMedia.taskIds.length,54);
 const paths=[];
 for(const task of TASKS)for(const model of [...Results.roster,{id:'reference'}])for(const clip of TaskMedia.forModel(task.id,model.id)){
  assert.equal(clip.task_id,task.id);assert.equal(clip.model_id,model.id);
  assert.ok(clip.src.includes(`/resolve/${TaskMedia.revision}/${clip.id}`));paths.push(clip.id);
 }
 assert.equal(paths.length,877);assert.equal(new Set(paths).size,877);
 assert.equal(Results.official.episodes.length,0);assert.equal(Results.official.results.length,0);
 assert.equal(Results.roster.find(m=>m.id==='gpt6-astra').name,'GPT-6.2-Astra');
 assert.equal(Results.roster.find(m=>m.id==='glm-5-3-flash').name,'GLM-5.4');
 assert.equal(Results.roster.find(m=>m.id==='minimax-m3-1-flash').name,'MiniMax M4');
});

test('demonstrations prioritize reference and after-training replays with accurate missing coverage',()=>{
 const {TaskMedia}=load(['task-media']);
 assert.ok(TaskMedia.demonstrations('A01')[0].id.startsWith('reference/A01/'));
 assert.equal(TaskMedia.demonstrations('A01')[0].label,'Overview');
 assert.ok(TaskMedia.demonstrations('D05')[0].id.startsWith('gpt-6.2-astra/D05/replay-0.mp4'));
 assert.equal(TaskMedia.demonstrations('D06')[0].label,'After training · Replay 1');
 const clips=TaskMedia.forModel('D06','gpt6-astra');
 assert.equal(clips.length,16);assert.equal(clips.filter(c=>c.label.startsWith('Before training')).length,8);
 for(const id of ['B01','F01','D01'])assert.equal(TaskMedia.demonstrations(id).length,0);
 assert.equal(TaskMedia.forModel('A14','kimi-k3-1-pro').length,0);
});
