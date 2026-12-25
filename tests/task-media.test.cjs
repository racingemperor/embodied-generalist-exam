const {test}=require('node:test');
const assert=require('node:assert/strict');
const {load}=require('./helpers.cjs');

test('all published footage maps to real task IDs and roster models at a fixed HF revision',()=>{
 const {TaskMedia,Results,TASKS}=load(['task-media','results']);
 assert.equal(TaskMedia.videoCount,1552);assert.equal(TaskMedia.taskIds.length,73);
 const paths=[],logs=[],timelines=[];
 for(const task of TASKS)for(const model of [...Results.roster,{id:'reference'}]){
  const clips=TaskMedia.forModel(task.id,model.id);
  for(const clip of clips){
   assert.equal(clip.task_id,task.id);assert.equal(clip.model_id,model.id);
   assert.ok(clip.src.includes(`/resolve/${TaskMedia.revision}/${clip.id}`));paths.push(clip.id);
  }
  for(const log of TaskMedia.logsFor(task.id,model.id)){
   assert.ok(clips.length>0);assert.equal(log.src.slice(0,log.src.lastIndexOf('/')),clips[0].src.slice(0,clips[0].src.lastIndexOf('/')));
   logs.push(log.src);if(log.name==='timeline.jsonl')timelines.push(log.src);
  }
 }
 assert.equal(paths.length,1552);assert.equal(new Set(paths).size,1552);
 assert.ok(paths.every(p=>!p.endsWith('/demonstration.mp4')),'exclude the B-suite human input demonstrations');
 assert.equal(logs.length,573);assert.equal(new Set(logs).size,573);
 assert.equal(timelines.length,119);
 assert.equal(Results.official.episodes.length,0);assert.equal(Results.official.results.length,0);
 assert.equal(Results.roster.find(m=>m.id==='gpt6-astra').name,'GPT-6.2-Astra');
 assert.equal(Results.roster.find(m=>m.id==='glm-5-3-flash').name,'GLM-5.4');
 assert.equal(Results.roster.find(m=>m.id==='minimax-m3-1-flash').name,'MiniMax M4');
});

test('demonstrations prioritize reference and after-training replays across all suites',()=>{
 const {TaskMedia}=load(['task-media']);
 assert.ok(TaskMedia.demonstrations('A01')[0].id.startsWith('reference/A01/'));
 assert.equal(TaskMedia.demonstrations('A01')[0].label,'Overview');
 assert.equal(TaskMedia.demonstrations('D05')[0].id,'reference/D05/replay-0.mp4');
 assert.equal(TaskMedia.demonstrations('D06')[0].label,'After training · Replay 1');
 const clips=TaskMedia.forModel('D06','gpt6-astra');
 assert.equal(clips.length,16);assert.equal(clips.filter(c=>c.label.startsWith('Before training')).length,8);
 assert.equal(TaskMedia.demonstrations('B01')[0].id,'reference/B01/engineering.mp4');
 assert.equal(TaskMedia.demonstrations('B02')[0].id,'reference/B02/engineering.mp4');
 assert.equal(TaskMedia.demonstrations('B07')[0].id,'reference/B07/engineering.mp4');
 assert.equal(TaskMedia.forModel('B02','gpt6-astra')[0].sceneOnly,true);
 assert.equal(TaskMedia.forModel('B02','reference')[0].sceneOnly,false);
 assert.ok(TaskMedia.forModel('B03','opus5-5')[0].sceneOffset>TaskMedia.forModel('B09','opus5-5')[0].sceneOffset);
 assert.ok(TaskMedia.forModel('B09','opus5-5')[0].sceneOffset>TaskMedia.forModel('B02','opus5-5')[0].sceneOffset);
 assert.equal(TaskMedia.demonstrations('D01')[0].id,'reference/D01/forward_standard_hd.mp4');
 assert.match(TaskMedia.demonstrations('F01')[0].id,/attempt-01-finished\.mp4$/);
 assert.equal(TaskMedia.forModel('C01','opus5-5')[0].id,'claude-opus-5.5/C01/video.mp4');
 assert.equal(TaskMedia.logsFor('C01','opus5-5')[0].name,'agent_trajectory.json');
 assert.equal(TaskMedia.forModel('A14','kimi-k3-1-pro').length,0);
});

test('timeline conversion places actual calls and responses on the video clock',async()=>{
 const context=load(['task-media']);
 const rows=[{kind:'header',video_seconds:8,first_frame_sim_s:2},
  {kind:'episode_start',video_s:0,instruction:'Inspect the scene.'},
  {kind:'command',video_start_s:1.2,video_end_s:4.3,wall_time:'2026-12-13T12:00:00Z',tool:'move',arguments:{x:2},result_text:'Motion complete'},
  {kind:'observation',video_s:2.1},{kind:'observation',video_s:10}];
 context.fetch=async()=>({ok:true,text:async()=>rows.map(row=>JSON.stringify(row)).join('\n')});
 const {duration,events}=await context.TaskMedia.loadTimeline({src:'test://timeline'});
 assert.equal(duration,8);assert.deepEqual(Array.from(events,e=>e.time_s),[0,1.2,2.1,4.3]);
 assert.equal(events[0].input,'Inspect the scene.');
 assert.deepEqual(JSON.parse(events[1].code.content),{tool:'move',arguments:{x:2}});
 assert.match(events[1].output,/move/);assert.equal(events[3].input,'Motion complete');
});
