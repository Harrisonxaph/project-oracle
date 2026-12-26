// Grid timestamps are consecutive one-hour slots from Monday 00:00.
export const week = 168;
export const defaults = () => ({
  daily: 3,
  weekly: 3,
  trend: 1,
  noise: 1,
  seed: 42,
  gap: false,
  cursor: 335,
  zoom: false,
  ticket: null,
  guess: null,
  revealed: false,
  answer: null,
  drafts: ["prediction = demand[-1]", "", ""],
});
export const controls = [
  ["daily", "Daily cycle", 0, 5],
  ["weekly", "Weekly cycle", 0, 5],
  ["trend", "Growth per day", 0, 3],
  ["noise", "Noise", 0, 5],
  ["seed", "Seed", 1, 99],
];
export function validateGrid(g) {
  if (
    !g ||
    controls.some(
      ([k, , lo, hi]) => !Number.isInteger(g[k]) || g[k] < lo || g[k] > hi,
    ) ||
    !Number.isInteger(g.cursor) ||
    g.cursor < (g.zoom ? 288 : 168) ||
    g.cursor >= 336 ||
    ![g.zoom, g.gap, g.revealed].every((x) => typeof x === "boolean") ||
    !(g.guess === null
      ? !g.revealed
      : Number.isFinite(g.guess) && g.guess >= 0 && g.guess <= 300) ||
    !(g.answer === null || Number.isFinite(g.answer)) ||
    !Array.isArray(g.drafts) ||
    g.drafts.length !== 3 ||
    !g.drafts.every((x) => typeof x === "string")
  )
    throw Error("Invalid grid settings");
  if (
    JSON.stringify(g.ticket) !==
    JSON.stringify(g.guess === null ? null : forecasts(history(g)))
  )
    throw Error("Invalid grid ticket");
}
const dailyShape = [
  -5, -6, -6, -6, -4, -3, -1, 2, 4, 3, 2, 1, 1, 0, 0, 1, 2, 4, 6, 5, 3, 1, -1,
  -3,
];
const weeklyShape = [2, 2, 2, 2, 1, -4, -5];
export function reading(g, t) {
  if (g.gap && t === week) return null;
  let x = (Math.imul(t + 1, 0x9e3779b1) + g.seed) >>> 0;
  x = Math.imul(x ^ (x >>> 16), 0x45d9f3b);
  x = Math.imul(x ^ (x >>> 16), 0x45d9f3b);
  const noise = (((x ^ (x >>> 16)) >>> 0) % 7) - 3;
  return (
    100 +
    Math.floor(t / 24) * g.trend +
    dailyShape[t % 24] * g.daily +
    weeklyShape[Math.floor(t / 24) % 7] * g.weekly +
    noise * g.noise
  );
}
export const history = (g) =>
  Array.from({ length: 2 * week }, (_, i) => reading(g, i));
export function seasonal(past, period) {
  if (!Array.isArray(past) || !Number.isInteger(period) || period <= 0)
    throw Error("Use a positive whole period.");
  const value = past.at(-period);
  return Number.isFinite(value) ? value : null;
}
export const methods = [
  ["Last hour", 1],
  ["Yesterday", 24],
  ["Last week", week],
];
export function forecasts(past) {
  return methods.map(([, p]) => seasonal(past, p));
}
export function compare(h) {
  const sums = methods.map(() => 0);
  let count = 0;
  for (let t = week; t < h.length; t++) {
    const guesses = forecasts(h.slice(0, t));
    if (!Number.isFinite(h[t]) || guesses.includes(null)) continue;
    guesses.forEach((v, i) => (sums[i] += Math.abs(h[t] - v)));
    count++;
  }
  return { count, mae: sums.map((v) => (count ? v / count : null)) };
}
const mean = (a) => (a.length ? a.reduce((s, x) => s + x, 0) / a.length : null);
// Descriptive estimates for a completed two-week history, never inputs to forecasts.
export function decompose(h, t) {
  if (
    h.length !== 2 * week ||
    !Number.isInteger(t) ||
    t < 0 ||
    t >= h.length ||
    !Number.isFinite(h[t])
  )
    return null;
  const changes = [];
  for (let i = week; i < h.length; i++) {
    if (Number.isFinite(h[i]) && Number.isFinite(h[i - week]))
      changes.push(h[i] - h[i - week]);
  }
  if (!changes.length) return null;
  const growth = mean(changes) / 7;
  const adjusted = h.map((x, i) =>
    Number.isFinite(x) ? x - growth * Math.floor(i / 24) : null,
  );
  const level = mean(adjusted.filter(Number.isFinite));
  const daily =
    mean(adjusted.filter((x, i) => x !== null && i % 24 === t % 24)) - level;
  const weekday =
    mean(
      adjusted.filter(
        (x, i) =>
          x !== null && Math.floor(i / 24) % 7 === Math.floor(t / 24) % 7,
      ),
    ) - level;
  const trend = level + growth * Math.floor(t / 24);
  return { trend, daily, weekday, residual: h[t] - trend - daily - weekday };
}
