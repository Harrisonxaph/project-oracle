export const readings = [
  6, 8, 7, 9, 8, 3, 4, 7, 9, 8, 8, 7, 4, 3, 8, 7, 9, 8, 7, 3, 4,
];
export const initialMission = () => ({
  stop: 14,
  count: 3,
  revealed: false,
  changed: false,
  drafts: ["recent = use[stop - 2:stop + 1]", "", ""],
});
export function validateMission(m) {
  if (
    !m ||
    !Number.isInteger(m.stop) ||
    m.stop < 14 ||
    m.stop > 20 ||
    ![1, 2, 3].includes(m.count) ||
    typeof m.revealed !== "boolean" ||
    typeof m.changed !== "boolean" ||
    !Array.isArray(m.drafts) ||
    m.drafts.length !== 3 ||
    !m.drafts.every((x) => typeof x === "string")
  )
    throw Error("Invalid mission");
}
export const weekday = (stop) =>
  ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][stop % 7];
export function features(past) {
  const recent = past.slice(-3);
  if (recent.length !== 3 || !recent.every((x) => Number.isFinite(x) && x >= 0))
    throw Error("Need three readings");
  return [
    recent[2],
    recent.reduce((a, b) => a + b) / 3,
    Number(past.length % 7 >= 5),
  ];
}
export function predict(data, stop, count) {
  if (
    !Number.isInteger(stop) ||
    stop < 8 ||
    stop > data.length ||
    ![1, 2, 3].includes(count)
  )
    throw Error("Check cutoff and features");
  const past = data.slice(0, stop);
  if (!past.every((v) => Number.isFinite(v) && v >= 0))
    throw Error("Invalid telemetry");
  const input = features(past).slice(0, count);
  const train = [];
  for (let i = 3; i < stop; i++)
    train.push({
      target: i + 1,
      x: features(past.slice(0, i)).slice(0, count),
      use: past[i],
    });
  const ranges = input.map((_, j) => {
    const values = train.map((r) => r.x[j]);
    return Math.max(...values) - Math.min(...values);
  });
  let best;
  for (const row of train) {
    const gaps = input.map((v, j) => Math.abs(v - row.x[j]) / (ranges[j] || 1));
    const distance = gaps.reduce((a, b) => a + b);
    if (!best || distance < best.distance - 1e-12)
      best = { ...row, gaps, distance };
  }
  const charge = 180 - past.reduce((a, b) => a + b);
  return { input, ranges, best, charge, remaining: charge - best.use };
}
export function validation(data = readings) {
  return [0, 1, 2, 3].map((count) => {
    const errors = [];
    for (let stop = 14; stop <= 20; stop++) {
      const guess = count
        ? predict(data, stop, count).best.use
        : data[stop - 1];
      const actual = data[stop];
      if (!Number.isFinite(actual)) throw Error("Missing outcome");
      errors.push(Math.abs(actual - guess));
    }
    return errors.reduce((a, b) => a + b) / errors.length;
  });
}
