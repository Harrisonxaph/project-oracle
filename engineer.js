export const datasets = ["Harbour orders", "Ridge temperature", "Local CSV"];
export const models = [
  "Moving mean · 3 days",
  "Moving mean · 7 days",
  "Same weekday last week",
  "Linear regression · 7 days",
];
export const baselines = ["Last reading", "Historical mean"];
export const stages = ["Plan", "Diagnose", "Choose", "Explain", "Complete"];
export const fields = [
  "target",
  "unit",
  "assumptions",
  "reason",
  "diagnosis",
  "revision",
  "choice",
  "code",
  "math",
  "explanation",
  "limits",
];
export const initialWork = () => ({ active: 0, projects: [] });
const fail = (message) => {
  throw Error(message);
};
const dateAt = (start, i) =>
  new Date(Date.parse(start) + 86400000 * i).toISOString().slice(0, 10);
export function parseSeries(text) {
  if (typeof text !== "string" || text.length > 32768)
    fail("Use a CSV of at most 32 KB.");
  const [header, ...lines] = text
    .replace(/^\uFEFF/, "")
    .trimEnd()
    .split(/\r?\n/);
  if (header.trim() !== "date,value")
    fail("Use the header date,value and unquoted rows.");
  if (lines.length < 42 || lines.length > 365)
    fail("Use 42 to 365 consecutive daily rows.");
  return lines.map((line, i) => {
    const parts = line.split(",").map((x) => x.trim()),
      [date, value] = parts;
    const where = "Row " + (i + 2) + " · ";
    if (
      parts.length !== 2 ||
      !/^\d{4}-\d\d-\d\d$/.test(date) ||
      !Number.isFinite(Date.parse(date)) ||
      dateAt(date, 0) !== date
    )
      fail(where + "use YYYY-MM-DD and one value.");
    if (i && dateAt(lines[i - 1].split(",")[0].trim(), 1) !== date)
      fail(
        where +
          "expected the next calendar day. Check gaps, duplicates and order.",
      );
    if (value === "" && i > 0 && i < lines.length - 20) return [date, null];
    if (
      !/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(value) ||
      !Number.isFinite(+value) ||
      Math.abs(+value) > 1e6
    )
      fail(
        where +
          "use a number between −1000000 and 1000000. First and final 20 readings must be present.",
      );
    return [date, +value];
  });
}
export function synthetic(source) {
  return Array.from({ length: 56 }, (_, i) => [
    dateAt("2025-01-06", i),
    source === 0
      ? 18 + Math.floor(i / 10) + (i % 7 >= 5 ? 9 : 0) + ((i * 13) % 5) - 2
      : 10 + Math.round(4 * Math.sin(i / 5)) + Math.floor(i / 9) + (i % 3),
  ]);
}
export function project(source, rows) {
  return {
    source,
    rows: source === 2 ? rows : synthetic(source),
    stage: 0,
    replay: false,
    horizon: 1,
    prep: 0,
    baseline: 0,
    first: 0,
    second: 1,
    winner: 0,
    ...Object.fromEntries(fields.map((k) => [k, ""])),
    unit: ["orders", "°C", ""][source],
  };
}
export function prepare(rows, method) {
  const values = [];
  for (const [, v] of rows) {
    if (v !== null) values.push(v);
    else {
      if (!values.length) fail("A leading gap has no earlier reading.");
      values.push(method ? mean(values.slice(-3)) : values.at(-1));
    }
  }
  return values;
}
function mean(a) {
  return a.reduce((s, v) => s + v, 0) / a.length;
}
export function estimate(past, horizon, method) {
  if (
    past.length < 7 ||
    !past.every(Number.isFinite) ||
    ![1, 2, 3].includes(horizon)
  )
    fail("Check history and horizon.");
  const a = past.slice(-7);
  switch (method) {
    case 0:
      return mean(a.slice(-3));
    case 1:
      return mean(a);
    case 2:
      return past.at(horizon - 8);
    case 3: {
      const slope = a.reduce((s, v, i) => s + (i - 3) * v, 0) / 28;
      return mean(a) + slope * (3 + horizon);
    }
    default:
      fail("Unknown model.");
  }
}
export function evaluateProject(p, attempt, final = false) {
  if (final && (p.stage < 3 || attempt !== p.winner))
    fail("Final period sealed for this model.");
  const end = p.rows.length - (final ? 0 : 10),
    start = end - 10;
  const values = prepare(p.rows.slice(0, end), p.prep),
    rows = [];
  for (let stop = start; stop + p.horizon <= end; stop++) {
    const past = values.slice(0, stop),
      index = stop + p.horizon - 1;
    const baseline = p.baseline ? mean(past) : past.at(-1);
    const forecast = estimate(past, p.horizon, attempt ? p.second : p.first);
    const [target, actual] = p.rows[index];
    if (!Number.isFinite(actual)) fail("Missing evaluation target.");
    rows.push({
      origin: p.rows[stop - 1][0],
      target,
      baseline,
      forecast,
      actual,
      error: actual - forecast,
    });
  }
  return {
    rows,
    mae: mean(rows.map((r) => Math.abs(r.error))),
    baselineMae: mean(rows.map((r) => Math.abs(r.actual - r.baseline))),
  };
}
const required = [
  ["target", "unit", "assumptions", "reason"],
  ["diagnosis", "revision"],
  ["choice", "code", "math"],
  ["explanation", "limits"],
];
export function advanceProject(p) {
  if (p.stage >= 4) fail("Already completed.");
  if (required[p.stage].some((k) => !p[k].trim()))
    fail("Complete each written field in this step before continuing.");
  if (p.stage === 1 && p.first === p.second)
    fail("Try a different model or mean window for your revision.");
  p.stage++;
}
export function validateWork(w) {
  if (
    !w ||
    !Array.isArray(w.projects) ||
    !Number.isInteger(w.active) ||
    w.active < 0 ||
    w.active >= Math.max(1, w.projects.length)
  )
    fail("Invalid project list.");
  for (const p of w.projects) {
    if (
      !p ||
      ![0, 1, 2].includes(p.source) ||
      ![1, 2, 3].includes(p.horizon) ||
      ![p.prep, p.baseline, p.winner].every((x) => [0, 1].includes(x)) ||
      ![p.first, p.second].every((x) => Number.isInteger(x) && models[x]) ||
      typeof p.replay !== "boolean" ||
      !Number.isInteger(p.stage) ||
      !stages[p.stage] ||
      !fields.every((k) => typeof p[k] === "string" && p[k].length <= 2000) ||
      !Array.isArray(p.rows) ||
      p.rows.length > 365
    )
      fail("Invalid project.");
    if (p.source !== 2) {
      if (JSON.stringify(p.rows) !== JSON.stringify(synthetic(p.source)))
        fail("Changed synthetic data.");
    } else {
      if (p.rows.length < 42) fail("Short series.");
      p.rows.forEach((row, i) => {
        if (
          !Array.isArray(row) ||
          row.length !== 2 ||
          typeof row[0] !== "string" ||
          !/^\d{4}-\d\d-\d\d$/.test(row[0]) ||
          row[0] !== dateAt(p.rows[0][0], i) ||
          !(row[1] === null
            ? i > 0 && i < p.rows.length - 20
            : Number.isFinite(row[1]) && Math.abs(row[1]) <= 1e6)
        )
          fail("Invalid data.");
      });
    }
    for (let stage = 0; stage < p.stage; stage++)
      advanceProject({ ...p, stage });
  }
}
export function reportProject(p) {
  if (p.stage !== 4) fail("Finish your explanation before exporting.");
  const n = p.rows.length;
  return {
    format: "Oracle independent forecast",
    version: 1,
    dataset: datasets[p.source],
    replay: p.replay,
    observations: p.rows,
    split: {
      training: [1, n - 20],
      validation: [n - 19, n - 10],
      test: [n - 9, n],
    },
    horizonDays: p.horizon,
    missing: p.prep ? "Prior three mean or available prefix" : "Carry forward",
    baseline: baselines[p.baseline],
    metric: "Mean absolute error",
    attempts: [p.first, p.second].map((m, i) => ({
      model: models[m],
      ...evaluateProject(p, i),
    })),
    selectedAttempt: p.winner + 1,
    final: evaluateProject(p, p.winner, true),
    learner: Object.fromEntries(fields.map((k) => [k, p[k]])),
    runtime: "Oracle M15 JavaScript. Python submitted for review only.",
  };
}

// Mark matching final periods even when a learner has two drafts open.
export function markReplays(work) {
  const p = work.projects[work.active];
  const key = (q) => JSON.stringify(q.rows.slice(-10));
  const matches = work.projects.filter((q) => q !== p && key(q) === key(p));
  if (matches.some((q) => q.stage >= 3)) p.replay = true;
  if (p.stage >= 3)
    for (const other of matches) if (other.stage < 3) other.replay = true;
}
