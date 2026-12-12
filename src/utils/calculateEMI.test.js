import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateEMI, yearlySchedule } from './calculateEMI.js';
import { validateField } from './validateLoanInputs.js';

test('EMI cases', () => {
  assert.equal(Math.round(calculateEMI(1000000, 7.2, 10).emi), 11714);
  assert.equal(calculateEMI(100000, 0, 1).emi.toFixed(2), '8333.33');
  assert.equal(Math.round(calculateEMI(500000, 12, 5).emi), 11122);
});
test('schedule clears the loan', () => assert.ok(yearlySchedule(10000000, 30, 30).at(-1).balance < 1));
test('validation', () => {
  for (const bad of ['', '-5', '31', 'abc']) assert.ok(validateField('rate', bad));
  assert.equal(validateField('rate', '0'), '');
});
