import { test } from 'node:test';
import assert from 'node:assert/strict';
import { simulate } from '../src/loan.ts';
import type { Input, Mode } from '../src/loan.ts';

const input: Input = {
  principal: 300000, annualRate: 18, monthlyRate: 2,
  count: 3, month: 1, year: 2024, mode: 'a',
};

test('calendário mensal inclui fevereiro bissexto', () => {
  const { rows } = simulate(input);
  assert.deepEqual(rows.map(row => row.days), [31, 29, 31]);
  assert.deepEqual(rows.map(row => row.elapsed), [31, 60, 91]);
  assert.deepEqual(rows.map(row => new Date(row.due).toISOString().slice(0, 10)),
    ['2024-02-01', '2024-03-01', '2024-04-01']);
  assert.deepEqual(rows.map(row => row.balance), [200000, 100000, 0]);
});

test('cinco modalidades aplicam as bases previstas', () => {
  const near = (actual: number, expected: number) => assert.ok(Math.abs(actual - expected) < 1e-8);
  const onBalance = 200000 * (1.18 ** (29 / 365) - 1);
  const onInstallment = 100000 * (1.18 ** (60 / 365) - 1);
  const monthly = 1.02 ** (29 / 30) - 1;
  const accumulated = 1.02 ** (60 / 30) - 1;
  const expected: Record<Mode, [number, number]> = {
    a: [onBalance, 0],
    b: [onInstallment, 0],
    c: [onBalance, (200000 + onBalance) * monthly],
    d: [onInstallment, (100000 + onInstallment) * accumulated],
    e: [onBalance, (100000 + onBalance) * accumulated],
  };
  for (const mode of Object.keys(expected) as Mode[]) {
    const { rows, totals } = simulate({ ...input, mode });
    near(rows[1].interest, expected[mode][0]);
    near(rows[1].correction, expected[mode][1]);
    near(totals.payment, input.principal + totals.interest + totals.correction);
  }
});

test('amortização fracionária permanece constante e zera o saldo', () => {
  const { rows, totals } = simulate({ ...input, principal: 100, month: 12, annualRate: 0 });
  assert.ok(rows.every(row => row.amortization === 100 / 3));
  assert.equal(rows.at(-1)?.balance, 0);
  assert.equal(totals.payment, 100);
  assert.equal(new Date(rows[0].due).toISOString().slice(0, 10), '2025-01-01');
});

test('custos na concessão e por parcela compõem o total sem alterar juros ou saldo', () => {
  for (const mode of ['a', 'b', 'c', 'd', 'e'] as const) {
    const base = simulate({ ...input, mode });
    const withCosts = simulate({ ...input, mode, upfrontCost: 125, installmentCost: 10 });
    assert.equal(withCosts.costs, 155);
    assert.equal(withCosts.upfrontCost, 125);
    assert.ok(Math.abs(withCosts.totals.payment - base.totals.payment - 155) < 1e-8);
    for (const [index, row] of withCosts.rows.entries()) {
      assert.equal(row.cost, 10);
      assert.equal(row.payment - base.rows[index].payment, 10);
      assert.equal(row.interest, base.rows[index].interest);
      assert.equal(row.correction, base.rows[index].correction);
      assert.equal(row.balance, base.rows[index].balance);
    }
  }
  assert.throws(() => simulate({ ...input, upfrontCost: -1 }));
  assert.throws(() => simulate({ ...input, installmentCost: Infinity }));
});
