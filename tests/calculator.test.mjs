import assert from 'node:assert/strict';
import test from 'node:test';
import {
  calculateCompatibilityMatrix,
  calculatePersonalMatrix,
  reduceArcana,
} from '../src/index.mjs';

test('reduceArcana follows standard 1..22 Ladini digit-sum reduction', () => {
  assert.equal(reduceArcana(1), 1);
  assert.equal(reduceArcana(22), 22);
  assert.equal(reduceArcana(23), 5);
  assert.equal(reduceArcana(29), 11);
  assert.equal(reduceArcana(1994), 5); // 1+9+9+4 = 23 -> 5
});

test('calculatePersonalMatrix computes deterministic core nodes, karmic tail, love & money lines', () => {
  const chart = calculatePersonalMatrix('1994-06-15');
  assert.equal(chart.nodes.A, 15);
  assert.equal(chart.nodes.B, 6);
  assert.equal(chart.nodes.C, 5);
  assert.equal(chart.nodes.D, 8); // 15+6+5 = 26 -> 8
  assert.equal(chart.nodes.E, 7); // 15+6+5+8 = 34 -> 7
  assert.equal(chart.karmicTail.code, '15-5-8');
  assert.equal(chart.chakras.length, 7);
  assert.equal(chart.ageMilestones.length, 8);
});

test('calculateCompatibilityMatrix combines two personal charts node-by-node', () => {
  const couple = calculateCompatibilityMatrix('1991-03-08', '1993-09-19');
  assert.ok(couple.coupleCenter >= 1 && couple.coupleCenter <= 22);
  assert.equal(couple.sharedLoveLine.length, 3);
  assert.equal(couple.sharedMoneyLine.length, 3);
  assert.match(couple.karmicMirror.code, /^\d{1,2}-\d{1,2}-\d{1,2}$/);
});
