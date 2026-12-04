const {test}=require('node:test');
const assert=require('node:assert/strict');
const {load}=require('./helpers.cjs');
const c=load(['task-filters']);
test('invalid and retired filter values recover to the complete selection',()=>{
 assert.deepEqual(JSON.parse(JSON.stringify(c.TaskFilters.normalize({category:'old',robot:'unknown',track:'training',group:'dexterity'}))),{category:'all',robot:'all',track:'all'});
});
test('filtered suites omit empty groups and retain original totals and task order',()=>{
 const tasks=c.TASKS.filter(t=>t.robot==='Unitree Go2');
 assert.deepEqual(Array.from(c.TaskFilters.suites(tasks),s=>[s.prefix,s.count,Array.from(s.tasks,t=>t.id)]),[
  ['D',10,['D01','D02','D03','D04']],['E',2,['E01']]
 ]);
});
