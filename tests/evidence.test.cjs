const {test}=require('node:test');
const assert=require('node:assert/strict');
const {load}=require('./helpers.cjs');
const E=load(['evidence']).Evidence;

test('steps sharing a simulation timestamp can be inspected separately without showing later messages',()=>{
 const episode={events:[{time_s:0,input:'instruction'},{time_s:0,output:'first response'},{time_s:0,output:'second response',code:{content:'later code'}}]};
 assert.equal(E.atTime(episode,0,0).output,undefined);
 assert.equal(E.atTime(episode,0,1).output.output,'first response');
 assert.equal(E.atTime(episode,0,1).code,undefined);
 assert.equal(E.atTime(episode,0).output.output,'second response');
});

test('timeline channels preserve every input/output at its recorded time and exclude judging',()=>{
 const channels=E.timeline({events:[{time_s:0,input:'a'},{time_s:0,input:'b',output:'c'},{time_s:3,output:'d'},{time_s:4,type:'Judgment'}]});
 assert.deepEqual(Array.from(channels.input,x=>x.index),[0,1]);
 assert.deepEqual(Array.from(channels.output,x=>x.index),[1,2]);
});
