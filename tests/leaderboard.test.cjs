const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const context={window:{}};vm.createContext(context);
for(const file of ['tasks','results','leaderboard']){
 vm.runInContext(fs.readFileSync(path.join(__dirname,`../${file}.js`),'utf8'),context);
 if(file==='tasks'){context.TASKS=context.window.TASKS;context.CATEGORIES=context.window.CATEGORIES;}
 if(file==='results')context.Results=context.window.Results;
}
const Results=context.Results;
const render=options=>context.window.Leaderboard.render({report:Results.official,rows:[],tasks:context.TASKS,source:'official',href:(page,params)=>`${page}.html?${new URLSearchParams(params)}`,...options});

test('temporary flight scores populate only the scene and do not become task results or exports',()=>{
 const report=JSON.stringify(Results.official),view=render({});
 const scene=context.window.Leaderboard.sceneStandings(view.rankedModels,true);
 assert.deepEqual(Array.from(scene,m=>Math.round(m.score*100)),[88,74,63,49,38,29,21,13]);
 assert.deepEqual(Array.from(scene,m=>m.rank),[1,2,3,4,5,6,7,8]);
 assert.equal(JSON.stringify(Results.official),report);
 assert.ok(view.rankedModels.every(m=>m.score===null&&m.rank===null));
 assert.doesNotMatch(view.html,/width:\d/);
 const measured=[{id:'real',score:.51,complete:true,rank:1},{id:'missing',score:null,rank:null}];
 assert.deepEqual(Array.from(context.window.Leaderboard.sceneStandings(measured),m=>[m.id,m.score]),[['real',.51]]);
});

test('galaxy ranks complete scores, shares ties and leaves partial or missing models unranked',()=>{
 const rows=[{id:'partial',complete:false,score:.99},{id:'b',complete:true,score:.5},{id:'missing',complete:false,score:null},{id:'a',complete:true,score:.8},{id:'tie',complete:true,score:.5},{id:'zero',complete:true,score:0}];
 const ranked=context.window.Leaderboard.rankModels(rows);
 assert.deepEqual(Array.from(ranked,m=>[m.id,m.rank]),[['a',1],['b',2],['tie',2],['zero',4],['partial',null],['missing',null]]);
 assert.equal(rows[0].id,'partial');assert.equal(rows[0].rank,undefined);
});

test('adopted galaxy replaces category curves while preserving task scores and model details',()=>{
 const tasks=[context.TASKS[0]],report={models:[{id:'a',name:'Model A',agent:'Harness',version:'v1'}],results:[{model_id:'a',task_id:'A01',trials:1,score_sum:.6}],episodes:[]};
 const view=render({report,rows:Results.summarize(report,['A01']),tasks,visualization:'galaxy'});
 assert.equal(view.rankedModels[0].rank,1);assert.equal(view.rankedModels[0].score,.6);
 assert.doesNotMatch(view.html,/model-capabilities|category-chart|data-chart-model/);
 assert.match(view.html,/task-comparison-table/);assert.match(view.html,/60.0/);
 assert.match(view.detailHTML,/data-board-task-replay="A01"/);
});

test('the eight requested model/harness pairs are selectable without becoming measured or exported results',()=>{
 const view=render({});
 for(const [model,harness]of [['GPT-6-Astra','Codex'],['Claude Opus 5.5','Claude Code'],['Gemini 4','Argon'],['Grok 4.7','Grok Build'],['DeepSeek V4.1 Flash','DSH'],['GLM-5.3-Flash','ZCode'],['Kimi K3.1 Pro','Kimi Code'],['MiniMax-M3.1-Flash','MiniMax Code']]){
  assert(view.html.includes(model));assert(view.html.includes(harness));
 }
 assert.equal((view.html.match(/class="table-model"/g)||[]).length,8);
 assert(!view.html.includes('class="model-curve"'));
 assert.deepEqual([...view.html.matchAll(/<td class="rank-column">([^<]+)/g)].map(m=>m[1]),Array(8).fill('—'));
 assert.equal((view.detailHTML.match(/data-model-task=/g)||[]).length,73);
 assert(!view.detailHTML.includes('data-model-task="T18"'));assert(view.detailHTML.includes('data-model-task="F05"'));
 assert.equal(Results.official.models.length,0);assert.equal(Results.official.results.length,0);
 assert(!view.detailHTML.includes('class="model-episode-link"'));
});

test('model selection and task filtering preserve the exact task scope and safely recover invalid selections',()=>{
 const view=render({selectedModel:'grok-4-7',taskCategory:'navigation_spatial_understanding'});
 assert.equal(view.selectedModel,'grok-4-7');assert.equal(view.taskCategory,'navigation_spatial_understanding');
 assert.deepEqual([...view.detailHTML.matchAll(/data-model-task="([A-F]\d+)"/g)].map(m=>m[1]),['E01','E02']);
 assert.equal(render({selectedModel:'missing',taskCategory:'missing'}).selectedModel,'gpt6-astra');
 assert.equal(render({selectedModel:'missing',taskCategory:'missing'}).taskCategory,'all');
 const legacy=render({modelQuery:'nonexistent'});assert.equal(legacy.selectedModel,'gpt6-astra');assert.equal((legacy.html.match(/class="table-model"/g)||[]).length,8);assert(!legacy.html.includes('model-search'));
});

test('partial results show earned scores, distinguish missing data and never receive a rank',()=>{
 const tasks=context.TASKS.filter(t=>['A01','E01'].includes(t.id));
 const report={models:[{id:'partial',name:'Partial model',agent:'Harness',version:'v1'}],results:[{model_id:'partial',task_id:'A01',trials:4,successes:0,score_sum:1,duration_sum_s:40}],episodes:[]};
 const rows=Results.summarize(report,tasks.map(t=>t.id));
 const view=render({report,rows,tasks,source:'official'});
 assert.match(view.html,/<td class="rank-column">—/);assert.equal(rows[0].complete,false);
 const measured=view.detailHTML.match(/data-model-task="A01"[\s\S]*?<\/tr>/)[0];
 const missing=view.detailHTML.match(/data-model-task="E01"[\s\S]*?<\/tr>/)[0];
 assert(measured.includes('25.0'));assert(measured.includes('<td>4</td>'));assert(measured.includes('width:25%'));
 assert(!missing.includes('25.0'));assert(missing.includes('overall-track is-pending'));assert(!missing.includes('Awaiting evidence'));
 assert.doesNotMatch(view.html+view.detailHTML,/success rate|progress \/ 100|success \/ trials/i);
});

test('model selection preserves global ranks and each task has an inline recording disclosure',()=>{
 const tasks=[context.TASKS[0]],report={models:[{id:'first',name:'First model',agent:'Harness',version:'v1'},{id:'second',name:'Second model',agent:'Harness',version:'v1'}],results:[{model_id:'first',task_id:'A01',trials:2,successes:2,score_sum:2,duration_sum_s:10},{model_id:'second',task_id:'A01',trials:2,successes:1,score_sum:1.5,duration_sum_s:20}],episodes:[{model_id:'second',task_id:'A01'}]};
 const view=render({report,rows:Results.summarize(report,['A01']),tasks,source:'official',selectedModel:'second'});
 assert.equal(view.selectedModel,'second');assert.match(view.html,/<td class="rank-column">2/);
 assert.match(view.detailHTML,/data-model-task-toggle="A01" aria-expanded="false" aria-controls="model-task-panel-A01"/);
 assert.match(view.detailHTML,/id="model-task-panel-A01" hidden/);
 assert.match(view.detailHTML,/data-board-task-replay="A01"/);
 assert.doesNotMatch(view.detailHTML,/episodes\.html/);
 assert(view.html.includes('75.0'));assert(view.detailHTML.includes('75.0'));
});

test('model dossiers and tables omit data-status notices',()=>{
 const view=render({report:Results.official,rows:[],source:'official',synthetic:true});
 assert.doesNotMatch(view.html+view.detailHTML,/Synthetic|unreviewed|forthcoming|model-search|board-search/i);
 assert.match(view.detailHTML,/model-breakdown-title/);
});


test('task sorting puts missing results last in both directions without changing Overall ranks',()=>{
 const tasks=[context.TASKS[0]],report={models:[{id:'missing',name:'Missing',agent:'H',version:'v1'},{id:'zero',name:'Zero',agent:'H',version:'v1'},{id:'full',name:'Full',agent:'H',version:'v1'}],results:[{model_id:'zero',task_id:'A01',trials:2,successes:0,score_sum:0,duration_sum_s:2},{model_id:'full',task_id:'A01',trials:2,successes:2,score_sum:2,duration_sum_s:2}],episodes:[]};
 const options={report,rows:Results.summarize(report,['A01']),tasks,source:'official',tableSort:'A01'};
 const modelOrder=direction=>[...render({...options,tableDirection:direction}).html.match(/<table class="task-comparison-table">[\s\S]*?<\/table>/)[0].matchAll(/class="table-model" data-board-model="([^"]+)"/g)].map(m=>m[1]);
 assert.deepEqual(modelOrder(-1),['full','zero','missing']);
 assert.deepEqual(modelOrder(1),['zero','full','missing']);
 const ascending=render({...options,tableDirection:1}).html;
 assert.match(ascending,/<td class="rank-column">2<\/td>[\s\S]*?data-board-model="zero"/);
 assert.match(ascending,/<td class="rank-column">1<\/td>[\s\S]*?data-board-model="full"/);
});

test('all roster rows use model logos and retain the active flight/table presentation',()=>{
 const view=render({});
 for(const m of Results.roster)assert(view.html.includes(Results.logoPath(m)));
 assert.doesNotMatch(view.html,/category-chart|data-chart-model|model-monogram|model-search/);
 assert(view.detailHTML.includes(Results.logoPath(Results.roster[0])));
});

test('side rankings preserve scope scores, ties, missing values and model identity',()=>{
 const tasks=[context.TASKS[0]],models=[
  {id:'lower',name:'Lower',version:'v1',agent:'H'},
  {id:'gpt6-astra',name:'GPT-6-Astra',version:'v1',agent:'H'},
  {id:'tie',name:'Tied model',version:'v1',agent:'H'},
  {id:'missing',name:'<Missing>',version:'v1',agent:'H'}
 ];
 const report={models,results:[{model_id:'lower',task_id:'A01',trials:1,score_sum:0},{model_id:'gpt6-astra',task_id:'A01',trials:1,score_sum:.6},{model_id:'tie',task_id:'A01',trials:1,score_sum:.6}],episodes:[]};
 const view=render({report,rows:Results.summarize(report,['A01']),tasks,selectedModel:'tie',visualization:'galaxy',tableSort:'A01',tableDirection:1});
 const list=view.rankingsHTML;
 assert.deepEqual([...list.matchAll(/data-board-model="([^"]+)"/g)].map(m=>m[1]),['gpt6-astra','tie','lower','missing']);
 assert.deepEqual([...list.matchAll(/galaxy-ranking-number" aria-hidden="true">([^<]+)/g)].map(m=>m[1]),['1','1','3','—']);
 assert.deepEqual([...list.matchAll(/galaxy-ranking-score">([^<]+)/g)].map(m=>m[1]),['60.0','60.0','0.0','—']);
 assert.match(list,/data-board-model="tie" aria-haspopup="dialog" aria-pressed="true"/);
 assert.match(list,/assets\/model-logos\/openai.svg/);
 assert.match(list,/&lt;Missing&gt;/);assert.doesNotMatch(list,/<Missing>/);
 assert.match(render({}).rankingsHTML,/grok-transparent\.png/);
 assert.doesNotMatch(render({}).rankingsHTML,/logos\/grok\.png/);
});
