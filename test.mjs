import assert from "node:assert/strict";
import {
  start,
  restore,
  past,
  lock,
  reveal,
  miss,
  score,
  review,
  history0,
} from "./model.js";
const s = start();
assert.deepEqual(past(s), [12, 14, 16, 18, 20]);
const ticket = lock(history0, 22);
assert.deepEqual(ticket, {
  history: history0,
  human: 22,
  baseline: 20,
  mean: 16,
  simple: 18,
  weighted: 112 / 6,
  trend: 22,
});
assert.throws(() => reveal(null, 0));
for (const x of [NaN, Infinity, "1", null, 101])
  assert.throws(() => lock(history0, x));
assert.throws(() => lock([], 0));
for (let n = 0; n < 100; n++) {
  const before = past(s),
    t = lock(before, 0),
    r = reveal(t, n);
  assert.equal(t.baseline, before[4]);
  assert.deepEqual(r, reveal(t, n));
  assert.equal(reveal(lock(before, 90), n).actual, r.actual);
  s.rounds.push(r);
  assert.deepEqual(past(s), [...before.slice(1), r.actual]);
}
assert.equal(s.rounds[0].actual, 21);
assert.equal(miss(s.rounds[0], "baseline"), 1);
assert.equal(score([s.rounds[0]], "human"), 21);
assert.deepEqual(restore(JSON.stringify(s)), s);
s.rounds[0].actual = 30;
assert.throws(() => restore(JSON.stringify(s)));
for (const bad of ["5", "4", "-2", "-01", "-1]; print(2) #"])
  assert.ok(review("prediction = temperatures[" + bad + "]", 0));
assert.equal(review("prediction=temperatures[-1]", 1), "");
assert.equal(review("prediction = speeds[-1]", 2), "");
assert.ok(review("prediction = temperatures[-1]", 2));
assert.ok(review(" prediction = temperatures[-1]", 1));
assert.throws(() => restore('{"version":3}'));
import { mean } from "./model.js";
import { assess } from "./average.js";
import traces from "./traces.js";
for (const invalid of [[], [null], ["4"], [Infinity], Array(3)])
  assert.throws(() => mean(invalid));
assert.equal(mean([-5, 0, 5]), 0);
assert.equal(mean([0, 1, 1]), 2 / 3);
assert.equal(mean(history0), traces[7][3].values.prediction);
assert.equal(traces[7][3].types.prediction, "float");
const old = start();
old.version = 1;
delete old.practice;
const first = reveal(ticket, 0);
delete first.mean;
delete first.simple;
delete first.weighted;
delete first.trend;
old.rounds = [first];
old.locked = lock(past(old), 19);
delete old.locked.mean;
delete old.locked.simple;
delete old.locked.weighted;
delete old.locked.trend;
const upgraded = restore(JSON.stringify(old));
assert.equal(upgraded.version, 15);
assert.deepEqual(upgraded.rounds, [first]);
assert.equal(upgraded.locked.mean, undefined);
upgraded.rounds.push(reveal(upgraded.locked, 1));
upgraded.locked = null;
upgraded.rounds.push(reveal(lock(past(upgraded), 20), 2));
assert.deepEqual(restore(JSON.stringify(upgraded)), upgraded);
upgraded.rounds[2].mean = 0;
assert.throws(() => restore(JSON.stringify(upgraded)));
const task = start();
task.lesson = 9;
task.practice[4] = "prediction=count/total";
assert.doesNotMatch(assess(task), /^Correct/);
task.lesson = 10;
task.practice[5] = "prediction=sum(speeds)/3";
assert.doesNotMatch(assess(task), /^Correct/);
import { moving } from "./model.js";
import { reviewWindow, adjust } from "./windows.js";
for (const k of [0, -1, 6, 2.5, "2", NaN])
  assert.throws(() => moving(history0, k, [1, 1]));
for (const ws of [[0, 0], [1, -1], [1], [NaN, 1], [1, "1"], [Infinity, 1]])
  assert.throws(() => moving(history0, 2, ws));
assert.deepEqual(moving(history0, 3, [1, 2, 3]), {
  recent: [16, 18, 20],
  simple: 18,
  weighted: 112 / 6,
  total: 112,
  divisor: 6,
});
assert.equal(moving([-5, 0, 5], 3, [1, 0, 1]).weighted, 0);
assert.equal(
  moving([66, -77, 16, 18, 20], 3, [1, 2, 3]).weighted,
  ticket.weighted,
);
assert.equal(ticket.weighted, traces[14].at(-1).values.prediction);
assert.equal(ticket.simple, traces[11].at(-1).values.prediction);
assert.deepEqual(
  traces[13].filter((f) => f.number === 4).map((f) => f.values.prediction),
  [14, 16, 18],
);
const legacy = start();
legacy.version = 2;
delete legacy.windows;
legacy.locked = lock(history0, 18);
delete legacy.locked.simple;
delete legacy.locked.weighted;
delete legacy.locked.trend;
const v3 = restore(JSON.stringify(legacy));
assert.deepEqual(v3.locked, legacy.locked);
assert.equal(v3.version, 15);
v3.rounds.push(reveal(v3.locked, 0));
v3.locked = lock(past(v3), 19);
assert.deepEqual(restore(JSON.stringify(v3)), v3);
v3.locked.weighted = 0;
assert.throws(() => restore(JSON.stringify(v3)));
adjust(task, 2, 0);
assert.throws(() => adjust(task, "size", 1));
assert.equal(task.windows.size, 3);
const loop = traces[13]
  .slice(0, 5)
  .slice(1)
  .map((f) => f.line)
  .join("\n");
assert.match(reviewWindow(loop, 1), /^Correct/);
assert.match(reviewWindow(loop.replace("    recent", "recent"), 1), /^Line 2/);
assert.match(reviewWindow(loop.replace("3:stop", "3:stop+1"), 1), /^Line 2/);
assert.match(reviewWindow(loop.replace("len(recent)", "3"), 1), /^Line 3/);
assert.doesNotMatch(reviewWindow("recent=temperatures[-3]", 0), /^Correct/);
import { extrapolate } from "./model.js";
import { reviewTrend } from "./trend.js";
for (const invalid of [[], [1, null], [1, Infinity], [true], Array(2)])
  assert.throws(() => extrapolate(invalid));
assert.deepEqual(extrapolate([0]), { change: null, prediction: 0 });
assert.deepEqual(extrapolate([-2, -2]), { change: 0, prediction: -2 });
assert.deepEqual(extrapolate([20, 18]), { change: -2, prediction: 16 });
assert.deepEqual(extrapolate([-100, 100]), { change: 200, prediction: 300 });
assert.equal(ticket.trend, extrapolate([-10, -12, 18, 20]).prediction);
assert.equal(ticket.trend, traces[18].at(-1).values.prediction);
assert.equal(traces[20][1].values.falling, true);
assert.deepEqual(
  traces[21].map((f) => f.number),
  [1, 4, 2, 3, 4, 5],
);
assert.equal(traces[21][3].result, ticket.trend);
assert.equal(traces[21][4].values.change, undefined);
const v3save = start();
v3save.version = 3;
delete v3save.trendLab;
const round = reveal(ticket, 0);
delete round.trend;
v3save.rounds = [round];
v3save.locked = lock(past(v3save), 20);
delete v3save.locked.trend;
const migrated = restore(JSON.stringify(v3save));
assert.equal(migrated.version, 15);
assert.deepEqual(migrated.rounds, v3save.rounds);
assert.deepEqual(migrated.locked, v3save.locked);
migrated.locked.trend = 0;
assert.throws(() => restore(JSON.stringify(migrated)));
const fn = traces[21][0].source.slice(0, 3).join("\n");
assert.match(reviewTrend(fn, 1), /^Correct/);
assert.match(
  reviewTrend(fn.replace("latest - previous", "previous - latest"), 1),
  /^Line 2/,
);
assert.match(reviewTrend(fn.replace("return", "print"), 1), /^Line 3/);
assert.match(reviewTrend(fn.replace("    change", "change"), 1), /^Line 2/);
import { measures, reviewError, checkMath } from "./errors.js";
for (const bad of [[], [NaN], [Infinity], [null], Array(2), ["2"]])
  assert.throws(() => measures(bad));
assert.deepEqual(measures([2, -2]), { bias: 0, mae: 2, mse: 4, rmse: 2 });
assert.deepEqual(measures([0]), { bias: 0, mae: 0, mse: 0, rmse: 0 });
assert.equal(measures([-1, -3]).bias, -2);
assert.equal(measures([1, 1, 0]).mae, 2 / 3);
const A = measures([0, 0, 0, 6]),
  B = measures([2, -2, 2, -2]);
assert.ok(A.mae < B.mae && A.rmse > B.rmse);
for (const k of Object.keys(A)) assert.equal(A[k], traces[29].at(-1).values[k]);
assert.equal(B.mae, traces[26].at(-1).values.mae);
assert.equal(B.mse, traces[27].at(-1).values.mse);
assert.equal(B.rmse, traces[27].at(-1).values.rmse);
assert.equal(measures([0, 0, 0, 4]).rmse, B.rmse);
assert.equal(measures([0, 0, 0, 8]).mae, B.mae);
for (const key of [
  "human",
  "baseline",
  "mean",
  "simple",
  "weighted",
  "trend",
]) {
  const completed = s.rounds.slice(1);
  assert.equal(
    measures(completed.map((r) => r.actual - r[key])).mae,
    score(completed, key),
  );
}
const v4 = start();
v4.version = 4;
delete v4.errors;
v4.locked = ticket;
const fifth = restore(JSON.stringify(v4));
assert.deepEqual(fifth.locked, ticket);
assert.equal(fifth.version, 15);
fifth.errors.miss = 13;
assert.throws(() => restore(JSON.stringify(fifth)));
assert.match(checkMath(["0", "3", "9", "3"]), /^Correct/);
assert.doesNotMatch(checkMath(["", "3", "9", "3"]), /^Correct/);
assert.match(reviewError("mae=abs(sum(errors)/len(errors))", 0), /^Line 1/);
assert.match(
  reviewError("errors=actual-forecast\nmae=np.abs(np.mean(errors))", 2),
  /^Line 2/,
);
assert.match(
  reviewError("errors=actual-forecast\nmae=np.mean(np.abs(errors))", 2),
  /^Correct/,
);
import { dailyPrefix, groups, reports, reviewTime } from "./time.js";
const log = reports();
for (let cut = 1; cut <= 6; cut++) {
  for (const fill of [true, false]) {
    const prefix = dailyPrefix(log, cut, fill);
    const edited = log.map((r) =>
      r.date > prefix.at(-1).date ? { ...r, value: 99 } : r,
    );
    assert.deepEqual(dailyPrefix(edited, cut, fill), prefix);
    assert.deepEqual(dailyPrefix([...log].reverse(), cut, fill), prefix);
    assert.deepEqual(dailyPrefix(log, 6, fill).slice(0, cut), prefix);
    assert.equal(groups(prefix).length, Math.floor(cut / 2));
  }
}
const raw = dailyPrefix(log, 4, false);
const filled = dailyPrefix(log, 4, true);
assert.equal(raw[0].value, 0);
assert.equal(raw[2].value, null);
assert.equal(filled[2].observed, null);
assert.equal(filled[2].value, 4);
assert.equal(raw[3].count, 2);
assert.equal(
  dailyPrefix(
    log.filter((r) => r.value !== 0),
    1,
    true,
  )[0].value,
  null,
);
assert.throws(() =>
  dailyPrefix([...log, { date: "2025-01-04", value: 7 }], 4, false),
);
assert.throws(() => dailyPrefix([{ date: "2025-02-31", value: 2 }], 4, false));
assert.throws(() => dailyPrefix(log, 7, true));
assert.equal(traces[33].at(-1).output, "2");
assert.deepEqual(
  raw.map((d) => [d.date, d.value]),
  traces[36][0].values.daily.rows,
);
assert.deepEqual(
  filled.map((d) => [d.date, d.value]),
  traces[36][1].values.filled.rows,
);
assert.deepEqual(
  groups(filled).map((p) => p.mean),
  traces[37][0].values.pairs.rows.map((r) => r[1]),
);
assert.deepEqual(
  groups(filled).map((p) => p.count),
  traces[37][1].values.counts.rows.map((r) => r[1]),
);
assert.deepEqual(
  groups(raw).map((p) => p.mean),
  [2, 8],
);
assert.match(
  reviewTime("daily = ordered.asfreq('D')\nfilled = daily.bfill()", 1),
  /^Line 2/,
);
assert.match(
  reviewTime("daily = ordered.asfreq('D')\nfilled = daily.ffill()", 1),
  /^Correct/,
);
assert.doesNotMatch(
  reviewTime('pairs = power.resample("2D").mean()', 2),
  /^Correct/,
);
const v5 = start();
v5.version = 5;
delete v5.time;
v5.locked = ticket;
const sixth = restore(JSON.stringify(v5));
assert.equal(sixth.version, 15);
assert.deepEqual(sixth.locked, ticket);
sixth.time.cut = 7;
assert.throws(() => restore(JSON.stringify(sixth)));
import {
  defaults as gridDefaults,
  history as gridHistory,
  reading as gridReading,
  seasonal,
  compare as gridCompare,
  forecasts as gridForecasts,
  decompose,
} from "./grid.js";
import { reviewSeason } from "./seasons.js";
{
  const g = gridDefaults(),
    h = gridHistory(g);
  assert.equal(h.length, 336);
  assert.deepEqual(h, gridHistory(gridDefaults()));
  assert.notDeepEqual(h, gridHistory({ ...g, seed: 43 }));
  assert.equal(gridReading(g, 336), 107);
  assert.deepEqual(gridForecasts(h), [h[335], h[312], h[168]]);
  assert.equal(seasonal([0, 5], 2), 0);
  assert.equal(seasonal([1], 2), null);
  assert.equal(seasonal([null, 1], 2), null);
  for (const p of [0, -1, 1.5, "24"]) assert.throws(() => seasonal(h, p));
  const clean = gridHistory({ ...g, noise: 0 });
  clean.forEach((value, i) => {
    const parts = decompose(clean, i);
    assert.equal(parts.trend, 100 + Math.floor(i / 24));
    assert.equal(parts.residual, 0);
    assert.equal(
      Object.values(parts).reduce((a, b) => a + b),
      value,
    );
    assert.equal(gridReading({ ...g, trend: 2 }, i) - h[i], Math.floor(i / 24));
  });
  assert.equal(gridCompare(clean).mae[2], 7);
  const repeat = { ...g, noise: 0, trend: 0 };
  assert.equal(gridCompare(gridHistory(repeat)).mae[2], 0);
  assert.equal(gridCompare(gridHistory({ ...repeat, weekly: 0 })).mae[1], 0);
  assert.deepEqual(
    gridCompare(gridHistory({ ...repeat, weekly: 0, daily: 0 })),
    { count: 168, mae: [0, 0, 0] },
  );
  assert.deepEqual(gridCompare([...Array(168).fill(1), 5]), {
    count: 1,
    mae: [4, 4, 4],
  });
  const missing = gridHistory({ ...g, gap: true });
  assert.equal(gridCompare(missing).count, 165);
  assert.equal(decompose(missing, 168), null);
  assert.equal(gridForecasts(missing)[2], null);
  const old = start();
  old.version = 6;
  delete old.station;
  delete old.grid;
  const migrated = restore(JSON.stringify(old));
  assert.deepEqual(migrated.grid, g);
  Object.assign(migrated.grid, { guess: 105, ticket: gridForecasts(h) });
  assert.deepEqual(restore(JSON.stringify(migrated)), migrated);
  migrated.grid.ticket[1]++;
  assert.throws(() => restore(JSON.stringify(migrated)));
  assert.match(
    reviewSeason("period = 7\nprediction = demand[-period]", 1),
    /^Line 1/,
  );
  assert.match(
    reviewSeason("period = 7\nprediction = visitors[period]", 2),
    /^Line 2/,
  );
}
console.log("Oracle M1–M7 checks passed");
import {
  initialTest,
  forecastsAt,
  evaluate,
  report,
  demand,
  setting,
} from "./backtest.js";
import { reviewTest } from "./testing.js";
{
  const b = initialTest();
  assert.throws(() => evaluate(b, true));
  assert.throws(() => evaluate({ ...b, horizon: 0 }));
  const ramp = Array.from({ length: 16 }, (_, i) => i + 1);
  assert.deepEqual(evaluate(b, false, ramp).mae, [1, 6.25]);
  assert.deepEqual(
    evaluate({ ...b, rolling: true }, false, ramp).mae,
    [1, 2.5],
  );
  assert.equal(report(b).test, null);
  assert.deepEqual(forecastsAt([1, 2, 3, 4, 5], 5, true), [5, 3.5]);
  assert.throws(() => forecastsAt([1, null, 3, 4], 4, false));
  for (const horizon of [1, 2, 3])
    for (const rolling of [true, false]) {
      const config = { ...b, horizon, rolling, final: true };
      assert.deepEqual(
        evaluate(config),
        evaluate(config, false, demand.slice(0, 16)),
      );
      for (const final of [true, false]) {
        const { rows } = evaluate(config, final);
        assert.equal(rows.length, 9 - horizon);
        assert.equal(rows[0].stop, final ? 16 : 8);
        assert.equal(rows.at(-1).target, final ? 24 : 16);
        for (const row of rows) {
          const changed = demand.map((v, i) => (i >= row.stop ? 999 : v));
          assert.deepEqual(
            forecastsAt(changed, row.stop, rolling),
            row.prediction,
          );
          assert.equal(row.target - row.stop, horizon);
          assert.equal(row.actual, demand[row.target - 1]);
        }
      }
    }
  const old = start();
  old.version = 7;
  delete old.test;
  const migrated = restore(JSON.stringify(old));
  assert.deepEqual(migrated.test, b);
  Object.assign(migrated.test, { final: true, runs: [setting(b)] });
  assert.deepEqual(restore(JSON.stringify(migrated)), migrated);
  migrated.test.horizon = 0;
  assert.throws(() => restore(JSON.stringify(migrated)));
  assert.match(reviewTest("past = orders[:stop + 1]", 0), /tomorrow/);
  assert.match(reviewTest("target = stop + horizon", 2), /list position/);
}
console.log("M8 backtests passed");
import { footballStart, results, ballReview, line } from "./football.js";
{
  const f = footballStart();
  assert.ok(
    results({ ...f, stage: 1 }).rows.every(
      (r) => !("actual" in r) && !("win" in r),
    ),
  );
  const fit = traces[59].at(-1).values,
    cls = traces[60].at(-1).values;
  assert.deepEqual(fit.X, cls.X);
  assert.deepEqual(fit.next_games, cls.next_games);
  assert.equal(traces[59][3].values.model, "unfitted");
  assert.deepEqual(traces[59][4].values.model, {
    coefficient: [0.5],
    intercept: 0,
  });
  assert.deepEqual(
    fit.next_games.map(([x]) => line(fit, x)),
    fit.predictions,
  );
  assert.deepEqual(cls.classes, [0, 1]);
  assert.equal(traces[60].at(-1).output, "0.28");
  const seen = results({ ...f, stage: 2 }),
    changed = results({ ...f, stage: 2, shift: true });
  assert.equal(seen.model, 0);
  assert.equal(seen.baseline, 1);
  assert.equal(changed.model, 1);
  assert.equal(changed.baseline, 0);
  assert.equal(seen.accuracy, 1);
  assert.equal(changed.accuracy, 2 / 3);
  assert.ok(Math.abs(seen.brier - 0.0550602) < 0.000001);
  assert.ok(changed.brier > seen.brier);
  for (const key of ["prediction", "manual", "probability", "baseline"])
    assert.deepEqual(
      seen.rows.map((r) => r[key]),
      changed.rows.map((r) => r[key]),
    );
  const old = start();
  old.version = 8;
  delete old.ball;
  const migrated = restore(JSON.stringify(old));
  assert.deepEqual(migrated.ball, f);
  migrated.ball.slope = 100;
  assert.throws(() => restore(JSON.stringify(migrated)));
  assert.match(ballReview("model.predict(X, goals)", 0), /fit/);
  assert.match(ballReview("energy = robot.predict([5])", 2), /outer/);
}
console.log("M9 model checks passed");
import {
  readings,
  features,
  weekday,
  initialMission,
  predict as missionPredict,
  validation as missionValidation,
} from "./telemetry.js";
import { missionReview } from "./mission.js";
{
  assert.deepEqual(features([4, 6, 8]), [8, 6, 0]);
  assert.deepEqual(features([0, 0, 0, 0, 0]), [0, 0, 1]);
  assert.equal(weekday(6), "Sun");
  assert.equal(weekday(7), "Mon");
  assert.throws(() => features([1, 2]));
  assert.throws(() => features([0, null, 0]));
  assert.throws(() => missionPredict(readings, 14, 0));
  assert.throws(() => missionValidation(readings.slice(0, 20)));
  assert.deepEqual(missionValidation(), [15 / 7, 18 / 7, 8 / 7, 5 / 7]);
  const day = missionPredict(readings, 14, 3);
  assert.deepEqual(day.input, [3, 14 / 3, 0]);
  assert.deepEqual(day.best.x, [4, 5, 0]);
  assert.equal(day.best.target, 8);
  assert.equal(day.best.use, 7);
  assert.equal(day.charge, 89);
  assert.equal(day.remaining, 82);
  assert.ok(Math.abs(day.ranges[1] - 11 / 3) < 1e-12);
  const flat = missionPredict([...Array(13).fill(0), 100], 14, 2);
  assert.deepEqual(flat.ranges, [0, 0]);
  assert.equal(flat.best.target, 4);
  assert.ok(Number.isFinite(flat.best.distance));
  for (let stop = 14; stop <= 20; stop++) {
    for (let count = 1; count <= 3; count++) {
      const p = missionPredict(readings, stop, count);
      assert.deepEqual(p, missionPredict(readings.slice(0, stop), stop, count));
      assert.deepEqual(
        p,
        missionPredict(
          readings.map((v, i) => (i < stop ? v : v + 500)),
          stop,
          count,
        ),
      );
      assert.ok(p.best.target <= stop);
      assert.equal(p.best.use, readings[p.best.target - 1]);
      assert.deepEqual(
        p.best.x,
        features(readings.slice(0, p.best.target - 1)).slice(0, count),
      );
    }
  }
  const old = start();
  old.version = 9;
  delete old.mission;
  const migrated = restore(JSON.stringify(old));
  assert.deepEqual(migrated.mission, initialMission());
  migrated.mission.stop = 21;
  assert.throws(() => restore(JSON.stringify(migrated)));
  assert.match(missionReview(initialMission().drafts[0], 0), /End before/);
  assert.match(missionReview("row = [average, lag, weekend]", 1), /order/);
  assert.equal(traces[64][3].values.lag, 8);
  assert.equal(traces[64][4].values.target, 3);
  assert.equal(traces[66][2].types.weekend, "bool");
}
console.log("M10 feature checks passed");
import supply from "./supply-data.js";
import { initialCup, cupReport, compareCup, cupReview } from "./competition.js";
{
  const c = initialCup();
  const preview = cupReport(c);
  assert.equal(preview.testRun, null);
  assert.equal(preview.seed, 42);
  assert.equal(preview.validationRun.rows.at(-1).day, 35);
  assert.equal(preview.validationRun.scores[0].method, "Random forest");
  assert.equal(
    cupReport({ ...c, locked: true }).testRun.scores[0].method,
    "Last day",
  );
  assert.equal(supply.runs[8].train[0], 0);
  assert.equal(supply.runs[1].leaves, 2);
  assert.equal(supply.runs[8].leaves, 19);
  for (const depth of [1, 3, 8]) {
    const run = supply.runs[depth];
    assert.equal(run.split, 2);
    assert.equal(run.threshold, 0.5);
    for (const final of [false, true]) {
      const { rows, scores } = compareCup(depth, final);
      assert.equal(rows.length, 7);
      assert.equal(scores.length, 5);
      rows.forEach(({ day, forecasts, actual }, i) => {
        assert.equal(day, (final ? 36 : 29) + i);
        assert.equal(actual, supply.orders[day - 1]);
        assert.equal(forecasts[0], supply.orders[day - 2]);
        assert.equal(forecasts[1], supply.orders[day - 8]);
        assert.deepEqual(
          forecasts.slice(2),
          run.forecasts.map((a) => a[day - 29]),
        );
      });
      assert.equal(scores.find((r) => r.index === 0).mae, final ? 6 : 25 / 7);
      assert.equal(
        scores.find((r) => r.index === 1).mae,
        final ? 71 / 7 : 13 / 7,
      );
      assert.ok(scores.every((row, i) => !i || row.mae >= scores[i - 1].mae));
    }
  }
  assert.equal(compareCup(8).scores.find((r) => r.index === 2).mae, 2);
  assert.ok(compareCup(1).scores.find((r) => r.index === 2).mae < 2);
  const old = start();
  old.version = 10;
  delete old.cup;
  const saved = restore(JSON.stringify(old));
  assert.deepEqual(saved.cup, c);
  saved.cup.locked = true;
  saved.station = 5;
  assert.deepEqual(restore(JSON.stringify(saved)), saved);
  saved.cup.depth = 3;
  assert.throws(() => restore(JSON.stringify(saved)));
  assert.match(cupReview(c.drafts[0], 0), /Divide/);
  assert.match(cupReview("prediction = rate * miss", 1), /old/);
  assert.deepEqual(
    traces[72].map((r) => r.number),
    [1, 2, 5, 6],
  );
  assert.equal(traces[74][4].values.prediction, 8);
  assert.equal(traces[75][4].values.tree.threshold, 0.5);
}
console.log("M11 benchmark checks passed");
import statsData from "./stat-data.js";
import {
  initialStats,
  autocorrelation,
  changes,
  predictions,
  summary,
  statsReview,
} from "./statistics.js";
{
  assert.deepEqual(changes([10, 12, 11]), [2, -1]);
  assert.equal(autocorrelation([1, 2, 3]), 0);
  assert.equal(autocorrelation([5, 5, 5]), null);
  assert.ok(Math.abs(autocorrelation([2, 4, 2]) + 2 / 3) < 1e-12);
  const { temps, rows, alphas } = statsData;
  assert.equal(rows.length, 8);
  rows.forEach((row, i) => {
    const stop = i + 14;
    assert.equal(row.stop, stop);
    assert.equal(row.actual, temps[stop]);
    const past = temps.slice(0, stop);
    assert.ok(
      Math.abs(
        past.at(-1) + row.coefficient * changes(past).at(-1) - row.level,
      ) < 1e-5,
    );
    alphas.forEach((alpha, j) => {
      const values = predictions(row, j);
      assert.equal(values[0], temps[stop - 1]);
      assert.equal(
        values[1],
        (temps[stop - 3] + temps[stop - 2] + temps[stop - 1]) / 3,
      );
      const smooth = past
        .slice(1)
        .reduce((level, x) => level + alpha * (x - level), past[0]);
      assert.ok(Math.abs(values[2] - smooth) < 1e-10);
      assert.equal(values[3], row.level);
    });
  });
  assert.equal(summary(1).mae[0], 1.5);
  assert.equal(summary(1).mae[3].toFixed(2), "1.25");
  assert.equal(predictions(statsData.constant, 0), null);
  assert.deepEqual(
    summary(1, [statsData.constant, rows[0]]),
    summary(1, [rows[0]]),
  );
  assert.deepEqual(summary(1, [statsData.constant]), {
    count: 0,
    mae: [null, null, null, null],
  });
  assert.equal(traces[83].at(-1).values.prediction, rows[0].level);
  assert.equal(traces[80][4].values.level, 12);
  const old = start();
  old.version = 11;
  delete old.stats;
  const migrated = restore(JSON.stringify(old));
  assert.deepEqual(migrated.stats, initialStats());
  migrated.stats.index = 8;
  assert.throws(() => restore(JSON.stringify(migrated)));
  assert.match(statsReview(initialStats().drafts[0], 0), /Subtract/);
  assert.match(statsReview("prediction = altitude - change", 2), /Add/);
}
console.log("M12 statistical checks passed");
import neuro from "./neural-data.js";
import {
  neuron,
  examples,
  costs,
  errors as netErrors,
  netReview,
  neuralStart,
} from "./neural.js";
{
  assert.deepEqual(costs, [0, 0, 22, 76]);
  assert.equal(examples.length, 8);
  examples.forEach(({ past, actual, forecasts }, j) => {
    assert.deepEqual(past, neuro.values.slice(j + 21, j + 24));
    assert.equal(actual, neuro.values[j + 24]);
    assert.equal(forecasts[0], past[2]);
    assert.equal(forecasts[1], (past[0] + past[1] + past[2]) / 3);
  });
  assert.deepEqual(netErrors.slice(0, 2), [2.125, 1.625]);
  assert.deepEqual(
    netErrors.slice(2).map((x) => x.toFixed(3)),
    ["1.160", "1.144"],
  );
  for (const m of neuro.models) assert.equal(m.losses.length, 41);
  assert.deepEqual(neuron(0, 0.1), {
    weight: 1,
    prediction: 2,
    loss: 4,
    gradient: -8,
  });
  assert.equal(neuron(1, 0.1).weight, 1.8);
  assert.ok(neuron(10, 0.1).loss < neuron(10, 0.01).loss);
  assert.equal(traces[91][6].values["weight.grad"], -8);
  assert.equal(traces[91][6].values.weight, 1);
  assert.equal(traces[91].at(-1).output, "1.8");
  assert.deepEqual(traces[89][3].values.batch, [
    [[4], [6], [8]],
    [[6], [8], [6]],
  ]);
  assert.match(netReview(neuralStart().drafts[0], 0), /Stop/);
  assert.match(netReview("loss = prediction - actual ** 2", 1), /Group/);
  const old = start();
  old.version = 12;
  delete old.net;
  const upgraded = restore(JSON.stringify(old));
  assert.deepEqual(upgraded.net, neuralStart());
  upgraded.net.step = 11;
  assert.throws(() => restore(JSON.stringify(upgraded)));
}
console.log("M13 neural checks passed");
import {
  initialRisk,
  market,
  quantile,
  describe,
  calibrate,
  paths,
  evaluateRisk,
} from "./uncertainty.js";
import { riskReview } from "./market.js";
{
  const r = initialRisk(),
    sample = market(r),
    shifted = market({ ...r, shift: true });
  assert.deepEqual(sample, market(r));
  assert.deepEqual(shifted.slice(0, 41), sample.slice(0, 41));
  assert.equal(quantile([9, 2, 4, 8], 0.5), 6);
  assert.equal(quantile([2, 4, 6], 0.25), 3);
  assert.throws(() => quantile([], 0));
  assert.throws(() => quantile([1, null], 0.5));
  assert.throws(() => quantile([1], 2));
  assert.deepEqual(describe([2, 6]), {
    median: 4,
    range: 4,
    variance: 4,
    sd: 2,
    correlation: null,
  });
  assert.equal(describe([2, 4, 2]).correlation, -1);
  assert.equal(describe([1, 2, 3]).correlation, 1);
  assert.throws(() => calibrate([1, 2], 80));
  assert.throws(() => calibrate(sample, 80));
  const misses = calibrate(sample.slice(0, 41), 80).residuals;
  assert.equal(misses.length, 40);
  const simulated = paths(98, misses, 42);
  assert.equal(simulated.length, 200);
  assert.deepEqual(simulated, paths(98, misses, 42));
  assert.notDeepEqual(simulated, paths(98, misses, 17));
  for (const path of simulated) {
    assert.equal(path.length, 6);
    assert.equal(path[0], 98);
    for (let i = 1; i < 6; i++)
      assert.ok(misses.includes(path[i] - path[i - 1]));
  }
  for (const seed of [17, 42, 91])
    for (const shift of [true, false]) {
      const series = market({ seed, shift });
      for (let step = 0; step < 20; step++) {
        let previous = [0, 0];
        for (const level of [50, 80, 90]) {
          const output = evaluateRisk(series, level, step);
          assert.deepEqual(
            output,
            evaluateRisk(series.slice(0, 41 + step), level, step),
          );
          assert.equal(output.next.actual, null);
          assert.equal(output.next.day, 42 + step);
          assert.equal(output.closed.length, step);
          output.next.bands.forEach(([low, high], j) => {
            assert.ok(high - low >= previous[j]);
            previous[j] = high - low;
          });
        }
      }
    }
  assert.deepEqual(
    evaluateRisk(sample, 80, 20).scores.map((s) => s.hits),
    [18, 16],
  );
  assert.deepEqual(
    evaluateRisk(shifted, 80, 20).scores.map((s) => s.hits),
    [17, 8],
  );
  const flat = evaluateRisk(Array(61).fill(10), 90, 20);
  assert.equal(flat.next, null);
  assert.deepEqual(flat.scores, [
    { hits: 20, width: 0 },
    { hits: 20, width: 0 },
  ]);
  assert.equal(traces[101][3].values.inside, true);
  assert.equal(traces[98][5].values.deviation, 2);
  assert.match(riskReview(r.drafts[0], 0), /actual/);
  const old = start();
  old.version = 13;
  delete old.risk;
  const migrated = restore(JSON.stringify(old));
  assert.deepEqual(migrated.risk, r);
  migrated.risk.step = 21;
  assert.throws(() => restore(JSON.stringify(migrated)));
}
console.log("M14 uncertainty checks passed");
import {
  parseSeries,
  project,
  estimate,
  prepare,
  advanceProject,
  evaluateProject,
  reportProject,
  markReplays,
  validateWork,
  initialWork,
  fields,
} from "./engineer.js";
{
  const dates = Array.from({ length: 42 }, (_, i) =>
    new Date(Date.UTC(2024, 1, 1 + i)).toISOString().slice(0, 10),
  );
  const csv =
    "date,value\n" +
    dates.map((d, i) => d + "," + (i === 3 ? "" : i)).join("\n");
  const rows = parseSeries("\uFEFF" + csv.replaceAll("\n", "\r\n"));
  assert.equal(rows[28][0], "2024-02-29");
  assert.equal(rows[0][1], 0);
  assert.equal(rows[3][1], null);
  assert.equal(prepare(rows, 0)[3], 2);
  assert.equal(prepare(rows, 1)[3], 1);
  for (const bad of [
    "date,value",
    csv.replace("date", "bad"),
    csv.replace(dates[1], dates[0]),
    csv.replace(dates[28], "2024-02-30"),
    csv.replace(",0\n", ",\n"),
    csv.replace(",41", ","),
    csv.replace(",40", ",NaN"),
    csv.replace(",39", ",=NOW()"),
    csv.replace(",38", ",1,2"),
    csv.replace(",37", ",1000001"),
    csv.repeat(200),
  ])
    assert.throws(() => parseSeries(bad));
  const seq = [1, 2, 3, 4, 5, 6, 7];
  assert.equal(estimate(seq, 2, 3), 9);
  assert.equal(estimate(seq, 3, 2), 3);
  assert.equal(estimate(seq, 2, 0), 6);
  assert.equal(estimate(seq, 1, 1), 4);
  for (const horizon of [1, 2, 3])
    for (const first of [0, 1, 2, 3])
      for (const baseline of [0, 1])
        for (const prep of [0, 1]) {
          const p = { ...project(2, rows), horizon, first, baseline, prep };
          assert.throws(() => evaluateProject(p, 0, true));
          assert.throws(() => reportProject(p));
          const v = evaluateProject(p, 0);
          const changed = {
            ...p,
            rows: p.rows.map(([d, x], i) => [d, i >= 32 ? -999 : x]),
          };
          assert.deepEqual(evaluateProject(changed, 0), v);
          p.stage = 3;
          assert.throws(() => evaluateProject(p, 1, true));
          for (const test of [false, true]) {
            const result = evaluateProject(p, 0, test);
            assert.equal(result.rows.length, 11 - horizon);
            const start = test ? 32 : 22;
            for (const [j, row] of result.rows.entries()) {
              const cutoff = start + j;
              assert.equal(row.origin, dates[cutoff - 1]);
              assert.equal(row.target, dates[cutoff + horizon - 1]);
              const future = {
                ...p,
                rows: p.rows.map(([d, x], i) => [d, i >= cutoff ? 999 : x]),
              };
              const perturbed = evaluateProject(future, 0, test).rows[j];
              assert.equal(perturbed.forecast, row.forecast);
              assert.equal(perturbed.baseline, row.baseline);
            }
          }
        }
  const p = project(0);
  assert.throws(() => advanceProject(p));
  for (const k of fields) p[k] = "Independent evidence";
  advanceProject(p);
  p.second = p.first;
  assert.throws(() => advanceProject(p));
  p.second = 2;
  p.horizon = 2;
  p.winner = 1;
  advanceProject(p);
  advanceProject(p);
  advanceProject(p);
  const report = reportProject(p);
  assert.equal(report.final.rows.length, 9);
  assert.equal(report.attempts[0].baselineMae, report.attempts[1].baselineMae);
  assert.equal(report.selectedAttempt, 2);
  assert.equal(report.learner.code, p.code);
  const work = {
    active: 1,
    projects: [p, project(0), project(1), project(2, rows)],
  };
  markReplays(work);
  assert.equal(work.projects[1].replay, true);
  assert.equal(work.projects[2].replay, false);
  validateWork(work);
  const old = start();
  old.version = 14;
  delete old.work;
  const migrated = restore(JSON.stringify(old));
  assert.deepEqual(migrated.work, initialWork());
  migrated.work = work;
  migrated.station = 9;
  assert.deepEqual(restore(JSON.stringify(migrated)), migrated);
  p.rows[0][1] = 1000;
  assert.throws(() => restore(JSON.stringify(migrated)));
  assert.equal(traces[106].at(-1).output, "1");
}
console.log("M15 independent project checks passed");
