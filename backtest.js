export const initialTest = () => ({
  horizon: 1,
  rolling: false,
  step: 0,
  rule: 0,
  final: false,
  drafts: ["past = orders[:stop + 1]", "", ""],
  runs: [],
});
export const rules = ["Last order count", "Mean"];
export const seed = 17;
export const splits = { training: [1, 8], validation: [9, 16], test: [17, 24] };
export const demand = Array.from(
  { length: 24 },
  (_, i) =>
    10 + Math.floor(i / 3) + ((seed + 11 * i + i * i) % 7) + (i >= 18 ? -5 : 0),
);
export function validateTest(b) {
  if (
    !b ||
    ![1, 2, 3].includes(b.horizon) ||
    typeof b.rolling !== "boolean" ||
    typeof b.final !== "boolean" ||
    ![0, 1].includes(b.rule) ||
    !Number.isInteger(b.step) ||
    b.step < 0 ||
    b.step > 9 - b.horizon ||
    !Array.isArray(b.drafts) ||
    b.drafts.length !== 3 ||
    !b.drafts.every((x) => typeof x === "string") ||
    !Array.isArray(b.runs) ||
    !b.runs.every((k) => Number.isInteger(k) && k >= 0 && k < 6)
  )
    throw Error("Invalid backtest");
}
export function forecastsAt(data, stop, rolling) {
  const past = data.slice(rolling ? stop - 4 : 0, stop);
  if (
    !Number.isInteger(stop) ||
    stop < 4 ||
    past.length !== (rolling ? 4 : stop) ||
    !past.every(Number.isFinite)
  )
    throw Error("Incomplete history");
  return [past.at(-1), past.reduce((a, b) => a + b, 0) / past.length];
}
export function evaluate(b, final = false, data = demand) {
  if (![1, 2, 3].includes(b.horizon) || typeof b.rolling !== "boolean")
    throw Error("Invalid forecast settings");
  if (final && !b.final) throw Error("Test sealed");
  const start = final ? 16 : 8,
    rows = [];
  for (let stop = start; stop <= start + 8 - b.horizon; stop++) {
    const prediction = forecastsAt(data, stop, b.rolling);
    const target = stop + b.horizon,
      actual = data[target - 1];
    if (!Number.isFinite(actual)) throw Error("Missing target");
    rows.push({ stop, target, prediction, actual });
  }
  const mae = rules.map(
    (_, j) =>
      rows.reduce((s, r) => s + Math.abs(r.actual - r.prediction[j]), 0) /
      rows.length,
  );
  return { rows, mae };
}
export const setting = (b) => 2 * (b.horizon - 1) + Number(b.rolling);
export function report(b) {
  const { horizon, rolling, rule, final } = b;
  return {
    version: 1,
    seed,
    splits,
    units: "orders per day",
    horizon,
    window: rolling ? 4 : "expanding",
    rules,
    validation: evaluate(b),
    history: b.runs.map((k) => {
      const config = {
        horizon: 1 + Math.floor(k / 2),
        rolling: Boolean(k % 2),
      };
      return { ...config, mae: evaluate(config).mae };
    }),
    test: final ? { selected: rules[rule], ...evaluate(b, true) } : null,
  };
}
