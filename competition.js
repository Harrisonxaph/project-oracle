import data from "./supply-data.js";
const depths = [1, 3, 8];
const methods = [
  "Last day",
  "Last week",
  "Decision tree",
  "Random forest",
  "Gradient boosting",
];
export const initialCup = () => ({
  depth: 1,
  locked: false,
  day: 0,
  log: [1],
  drafts: ["prediction = total / total", "", ""],
});
export function validateCup(c) {
  if (
    !c ||
    !depths.includes(c.depth) ||
    typeof c.locked !== "boolean" ||
    !Number.isInteger(c.day) ||
    c.day < 0 ||
    c.day > 6 ||
    !Array.isArray(c.log) ||
    !c.log.every((d) => depths.includes(d)) ||
    c.log.at(-1) !== c.depth ||
    !Array.isArray(c.drafts) ||
    c.drafts.length !== 3 ||
    !c.drafts.every((x) => typeof x === "string")
  )
    throw Error("Invalid competition");
}
export function compareCup(depth, final = false) {
  const run = data.runs[depth],
    offset = final ? 7 : 0;
  const rows = Array.from({ length: 7 }, (_, i) => {
    const j = offset + i,
      t = 28 + j;
    return {
      day: t + 1,
      forecasts: [
        data.orders[t - 1],
        data.orders[t - 7],
        ...run.forecasts.map((a) => a[j]),
      ],
      actual: data.orders[t],
    };
  });
  const scores = methods.map((method, index) => ({
    method,
    index,
    mae:
      rows.reduce((s, r) => s + Math.abs(r.actual - r.forecasts[index]), 0) /
      rows.length,
  }));
  return { rows, scores: scores.sort((a, b) => a.mae - b.mae) };
}
const treeScore = (d) => compareCup(d).scores.find((x) => x.index === 2).mae;
export function cupReport(c) {
  return {
    version: 1,
    seed: data.seed,
    sklearn: data.sklearn,
    training: [4, 28],
    validation: [29, 35],
    test: [36, 42],
    unit: "orders per day",
    horizon: 1,
    methods,
    estimators: 12,
    learningRate: 0.1,
    depth: c.depth,
    history: c.log.map((depth) => ({
      depth,
      train: data.runs[depth].train,
      validation: compareCup(depth).scores,
    })),
    validationRun: compareCup(c.depth),
    testRun: c.locked ? compareCup(c.depth, true) : null,
  };
}
const fmt = (x) => x.toFixed(2);
const pair = (label, value) =>
  `<div class="pairSummary"><span>${label}</span><strong>${value}</strong></div>`;
export function cupLab(c, btn) {
  const run = data.runs[c.depth],
    { rows, scores } = compareCup(c.depth, c.locked),
    row = rows[c.day];
  return `<section class="gridBanner"><b class="eyebrow">M11 · MODEL COMPETITION</b><h1>Supply Chain</h1><p>A depot needs tomorrow’s order count. Can a more detailed tree beat a simple repeat?</p>${btn("cupLesson", "Learn the rules →")}</section>
 <div class="grid"><section><div class="row spread"><h2>${c.locked ? "Final test" : "Validation"} · daily orders</h2><b>Seed ${data.seed}</b></div>
 <div class="telemetry cupBars">${rows.map((r, i) => `<div class="${i === c.day ? "sourceUse" : ""}"><small>D${r.day}</small><b style="height:${r.actual * 4}px">${r.actual}</b><small>${r.day % 7 === 5 || r.day % 7 === 6 ? "Sale" : "·"}</small></div>`).join("")}</div>
 <p>Each bar shows actual demand. The highlighted day is under inspection. Sales are scheduled in advance.</p>
 <div class="row controls">${btn("cupPrev", "Previous day", "", c.day ? "" : "disabled")}${btn("cupNext", "Next day", "", c.day < 6 ? "" : "disabled")}</div>
 <div aria-live="polite"><h3>Day ${row.day} · ${row.actual} orders</h3><p>Forecast / absolute miss</p>
 ${methods.map((name, i) => pair(name, fmt(row.forecasts[i]) + " / " + fmt(Math.abs(row.forecasts[i] - row.actual)))).join("")}</div>
 <details><summary>What was available?</summary><p>After day ${row.day - 1}, the learned models use its count, the mean from days ${row.day - 3}–${row.day - 1} and tomorrow’s sale flag. The last-day and last-week rules copy days ${row.day - 1} and ${row.day - 7}. All predict the same day. No rule sees its result beforehand.</p></details></section>
 <section><h2>Seven-day ranking</h2><p>Mean absolute error in orders. Lower is better.</p>
 ${scores.map((s) => pair(s.method, fmt(s.mae))).join("")}
 <p>${c.locked ? "Demand rose by nine orders per day above the old generating pattern. The frozen models have no input announcing this shift. Replays use seen outcomes." : "Choose a depth using validation only. The final week stays hidden until you freeze the setting."}</p>
 ${btn("cupExport", "Export run JSON")}
 </section></div>
 <section><h2>How deep should a tree grow?</h2><p>Depth caps the number of questions along a path. This setting is a hyperparameter, chosen before fitting. The first question asks whether the sale flag is at most ${run.threshold}. No sale goes left. A sale goes right.</p>
 <label>Maximum depth<select id="cupDepth" ${c.locked ? "disabled" : ""}>${depths.map((d) => `<option ${d === c.depth ? "selected" : ""}>${d}</option>`).join("")}</select></label>
 <h3>Decision tree · training / validation MAE</h3>
 ${depths.map((d) => pair("Depth " + d + (d === c.depth ? " ✓" : ""), fmt(data.runs[d].train[0]) + " / " + fmt(treeScore(d)))).join("")}
 <p>Selected tree · ${run.leaves} leaves. Each leaf holds one answer. Depth 8 perfectly fits training but misses more on validation than depth 1. This is overfitting. Compare the rankings before deciding.</p>
 ${c.locked ? "<p>Depth frozen. The final ranking is above.</p>" : btn("cupFreeze", "Freeze depth and test", "primary")}
 <details><summary>Local experiment record · ${c.log.length} selections</summary><p>Depth history · ${c.log.join(" → ")}</p><p>Recorded scikit-learn ${data.sklearn} · seed ${data.seed}. Days 1–3 supply initial history. Fit on targets 4–28. Compare on 29–35. Test on 36–42. No refitting. Each depth applies to the single tree, all 12 forest trees and the 12 boosting stages with learning rate 0.1. JavaScript computes rankings from unrounded forecasts.</p></details></section>`;
}
export const cupNames = [
  "Ask one question",
  "Average a forest",
  "Correct a miss",
  "Fit a small tree",
  "Run the competition",
  "Repair the average",
  "Write a correction",
  "Transfer to cooling",
];
export const cupNotes = {
  72: [
    "A shop sells more on sale days. Split past days into two groups. Their average orders are 4 and 8. This single question makes a decision tree with two possible answers, called leaves.",
    "Store 1 for a scheduled sale. Use 0 on an ordinary day. The schedule is available before demand arrives.",
    "The comparison <= asks whether 1 is at most 0.5. It is false. The colon starts a branch. Python skips the indented ordinary-day answer.",
    "else handles the other case. The indented assignment stores 8. Change promo to 0 and Python would store 4 instead.",
    "print displays the chosen leaf. Here we wrote the rule. Later Python will learn the split and both answers.",
  ],
  73: [
    "One tree can be sensitive to a few unusual days. A random forest trains several trees on different samples of training rows, allowing repeats. For a count forecast, average their answers.",
    "These are three example predictions for the same day. Square brackets collect them into one list. Commas separate answers.",
    "sum adds all three numbers. The total is 18 orders across the guesses.",
    "len counts 3 predictions. Adding another tree would change this count.",
    "Divide 18 by 3. The slash produces the floating-point mean 6.0. Dividing by the total would give 1 instead.",
    "print displays 6.0 orders. Averaging may reduce variation, but if all trees miss a change, the forest can miss it too.",
  ],
  74: [
    "Suppose an earlier forecast was low. Gradient boosting builds trees in sequence to correct earlier mistakes. Start with one training example.",
    "Store the current estimate of 6 orders.",
    "The historical outcome is 10. Only training outcomes are available for learning corrections.",
    "Actual minus predicted gives a signed miss of +4. The sign tells us to increase the estimate.",
    "The learning rate controls how much to change. Here 0.5 means take half the correction.",
    "First multiply 0.5 by 4, then add 2 to the old 6. The equals sign replaces prediction with 8.0.",
    "print displays 8.0. This example assumes the correction tree estimated the miss exactly. In practice each squared-error stage learns a pattern across training misses and applies it to new inputs.",
  ],
  75: [
    "Can Python discover our sale rule? We will allow one question and train on four earlier days.",
    "Import the DecisionTreeRegressor class from the tree module of scikit-learn. A regressor estimates a number.",
    "X holds four rows. Each inner list supplies just one feature, the published sale flag.",
    "Match each row with its order count in the same position. The first two days had no sale.",
    "Parentheses build a model. Named arguments set the depth limit and a fixed seed for reproducibility. The comma separates settings.",
    "fit uses the examples to reduce squared errors. It separates flags at 0.5. Each side predicts its own mean. The two leaves hold 4 and 8.",
    "predict receives one new row. Its 1 takes the sale branch. The learned answer is (7 + 9) ÷ 2 = 8.",
    "print displays a one-element array. The dot marks a floating-point number. A perfect explanation of these four rows still needs a check on later days.",
  ],
};
export function cupRef(l, i) {
  if (l === 73)
    return `<h2>Three trees · one day</h2>${[4, 6, 8].map((v, j) => pair("Tree " + (j + 1), v))}${pair("Forest", i >= 4 ? "18 ÷ 3 = 6" : "?")}<p>What if the final tree predicted 11?</p>`;
  if (l === 74)
    return `<h2>One training correction</h2>${pair("First estimate", 6)}${pair("Miss", i >= 3 ? "+4" : "?")}${pair("Half step", i >= 5 ? "6 + 2 = 8" : "?")}<p>What would a learning rate of 1 do?</p>`;
  return `<h2>Sale flag ≤ 0.5?</h2>${pair("Yes · ordinary", "(3 + 5) ÷ 2 = 4")}${pair("No · sale", "(7 + 9) ÷ 2 = 8")}${pair("New sale", i >= (l === 72 ? 3 : 6) ? "8 orders" : "?")}<p>Which answer would flag 0 select?</p>`;
}
export function cupTask(c, l, btn, esc, note) {
  if (l === 76)
    return `<section><h2>Run the competition</h2><p>Compare depth 1 with depth 8. Which wins on training? Which wins on validation? Choose a depth, freeze it and inspect the final week. Explain how a simple repeat could beat a forest. Return to Python studio to practise.</p>${btn("openCup", "Open Supply Chain", "primary")}</section>`;
  const j = l - 77;
  return `<section class="exercise"><h2>${cupNames[l - 72]}</h2><p>${["The forest has a total of 18 and a count of 3. Repair the assignment to calculate the mean using both variables.", "Write one line from memory. Update prediction by adding rate times miss to its previous value.", "A cooling controller estimates energy use. Update energy by adding step times residual. Use the same order as in the depot."][j]}</p><textarea id="solution" rows="3" aria-label="Python solution" autocapitalize="off" spellcheck="false">${esc(c.drafts[j])}</textarea>
 ${btn("judge", "Check structure", "primary")}<p role="status">${esc(note)}</p><p>Local structure review only. No code runs. Other valid styles may need human review.</p></section>`;
}
export function cupReview(code, j) {
  return [
    /^prediction *= *total *\/ *count$/,
    /^prediction *= *prediction *\+ *rate *\* *miss$/,
    /^energy *= *energy *\+ *step *\* *residual$/,
  ][j].test(code.trimEnd())
    ? "Correct structure. Check your reasoning with small numbers."
    : j
      ? "Keep the old estimate on the right. Add the product using a star."
      : "Divide by how many trees contributed.";
}
