import {
  datasets,
  models,
  baselines,
  stages,
  prepare,
  evaluateProject,
} from "./engineer.js";
export const finalNames = [
  "Audit a forecast",
  "Independent forecasting engineer",
];
export const finalNotes = {
  106: [
    "A depot has three completed days and needs two days’ notice. Decide what can enter the forecast before looking at the result.",
    "Store the five archived order counts in time order. Day 5 is reserved for checking.",
    "Three days have ended. Position 3 is the first unknown entry.",
    "Two days ahead means day 5. We must skip day 4 when building inputs.",
    "Stop before position 3. Only 4, 6 and 8 are available. The final two entries stay out.",
    "Use the last reading, 8, as the baseline. This gives another model a fair target to beat.",
    "Add the horizon to the completed day count, then subtract 1 for zero-based positions. Day 5 is at index 4.",
    "Only now read the target. abs gives the distance between 7 and 8. The baseline missed by one order.",
    "print shows 1. In the project, repeat at each origin and average the distances. Choose using validation before you open the test.",
  ],
};
export function finalRef(i) {
  return `<h2>Two days ahead</h2><p>Day 3 closes · forecast day 5</p><div class="blocks">${[4, 6, 8].map((v, j) => `<div class="chosen"><small>Day ${j + 1}</small><strong>${v}</strong></div>`).join("")}</div><p>Day 4 · skipped &nbsp; Day 5 · ${i >= 7 ? "7 orders" : "hidden"}</p><p>Try a one-day horizon. Which index would you check?</p>`;
}
export function finalTask(btn) {
  return `<section class="exercise"><h2>Independent forecasting engineer</h2><p>Take three short sessions. Design a forecast using training data. Diagnose a validation miss and revise the method. Freeze a choice, explain your final results and export your report.</p><p>Write a Python implementation independently. You can revisit lessons at any time. Record any help in your assumptions. This project uses local calculations and saves the code for review.</p>${btn("openEngineer", "Open independent project", "primary")}</section>`;
}
const fmt = (x) => Number(x.toFixed(3));
const pair = (label, value) =>
  `<div class="pairSummary"><span>${label}</span><strong>${value}</strong></div>`;
function select(key, label, options, selected) {
  return `<label>${label}<select id="eng-${key}" data-option="${key}">${options.map((v, i) => `<option value="${i}" ${i === selected ? "selected" : ""}>${v}</option>`).join("")}</select></label>`;
}
function history(p) {
  const raw = p.rows.slice(0, -20),
    a = prepare(raw, p.prep),
    lo = Math.min(...a),
    hi = Math.max(...a);
  const x = (i) => 36 + (246 * i) / (a.length - 1),
    y = (v) => 132 - (108 * (v - lo)) / (hi - lo || 1);
  return `<h2>Training history</h2><p>${raw[0][0]} to ${raw.at(-1)[0]} · ${a.length} daily readings</p>
 <svg viewBox="0 0 310 168" role="img" aria-label="Training history, minimum ${lo}, maximum ${hi}. Exact values below.">
 <path d="M36 24V132H282" stroke="#52617b" fill="none"/>
 <polyline stroke="#57e0ee" fill="none" stroke-width="2" points="${a.map((v, i) => x(i) + "," + y(v)).join(" ")}"/>
 ${raw.map((r, i) => (r[1] === null ? `<rect x="${x(i) - 3}" y="${y(a[i]) - 3}" width="6" height="6" fill="#ffc365"/>` : "")).join("")}
 <g fill="#c6d6ee" font-size="12"><text x="34" y="152">Day 1</text><text x="235" y="152">Day ${a.length}</text><text x="36" y="15">Range · ${fmt(lo)} to ${fmt(hi)}</text></g></svg>
 <p>${raw.filter((r) => r[1] === null).length} missing values · amber squares indicate estimates. Zero is a reading.</p>
 <details><summary>Inspect dates and prepared values</summary>${raw.map(([date, v], i) => pair(date, v === null ? "Estimated " + fmt(a[i]) : v)).join("")}</details>
 <p>Validation · ${p.rows.at(-20)[0]} to ${p.rows.at(-11)[0]}<br>Final · ${p.rows.at(-10)[0]} to ${p.rows.at(-1)[0]}</p>`;
}
function comparisonChart(rows) {
  const values = rows.flatMap((r) => [r.actual, r.baseline, r.forecast]);
  const low = Math.min(...values),
    high = Math.max(...values);
  const x = (i) => 14 + (272 * i) / (rows.length - 1);
  const y = (v) => 132 - (100 * (v - low)) / (high - low || 1);
  const line = (key, color, dash) =>
    `<polyline fill="none" stroke="${color}" stroke-width="2.2" stroke-dasharray="${dash}" points="${rows.map((r, i) => x(i) + "," + y(r[key])).join(" ")}"/>`;
  return `<svg viewBox="0 0 300 164" role="img" aria-label="Actual readings, baseline and model estimates by target date. Open Inspect all forecasts for the values.">
 <path d="M12 32H288 M12 82H288 M12 132H288" stroke="#334359"/>
 ${line("baseline", "#ffc16a", "3 4")}${line("actual", "#5ce9ee", "none")}${line("forecast", "#c1a4ff", "8 4")}
 ${rows.map((r, i) => `<circle cx="${x(i)}" cy="${y(r.actual)}" r="3" fill="#5ce9ee"/><rect x="${x(i) - 3}" y="${y(r.forecast) - 3}" width="6" height="6" fill="#c1a4ff"/>`).join("")}
 <g fill="#c9d6f0" font-size="12"><text x="12" y="16">Range · ${fmt(low)} to ${fmt(high)}</text><text x="12" y="155">${rows[0].target}</text><text text-anchor="end" x="288" y="155">${rows.at(-1).target}</text></g></svg>
 <p class="comparisonKey"><span>● Actual</span> <span>■ Model</span> <span>┄ Baseline</span></p>`;
}
function card(p, i, final = false) {
  const { mae, baselineMae, rows } = evaluateProject(p, i, final);
  const worst = rows.reduce((a, b) =>
    Math.abs(a.error) >= Math.abs(b.error) ? a : b,
  );
  return `<section><b class="eyebrow">${final ? "FINAL TEST" : "VALIDATION · ATTEMPT " + (i + 1)}</b><h2>${models[i ? p.second : p.first]}</h2>${comparisonChart(rows)}<p>Mean absolute error · ${rows.length} shared targets · lower wins</p>
 ${pair("Baseline", fmt(baselineMae))}${pair("Model", fmt(mae))}
 <p>${mae === baselineMae ? "Tie" : mae < baselineMae ? "Model closer" : "Baseline closer"} · difference ${fmt(Math.abs(mae - baselineMae))}</p>
 <p>Largest model miss · ${worst.target}. Predicted ${fmt(worst.forecast)}, observed ${fmt(worst.actual)}. ${worst.error > 0 ? "Forecast too low." : worst.error < 0 ? "Forecast too high." : "Exact match."}</p>
 <details><summary>Inspect all forecasts</summary>${rows.map((r) => `<p>${r.origin} → ${r.target}<br>Baseline ${fmt(r.baseline)} · model ${fmt(r.forecast)}<br>Observed ${fmt(r.actual)} · signed miss ${fmt(r.error)}</p>`).join("")}</details></section>`;
}
export function workLab(work, btn, esc) {
  const p = work.projects[work.active];
  const start = `<h2>Choose daily data</h2><p>Harbour orders follow a weekly rhythm. Ridge temperatures drift. Each synthetic record contains 56 days.</p>
 <div class="row controls">${btn("newHarbour", "Harbour orders", "primary")}${btn("newRidge", "Ridge temperature")}</div>
 <h3>Or use a local CSV</h3><p>Use 42–365 consecutive days in ascending order, up to 32 KiB. Unquoted header and rows only. Include a row for each day. Leave missing training values blank except the first. The last 20 days need complete values.</p>
 <code>date,value<br>2025-01-01,12<br>2025-01-02,14</code>
 <p>Data and writing stay in this browser and are included in backups and exported reports. Use non-sensitive data. If you have already seen the test outcomes, note that in your assumptions.</p>
 <label>Load CSV<input id="engCSV" type="file" accept=".csv,text/csv"></label>`;
  const header = `<section class="gridBanner"><b class="eyebrow">M15 · CAPSTONE</b><h1>Independent project</h1><p>Design a forecast. Test a revision. Defend your choice on unseen days.</p>${btn("auditLesson", "Practise the split →")}</section>`;
  if (!p)
    return (
      header + `<section class="cap">${start}<p role="alert"></p></section>`
    );
  const field = (key, label) =>
    `<label>${label}<textarea id="eng-${key}" data-writing="${key}" maxlength="2000" rows="${key === "code" ? 6 : 3}" spellcheck="false" autocapitalize="off">${esc(p[key])}</textarea></label>`;
  const review = `<details><summary>Review your decisions</summary>${[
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
  ]
    .filter((k) => p[k])
    .map((k) => `<h3>${k}</h3><code>${esc(p[k])}</code>`)
    .join("")}</details>`;
  const guide = `<details><summary>How the rules work</summary><p>At each origin repeat the latest value or average the full known history for the baseline. A moving mean averages the last 3 or 7 days. The weekly rule uses the same weekday one week before the target. Linear regression fits a straight line to the last seven values and extends it by the chosen number of days.</p><p>For the line, number days −3 through 3. Multiply each value by its day and divide the sum of products by 28, the sum of squared day numbers. This gives the slope. Add slope times (3 + horizon) to the seven-day mean.</p><p>Each ten-day period starts forecasting after the preceding period closes. A three-day horizon checks eight targets. Only newly completed days enter later histories. Scores use unrounded values.</p></details>`;
  const next = (label) => btn("advanceWork", label, "primary");
  return (
    header +
    `<div class="cap">
 <section>${select(
   "active",
   "Saved project",
   work.projects.map(
     (q, i) => i + 1 + " · " + datasets[q.source] + " · " + stages[q.stage],
   ),
   work.active,
 )}
 <details><summary>Start another project</summary>${start}</details>
 ${btn("removeWork", "Delete current project")}</section>
 <section>${p.replay ? "<p><strong>Replay</strong> · These final dates and values have already been opened in another saved project. Use these results for practice only.</p>" : ""}<h2 tabindex="-1" id="workStage">Step ${p.stage + 1} of 5 · ${stages[p.stage]}</h2>
 ${p.stage ? `<p>${esc(p.target)} · ${esc(p.unit)} · ${p.horizon} day horizon · ${baselines[p.baseline]} baseline</p>${review}` : "<p>Inspect training only. If you have seen the final outcomes before, record that in your assumptions. Settings freeze when validation starts. Use a new project for a different horizon.</p>"}
 ${guide}</section>
 ${
   p.stage === 0
     ? `<div class="grid"><section>${history(p)}${select("prep", "Fill training gaps from earlier readings", ["Last known value", "Mean of up to three prior values"], p.prep)}</section>
 <section>${field("target", "What daily quantity are you predicting?")}${field("unit", "Measurement unit")}${select("horizon", "Horizon", ["1 day", "2 days", "3 days"], p.horizon - 1)}${select("baseline", "Baseline", baselines, p.baseline)}${select("first", "First model", models, p.first)}
 ${field("assumptions", "Data quality, assumptions and any help used")}${field("reason", "Why might this model beat the baseline?")}${next("Run validation")}</section></div>`
     : ""
 }
 ${p.stage > 0 ? `<div class="grid">${card(p, 0)}${p.stage >= 2 ? card(p, 1) : `<section>${field("diagnosis", "Diagnose the largest miss. What might have changed?")}${select("second", "Revised model", models, p.second)}${field("revision", "What should this change improve and why?")}${next("Test revision")}</section>`}</div>` : ""}
 ${
   p.stage === 2
     ? `<section><h2>Freeze one choice</h2><p>A revision can perform worse. Select the model you can justify. Use the same horizon and baseline. This decision locks before any final scores appear.</p>
 ${select("winner", "Take to final test", [models[p.first], models[p.second]], p.winner)}
 ${field("choice", "Justify your selection using validation evidence")}
 ${field("math", "Calculate one absolute miss by hand. Show the numbers and units.")}
 ${field("code", "Write independent Python for your chosen rule using past and horizon. Store the result in prediction.")}
 <p>Code is saved for human review and never executed. The benchmark runs the selected built-in JavaScript method. Before freezing, check that your code uses only past values. Include any assistance in your choice explanation.</p>${next("Freeze and evaluate")}</section>`
     : ""
 }
 ${p.stage >= 3 ? `<div class="grid">${card(p, p.winner, true)}<section>${p.stage === 3 ? `${field("explanation", "Explain the final result against the baseline. Did validation transfer?")}${field("limits", "What limits the conclusion? How would you test it elsewhere?")}${next("Complete report")}` : `<h2>Report ready</h2><p>Download the complete JSON record with observations, assumptions, code and forecasts. Review personal content before sharing. Completion records evidence for review and awards no automatic competency level.</p>${btn("workReport", "Export experiment report", "primary")}`}</section></div>` : ""}
 <p role="alert" tabindex="-1"></p></div>`
  );
}
