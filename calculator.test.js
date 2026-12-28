const assert = require('node:assert/strict');
const test = require('node:test');
const { calculateOhmsLaw } = require('./calculator');

const calculated = (inputs) => {
  const outcome = calculateOhmsLaw(inputs);
  assert.equal(outcome.ok, true);
  return Object.fromEntries(outcome.results.map(({ label, value }) => [label, value]));
};

const failed = (inputs, error) => {
  assert.deepEqual(calculateOhmsLaw(inputs), { ok: false, error });
};

test('solves current and power from voltage and resistance', () => {
  assert.deepEqual(calculated({ voltage: 12, resistance: 4 }), {
    Current: 3,
    Power: 36,
  });
});

test('solves voltage and power from current and resistance', () => {
  assert.deepEqual(calculated({ current: 2, resistance: 5 }), {
    Voltage: 10,
    Power: 20,
  });
});

test('solves resistance and power from voltage and current', () => {
  assert.deepEqual(calculated({ voltage: 12, current: 3 }), {
    Resistance: 4,
    Power: 36,
  });
});

test('solves voltage and current from resistance and power', () => {
  assert.deepEqual(calculated({ resistance: 5, power: 20 }), {
    Voltage: 10,
    Current: 2,
  });
});

test('solves current and resistance from voltage and power', () => {
  assert.deepEqual(calculated({ voltage: 12, power: 36 }), {
    Current: 3,
    Resistance: 4,
  });
});

test('solves voltage and resistance from current and power', () => {
  assert.deepEqual(calculated({ current: 3, power: 36 }), {
    Voltage: 12,
    Resistance: 4,
  });
});

test('supports zero power with a known positive resistance', () => {
  assert.deepEqual(calculated({ resistance: 5, power: 0 }), {
    Voltage: 0,
    Current: 0,
  });
});

test('requires exactly two entered values', () => {
  failed({}, 'Enter exactly two values to calculate the other two.');
  failed(
    { voltage: 12 },
    'Enter exactly two values to calculate the other two.',
  );
  failed(
    { voltage: 12, current: 3, resistance: 4 },
    'Enter exactly two values to calculate the other two.',
  );
});

test('rejects invalid and negative values', () => {
  for (const values of [
    { voltage: Number.NaN, resistance: 1 },
    { voltage: Number.POSITIVE_INFINITY, resistance: 1 },
    { voltage: -1, resistance: 1 },
    { current: 1, power: -1 },
  ]) {
    failed(values, 'Values must be valid, non-negative numbers.');
  }
});

test('rejects zero resistance as an input', () => {
  failed({ voltage: 1, resistance: 0 }, 'Resistance must be greater than zero.');
});

test('rejects underdetermined zero inputs', () => {
  failed(
    { voltage: 0, current: 0 },
    'Resistance cannot be determined when both voltage and current are 0.',
  );
  failed(
    { current: 0, power: 0 },
    'Voltage and resistance cannot be determined from 0 A and 0 W.',
  );
  failed(
    { voltage: 0, power: 0 },
    'Current and resistance cannot be determined from 0 V and 0 W.',
  );
});

test('rejects inconsistent values', () => {
  failed(
    { voltage: 12, current: 0 },
    'Voltage and current do not describe the same circuit.',
  );
  failed(
    { voltage: 12, power: 0 },
    'Resistance cannot be determined from non-zero voltage and 0 W.',
  );
  failed(
    { current: 0, power: 10 },
    'Current and power do not describe the same circuit.',
  );
});

test('rejects calculations outside the supported numeric range', () => {
  failed(
    { current: Number.MAX_VALUE, resistance: 2 },
    'These values produce a result outside the supported numeric range.',
  );
  failed(
    { resistance: Number.MIN_VALUE, power: Number.MAX_VALUE },
    'These values produce a result outside the supported numeric range.',
  );
});
