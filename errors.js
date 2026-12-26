export const errorNames = [
  "Prediction errors",
  "Distance and bias",
  "Squares and square roots",
  "When rankings change",
  "Measure with NumPy",
  "Repair cancellation",
  "Write an error metric",
  "Transfer to energy demand",
];
export const errorNotes = {
  26: [
    "Forecasts of 18°C and 22°C both missed 20°C. Does a perfect average signed error mean perfect forecasts?",
    "Store the two differences, actual minus forecast, in day order. The minus sign on −2 means the forecast was too high.",
    "sum gives 2 + (−2) = 0. Divide by two days for a mean signed error of zero. We call this bias. Repeated positive errors suggest forecasts that run low.",
    "Index 0 picks the first error. abs measures distance from zero, so +2 becomes 2.",
    "Index 1 picks −2. abs removes the direction, giving 2 again. Taking abs only after adding would hide both misses.",
    "Parentheses add the two distances before division. Mean absolute error (MAE) is (2 + 2) ÷ 2 = 2°C. Without parentheses Python divides just the second distance first.",
    "print displays the average miss, 2.0. Compare bias and MAE together. Two days alone cannot establish a lasting pattern.",
  ],
  27: [
    "If one big miss can leave a grid short of power, we might care more about that miss. Squaring gives large errors extra influence.",
    "import makes Python’s built-in math library available under its name. Without this line Python will not know math when we ask for a square root.",
    "Use the same two signed errors. Both are in degrees Celsius.",
    "Index 0 selects 2. Two stars mean raise to a power. A power of 2 multiplies the number by itself. 2 × 2 = 4.",
    "Index 1 selects −2. Multiplying two negatives gives a positive. (−2) × (−2) = 4. In Python write (-2) ** 2 for a literal negative base. Without those parentheses, -2 ** 2 gives −4.",
    "Add the squares, then divide by the number of days. Mean squared error (MSE) is (4 + 4) ÷ 2 = 4°C². The unit is squared because we multiplied degrees by degrees.",
    "The dot selects sqrt from math. Its input is the mean square. Its answer is the nonnegative number that multiplies by itself to give 4. Root mean squared error (RMSE) is 2°C.",
    "print shows 2.0. RMSE and MAE match here because the two distances are equal. Try unequal distances in the next experiment.",
  ],
  29: [
    "NumPy is a library for calculating across many numbers together. Repeat the four-day experiment with one large miss. This is a fixed recording, independent of the live controls.",
    "import loads NumPy. as gives it the short name np. A module is a collection of tools. Unlike math, NumPy is installed separately on the recording computer.",
    "The dot selects array. Parentheses pass a list of four actual readings. np.array returns a numerical array (ndarray) that can do arithmetic on each entry.",
    "Make another array of forecasts for those same days. Check order and length first. Equal lengths alone cannot detect misaligned dates.",
    "Subtract matching entries together. This is vectorisation. The fourth pair gives 20 − 14 = 6. Ordinary Python lists cannot be subtracted like this.",
    "np.mean adds the errors and divides by four. A positive 1.5°C means forecasts ran low on average. float64 is NumPy’s decimal number type here.",
    "Start inside. np.abs turns each error into a distance. np.mean averages those distances, giving 1.5°C. A loop could do this one reading at a time.",
    "Two stars square every entry. The final square is 36. Mean squared error is 36 ÷ 4 = 9°C².",
    "np.sqrt returns the square root of 9. RMSE is 3°C. This emphasises the big miss more than MAE does.",
    "print shows 3.0. NumPy saves repeated work on large arrays. Plain Python is often clearer for a few numbers. Neither approach checks your dates for you.",
  ],
};
export function measures(errors) {
  if (
    !Array.isArray(errors) ||
    !errors.length ||
    !Array.from(errors).every(Number.isFinite)
  )
    throw Error("Supply at least one finite error.");
  const avg = (fn) => errors.reduce((sum, e) => sum + fn(e), 0) / errors.length;
  const mse = avg((e) => e * e);
  return { bias: avg((e) => e), mae: avg(Math.abs), mse, rmse: Math.sqrt(mse) };
}
const fmt = (x) => +x.toFixed(2);
const signed = (x) => (x > 0 ? "+" + fmt(x) : String(fmt(x)));
const metrics = ["bias", "mae", "mse", "rmse"];
function row(name, m) {
  return `<tr><th scope="row">${name}</th>${metrics.map((k) => `<td>${k === "bias" ? signed(m[k]) : fmt(m[k])}</td>`).join("")}</tr>`;
}
function table(rows) {
  return `<div class="metrics"><table><thead><tr><th>Rule</th><th>Bias</th><th>MAE</th><th>MSE</th><th>RMSE</th></tr></thead><tbody>${rows.join("")}</tbody></table><p>All values in °C except MSE in °C². Positive bias means forecasts ran low. Negative means they ran high.</p></div>`;
}
export function scorecard(rows, keys, labels) {
  return `<details class="scoreDetail"><summary>Compare error metrics</summary>${table(keys.map((k) => row(labels[k].split(" ").at(-1), measures(rows.map((r) => r.actual - r[k])))))}<p>Same revealed days, in MAE order. Bias can hide opposite misses. MSE and RMSE give larger misses more influence. A short run is weak evidence of systematic bias.</p></details>`;
}
function bars(values) {
  const scale = Math.max(2, ...values.map(Math.abs));
  return `<div class="missplot">${values.map((v, i) => `<div><small>Day ${i + 1}</small><div class="axis"><span class="${v < 0 ? "negative" : "positive"}" style="width:${(48 * Math.abs(v)) / scale}%"></span></div><strong>${signed(v)}°</strong></div>`).join("")}<div><small>High</small><span>← 0 →</span><small>Low</small></div></div>`;
}
export function errorReference(l, step) {
  const vector = l === 29,
    errors = vector ? [0, 0, 0, 6] : [2, -2];
  return `<h2>${vector ? "Four aligned days" : "Two equal misses"}</h2><p>Actual minus forecast · °C</p>
 ${bars(errors)}
 <table class="breakdown"><tr><th>Day</th><th>Error</th><th>Distance</th><th>Square</th></tr>${errors.map((e, i) => `<tr><td>${i + 1}</td><td>${signed(e)}</td><td>${Math.abs(e)}</td><td>${e * e}</td></tr>`).join("")}</table>
 <p>${l === 26 ? "Keep the sign for bias. Remove it before averaging for MAE." : l === 27 ? "√ means square root. √4 = 2 because 2 × 2 = 4." : "Observations · 20, 20, 20, 20<br>Forecasts · 20, 20, 20, 14"}</p>
 ${step >= 4 ? table([row("Set", measures(errors))]) : ""}`;
}
export function manual(s, btn) {
  return `<div class="grid"><section><b class="eyebrow">M5 · BY HAND</b><h2>Can two misses cancel?</h2>
 <p>You predicted 18°C on Monday and 22°C on Tuesday. Both days reached 20°C. Subtract each forecast from the actual reading.</p>
 ${bars([2, -2])}
 <code>20 − 18 = +2 &nbsp; · &nbsp; 20 − 22 = −2</code>
 <p><strong>Bias</strong> keeps direction. Add the errors and divide by two. (+2 − 2) ÷ 2 = 0°C. Zero hides both misses. Positive errors mean the forecast was low. Negative errors mean it was high.</p>
 <p><strong>Mean absolute error (MAE)</strong> counts distance. Both forecasts were two degrees away. (2 + 2) ÷ 2 = 2°C.</p>
 <p><strong>Mean squared error (MSE)</strong> multiplies each miss by itself first. Both 2 × 2 and (−2) × (−2) give 4. The average is 4°C², measured in squared degrees.</p>
 <p><strong>Root mean squared error (RMSE)</strong> returns to degrees. Which nonnegative number times itself makes 4? The answer is 2, so √4 = 2°C here.</p></section>
 <section><h2>Your turn</h2><p>Both days reached 10°C. You predicted 7°C then 13°C. Work out the two errors first.</p>
 ${["Bias (°C)", "MAE (°C)", "MSE (°C²)", "RMSE (°C)"].map((name, i) => `<label class="metricInput">${name}<input type="number" step="any" id="answer${i}" value="${Number.isFinite(+s.errors.answers[i]) && s.errors.answers[i] !== "" ? +s.errors.answers[i] : ""}"></label>`).join("")}
 ${btn("checkErrors", "Check calculations", "primary")}<p role="status"></p></section></div>`;
}
export function checkMath(answers) {
  const wrong = [0, 3, 9, 3].findIndex(
    (v, i) => !answers[i]?.trim() || Number(answers[i]) !== v,
  );
  return (
    [
      "Start with direction. 10 − 7 gives +3 and 10 − 13 gives −3. Average those signed numbers.",
      "Bias is right. For MAE turn both misses into positive distances before adding.",
      "Both distances are 3. Square each before averaging. What is 3 × 3?",
      "Your MSE is right. Which positive number multiplied by itself gives 9?",
    ][wrong] ??
    "Correct. Bias cancels to zero, but both forecasts missed by three degrees."
  );
}
const winner = (a, b) => (a === b ? "Tie" : a < b ? "A wins" : "B wins");
export function experiment(s, btn) {
  const m = s.errors.miss,
    a = measures([0, 0, 0, m]),
    other = s.errors.low ? [2, 2, 2, 2] : [2, -2, 2, -2],
    b = measures(other);
  return `<div class="grid"><section><b class="eyebrow">M5 · LIVE BROWSER EXPERIMENT</b><h2>When rankings change</h2>
 <p>Every day reached 20°C. Rule A got the first three days right. Rule B missed by 2°C every day. Change only A’s final miss.</p>
 <div class="errorSeries"><div class="row spread"><strong>Signed errors · °C</strong><span><b class="keyA">A</b> / <b class="keyB">B</b></span></div>
 ${[0, 0, 0, m].map((e, i) => `<div class="pair"><strong>Day ${i + 1}</strong><span class="barLabels">A<br>B</span><div><div style="width:${(100 * e) / 12}%"></div><div></div></div><code>${signed(e)} / ${signed(other[i])}</code></div>`).join("")}
 <small>Bar lengths show distance from zero. Signs on the right show direction for A / B.</small></div>
 <label class="sliderLabel">Day 4 miss · ${m}°C<input type="range" min="0" max="12" value="${m}" id="outlier"></label>
 <div class="row presets">${[0, 4, 6, 8, 12].map((n) => btn("miss" + n, n + "°", m === n ? "active" : "")).join("")}</div>
 <label class="biasToggle"><input type="checkbox" id="biasMode" ${s.errors.low ? "checked" : ""}>Make B consistently 2°C too low</label>
 <p>Day 4 · A predicted ${20 - m}°C. B predicted ${20 - other[3]}°C.</p></section>
 <section><h2>Same days, different costs</h2>${table([row("A", a), row("B", b)])}
 <div class="verdict" aria-live="polite"><p>MAE <strong>${winner(a.mae, b.mae)}</strong></p><p>RMSE <strong>${winner(a.rmse, b.rmse)}</strong></p></div>
 <code>A · ${m} ÷ 4 = ${a.mae}°C<br>A · √(${m * m} ÷ 4) = ${a.rmse}°C</code>
 <p>${a.mae < b.mae && a.rmse > b.rmse ? "A wins on average distance. B wins when large misses cost more." : "Try 6°C for a ranking reversal."} Squaring makes a single large error more costly. Taking the square root preserves MSE order.</p>
 <p>${s.errors.low ? "B always predicts 18°C. Its bias rises to +2°C while all three distance scores stay the same. A repeated directional miss is a warning sign of systematic bias." : "B alternates between low and high. Its signed errors cancel. Try making B consistently too low."}</p>
 <p>Choose the metric before comparing results. A power shortage might justify a larger penalty for a big miss.</p>
 <details><summary>Why avoid percentages here?</summary><p>A one-unit miss divided by 0.1 gives 10, or 1,000%. At zero, division is undefined. Celsius also has an arbitrary zero, so temperature ratios are misleading.</p></details></section></div>`;
}
export function errorChallenge(s, btn, esc, note) {
  const j = s.lesson - 30;
  return `<section class="exercise"><h2>${errorNames[j + 5]}</h2><p>${["The errors are +2 and −2. This line reports zero MAE. Repair it using abs on each item in the two-item list errors, then divide the sum by len(errors).", "Write two lines from memory. For a nonempty two-item list named errors, assign the mean of the two squared errors to mse. Use ** and len(errors). Then call math.sqrt to assign rmse. The math module is already imported.", "A grid engineer has matching NumPy arrays named actual and forecast in kilowatt-hours. NumPy is imported as np. Write two lines. Store signed differences in errors and calculate mae using np.mean and np.abs."][j]}</p>
 <textarea rows="4" id="solution" spellcheck="false" autocapitalize="off" aria-label="Python solution">${esc(s.errors.drafts[j])}</textarea>
 ${btn("judge", "Check structure", "primary")}<p role="status">${esc(note)}</p><p>Local review of this exercise’s structure only. Other valid styles may need human review. No learner code runs.</p></section>`;
}
export function reviewError(source, j) {
  const expected = [
    ["mae = (abs(errors[0]) + abs(errors[1])) / len(errors)"],
    [
      "mse = (errors[0] ** 2 + errors[1] ** 2) / len(errors)",
      "rmse = math.sqrt(mse)",
    ],
    ["errors = actual - forecast", "mae = np.mean(np.abs(errors))"],
  ][j];
  const hints = [
    [
      "Measure each distance before addition. Put parentheses around their sum before dividing.",
    ],
    [
      "Square each indexed error, add inside parentheses and divide by the length.",
      "Pass mse to sqrt in the math module.",
    ],
    [
      "Subtract forecast from actual. Keep the signs here.",
      "Apply np.abs to errors inside the call to np.mean.",
    ],
  ][j];
  const tokens = (t) => JSON.stringify(t.match(/[a-zA-Z_0-9]+|\*\*|[^ ]/g));
  const lines = source.trimEnd().split(/\r?\n/);
  for (let i = 0; i < expected.length; i++) {
    if (
      !lines[i] ||
      /^\s/.test(lines[i]) ||
      tokens(lines[i]) !== tokens(expected[i])
    )
      return "Line " + (i + 1) + " · " + hints[i];
  }
  if (lines.length !== expected.length)
    return "Check the number of lines requested.";
  return (
    "Correct structure. " +
    [
      "MAE is 2°C even though bias is zero.",
      "Why does the square root restore the original unit?",
      "MAE is in kilowatt-hours. How would a missing hour affect the pairing?",
    ][j]
  );
}
