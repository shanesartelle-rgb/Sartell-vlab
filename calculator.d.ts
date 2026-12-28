export type Result = {
  label: string;
  value: number;
  unit: string;
};

export type InputValues = {
  voltage?: number;
  current?: number;
  resistance?: number;
  power?: number;
};

export type CalculationOutcome =
  | { ok: true; results: Result[] }
  | { ok: false; error: string };

export function calculateOhmsLaw(values: InputValues): CalculationOutcome;
