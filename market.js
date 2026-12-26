import {
  market,
  describe,
  paths,
  quantile,
  evaluateRisk,
} from "./uncertainty.js";
const pair = (label, value) =>
  `<div class="pairSummary"><span>${label}</span><strong>${value}</strong></div>`;
const fmt = (x) => (x === null ? "—" : Number(x.toFixed(2)));
const range = (a) => a.map(fmt).join(" to ");
const methods = ["Last + residuals", "Direct quantiles"];
function chart(data, result) {
  const rows = [...result.closed, ...(result.next ? [result.next] : [])];
  const visible = data.slice(33, 41 + result.closed.length);
  const values = [...visible, ...rows.flatMap((r) => r.bands.flat())];
  const lo = Math.floor(Math.min(...values)) - 1,
    hi = Math.ceil(Math.max(...values)) + 1;
  const x = (d) => 34 + ((d - 34) * 266) / (rows.at(-1).day - 34),
    y = (v) => 190 - ((v - lo) * 164) / (hi - lo);
  return `<svg viewBox="0 0 320 222" role="img" aria-label="Index points by day. Cyan observations, violet residual intervals and dashed gold direct quantiles. Exact values below.">
 <g fill="#c6d6ee" font-size="11">${[lo, Math.round((hi + lo) / 2), hi].map((v) => `<text x="4" y="${y(v) + 4}">${v}</text><path d="M32 ${y(v)}H309" stroke="#304058"/>`).join("")}
 <text x="21" y="210">D34</text><text x="${x(41) - 11}" y="210">D41</text><text x="281" y="210">D${rows.at(-1).day}</text></g>
 <path d="M${x(41)} 18V195" stroke="#8293b7" stroke-dasharray="3 4"/>
 ${rows.map((r) => `<path d="M${x(r.day)} ${y(r.bands[0][0])}V${y(r.bands[0][1])}" stroke="#b995ff" stroke-width="6" opacity=".72"/>`).join("")}
 ${rows[0].bands[1].map((v) => `<path d="M${x(42) - 7} ${y(v)}H310" stroke="#ffbf64" stroke-width="2" stroke-dasharray="4 2"/>`).join("")}
 <polyline fill="none" stroke="#55e4eb" stroke-width="1.8" points="${visible.map((v, i) => x(34 + i) + "," + y(v)).join(" ")}"/>
 ${visible.map((v, i) => `<circle cx="${x(34 + i)}" cy="${y(v)}" r="3" fill="#55e4eb" stroke="#10192a"/>`).join("")}
 </svg>`;
}
function simulation(last, residuals, seed, level) {
  const samples = paths(last, residuals, seed),
    ends = samples.map((p) => p.at(-1));
  const tail = (100 - level) / 200,
    lo = Math.min(...samples.flat()),
    hi = Math.max(...samples.flat());
  return `<h2>Five days from now</h2><p>Monte Carlo simulation · start at ${last}. Draw a past residual at random, add it and repeat five times. Each draw puts the residual back. Repeat for 200 possible paths.</p>
 <svg viewBox="0 0 300 160" role="img" aria-label="200 simulated paths. The first path is highlighted and listed below.">
 ${samples
   .slice()
   .reverse()
   .map(
     (p, i) =>
       `<polyline points="${p.map((v, k) => 14 + 54 * k + "," + (132 - (118 * (v - lo)) / (hi - lo || 1))).join(" ")}" fill="none" stroke="${i === 199 ? "#ffc45c" : "#a789ff"}" opacity="${i === 199 ? 1 : 0.1}" stroke-width="${i === 199 ? 2 : 1}"/>`,
   )
   .join("")}
 <g fill="#c6d6ee" font-size="12"><text x="2" y="154">Now</text><text x="254" y="154">+5 days</text><text x="2" y="15">${hi}</text><text x="2" y="132">${lo}</text></g></svg>
 <p>First path · ${samples[0].join(" → ")}</p>
 ${pair("Middle " + level + "% of endpoints", range([quantile(ends, tail), quantile(ends, 1 - tail)]))}
 <p>This assumes independent changes drawn from the past. Daily differences can depend on one another and drift may change. The paths illustrate assumptions. Only the one-day intervals enter the scores.</p>`;
}
export function riskLab(r, btn) {
  const data = market(r),
    res = evaluateRisk(data, r.level, r.step),
    { closed, next, calibration } = res;
  const last = closed.at(-1),
    stats = describe(data.slice(0, 41)),
    tail = (100 - r.level) / 2;
  const select = (key, label, values, current) =>
    `<label>${label}<select id="risk-${key}">${values.map((v) => `<option ${v === current ? "selected" : ""}>${v}</option>`).join("")}</select></label>`;
  return `<section class="gridBanner"><b class="eyebrow">M14 · UNCERTAINTY</b><h1>Market Simulator</h1><p>How wide should tomorrow’s forecast be? This fictional index uses points. It has no trading connection.</p></section>
 <div class="grid"><section><div class="row spread"><h2>One-day intervals</h2>${btn("riskLesson", "Learn the maths →")}</div>
 <div class="row controls">${select("level", "Target %", [50, 80, 90], r.level)}${select("seed", "Seed", [42, 17, 91], r.seed)}${btn("riskShift", r.shift ? "Restore noise" : "Add upward drift")}</div>
 <p>${r.shift ? "Noise plus rising demand from day 42" : "Pure noise around 100"} · changing settings restarts the replay.</p>
 <div class="pitch">${chart(data, res)}</div>
 <p>Dots · observed points &nbsp; | violet · residual intervals &nbsp; ┄ gold · direct quantiles. Day 41 ends calibration.</p>
 <div aria-live="polite">${next ? `<h3>Day ${next.day} · outcome hidden</h3>${methods.map((name, i) => pair(name, range(next.bands[i]))).join("")}` : "<h3>All 20 outcomes revealed</h3>"}
 ${last ? `<p>Day ${last.day} · actual ${last.actual} points</p>${methods.map((name, i) => pair(name, last.hits[i] ? "Inside" : last.actual < last.bands[i][0] ? "Below interval" : "Above interval")).join("")}` : ""}</div>
 <div class="row controls">${next ? btn("riskNext", "Reveal next", "primary") + btn("riskAll", "Reveal all") : ""}${btn("riskReplay", "Replay")}</div>
 <details><summary>Inspect the timeline</summary><p>Days 34–41 · ${data.slice(33, 41).join(", ")}</p>${closed.map((t) => `<p>Day ${t.day} · actual ${t.actual}. Residual ${range(t.bands[0])}. Direct ${range(t.bands[1])}.</p>`).join("")}</details>
 </section><section><h2>Target vs observed</h2><p>${r.level}% is the nominal coverage we aim for. Actual coverage counts how many later readings landed inside, including either edge.</p>
 ${res.scores.map((s, i) => `<h3>${methods[i]}</h3>${pair("Coverage", r.step ? s.hits + " / " + r.step + " · " + fmt((100 * s.hits) / r.step) + "%" : "—")}${pair("Mean width", r.step ? fmt(s.width) + " pts" : "—")}`).join("")}
 <p>Wider intervals often catch more readings but give less precise guidance. Random extremes and changing patterns can cause misses. A fixed historical range may lag behind a rising index.</p>
 <details><summary>Where do the limits come from?</summary><p>Use only days 1–41. Sort 40 signed misses from repeating yesterday. Take the ${tail}th and ${100 - tail}th percentiles and add them to the latest observation. The offsets are ${range(calibration.offsets)}.</p><p>Direct limits take the same percentiles of the 40 actual levels from days 2–41. Between ranks we interpolate. Halfway between 4 and 6 gives 5. Neither method learns from later misses.</p></details>
 </section></div>
 <div class="grid"><section>${simulation(data[40 + r.step], calibration.residuals, r.seed, r.level)}</section>
 <section><h2>Days 1–41</h2><p>Describe the calibration sample.</p>${pair("Median", stats.median + " pts")}${pair("Range", stats.range + " pts")}${pair("Variance", fmt(stats.variance) + " pts²")}${pair("Standard deviation", fmt(stats.sd) + " pts")}${pair("Lag correlation", fmt(stats.correlation))}
 <p>Compare yesterday with today. Pearson correlation near +1 means the pairs follow a rising line. Near −1 means a falling line. Near zero suggests little linear association. Noise can still look patterned. Correlation does not prove cause.</p>
 <details><summary>How correlation works</summary><p>Centre each column of the pairs by subtracting its own mean. Multiply the two deviations in each pair and add the products. Divide by the square root of the product of the two sums of squared deviations. A constant column makes this undefined.</p></details>
 <p>As in Project Probability, repeated trials help check expectations. This small historical replay cannot guarantee future coverage.</p><small>Live browser calculations · synthetic data · unscored</small></section></div>`;
}
export const riskNames = [
  "Find the middle",
  "Measure spread",
  "Reuse a miss",
  "Build an interval",
  "Check coverage",
  "Run the simulator",
  "Repair a residual",
  "Measure width",
  "Transfer to weather",
];
export const riskNotes = {
  97: [
    "Three fictional index readings arrive out of order by size. Which is typical? Find the middle value, called the median.",
    "Brackets collect the readings. Commas separate them. Keep the original time order for forecasting.",
    "sorted returns a new list in increasing order. The original prices list stays unchanged.",
    "Index 1 picks the second value, 4. With an even number of readings, average the middle two.",
    "Index −1 takes the largest sorted value. Index 0 takes the smallest. Subtract to get the range, 8 − 2 = 6 points.",
    "print displays the median. Change 8 to 80. The range grows but the middle stays 4.",
  ],
  98: [
    "How far do readings typically stray from the mean? Give larger gaps more weight by squaring them.",
    "The two readings are 2 and 6 points.",
    "sum gives 8 and len gives 2. Divide to find their mean, 4.",
    "Index 0 selects 2. Subtract the mean to get −2.",
    "The other deviation is +2. Adding signed deviations would hide the spread.",
    "Two stars mean raise to a power. Square each gap and average the squares. (4 + 4) ÷ 2 gives variance 4 in points squared. We describe these readings as a whole.",
    "Power 0.5 takes the square root. Standard deviation is 2 in the original points.",
    "print displays 2.0. More spread can call for a wider interval. It does not tell us the next direction.",
  ],
  99: [
    "Yesterday’s forecast missed. Can a similar miss help us imagine tomorrow? A signed miss is called a residual.",
    "The old forecast was 10 points.",
    "The observed value was 8. Only completed outcomes can provide residuals.",
    "Subtract forecast from actual. The result −2 keeps the direction. Absolute error would lose it.",
    "Imagine a new point forecast of 12.",
    "Add the old miss to the new guess. 12 + (−2) gives one possible outcome, 10.",
    "print displays one scenario. Drawing many past misses at random is a Monte Carlo simulation. It depends on whether past misses are still representative.",
  ],
  100: [
    "A quantile marks a position in sorted data. The median is halfway along. Use two quantiles to give a range of plausible outcomes.",
    "Five sorted residuals give four equal rank steps. Positions 1 and 3 lie a quarter and three quarters along.",
    "Start with a point forecast of 10.",
    "Add the lower quartile −2. The lower limit is 8.",
    "Add the upper quartile 2. The upper limit is 12. These endpoints target the middle 50% of the distribution.",
    "Upper minus lower gives width 4. Intervals for future outcomes are prediction intervals.",
    "print shows the width. Three of these five examples lie inside including the boundaries. A nominal 50% target does not force exactly half of any small sample inside.",
  ],
  101: [
    "Check the interval on fresh readings. A forecast that covers everything may be too wide to help.",
    "The lower limit is 8.",
    "The upper limit is 12.",
    "The later reading is exactly 12.",
    "The chained comparisons ask whether 8 is at most 12 and 12 is at most 12. Both pass, so inside is True.",
    "Now assume this is the third hit across four trials. Store that supplied tally. This line does not count the trials for us.",
    "Count all four forecasts, including misses.",
    "Divide 3 by 4 to get the observed fraction 0.75.",
    "print displays 0.75. Multiply by 100 for 75%. Compare with the target and inspect width on the same trials.",
  ],
};
export function riskRef(l, i) {
  return `<h2>${riskNames[l - 97]}</h2>${
    [
      pair("Sorted", i >= 2 ? "2 · 4 · 8" : "?") +
        pair("Median", i >= 3 ? "4" : "?"),
      pair("Deviations", i >= 4 ? "−2 · +2" : "?") +
        pair("Variance", i >= 5 ? "4 pts²" : "?") +
        pair("Standard deviation", i >= 6 ? "2 pts" : "?"),
      pair("Signed miss", i >= 3 ? "−2" : "?") +
        pair("New possibility", i >= 5 ? "10" : "?"),
      pair("25th percentile", i >= 3 ? "−2" : "?") +
        pair("75th percentile", i >= 4 ? "+2" : "?") +
        pair("Interval", i >= 4 ? "8 to 12" : "?"),
      pair("12 inside [8, 12]?", i >= 4 ? "True" : "?") +
        pair("Three of four", i >= 7 ? "75%" : "?"),
    ][l - 97]
  }<p>${["What if the smallest value became zero?", "Try two identical readings.", "What would a miss of +2 produce?", "What if the same offsets surrounded 20?", "Try an actual value of 13."][l - 97]}</p>`;
}
export function riskTask(r, l, btn, esc, note) {
  if (l === 102)
    return `<section><h2>Run the simulator</h2><p>Reveal all 20 readings at 80%. Compare width and coverage. Keep the seed fixed and add drift. Which method misses more often now? Inspect one simulated path. Return to Python studio to practise.</p>${btn("openRisk", "Open Market Simulator", "primary")}</section>`;
  const j = l - 103;
  return `<section class="exercise"><h2>${riskNames[l - 97]}</h2><p>${["The forecast was 10 and actual was 8. Repair the signed residual so it gives −2.", "Write one assignment from memory. Store the width of the interval from low to high in width.", "A weather station recorded hits inside its intervals across total forecasts. Store the observed fraction in coverage. Assume total is positive."][j]}</p>
 <textarea id="solution" rows="3" aria-label="Python solution" autocapitalize="off" spellcheck="false">${esc(r.drafts[j])}</textarea>
 ${btn("judge", "Check structure", "primary")}<p role="status">${esc(note)}</p><p>Local structure review only. No code runs. Other valid styles may need human review.</p></section>`;
}
export function riskReview(code, j) {
  return [
    /^residual *= *actual *- *prediction$/,
    /^width *= *high *- *low$/,
    /^coverage *= *hits *\/ *total$/,
  ][j].test(code.trimEnd())
    ? "Correct structure. Check with your own example."
    : [
        "Start with actual and subtract the prediction.",
        "Subtract the lower limit from the upper one.",
        "Divide the number inside by all forecasts.",
      ][j];
}
