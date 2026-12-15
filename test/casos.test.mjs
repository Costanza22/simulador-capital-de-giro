import test from 'node:test';
import assert from 'node:assert/strict';
import { project } from '../src/casos.ts';
test('carência mantém juros e saldo',()=>{
  const result = project(100, (1.01**12-1)*100, 3, 1, 20, 0, 1);
  assert.ok(Math.abs(result.interest-2)<1e-8);
  assert.equal(result.rows[0][3],80);
  assert.equal(result.rows[2][3],0);
  assert.equal(result.firstGap,2);
});
test('quitação sem juros e deságio integral',()=>{
  assert.equal(project(120,0,12,0,0,0,10).firstGap,0);
  assert.equal(project(120,18,12,0,100,0,0).total,0);
  assert.equal(project(120,0,24,0,0,0,0).year,60);
});