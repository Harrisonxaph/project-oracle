import data from "./stat-data.js";
export const initialStats = () => ({
  index: 0,
  alpha: 1,
  diff: false,
  flat: false,
  shown: false,
  drafts: ["gap = level - today", "", ""],
});
export function validateStats(s) {
  if (
    !s ||
    !Number.isInteger(s.index) ||
    s.index < 0 ||
    s.index >= data.rows.length ||
    ![0, 1, 2].includes(s.alpha) ||
    ![s.diff, s.flat, s.shown].every((x) => typeof x === "boolean") ||
    !Array.isArray(s.drafts) ||
    s.drafts.length !== 3 ||
    !s.drafts.every((x) => typeof x === "string")
  )
    throw Error("Invalid statistics lab");
}
export const changes = (a) => a.slice(1).map((v, i) => v - a[i]);
export function autocorrelation(a) {
  const mean = a.reduce((s, v) => s + v, 0) / a.length;
  const d = a.map((v) => v - mean);
  const energy = d.reduce((s, v) => s + v * v, 0);
  return energy
    ? d.slice(1).reduce((s, v, i) => s + v * d[i], 0) / energy
    : null;
}
const labels = ["Last day", "Three-day mean", "Smoothing", "ARIMA"];
export function predictions(row, alpha) {
  if (row.error) return null;
  const h = data.temps.slice(0, row.stop);
  return [
    h.at(-1),
    h.slice(-3).reduce((s, v) => s + v) / 3,
    row.smooth[alpha],
    row.level,
  ];
}
export function summary(alpha, rows = data.rows) {
  const valid = rows.filter((r) => !r.error);
  return {
    count: valid.length,
    mae: labels.map((_, j) =>
      valid.length
        ? valid.reduce(
            (s, r) => s + Math.abs(predictions(r, alpha)[j] - r.actual),
            0,
          ) / valid.length
        : null,
    ),
  };
}
const fmt = (x) => (x === null ? "Unavailable" : x.toFixed(2));
const pair = (label, value) =>
  `<div class="pairSummary"><span>${label}</span><strong>${value}</strong></div>`;
function plot(a) {
  const low = Math.min(...a) - 1,
    high = Math.max(...a) + 1;
  const x = (v) => 42 + ((v - low) * 225) / (high - low),
    y = (v) => 240 - ((v - low) * 210) / (high - low);
  const points = a.slice(1).map((v, i) => [a[i], v]);
  return `<svg viewBox="0 0 300 286" role="img" aria-label="Lag-one scatter plot in degrees Celsius. Exact pairs listed below.">
 <g stroke="#344766">${[low, Math.floor((high + low) / 2), high].map((v) => `<path d="M42 ${y(v)}H267M${x(v)} 30V240"/>`).join("")}</g>
 <g fill="#c6d6ee" font-size="12" text-anchor="middle"><text x="75" y="16">Later · °C</text><text x="155" y="279">Earlier · °C</text>
 ${[low, Math.floor((high + low) / 2), high].map((v) => `<text x="23" y="${y(v) + 4}">${v}</text><text x="${x(v)}" y="257">${v}</text>`).join("")}</g>
 <path d="M42 240L267 30" stroke="#9584cf" stroke-dasharray="4 5"/>
 ${points.map(([u, v], i) => `<circle cx="${x(u)}" cy="${y(v)}" r="${i === points.length - 1 ? 7 : 5}" fill="${i === points.length - 1 ? "#ffbf63" : "#55ddee"}" stroke="#071225"/>`).join("")}</svg>
 <p>Large dot · latest pair ${a.at(-2)} → ${a.at(-1)}. Dashed line · equal values. Repeats overlap.</p>
 <details><summary>All ${points.length} pairs in time order</summary><p>${points.map((p) => p.join(" → ")).join(" · ")}</p></details>`;
}
export function statsLab(s, btn) {
  const row = data.rows[s.index],
    a = data.alphas[s.alpha],
    h = s.flat ? Array(8).fill(12) : data.temps.slice(0, row.stop);
  const series = s.diff ? changes(h) : h;
  const p = predictions(row, s.alpha),
    scores = summary(s.alpha);
  const prev = h.slice(1, -1).reduce((l, v) => l + a * (v - l), h[0]);
  return `<section class="gridBanner"><b class="eyebrow">M12 · STATISTICAL FORECASTING</b><h1>Temperature patterns</h1><p>After a warm day, does the station stay warm? And after a rise, does it rise again?</p>${btn("statsLesson", "Learn smoothing →")}</section>
 <div class="grid"><section><div class="row spread"><h2>${s.diff ? "Daily changes" : "Daily temperatures"}</h2>${btn("statsDiff", s.diff ? "Show temperatures" : "Show changes")}</div>
 <p>Days 1–${h.length} · °C · ${s.diff ? "newer minus older" : "oldest first"}</p><code>${series.join(", ")}</code>
 <div class="pitch">${plot(series)}</div>
 ${pair("Lag-one autocorrelation", fmt(autocorrelation(series)))}
 <p>Positive values suggest similar neighbours. Negative values suggest alternation. A constant series has no variation to compare. Try both views. The plot changes, the forecast inputs stay fixed.</p>
 <details><summary>How to read this statistic</summary><p>Subtract the series mean from each value. Multiply neighbouring deviations and add the products. Divide by the sum of all squared deviations. With deviations −1, 0, 1 we get (0 + 0) ÷ (1 + 0 + 1) = 0. A trend can make neighbours look related. Correlation cannot establish cause.</p><p>Weak stationarity means a stable mean and variance with relationships that depend on the separation in time. Differencing can help with drift. A short plot cannot prove stationarity.</p></details>
 ${btn("statsFlat", s.flat ? "Restore station" : "Try constant readings")}</section>
 <section aria-live="polite">${
   s.flat
     ? `<h2>Fit unavailable</h2><p>${data.constant.error} This demonstration skips the fit before training. No score enters the comparison.</p>`
     : row.error
       ? `<h2>Fit unavailable</h2><p>${row.error}</p>`
       : `<h2>Forecast day ${row.stop + 1}</h2>
 <label>Smoothing weight<select id="statsAlpha">${data.alphas.map((v, i) => `<option value="${i}" ${i === s.alpha ? "selected" : ""}>${v}</option>`).join("")}</select></label>
 <p>Start at day 1. Each day move the previous estimate towards the reading. Higher weights react faster.</p>
 <p>Latest update · ${fmt(prev)} + ${a} × (${h.at(-1)} − ${fmt(prev)}) ≈ ${fmt(p[2])}°C</p>
 <h3>Back to degrees</h3><p>ARIMA learned a multiplier of ${fmt(row.coefficient)}. Latest change · ${changes(h).at(-1)}°C. Estimated next change · ${fmt(row.level - h.at(-1))}°C.</p>
 <p>${h.at(-1)} + (${fmt(row.level - h.at(-1))}) ≈ ${fmt(row.level)}°C</p>
 <h3>${s.shown ? "Forecast / absolute miss" : "Forecast"} · °C</h3>
 ${labels.map((name, i) => pair(name, fmt(p[i]) + (s.shown ? " / " + fmt(Math.abs(row.actual - p[i])) : ""))).join("")}
 ${s.shown ? pair("Observed", row.actual + "°C") : btn("statsShow", "Reveal temperature", "primary")}`
 }</section></div>
 ${
   s.flat
     ? ""
     : `<section><div class="row controls">${btn("statsPrev", "Previous day", "", s.index ? "" : "disabled")}${btn("statsNext", "Next day", "", s.index === 7 ? "disabled" : "")}</div>
 <h2>Same days, same horizon</h2><p>Unscored historical replay · mean absolute error in °C over ${scores.count} shared targets from days 15–22. Lower is better. Each forecast uses only earlier days. A failed fit excludes that day from every score.</p>
 ${labels.map((name, i) => pair(name, fmt(scores.mae[i]))).join("")}
 <p>Recorded Statsmodels ${data.version} · simple exponential smoothing and ARIMA(1, 1, 0). Browser calculations · baselines, chart and errors. Values rounded only for display. Comparing weights here gives validation evidence only.</p></section>`
 }`;
}
export const statsNames = [
  "Smooth a reading",
  "From levels to changes",
  "Compare neighbours",
  "Forecast with ARIMA",
  "Inspect the station",
  "Repair the direction",
  "Write an update",
  "Transfer to altitude",
];
export const statsNotes = {
  80: [
    "A station jumps from 10°C to 14°C. Should we believe all of that jump? Move partway towards the new reading.",
    "Store the previous smoothed estimate in level. Here we start at 10.",
    "Today’s thermometer shows 14. We can use it to predict tomorrow.",
    "Alpha is a weight between 0 and 1. Half means trust half the gap. A weight of 1 would copy today.",
    "Subtract the old estimate from the reading. The gap is positive 4. Reversing the subtraction would move us away from today.",
    "Python evaluates the right side first. The star multiplies 0.5 by 4, then 10 + 2 gives 12.0. Replace the old level with that number.",
    "print displays tomorrow’s forecast. Repeating this rule gives older observations progressively less weight. This is simple exponential smoothing.",
  ],
  81: [
    "If temperatures drift upward, their typical level changes. Try working with daily changes instead. This is called differencing.",
    "Brackets collect three readings in time order. Day one starts at index zero.",
    "Subtract day one from day two. 12 − 10 is a rise of 2°C.",
    "Subtract day two from day three. 11 − 12 gives −1°C, a fall.",
    "Collect both changes in one list. Three readings give two changes because the first day has no predecessor.",
    "print shows [2, −1]. A forecast change needs a starting point. Add a predicted rise of 2 to the latest 11 to recover 13°C. Differencing can reduce drift but does not guarantee stability.",
  ],
  82: [
    "A series can resemble its own past. This is autocorrelation. Pair each reading with the next to look for a pattern.",
    "Start with three observations. The first and last are both 2.",
    "The colon starts at the beginning. Stop before index −1, the last item. We keep [2, 4].",
    "Start at position 1 and continue to the end. We keep [4, 2]. The two slices are one time step apart.",
    "Index zero in each slice gives the first pair, 2 then 4. The next pair is 4 then 2.",
    "print shows the first point. Alternating high and low values suggest negative autocorrelation. A model may assume stable averages, spread and lag relationships over time. That property is called weak stationarity. These few points cannot establish it.",
  ],
  83: [
    "Warm days can follow warm days even when daily changes alternate. Try a model that predicts a change from the previous change. We assume those changes behave consistently over time.",
    "from locates a module inside Statsmodels. The dots separate parts of its name. import makes the ARIMA class available to build a statistical model.",
    "Supply 14 daily temperatures in order. Day 15 is held back. The latest change is 20 − 18 = 2°C.",
    "Parentheses build a model. The ordered triple (1, 1, 0) means one prior change, one round of differencing and zero past shock terms. These correspond to autoregression, integration and moving average. The last part models past forecast shocks rather than averaging readings. Quoted 'n' omits a trend term.",
    "The dot calls fit on the model. It estimates the multiplier from known days. Here about −0.67 turns a rise of 2 into an expected fall of about 1.33°C using full precision.",
    "forecast(1) asks for one day ahead. Statsmodels already adds the change back to 20°C. Adding 20 again would double count the level.",
    "The method returned an array. [0] selects its first and only prediction.",
    "round displays two decimal places. print shows 18.67°C. Test on several later days before judging the method.",
  ],
};
export function statsRef(l, i) {
  return `<h2>${statsNames[l - 80]}</h2>${
    [
      pair("Old estimate", 10) +
        pair("Reading", 14) +
        pair("Halfway", i >= 5 ? "12°C" : "?"),
      pair("Day 1 → 2", i >= 2 ? "+2°C" : "?") +
        pair("Day 2 → 3", i >= 3 ? "−1°C" : "?"),
      plot([2, 4, 2]),
      pair("Latest level", "20°C") +
        pair("Latest change", "+2°C") +
        pair("Forecast", i >= 5 ? "18.67°C" : "?"),
    ][l - 80]
  }<p>${["What if today were 6°C?", "What change takes 11°C back to 10°C?", "Read each dot from left to right, then up to find its later value.", "Why does a negative multiplier reverse the latest rise?"][l - 80]}</p>`;
}
export function statsTask(s, l, btn, esc, note) {
  if (l === 84)
    return `<section><h2>Inspect the station</h2><p>Compare the lag plots for temperatures and changes. Adjust the smoothing weight and predict which forecast will move. Reveal the reading, inspect another day and try the constant series. Return to Python studio for practice.</p>${btn("openStats", "Open temperature patterns", "primary")}</section>`;
  const j = l - 85;
  return `<section class="exercise"><h2>${statsNames[l - 80]}</h2><p>${["With level 10 and today 14, the gap should be +4. Repair the direction using both names.", "Update level in one line from memory. Add alpha times gap to the old level.", "A lander’s latest altitude is stored in altitude. The predicted signed change is stored in change. Recover the next altitude in prediction."][j]}</p>
 <textarea id="solution" rows="3" aria-label="Python solution" autocapitalize="off" spellcheck="false">${esc(s.drafts[j])}</textarea>
 ${btn("judge", "Check structure", "primary")}<p role="status">${esc(note)}</p><p>Local structure review only. No code runs. Other valid styles may need human review.</p></section>`;
}
export function statsReview(code, j) {
  return [
    /^gap *= *today *- *level$/,
    /^level *= *level *\+ *alpha *\* *gap$/,
    /^prediction *= *altitude *\+ *change$/,
  ][j].test(code.trimEnd())
    ? "Correct structure. Check again with a negative change."
    : [
        "Subtract the old level from today’s reading.",
        "Keep the previous level on the right. Multiply the gap by alpha before adding.",
        "Add the signed change to the last known altitude.",
      ][j];
}
