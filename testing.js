import { demand, evaluate, rules } from "./backtest.js";
export const titles = [
  "Hide tomorrow",
  "Count ahead",
  "Move the window",
  "Walk forward",
  "Repair a leak",
  "Build a rolling window",
  "Transfer to telemetry",
];
export const notes = {
  50: [
    "A depot has three days of orders. Can we recreate yesterday’s forecast? Backtesting means pretending we are back in time.",
    "Brackets make a list. Commas separate daily totals, oldest first. The last number is for checking later.",
    "The name stop stores how many days were known. Two readings have positions 0 and 1.",
    "The colon takes everything before position 2. Store [4,6] in past. Including 8 would leak tomorrow’s answer.",
    "Index −1 takes the last known value, 6. This is a baseline to beat.",
    "print shows 6. Day 3 brought 8 orders. The absolute miss was 8 − 6 = 2.",
  ],
  51: [
    "A delivery takes two days. The distance from the last known day to the day we predict is the horizon.",
    "These are archived daily totals. Use future entries only to check a prediction.",
    "Two days are known. Day 2 is the forecast origin, the last day we can see.",
    "Count two days ahead. One would mean tomorrow.",
    "Add 2 + 2 to reach day 4. Subtract 1 because list positions start at zero. The target index is 3.",
    "Take the known slice first. Then [-1] copies 6, even though we are forecasting two days ahead.",
    "Only now read position 3. Day 4 had 5 orders. abs turns 5 − 6 into a distance of 1.",
    "print shows the miss. Using day 3 as input would cheat because it had not happened at day 2.",
  ],
  52: [
    "Should older orders still count? Expanding history keeps them. A rolling window drops older days.",
    "Four days are known. The depot has just become busier.",
    "The slice will stop before position 4.",
    "The window width is two days. Keep it no larger than the available history.",
    "Subtract first. 4 − 2 gives start position 2. The colon stops before 4, leaving [6,8].",
    "sum gives 14 and len counts 2. The slash divides to get a mean of 7.0 orders.",
    "print shows 7.0. All four days would give 20 ÷ 4 = 5. Try both windows on the same future days.",
  ],
};
export function reference(l, i) {
  const values = [
    [4, 6, 8],
    [4, 6, 8, 5],
    [2, 4, 6, 8],
  ][l - 50];
  return `<h2>Depot · daily orders</h2><div class="blocks">${values.map((v, k) => `<div class="${l === 52 ? (k >= 2 && i >= 4 ? "chosen" : "") : k < 2 && i >= 3 ? "chosen" : ""}"><small>Day ${k + 1}</small><strong>${l === 52 || k < 2 || i >= notes[l].length - 1 ? v : "?"}</strong><small>[${k}]</small></div>`).join("")}</div><p>${["Day 3 is held back. Why would copying it make the forecast look perfect?", "From day 2, jump over day 3 to check day 4.", "Compare the last two days with all four. Which would react faster to a change?"][l - 50]}</p>`;
}
export function exercise(b, l, btn, esc, note) {
  if (l === 53)
    return `<section><h2>Walk forward</h2><p>Use days 1–8 to start. Try both windows on validation days 9–16. Compare their average misses at the same horizon. Choose a rule before opening the final eight days. Why might the winner change?</p>${btn("openTest", "Open Prediction Laboratory", "primary")}</section>`;
  const j = l - 54;
  return `<section class="exercise"><h2>${titles[l - 50]}</h2><p>${["The list orders includes tomorrow. Repair the slice so past contains exactly the first stop items.", "Write one assignment from memory. From orders take the last four values before position stop and store them in past. At least four are available.", "A rover has logged stop readings so far. Using horizon, calculate the zero-based index of the future reading to check. Store it in target."][j]}</p><textarea id="solution" rows="3" aria-label="Python solution" autocapitalize="off" spellcheck="false">${esc(b.drafts[j])}</textarea>${btn("judge", "Check structure", "primary")}<p role="status">${esc(note)}</p><p>Local structure review only. No code runs. Other valid forms may need human review.</p></section>`;
}
export function reviewTest(code, j) {
  return [
    /^past *= *orders\[ *: *stop *\]$/,
    /^past *= *orders\[ *stop *- *4 *: *stop *\]$/,
    /^target *= *stop *\+ *horizon *- *1$/,
  ][j].test(code.trimEnd())
    ? "Correct structure. Check it by hand with stop equal to 4."
    : [
        "Stop before the first unknown item. Adding one includes tomorrow.",
        "Subtract four for the start. End before stop.",
        "Count forward from day stop, then convert the day to a list position.",
      ][j];
}
const fmt = (x) => x.toFixed(2);
export function testing(b, btn, playing) {
  const { rows } = evaluate(b),
    done = b.step === rows.length,
    r = rows[Math.min(b.step, rows.length - 1)];
  const first = b.rolling ? r.stop - 3 : 1;
  const scores = (list) =>
    rules
      .map(
        (name, j) =>
          `<div class="pairSummary"><span>${name}</span><strong>${list.length ? fmt(list.reduce((s, x) => s + Math.abs(x.actual - x.prediction[j]), 0) / list.length) : "—"}</strong></div>`,
      )
      .join("");
  const past = rows.slice(0, b.step);
  const frozen = b.final ? "disabled" : "";
  return `<section class="gridBanner"><b class="eyebrow">M8 · FORECAST TESTING</b><h1>Prediction Laboratory</h1><p>How many orders should a depot prepare for? Replay a forecast using only what was known at the time.</p>${btn("testLesson", "Learn backtesting →")}</section>
 <section><div class="row spread"><h2>Daily orders</h2><span>Live simulation · seed 17</span></div>
 <div class="timeline">${[
   "Train · 1–8",
   "Validate · 9–16",
   b.final ? "Test · 17–24" : "Sealed · 17–24",
 ]
   .map(
     (name, k) =>
       `<div><b>${name}</b><div class="bars">${demand
         .slice(k * 8, k * 8 + 8)
         .map((v, i) => {
           const d = k * 8 + i + 1,
             visible = d <= r.stop || done || b.final,
             show = visible && (d <= 16 || b.final);
           return `<span class="${d >= first && d <= r.stop ? "used" : ""} ${d === r.target ? "targetDay" : ""}" style="--bar:${show ? v * 5 : 22}px;height:var(--bar)" aria-label="Day ${d}, ${show ? v : "hidden"}">${show ? v : "?"}</span>`;
         })
         .join("")}</div></div>`,
   )
   .join("")}</div>
 <p>Filled cyan bars · input days ${first}–${r.stop} &nbsp; Outlined bar · target day ${r.target}. Each bar is one day.</p>
 <div class="row controls">${btn("rewindTest", "Replay")}${btn("prevTest", "Previous", "", b.step ? "" : "disabled")}${btn("playTest", playing ? "Pause" : "Play", "", done ? "disabled" : "")}${btn("nextTest", "Next", "primary", done ? "disabled" : "")}${btn("finishTest", "Fast-forward", "", done ? "disabled" : "")}</div>
 <p aria-live="polite">Validation · ${b.step} / ${rows.length} checked. ${done ? "Complete." : `From day ${r.stop}, predict day ${r.target}. Last count ${r.prediction[0]}, mean ${fmt(r.prediction[1])}.`}</p>
 ${
   past.length
     ? `<p>Previous forecast scored separately · day ${past.at(-1).target} received ${past.at(-1).actual} orders. Absolute misses · ${past
         .at(-1)
         .prediction.map((x) => fmt(Math.abs(x - past.at(-1).actual)))
         .join(" and ")} in rule order. Each forecast starts from its own cutoff, even if a previous score uses a later day.</p>`
     : ""
 }
 </section><div class="grid"><section><h2>Compare on validation</h2><p>Training supplies the first history. Expanding keeps every known day. Rolling drops the oldest to keep four. Move forward one day per forecast, adding newly known orders. Use validation to choose settings. Changing either restarts the comparison.</p>
 <div class="row controls"><label>Horizon<select id="testH" ${frozen}>${[1, 2, 3].map((h) => `<option value="${h}" ${h === b.horizon ? "selected" : ""}>${h} day${h === 1 ? "" : "s"}</option>`).join("")}</select></label><label>History<select id="testW" ${frozen}><option>Expanding</option><option ${b.rolling ? "selected" : ""}>Rolling · 4 days</option></select></label></div>
 <p>Mean absolute error · orders per day. Lower is better. Compare within a horizon because longer jumps leave fewer checks.</p>${scores(past)}
 <details><summary>Completed comparisons (${b.runs.length})</summary>${b.runs
   .map(
     (k) =>
       `<p>${1 + Math.floor(k / 2)} day horizon · ${k % 2 ? "rolling" : "expanding"} · last / mean ${evaluate(
         { horizon: 1 + Math.floor(k / 2), rolling: Boolean(k % 2) },
       )
         .mae.map(fmt)
         .join(" / ")}</p>`,
   )
   .join("")}</details>
 ${btn("report", "Export experiment JSON")}</section>
 <section><h2>Final test</h2><p>Reserve days 17–24 for one final check. Lock your horizon, window and chosen rule before seeing results. Earlier test days become history as time advances.</p>
 ${b.final ? `<p>Frozen choice · ${rules[b.rule]}. Test MAE over ${rows.length} forecasts</p>${scores(evaluate(b, true).rows)}<p>Replays use the same data. The test is now seen. A validation winner can fail when demand changes.</p>` : done ? `<label>Choose a rule<select id="testRule">${rules.map((x, j) => `<option ${j === b.rule ? "selected" : ""}>${x}</option>`).join("")}</select></label>${btn("unlockTest", "Freeze and reveal test", "primary")}` : "<p>Finish validation to unlock the decision.</p>"}
 <details><summary>Data leakage · invalid illustration</summary><p>Yesterday brought 6 orders and today brought 8. Copying yesterday misses by 2. Reading today’s 8 first and predicting 8 gives a fake zero error. This uses future information and never enters the experiment.</p></details></section></div>`;
}
