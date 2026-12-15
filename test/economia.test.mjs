import test from 'node:test';
import assert from 'node:assert/strict';
import { orders } from '../src/economia.ts';
test('volume diário e arredondamento para cima',()=>{
  assert.equal(orders(90000,40,25),200);
  assert.equal(orders(90000.01,40,25),201);
  assert.equal(orders(90000,40,28),250);
});
test('sem contribuição positiva',()=>{
  assert.equal(orders(90000,40,40),null);
  assert.equal(orders(90000,39,40),null);
});
