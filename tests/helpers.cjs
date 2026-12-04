const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');

function load(files){
 const context={window:{}};vm.createContext(context);
 for(const file of ['tasks',...files]){
  vm.runInContext(fs.readFileSync(path.join(__dirname,`../${file}.js`),'utf8'),context);
  Object.assign(context,context.window);
 }
 return context;
}

// Small test-only records exercise validation without shipping invented website scores.
function sampleReport(context){
 const models=context.Results.roster.map(({id,name,agent,version})=>({id,name,agent,version}));
 return {schema_version:1,benchmark_version:context.CATALOG.version,protocol:'test',environment:'simulation',models,
  results:models.flatMap(m=>context.TASKS.map(t=>({model_id:m.id,task_id:t.id,trials:20,successes:10,score_sum:12,duration_sum_s:200}))),
  episodes:[{id:'recording-a',model_id:models[0].id,task_id:'A01',status:'success',duration_s:30,seed:0,layout:0,
   events:[{time_s:0,type:'Input',text:'Task instruction',input:'Inspect the scene.'},{time_s:10,type:'Output',text:'Model response',output:'Move the arm.'},{time_s:20,type:'Feedback',text:'Action feedback'},{time_s:30,type:'Judgment',text:'Final judgment'}]}]};
}
module.exports={load,sampleReport};
