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
old.rounds = [first];
old.locked = lock(past(old), 19);
delete old.locked.mean;
const upgraded = restore(JSON.stringify(old));
assert.equal(upgraded.version, 2);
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
console.log("M1 and M2 checks passed");
