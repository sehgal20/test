const test = require('node:test');
const assert = require('node:assert/strict');
const { totalRuns } = require('./over');
for (const [label, input, expected] of [
  ['mixed over',[1,0,4,2,6,1],14],
  ['six dots',[0,0,0,0,0,0],0],
  ['six sixes',[6,6,6,6,6,6],36],
  ['last ball counts',[0,0,0,0,0,4],4],
  ['first ball counts',[2,0,0,0,0,0],2]
]) test(label, () => assert.equal(totalRuns(input),expected));
test('each call starts fresh',()=>{
  const balls=[1,1,1,1,1,1];
  assert.equal(totalRuns(balls),6);
  assert.equal(totalRuns(balls),6);
  assert.deepEqual(balls,[1,1,1,1,1,1]);
});
