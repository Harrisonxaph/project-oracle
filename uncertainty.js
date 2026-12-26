export const initialRisk = () => ({
  seed: 42,
  level: 80,
  shift: false,
  step: 0,
  drafts: ["residual = prediction - actual", "", ""],
});
export function validateRisk(r) {
  if (
    !r ||
    ![42, 17, 91].includes(r.seed) ||
    ![50, 80, 90].includes(r.level) ||
    typeof r.shift !== "boolean" ||
    !Number.isInteger(r.step) ||
    r.step < 0 ||
    r.step > 20 ||
    !Array.isArray(r.drafts) ||
    r.drafts.length !== 3 ||
    !r.drafts.every((x) => typeof x === "string")
  )
    throw Error("Invalid uncertainty trial");
}
function random(seed) {
  let x = seed;
  return () => {
    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;
    return (x >>> 0) / 4294967296;
  };
}
export function market({ seed, shift }) {
  const draw = random(seed);
  return Array.from(
    { length: 61 },
    (_, i) =>
      100 +
      Math.floor(draw() * 13) -
      6 +
      (shift && i >= 41 ? Math.floor((i - 39) / 2) : 0),
  );
}
export function quantile(a, p) {
  if (
    !a.length ||
    !a.every(Number.isFinite) ||
    !Number.isFinite(p) ||
    p < 0 ||
    p > 1
  )
    throw Error("Check sample and probability");
  const sorted = [...a].sort((a, b) => a - b),
    index = p * (a.length - 1),
    lo = Math.floor(index);
  return sorted[lo] + (index - lo) * (sorted[Math.ceil(index)] - sorted[lo]);
}
const mean = (a) => a.reduce((s, v) => s + v, 0) / a.length;
export function describe(a) {
  const m = mean(a),
    variance = mean(a.map((x) => (x - m) ** 2)),
    x = a.slice(0, -1),
    y = a.slice(1),
    mx = mean(x),
    my = mean(y);
  const cross = x.reduce((s, v, i) => s + (v - mx) * (y[i] - my), 0);
  const scale = Math.sqrt(
    x.reduce((s, v) => s + (v - mx) ** 2, 0) *
      y.reduce((s, v) => s + (v - my) ** 2, 0),
  );
  return {
    median: quantile(a, 0.5),
    range: Math.max(...a) - Math.min(...a),
    variance,
    sd: Math.sqrt(variance),
    correlation: scale ? cross / scale : null,
  };
}
export function calibrate(history, level) {
  if (history.length !== 41 || ![50, 80, 90].includes(level))
    throw Error("Check calibration period");
  const residuals = history.slice(1).map((v, i) => v - history[i]);
  const tail = (100 - level) / 200;
  const bounds = (a) => [quantile(a, tail), quantile(a, 1 - tail)];
  return {
    residuals,
    offsets: bounds(residuals),
    direct: bounds(history.slice(1)),
  };
}
export function paths(last, residuals, seed) {
  const draw = random(seed ^ 0x987ab);
  return Array.from({ length: 200 }, () => {
    const path = [last];
    for (let i = 0; i < 5; i++)
      path.push(path.at(-1) + residuals[Math.floor(draw() * residuals.length)]);
    return path;
  });
}
export function evaluateRisk(data, level, step) {
  if (
    !Number.isInteger(step) ||
    step < 0 ||
    step > 20 ||
    data.length < 41 + step
  )
    throw Error("Invalid origin");
  const calibration = calibrate(data.slice(0, 41), level);
  const rows = Array.from({ length: step + 1 }, (_, i) => {
    const last = data[40 + i];
    const bands = [
      calibration.offsets.map((v) => last + v),
      calibration.direct,
    ];
    const actual = i < step ? data[41 + i] : null;
    return {
      day: 42 + i,
      last,
      bands,
      actual,
      hits: bands.map(([lo, hi]) =>
        actual === null ? null : actual >= lo && actual <= hi,
      ),
    };
  });
  const closed = rows.slice(0, step);
  return {
    calibration,
    closed,
    next: step === 20 ? null : rows.at(-1),
    scores: [0, 1].map((j) => ({
      hits: closed.filter((r) => r.hits[j]).length,
      width: step
        ? mean(closed.map((r) => r.bands[j][1] - r.bands[j][0]))
        : null,
    })),
  };
}
