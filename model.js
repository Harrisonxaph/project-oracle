import { initialWork, validateWork } from "./engineer.js";
import { initialRisk, validateRisk } from "./uncertainty.js";
import { neuralStart, validateNeural } from "./neural.js";
import { initialStats, validateStats } from "./statistics.js";
import { initialCup, validateCup } from "./competition.js";
import { initialMission, validateMission } from "./telemetry.js";
import { footballStart, validateFootball } from "./football.js";
import { initialTest, validateTest } from "./backtest.js";
import { defaults, validateGrid } from "./grid.js";
import traces from "./traces.js";
export const history0 = [12, 14, 16, 18, 20];
export const valid = (x) => Number.isFinite(x) && Math.abs(x) <= 100;
export const start = () => ({
  version: 15,
  work: initialWork(),
  risk: initialRisk(),
  net: neuralStart(),
  stats: initialStats(),
  cup: initialCup(),
  mission: initialMission(),
  ball: footballStart(),
  test: initialTest(),
  station: 0,
  grid: defaults(),
  time: {
    cut: 4,
    fill: true,
    sixth: 14,
    answers: [null, null],
    drafts: ['daily = ordered.asfreq("2D")', "", ""],
  },
  errors: {
    miss: 6,
    low: false,
    answers: ["", "", "", ""],
    drafts: ["mae = abs(sum(errors) / len(errors))", "", ""],
  },
  trendLab: {
    previous: 18,
    latest: 20,
    actual: 17,
    single: false,
    revealed: false,
    drafts: ["change = previous - latest", "", ""],
  },
  windows: {
    size: 3,
    weights: [1, 1, 1, 2, 3],
    drafts: ["recent = temperatures[-3]", "", ""],
  },
  shown: false,
  mode: 0,
  tab: 0,
  lesson: 0,
  step: 0,
  rounds: [],
  archive: [],
  attempts: [],
  drafts: ["prediction = temperatures[5]", "", ""],
  practice: ["", "", "21", "18", "prediction = total", ""],
  sandbox: [...history0],
  play: null,
  locked: null,
});
export function past(s) {
  return s.mode
    ? s.sandbox
    : [...history0, ...s.rounds.map((r) => r.actual)].slice(-5);
}
export function mean(values) {
  if (
    !Array.isArray(values) ||
    !values.length ||
    !Array.from(values).every(valid)
  )
    throw Error("Supply at least one valid reading.");
  return values.reduce((total, x) => total + x, 0) / values.length;
}
export function moving(history, size, weights) {
  if (
    !Array.isArray(history) ||
    !Number.isInteger(size) ||
    size < 1 ||
    size > history.length
  )
    throw Error(
      "Choose a whole number from 1 to the available history length.",
    );
  const recent = history.slice(-size);
  const simple = mean(recent);
  if (
    !Array.isArray(weights) ||
    weights.length !== size ||
    !Array.from(weights).every((w) => Number.isFinite(w) && w >= 0 && w <= 100)
  )
    throw Error("Use one weight per day, from 0 to 100.");
  const divisor = weights.reduce((sum, w) => sum + w, 0);
  if (!divisor)
    throw Error(
      "Give at least one day a positive weight. We cannot divide by zero.",
    );
  const total = recent.reduce((sum, v, i) => sum + v * weights[i], 0);
  return { recent, simple, total, divisor, weighted: total / divisor };
}
export function extrapolate(h) {
  if (!Array.isArray(h) || !h.length || !Array.from(h).every(valid))
    throw Error("Supply at least one valid observation.");
  const latest = h.at(-1);
  if (h.length === 1) return { change: null, prediction: latest };
  const change = latest - h.at(-2);
  return { change, prediction: latest + change };
}
export function lock(h, human) {
  if (!valid(human) || h.length !== 5 || !h.every(valid))
    throw Error("Use five readings and a forecast from −100 to 100.");
  const { simple, weighted } = moving(h, 3, [1, 2, 3]);
  return {
    history: [...h],
    human,
    baseline: h.at(-1),
    mean: mean(h),
    simple,
    weighted,
    trend: extrapolate(h).prediction,
  };
}
// Called only at reveal. Neither competitor receives the generator.
export function reveal(ticket, n) {
  if (!ticket) throw Error("Submit first");
  const delta = n === 0 ? 1 : ((Math.imul(n + 42, 2654435761) >>> 16) % 7) - 3;
  return {
    ...ticket,
    actual: Math.max(-100, Math.min(100, ticket.history.at(-1) + delta)),
  };
}
export function explore(ticket) {
  return { ...ticket, actual: Math.max(-100, ticket.history.at(-1) - 2) };
}
export const miss = (r, key) => Math.abs(r.actual - r[key]);
export const score = (rs, key) =>
  rs.reduce((sum, r) => sum + miss(r, key), 0) / rs.length;

// Structural review of a single assignment. No Python execution.
export function review(source, task) {
  if (/^[ \t]/.test(source))
    return "Start at the left edge. Leading spaces can cause an unexpected indent here.";
  const name = task === 2 ? "speeds" : "temperatures";
  const match =
    /^[ \t]*([A-Za-z_]\w*)[ \t]*=[ \t]*([A-Za-z_]\w*)[ \t]*\[[ \t]*(-?)[ \t]*(0|[1-9]\d*)[ \t]*\][ \t]*$/.exec(
      source,
    );
  if (!match)
    return "Use one assignment with a name on each side of = and one whole number inside square brackets after the list name.";
  if (match[1] !== "prediction")
    return "Store the result in prediction. Check the name before =.";
  if (match[2] !== name)
    return "Read from " + name + ". Check the name after =.";
  const i = Number(match[3] + match[4]),
    size = [5, 4, 3][task];
  if (i >= size || i < -size)
    return (
      "IndexError risk. There are " +
      size +
      " items. Count from 0 on the left or −1 on the right."
    );
  if (i >= 0 && i === size - 1)
    return "That works at this length. Use a negative index so it still works if another reading arrives.";
  if (i !== -1)
    return (
      "That selects item " +
      (i < 0 ? size + i + 1 : i + 1) +
      ". Try counting backwards from the right edge."
    );
  return "";
}
export function restore(raw) {
  const s = JSON.parse(raw),
    inRange = (i, n) => Number.isInteger(i) && i >= 0 && i < n;
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  // Never backfill an M1 ticket with a forecast after its outcome was known.
  function original(t, h) {
    const expected = lock(h, t.human);
    if (!Object.hasOwn(t, "mean")) delete expected.mean;
    if (!Object.hasOwn(t, "simple")) {
      delete expected.simple;
      delete expected.weighted;
    } else if (!Object.hasOwn(t, "mean")) throw Error();
    if (!Object.hasOwn(t, "trend")) delete expected.trend;
    else if (!Object.hasOwn(t, "simple")) throw Error();
    return expected;
  }
  if (s.version === 1) {
    if (s.lesson >= 6 || s.attempts.some((a) => a.task >= 6)) throw Error();
    s.version = 2;
    s.practice = start().practice;
  }
  if (s.version === 2) {
    if (s.lesson >= 11 || s.attempts.some((a) => a.task >= 11)) throw Error();
    s.version = 3;
    s.windows = start().windows;
  }
  if (s.version === 3) {
    if (s.lesson >= 18 || s.attempts.some((a) => a.task >= 18)) throw Error();
    s.version = 4;
    s.trendLab = start().trendLab;
  }
  if (s.version === 4) {
    if (s.lesson >= 25 || s.attempts.some((a) => a.task >= 25)) throw Error();
    s.version = 5;
    s.errors = start().errors;
  }
  if (s.version === 5) {
    if (s.lesson >= 33 || s.attempts.some((a) => a.task >= 33)) throw Error();
    s.version = 6;
    s.time = start().time;
  }
  if (s.version === 6) {
    if (s.lesson >= 42 || s.attempts.some((a) => a.task >= 42)) throw Error();
    s.version = 7;
    s.station = 0;
    s.grid = defaults();
  }
  if (s.version === 7) {
    if (s.lesson >= 50 || s.attempts.some((a) => a.task >= 50)) throw Error();
    s.version = 8;
    s.test = initialTest();
  }
  validateTest(s.test);
  if (s.version === 8) {
    if (s.lesson >= 57 || s.attempts.some((a) => a.task >= 57)) throw Error();
    s.version = 9;
    s.ball = footballStart();
  }
  validateFootball(s.ball);
  if (s.version === 9) {
    if (s.lesson >= 64 || s.attempts.some((a) => a.task >= 64)) throw Error();
    s.version = 10;
    s.mission = initialMission();
  }
  validateMission(s.mission);
  if (s.version === 10) {
    if (s.lesson >= 72 || s.attempts.some((a) => a.task >= 72)) throw Error();
    s.version = 11;
    s.cup = initialCup();
  }
  validateCup(s.cup);
  if (s.version === 11) {
    if (s.lesson >= 80 || s.attempts.some((a) => a.task >= 80)) throw Error();
    s.version = 12;
    s.stats = initialStats();
  }
  validateStats(s.stats);
  if (s.version === 12) {
    if (s.lesson >= 88 || s.attempts.some((a) => a.task >= 88)) throw Error();
    s.version = 13;
    s.net = neuralStart();
  }
  validateNeural(s.net);
  if (s.version === 13) {
    if (s.lesson >= 97 || s.attempts.some((a) => a.task >= 97)) throw Error();
    s.version = 14;
    s.risk = initialRisk();
  }
  validateRisk(s.risk);
  if (s.version === 14) {
    if (s.lesson >= 106 || s.attempts.some((a) => a.task >= 106)) throw Error();
    s.version = 15;
    s.work = initialWork();
  }
  validateWork(s.work);
  if (!inRange(s.station, 10)) throw Error();
  validateGrid(s.grid);
  const metrics = s.errors;
  const strings = (a, n) =>
    Array.isArray(a) && a.length === n && a.every((v) => typeof v === "string");
  if (
    typeof metrics.low !== "boolean" ||
    !inRange(s.time.cut - 1, 6) ||
    !Number.isInteger(s.time.cut) ||
    typeof s.time.fill !== "boolean" ||
    ![0, 14, 30].includes(s.time.sixth) ||
    !strings(s.time.drafts, 3) ||
    !Array.isArray(s.time.answers) ||
    s.time.answers.length !== 2 ||
    !s.time.answers.every((v) => v === null || Number.isFinite(v)) ||
    !strings(metrics.answers, 4) ||
    !strings(metrics.drafts, 3) ||
    !inRange(metrics.miss, 13)
  )
    throw Error();
  const lab = s.trendLab;
  if (
    ![lab.previous, lab.latest, lab.actual].every(
      (v) => Number.isInteger(v) && v >= 0 && v <= 30,
    ) ||
    typeof lab.single !== "boolean" ||
    typeof lab.revealed !== "boolean" ||
    !Array.isArray(lab.drafts) ||
    lab.drafts.length !== 3 ||
    !lab.drafts.every((x) => typeof x === "string")
  )
    throw Error();
  const { size, weights, drafts } = s.windows;
  if (
    !Array.isArray(weights) ||
    weights.length !== 5 ||
    !weights.every((w) => Number.isInteger(w) && w >= 0 && w <= 9) ||
    !Array.isArray(drafts) ||
    drafts.length !== 3 ||
    !drafts.every((d) => typeof d === "string")
  )
    throw Error();
  moving(history0, size, weights.slice(-size));
  function check(rs) {
    let h = history0;
    for (const [i, r] of rs.entries()) {
      if (!same(r, reveal(original(r, h), i))) throw Error();
      h = [...h.slice(1), r.actual];
    }
    return h;
  }
  if (
    !Array.isArray(s.practice) ||
    !s.practice.slice(2, 4).every((x) => /^(?:[0-9]|[12][0-9]|30)$/.test(x)) ||
    s.version !== 15 ||
    s.practice.length !== 6 ||
    !s.practice.every((x) => typeof x === "string") ||
    typeof s.shown !== "boolean" ||
    (s.shown && (!s.rounds.length || s.locked)) ||
    !inRange(s.tab, 3) ||
    !inRange(s.lesson, 108) ||
    !inRange(s.step, (traces[s.lesson]?.length ?? 0) + 1) ||
    !inRange(s.mode, 2)
  )
    throw Error();
  s.archive.forEach(check);
  const h = check(s.rounds);
  if (s.locked !== null && !same(s.locked, original(s.locked, h)))
    throw Error();
  lock(s.sandbox, 0);
  if (s.play !== null && !same(s.play, explore(original(s.play, s.sandbox))))
    throw Error();
  if (
    !Array.isArray(s.drafts) ||
    s.drafts.length !== 3 ||
    !s.drafts.every((x) => typeof x === "string") ||
    !s.attempts.every(
      (a) =>
        inRange(a.task, 108) &&
        typeof a.source === "string" &&
        typeof a.note === "string",
    )
  )
    throw Error();
  return s;
}
