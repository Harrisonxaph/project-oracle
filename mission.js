import { readings, predict, weekday, validation } from "./telemetry.js";
export const missionNames = [
  "Shift the target",
  "Smooth the readings",
  "Know tomorrow’s schedule",
  "Compare unlike scales",
  "Audit Mission Control",
  "Repair the cutoff",
  "Build an input row",
  "Transfer to traffic",
];
export const missionNotes = {
  64: [
    "A satellite sends one energy report at the end of each day. To forecast tomorrow, which reports can we use?",
    "Brackets collect daily use in kilowatt-hours (kWh), oldest first. This archive includes a fourth day for checking.",
    "Imagine day 3 just ended. Store the number of completed days in stop.",
    "The colon copies everything before position 3. That leaves [4, 6, 8]. Taking one more item would leak tomorrow’s reading.",
    "Index −1 takes the last known reading, 8. This input is one step behind tomorrow, so we call it lag one.",
    "Only when checking history do we read the target. Positions start at zero, so position 3 holds day 4. Pair 8 with 3. Each new training row moves both days forward together.",
    "print displays actual minus lag. The result −5 means use fell by 5 kWh. We cannot supply that change to tomorrow’s forecast.",
  ],
  65: [
    "One busy day can mislead us. Use three days together to describe recent demand.",
    "Four daily totals have arrived. Work only with this known list.",
    "Count back three slots with −3. The empty end after the colon includes the latest entry. We keep 4, 6 and 8.",
    "sum adds to 18. len counts 3. Divide to get 6.0 kWh. This average moves as new reports arrive.",
    "print shows 6.0. Keep it alongside lag one, 8. A high latest reading and a lower mean can tell a different story than either alone.",
  ],
  66: [
    "A satellite takes fewer photos on weekends. Tomorrow’s schedule is already published. Tomorrow’s energy reading is still unknown.",
    "Five days have ended since Monday morning. We want Saturday, day 6.",
    "The percent sign gives a division remainder. Five divided by seven leaves 5. Monday is 0, Saturday is 5, Sunday is 6. After seven days the remainder returns to 0.",
    "The comparison >= asks whether the number is at least 5. Saturday passes. Python stores the Boolean value True.",
    "Collect lag, mean and the weekend flag in one list. Commas separate these features. Their order must stay the same in training and prediction.",
    "print shows the row. The lab uses 1 for True and 0 for False. A scheduled weekend is safe. A later report of an emergency is not known ahead.",
  ],
  67: [
    "Does a difference of two energy units matter more than a weekend change? Compare differences relative to each input’s usual range.",
    "Store today’s known reading, 8 kWh.",
    "An earlier day recorded 6 kWh.",
    "Subtract and take absolute value. Either direction gives a gap of 2 kWh.",
    "Training inputs run from 2 to 10 kWh. Largest minus smallest gives 8. Including later days would let the future influence the comparison.",
    "Divide 2 by 8. The units cancel. A zero range needs a guard against division by zero. The lab substitutes a divisor of 1.",
    "print shows 0.25. Add these scaled gaps across the chosen features. The earlier row with the smallest total is the nearest neighbour. Copy its target as our forecast.",
  ],
};
const pair = (label, value) =>
  `<div class="pairSummary"><span>${label}</span><strong>${value}</strong></div>`;
const fmt = (n) => Number(n.toFixed(2));
const names = ["Latest", "Three-day mean", "Weekend"];
const subsets = [
  "Repeat latest",
  "Lag only",
  "Lag + mean",
  "Lag + mean + weekend",
];
export function missionRef(l, i) {
  return `<h2>${missionNames[l - 64]}</h2>${
    [
      pair("Day 3 · input", i >= 4 ? "8 kWh" : "?") +
        pair("Day 4 · target", i >= 5 ? "3 kWh" : "?"),
      pair("Last three", i >= 2 ? "4 + 6 + 8" : "?") +
        pair("Mean", i >= 3 ? "6 kWh" : "?"),
      pair("Next day", i >= 2 ? "Saturday" : "?") +
        pair("Weekend", i >= 3 ? "True" : "?"),
      pair("Raw gap", i >= 3 ? "2 kWh" : "?") +
        pair("Training range", i >= 4 ? "8 kWh" : "?") +
        pair("Scaled gap", i >= 5 ? "0.25" : "?"),
    ][l - 64]
  }<p>${["Try stopping after day 2. Which reading becomes the target?", "If 10 arrives next, which number leaves the three-day window?", "Try stop equal to 7. What weekday follows Sunday?", "Try a gap of 4 across the same range. Does its relative size double?"][l - 64]}</p>`;
}
export function missionLab(m, btn) {
  const { stop, count, revealed, changed } = m;
  const data = readings.map((v, i) => (changed && i >= stop ? v + 5 : v));
  const { input, best, ranges, charge, remaining } = predict(data, stop, count);
  const actual = data[stop];
  return `<section class="gridBanner"><b class="eyebrow">M10 · FEATURE ENGINEERING</b><h1>Mission Control</h1><p>Will the survey satellite have enough charge tomorrow? It starts with 180 kWh and gets no recharge. Its cameras run less at weekends.</p>${btn("missionLesson", "Build a feature →")}</section>
 <div class="grid"><section><div class="row spread"><h2>Daily use · kWh</h2><span>End of day ${stop} · UTC</span></div>
 <div class="telemetry">${data
   .slice(stop - 6, stop + 1)
   .map((v, j) => {
     const day = stop - 5 + j,
       hidden = j === 6 && !revealed;
     return `<div class="${j === 6 ? "futureUse" : j >= (count > 1 ? 3 : 5) ? "sourceUse" : ""}"><small>${weekday(day - 1)}</small><b style="height:${hidden ? 35 : v * 11}px">${hidden ? "?" : v}</b><small>D${day}</small></div>`;
   })
   .join("")}</div>
 <p>Highlighted inputs end on day ${stop}. The outlined bar is day ${stop + 1}, our target. Each report arrives at midnight after its day ends.</p>
 <div class="row controls">${btn("missionPrev", "Previous day", "", stop === 14 ? "disabled" : "")}${btn("missionNext", "Next day", "", stop === 20 ? "disabled" : "")}</div>
 <label>Features to match<select id="missionCount">${subsets
   .slice(1)
   .map(
     (x, i) =>
       `<option value="${i + 1}" ${count === i + 1 ? "selected" : ""}>${x}</option>`,
   )
   .join("")}</select></label>
 <h3>Input audit</h3>${input.map((v, i) => pair(names[i] + " · " + ["D" + stop, "D" + (stop - 2) + "–" + stop, weekday(stop) + " (scheduled)"][i], fmt(v) + (i === 2 ? "" : " kWh"))).join("")}
 <p>Day 1 was Monday. Only the calendar is known in advance. Weekend days use flag 1. Weekdays use 0.</p>
 <details><summary>How the nearest match works</summary><p>At the end of each day from 3 to ${stop - 1}, build the same inputs and attach the following day’s use. Those targets have all arrived. Compare each row with today’s inputs.</p>
 <p>Closest row · end of day ${best.target - 1}. For each input divide its absolute difference by its training range. Add the results. Lowest wins, earliest breaks ties.</p>
 ${input.map((v, i) => pair(names[i], `|${fmt(v)} − ${fmt(best.x[i])}| ÷ ${fmt(ranges[i] || 1)} ≈ ${fmt(best.gaps[i])}`)).join("")}
 <p>Total distance ≈ ${fmt(best.distance)}. Values are rounded for display. Only training inputs set the ranges.</p></details></section>
 <section aria-live="polite"><b class="eyebrow">DAY ${stop + 1} · ${weekday(stop)}</b><h2>Forecast use</h2><div class="big">${best.use} kWh</div><p>Copy day ${best.target}’s use. Its preceding inputs most closely matched today’s.</p>
 ${pair("Charge now", charge + " kWh")}${pair("Expected left", remaining + " kWh")}
 <p>${charge} − ${best.use} = ${remaining} kWh. Use is the amount spent. Remaining charge is what stays in the battery.</p>
 ${revealed ? pair("Actual use", actual + " kWh") + pair("Actual left", charge - actual + " kWh") + pair("Absolute miss", Math.abs(actual - best.use) + " kWh") : btn("missionShow", "Reveal report", "primary")}
 <h3>Test for leakage</h3><p>Add 5 kWh to all reports after day ${stop}. Which numbers should stay fixed?</p>${btn("missionChange", changed ? "Restore reports" : "Change future")}
 ${changed ? "<p>Future reports increased. The forecast and its inputs stayed fixed. Only the outcome and its consequences can change.</p>" : ""}
 </section></div>
 <section><h2>Which inputs help?</h2><p>Original reports · seven next-day forecasts from days 14–20. Rebuild training rows at every cutoff. The baseline repeats yesterday. The other rules copy the outcome of the closest earlier row.</p>
 ${validation()
   .map((v, i) => pair(subsets[i], fmt(v) + " kWh"))
   .join("")}
 <p>Mean absolute error · lower is better. Compare one extra input at a time. This is validation evidence for choosing inputs. A fresh test would be needed to confirm that choice. Moving days restores the original reports.</p><small>Live JavaScript · fictional telemetry · unscored replay</small></section>`;
}
export function missionTask(m, l, btn, esc, note) {
  if (l === 68)
    return `<section><h2>Audit Mission Control</h2><p>Try lag alone, then add the average and weekend flag. Inspect the nearest match. Subtract forecast use from current charge. Reveal, then change future reports. What stayed fixed? Return to Python studio to repair a leak.</p>${btn("openMission", "Open Mission Control", "primary")}</section>`;
  const j = l - 69;
  return `<section class="exercise"><h2>${missionNames[l - 64]}</h2><p>${["The archive use includes tomorrow. Repair the slice to store the three readings immediately before position stop in recent. At least three days are known.", "From memory, assign a list to row containing lag, average and weekend in that order.", "A traffic counter logs one total a day from Monday. After stop days, store tomorrow’s weekday number in weekday using the remainder operator. Monday is zero."][j]}</p><textarea id="solution" rows="3" aria-label="Python solution" autocapitalize="off" spellcheck="false">${esc(m.drafts[j])}</textarea>${btn("judge", "Check structure", "primary")}<p role="status">${esc(note)}</p><p>Local structure review only. No code runs. Other valid forms may need human review.</p></section>`;
}
export function missionReview(code, j) {
  return [
    /^recent *= *use\[ *stop *- *3 *: *stop *\]$/,
    /^row *= *\[ *lag *, *average *, *weekend *\]$/,
    /^weekday *= *stop *% *7$/,
  ][j].test(code.trimEnd())
    ? "Correct structure. Explain why this works with seven completed days."
    : [
        "End before stop. Count back three slots for the starting position.",
        "Use square brackets and commas. Check the feature order.",
        "Divide the completed count by seven and keep the remainder.",
      ][j];
}
