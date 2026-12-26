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
assert.deepEqual(ticket, { history: history0, human: 22, baseline: 20 });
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
console.log("model checks passed");
assert.ok(review(" prediction = temperatures[-1]", 1));
assert.throws(() => restore('{"version":2}'));
