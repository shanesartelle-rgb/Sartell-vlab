const FIELD_ORDER = ['voltage', 'current', 'resistance', 'power'];

const FIELD_DETAILS = {
  voltage: { label: 'Voltage', unit: 'V' },
  current: { label: 'Current', unit: 'A' },
  resistance: { label: 'Resistance', unit: 'Ω' },
  power: { label: 'Power', unit: 'W' },
};

function calculateOhmsLaw(values) {
  const enteredFields = FIELD_ORDER.filter((field) => values[field] !== undefined);
  const enteredValues = enteredFields.map((field) => values[field]);

  if (enteredFields.length !== 2) {
    return { ok: false, error: 'Enter exactly two values to calculate the other two.' };
  }

  if (enteredValues.some((value) => !Number.isFinite(value) || value < 0)) {
    return { ok: false, error: 'Values must be valid, non-negative numbers.' };
  }

  const has = (field) => enteredFields.includes(field);
  let { voltage, current, resistance, power } = values;

  if (has('resistance') && resistance === 0) {
    return { ok: false, error: 'Resistance must be greater than zero.' };
  }

  if (has('voltage') && has('current')) {
    if (current === 0) {
      if (voltage !== 0) {
        return { ok: false, error: 'Voltage and current do not describe the same circuit.' };
      }
      return {
        ok: false,
        error: 'Resistance cannot be determined when both voltage and current are 0.',
      };
    }
    resistance = voltage / current;
    power = voltage * current;
  } else if (has('voltage') && has('resistance')) {
    current = voltage / resistance;
    power = voltage * current;
  } else if (has('voltage') && has('power')) {
    if (voltage === 0) {
      return {
        ok: false,
        error:
          power === 0
            ? 'Current and resistance cannot be determined from 0 V and 0 W.'
            : 'Voltage and power do not describe the same circuit.',
      };
    }
    current = power / voltage;
    if (current === 0) {
      return {
        ok: false,
        error: 'Resistance cannot be determined from non-zero voltage and 0 W.',
      };
    }
    resistance = voltage / current;
  } else if (has('current') && has('resistance')) {
    voltage = current * resistance;
    power = current * voltage;
  } else if (has('current') && has('power')) {
    if (current === 0) {
      return {
        ok: false,
        error:
          power === 0
            ? 'Voltage and resistance cannot be determined from 0 A and 0 W.'
            : 'Current and power do not describe the same circuit.',
      };
    }
    voltage = power / current;
    resistance = voltage / current;
  } else {
    const powerOverResistance = power / resistance;
    const powerTimesResistance = power * resistance;
    current =
      Number.isFinite(powerOverResistance) && (powerOverResistance !== 0 || power === 0)
        ? Math.sqrt(powerOverResistance)
        : Math.sqrt(power) / Math.sqrt(resistance);
    voltage = Number.isFinite(powerTimesResistance)
      ? Math.sqrt(powerTimesResistance)
      : Math.sqrt(power) * Math.sqrt(resistance);
  }

  const calculatedValues = { voltage, current, resistance, power };
  if (
    FIELD_ORDER.some(
      (field) =>
        !Number.isFinite(calculatedValues[field]) || calculatedValues[field] < 0,
    )
  ) {
    return {
      ok: false,
      error: 'These values produce a result outside the supported numeric range.',
    };
  }

  const results = FIELD_ORDER.filter((field) => !has(field)).map((field) => ({
    ...FIELD_DETAILS[field],
    value: calculatedValues[field],
  }));

  return { ok: true, results };
}

module.exports = { calculateOhmsLaw };
