import {
  history,
  reading,
  compare,
  decompose,
  controls,
  methods,
} from "./grid.js";
export const seasonNames = [
  "Seasons on the grid",
  "Find last week’s hour",
  "Rebuild a reading",
  "Inspect real cycles",
  "When history is short",
  "Repair the lag",
  "Write a seasonal rule",
  "Transfer to a stadium",
];
export const seasonNotes = {
  42: [
    "At breakfast, a town uses more electricity than at night. A pattern that comes back at regular intervals is called seasonality. Try predicting tomorrow morning from this morning.",
    "Each number is energy used in a six-hour block, in megawatt-hours (MWh). There are four blocks per day. The first four numbers are Monday, the next four Tuesday.",
    "A period counts how many steps until the pattern repeats. 24 hours divided by 6 hours gives 4 blocks. Today’s first block used 5 MWh.",
    "Square brackets select one reading. The minus sign counts back from the end. With period equal to 4, [-period] is [-4]. It selects 5, the same time yesterday for Wednesday’s first block.",
    "print displays 5. This seasonal naive rule copies a matching earlier time. It does not learn a model. Repeating the very last block instead would give 6.",
  ],
  43: [
    "A shop closes on Sundays. For Monday at midnight, yesterday may be a poor match. Try the same hour on the previous Monday.",
    "One week has seven days. Store that count in days.",
    "Now each observation spans one hour, so a day contains 24 readings. Keep intervals equally spaced.",
    "The star multiplies. Seven groups of 24 hourly observations give 168. This is the weekly period.",
    "Two weeks contain 336 observations. Their list indices run from 0 to 335, so 336 is the index of the next hour.",
    "A lag is how many steps we look back. Subtract 168 from the target index, 336. This gives index 168 in the history.",
    "print displays the source position, not electricity usage. history[168] and history[-168] select the same value in this 336-item list. Yesterday would use history[-24].",
  ],
  44: [
    "Separate a reading into parts so you can explain a busy hour. We will add a slow trend, a daily effect, a weekly effect and whatever remains.",
    "Start with the underlying level at this point in time. Here the trend contributes 10 MWh. Across many hours this level can change.",
    "The daily breakfast peak adds 3 MWh compared with a typical hour.",
    "The weekend reduces demand by 2 MWh. The minus sign means the effect pulls the level down.",
    "The meter measured 12 MWh. This is a historical observation, available for inspection.",
    "Add the three explained parts. 10 + 3 + (−2) gives 11 MWh. This type of breakdown is called additive decomposition.",
    "Subtract 11 from the measured 12. The unexplained 1 MWh is the residual. It may include noise or a pattern we missed.",
    "Adding the residual back must reproduce the observation. 11 + 1 gives 12. We cannot use tomorrow’s residual to forecast tomorrow.",
    "print confirms 12. Reconstruction checks the arithmetic. It does not prove that our explanation is unique or that a forecast will be accurate.",
  ],
  46: [
    "Can we look back four blocks if the meter has recorded only three? Check before indexing.",
    "The list has three observations. We lack a complete day.",
    "The matching block is four steps back. A direct lookup would raise IndexError.",
    "len returns 3. The comparison >= asks whether 3 is greater than or equal to 4. False skips the indented lookup and takes the else branch.",
    "None stands for an unavailable result. It is different from zero energy. With four entries the lookup would be safe, but a missing reading at that position still needs attention.",
    "print shows None. Keep a gap in its proper slot. Deleting a missing hour would shift every later position.",
  ],
};
export function seasonRef(l, i, s, btn) {
  if (l === 42)
    return `<h2>Same time tomorrow</h2><p>Each column starts at the same hour. Compare the first blocks of both days.</p>
 ${[
   [4, 8, 6, 5],
   [5, 9, 7, 6],
 ]
   .map(
     (day, d) =>
       `<h3>${d ? "Tuesday" : "Monday"}</h3><div class="blocks">${day.map((v, k) => `<div class="${i >= 3 && d === 1 && !k ? "chosen" : ""}"><small>${["00", "06", "12", "18"][k]}:00</small><strong>${v}</strong><small>[${4 * d + k - 8}]</small></div>`).join("")}</div>`,
   )
   .join("")}
 <p>Wednesday 00:00 · ${i >= 3 ? "5 MWh from Tuesday 00:00" : "?"}</p>`;
  if (l === 43)
    return `<h2>Two weeks of hours</h2><p>Start counting at zero. Each cell represents 24 hourly observations.</p>
 ${[0, 168].map((n, w) => `<h3>Week ${w + 1}</h3><div class="weekstrip">${["M", "T", "W", "T", "F", "S", "S"].map((d, j) => `<span class="${w && !j && i >= 5 ? "chosen" : ""}">${d}<br>${n + j * 24}</span>`).join("")}</div>`).join("")}
 <p>Target · Monday 00:00 at index 336</p><p>Weekends may differ from weekdays. Which Monday supplies the last complete weekly match?</p>`;
  if (l === 44)
    return `<h2>Build the total</h2>${["Trend · 10", "Daily · +3", "Weekly · −2", "Residual · +1"].map((t, j) => `<div class="pairSummary"><strong>${t}</strong><code>${i >= [1, 2, 3, 6][j] ? [10, 13, 11, 12][j] + " MWh" : "…"}</code></div>`).join("")}
 <h3>Your turn</h3><p>Trend 20, daily +4, weekly −3. The meter reads 23 MWh. What residual completes the sum?</p>
 <label class="metricInput">Residual<input type="number" step="any" id="residual" value="${s.grid.answer ?? ""}"></label>
 ${btn("checkSeason", "Check residual", "primary")}<p role="status"></p>`;
  return `<h2>Check the boundary</h2><p>Three readings · four required</p><div class="blocks"><div>Missing</div><div>4</div><div>8</div><div>6</div></div><p>A shorter history cannot supply the same time yesterday. Try removing last Monday in the Energy Grid to see how a missing slot affects comparisons.</p>`;
}
const nice = (x) => (x === null ? "Unavailable" : String(+x.toFixed(2)));
const stamp = (t) =>
  ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][Math.floor(t / 24) % 7] +
  " " +
  String(t % 24).padStart(2, "0") +
  ":00";
function plot(h, g) {
  const begin = g.zoom ? 288 : 168,
    n = 336 - begin;
  const W = innerWidth < 600 ? 320 : 640;
  const x = (t) => 35 + ((W - 47) * (t - begin)) / (n - 1);
  const values = h.filter(Number.isFinite);
  const low = Math.floor((Math.min(...values) - 1) / 10) * 10,
    high = Math.ceil((Math.max(...values) + 1) / 10) * 10;
  const y = (v) => 207 - (180 * (v - low)) / (high - low);
  function path(lag) {
    let open = false,
      result = "";
    for (let t = begin; t < 336; t++) {
      const v = h[t - lag];
      if (v === null) {
        open = false;
        continue;
      }
      result += (open ? "L" : "M") + x(t).toFixed(2) + " " + y(v).toFixed(2);
      open = true;
    }
    return result;
  }
  const i = g.cursor;
  const tick = g.zoom ? 12 : 24;
  return `<svg class="loadPlot" viewBox="0 0 ${W} 240" role="img" aria-label="Hourly energy in MWh. Solid week two and dashed week one. Inspect exact values with the slider.">
 <defs><linearGradient id="loadFill" x2="0" y2="1"><stop stop-color="#59e3ff" stop-opacity=".26"/><stop offset="1" stop-color="#59e3ff" stop-opacity=".01"/></linearGradient></defs>
 ${Array.from({ length: 5 }, (_, k) => `<path d="M34 ${27 + k * 45}H${W - 8}" stroke="#2b384f" stroke-dasharray="3 4"/><text x="0" y="${31 + k * 45}">${high - ((high - low) * k) / 4}</text>`).join("")}
 ${Array.from({ length: n / tick }, (_, k) => `<text x="${x(begin + k * tick)}" y="229" text-anchor="middle">${g.zoom ? stamp(begin + k * tick).slice(0, 6) : stamp(begin + k * tick).slice(0, 3)}</text>`).join("")}
 <path d="${path(0)} L${x(335)} 207 H${x(begin + (h[begin] === null ? 1 : 0))}Z" fill="url(#loadFill)"/>
 <path d="${path(168)}" fill="none" stroke="#b398ff" stroke-width="2" stroke-dasharray="5 4"/>
 <path d="${path(0)}" fill="none" stroke="#60e0fb" stroke-width="2"/>
 <path d="M${x(i)} 18V209" stroke="#ffc270" stroke-dasharray="4 3"/>
 ${h[i] === null ? "" : `<circle cx="${x(i)}" cy="${y(h[i])}" r="5" stroke="#0a1120" stroke-width="2" fill="#ffc270"/>`}
 <circle cx="${x(i)}" cy="${y(h[i - 168])}" r="3" fill="#b398ff"/></svg>`;
}
export function inspectGrid(h, g) {
  const i = g.cursor,
    parts = decompose(h, i);
  return `<div class="readout"><strong>${stamp(i)}</strong><span>W2 · ${h[i] === null ? "Gap" : h[i]} &nbsp; W1 · ${h[i - 168]} MWh</span></div>
 ${
   parts
     ? `<div class="parts">${["Trend", "Daily", "Weekly", "Residual"].map((label, j) => `<div><small>${label}</small><strong>${nice(Object.values(parts)[j])}</strong></div>`).join("")}</div>
 <p>These four estimates add to ${h[i]} MWh before rounding.</p>`
     : "<p>No observation to reconstruct. The missing hour still has its place.</p>"
 }`;
}
function compareTable(h) {
  const { count, mae } = compare(h);
  return `<h2>Which rule was closer?</h2><p>Week 2 · ${count} shared hours out of 168. Mean absolute error in MWh. Lower is better.</p>
 ${methods.map(([name], i) => `<div class="pairSummary"><span>${name}</span><strong>${nice(mae[i])} MWh</strong></div>`).join("")}
 <p>For each past hour we hid that reading, looked back 1, 24 or 168 slots, then measured each miss. A gap excludes that hour from all three scores if any rule lacks its input or the actual reading.</p>`;
}
export function gridLab(s, btn, note) {
  const g = s.grid,
    h = history(g),
    locked = g.guess !== null;
  const actual = g.revealed ? reading(g, 336) : null;
  return `<section class="gridBanner"><b class="eyebrow">M7 · SEASONS</b><h1>Energy Grid</h1><p>Can yesterday’s rhythm predict Monday’s first hour?</p>${btn("seasonLesson", "Learn the rule →")}</section>
 <div class="grid"><section><div class="row spread"><h2>Hourly energy · MWh</h2>${btn("zoomGrid", g.zoom ? "Full week" : "48 hours")}</div>
 <div class="legend"><span>━━ Week 2</span><span class="prior">┄┄ Week 1</span></div>
 <div id="gridPlot">${plot(h, g)}</div>
 <label class="sliderLabel">Inspect an hour in week 2<input type="range" min="${g.zoom ? 288 : 168}" max="335" value="${g.cursor}" id="hourPick" aria-valuetext="${stamp(g.cursor)}"></label>
 <div id="gridReading" aria-live="polite">${inspectGrid(h, g)}</div>
 <details><summary>How the parts are estimated</summary><p>Use the two completed weeks only. Average differences between matching hours and divide by seven to estimate growth per day. Remove growth, then compare each hour and weekday average with the overall level. Add growth back to the level for the trend. The residual is what remains.</p><p>This describes recorded history, including hours after the inspected point. It never feeds the forecasts. Two weeks give only a rough estimate.</p></details>
 </section><section><b class="eyebrow">UNSCORED · WEEK 3</b><h2>Monday 00:00</h2>
 ${
   !locked
     ? `<p>Forecast energy for one hour in megawatt-hours. Compare your guess with three rules using only the two past weeks.</p><label class="metricInput">Your MWh<input id="gridGuess" type="number" min="0" max="300" step="any" placeholder="0–300"></label>
 ${btn("lockGrid", "Lock forecasts", "primary")}<p role="alert"></p>`
     : `<p>Forecasts · MWh${g.revealed ? " / absolute miss" : ""}</p>
 ${[g.guess, ...g.ticket].map((v, i) => `<div class="pairSummary"><span>${["You", ...methods.map((m) => m[0])][i]}</span><strong>${nice(v)}${actual !== null && v !== null ? " / " + nice(Math.abs(actual - v)) : ""}</strong></div>`).join("")}
 ${g.revealed ? `<p>Actual energy</p><div class="big">${actual} MWh</div>${btn("retryGrid", "Try again")}` : btn("revealGrid", "Reveal hour", "primary")}`
 }
 <p>Last hour copies Sunday 23:00. Yesterday copies Sunday 00:00. Last week copies Monday 00:00 from week 2.</p>
 <p>Daily and weekly repeats are seasonal naive rules. Neither learns from data.</p>
 ${g.gap ? "<p>Week 2 Monday 00:00 is missing. The weekly rule must abstain.</p>" : ""}</section></div>
 <div class="grid"><section><h2>Change one factor</h2><p>Live browser simulation · fixed hourly intervals. Each change starts a fresh trial. Keep the seed fixed to replay the same noise pattern.</p>
 <div class="gridControls">${controls.map(([id, label, min, max]) => `<label>${label}<select data-grid="${id}" id="grid-${id}">${Array.from({ length: max - min + 1 }, (_, i) => `<option ${g[id] === i + min ? "selected" : ""}>${i + min}</option>`).join("")}</select></label>`).join("")}</div>
 <label class="biasToggle"><input type="checkbox" id="grid-gap" data-grid="gap" ${g.gap ? "checked" : ""}>Remove week 2 Monday at midnight</label><p role="status">${note}</p>
 ${btn("gridReset", "Reset grid")}<p>Daily and weekly settings multiply repeating profiles. Growth adds MWh per day. Noise scales unpredictable variation. Zero switches a component off.</p></section>
 <section>${compareTable(h)}</section></div>`;
}
export function updateReading(g) {
  const h = history(g);
  document.querySelector("#gridPlot").innerHTML = plot(h, g);
  document
    .querySelector("#hourPick")
    .setAttribute("aria-valuetext", stamp(g.cursor));
  document.querySelector("#gridReading").innerHTML = inspectGrid(h, g);
}
export function seasonTask(s, btn, esc, note) {
  const j = s.lesson - 47;
  return `<section class="exercise"><h2>${seasonNames[s.lesson - 42]}</h2>${
    s.lesson === 45
      ? `<p>Open Energy Grid. Choose an hour to inspect its four parts. Set growth and noise to zero. Which rule should match exactly when weekdays differ? Compare the errors, then remove Monday’s report.</p>${btn("openGrid", "Open Energy Grid", "primary")}<p>Return via Python studio and choose Next lesson when ready.</p>`
      : `
 <p>${["The list demand contains 48 hourly readings. This predicts from the last hour. Repair the negative index to copy the same hour yesterday.", "From memory, write two lines. Store the number of hours in a week as period using multiplication. Assign the matching value in demand to prediction using a negative index with period. Assume two complete weeks.", "A stadium tracks daily visitor counts in visitors. Use two lines to set period to the number of days in a week and store the same weekday’s count in prediction. Assume complete data."][j]}</p>
 <textarea id="solution" rows="4" spellcheck="false" autocapitalize="off" aria-label="Python solution">${esc(s.grid.drafts[j])}</textarea>
 ${btn("judge", "Check structure", "primary")}<p role="status">${esc(note)}</p><p>Structure review only. No code runs. Other valid styles may need human review.</p>`
  }</section>`;
}
export function reviewSeason(source, j) {
  const lines = source.trimEnd().split(/\r?\n/);
  if (
    j &&
    !(
      j === 1 ? /^period *= *(7 *\* *24|24 *\* *7) *$/ : /^period *= *7 *$/
    ).test(lines[0])
  )
    return "Line 1 · Count the number of observations per week. Check whether each observation is an hour or a day.";
  const pattern = [
    /^prediction *= *demand\[ *-24 *\] *$/,
    /^prediction *= *demand\[ *- *period *\] *$/,
    /^prediction *= *visitors\[ *- *period *\] *$/,
  ][j];
  if (!pattern.test(lines[j ? 1 : 0] || ""))
    return j
      ? "Line 2 · Use the given list, counting back by period inside brackets."
      : "Use a negative index. How many hours separate two readings at the same time of day?";
  return lines.length === (j ? 2 : 1)
    ? "Correct structure. What would happen if the matching slot were missing?"
    : "Use just the requested lines.";
}
