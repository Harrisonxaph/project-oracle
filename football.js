import traces from "./traces.js";
const fit = traces[59].at(-1).values;
const classifier = traces[60].at(-1).values;
export const footballStart = () => ({
  slope: 0.25,
  start: 1,
  stage: 0,
  shift: false,
  drafts: ["model.predict(X, goals)", "", ""],
});
export function validateFootball(f) {
  if (
    !f ||
    ![0, 0.25, 0.5, 0.75, 1].includes(f.slope) ||
    ![0, 0.5, 1].includes(f.start) ||
    ![0, 1, 2].includes(f.stage) ||
    typeof f.shift !== "boolean" ||
    (f.shift && f.stage !== 2) ||
    !Array.isArray(f.drafts) ||
    f.drafts.length !== 3 ||
    !f.drafts.every((x) => typeof x === "string")
  )
    throw Error("Invalid football trial");
}
export const line = (f, x) => f.start + f.slope * x;
const mean = (a) => a.reduce((s, v) => s + v, 0) / a.length;
export function results(f) {
  const forecasts = fit.next_games.map(([x], i) => {
    return {
      x,
      manual: line(f, x),
      prediction: fit.predictions[i],
      baseline: fit.goals.at(-1),
      probability: classifier.chances[i][1],
    };
  });
  if (f.stage !== 2) return { rows: forecasts };
  const rows = forecasts.map((forecast, i) => {
    const actual = f.shift ? 3 : i + 1,
      against = [1, 1, 2][i];
    return { ...forecast, actual, against, win: Number(actual > against) };
  });
  const mae = (key) => mean(rows.map((r) => Math.abs(r.actual - r[key])));
  return {
    rows,
    manual: mae("manual"),
    model: mae("prediction"),
    baseline: mae("baseline"),
    accuracy: mean(
      rows.map((r) => Number(Number(r.probability >= 0.5) === r.win)),
    ),
    brier: mean(rows.map((r) => (r.probability - r.win) ** 2)),
  };
}
function plot(f) {
  const x = (n) => 32 + n * 43,
    y = (n) => 223 - 27 * n;
  const path = (p, c, d) =>
    `<path d="M32 ${y(line(p, 0))}L290 ${y(line(p, 6))}" stroke="${c}" stroke-width="3" stroke-dasharray="${d}"/>`;
  return `<svg viewBox="0 0 320 270" role="img" aria-label="Training goals against pre-match practice hits. Values listed below.">
 <g fill="#b9c9de" font-size="12" text-anchor="middle"><text x="52" y="16">Goals</text>
 ${Array.from({ length: 8 }, (_, i) => `<path d="M32 ${y(i)}H290" stroke="#293957"/><text x="18" y="${y(i) + 4}">${i}</text>`).join("")}
 ${fit.X.map(([v]) => `<text x="${x(v)}" y="242">${v}</text>`).join("")}<text x="160" y="263">Practice hits before kick-off</text></g>
 ${path(f, "#ffc45c", "none")}${f.stage ? path(fit, "#bc97ff", "7 5") : ""}
 ${fit.X.map(([v], i) => `<circle cx="${x(v)}" cy="${y(fit.goals[i])}" r="5" fill="#58eaff" stroke="#071625" stroke-width="2"/>`).join("")}</svg>`;
}
const fmt = (v) => v.toFixed(2);
const pct = (v) => (v * 100).toFixed(1) + "%";
const pair = (k, v) =>
  `<div class="pairSummary"><span>${k}</span><strong>${v}</strong></div>`;
export function football(f, btn) {
  const locked = f.stage > 0,
    shown = f.stage === 2;
  const select = (key, label, values) =>
    `<label>${label}<select id="ball-${key}" ${locked ? "disabled" : ""}>${values.map((v) => `<option ${f[key] === v ? "selected" : ""}>${v}</option>`).join("")}</select></label>`;
  const score = results(f);
  return `<section class="gridBanner"><b class="eyebrow">M9 · MACHINE LEARNING</b><h1>Football Analyst</h1><p>Can six practice shots tell us how many goals fictional Northport will score? Count hits on target before each match.</p>${btn("ballLesson", "Learn the maths →")}</section>
 <div class="grid"><section><h2>Draw your line</h2><p>● Four past matches &nbsp; ━ Your line ${locked ? "&nbsp; ┄ Fitted line" : ""}</p>
 <div class="pitch">${plot(f)}</div>
 <p>Matches 1–4 · hits → goals<br>0 → 0 &nbsp; 2 → 1 &nbsp; 4 → 2 &nbsp; 6 → 3</p>
 <div class="row controls">${select("slope", "Slope", [0, 0.25, 0.5, 0.75, 1])}${select("start", "Intercept", [0, 0.5, 1])}</div>
 <p aria-live="polite">Four hits · ${f.start} + ${f.slope} × 4 = ${line(f, 4)} goals. Training squared errors total ${fmt(fit.X.reduce((a, [x], i) => a + (line(f, x) - fit.goals[i]) ** 2, 0))} goals².</p>
 <p>Intercept sets the height at zero hits. Slope adds goals per extra hit. Aim for small vertical gaps. A gap of 2 counts as 2 × 2 = 4 when squared.</p></section>
 <section><h2>${locked ? "Frozen forecasts" : "Try a fit"}</h2>
 ${
   !locked
     ? `<p>Adjust your line, then compare with a line learned from the same four games. Learning the settings from examples is model fitting.</p>${btn("ballFit", "Show recorded fit", "primary")}`
     : `
 <p>Recorded scikit-learn ${traces[59][0].sklearn} · LinearRegression chose slope ${fit.slope} and intercept ${fit.start}. It minimises total squared gaps. Here they vanish.</p>
 <p>Games 5–7 · apply the frozen model as each warm-up ends. Compare your forecast, regression and a baseline that always copies game 4.</p>
 ${score.rows.map((r, i) => pair("G" + (5 + i) + " · " + r.x + " hits", [r.manual, r.prediction, r.baseline].join(" / "))).join("")}
 <p>Order · yours / fitted / baseline in goals. Fractions are estimates of average goals.</p><p>Separate win chances from the classifier · ${score.rows.map((r) => pct(r.probability)).join(" / ")}.</p>
 ${shown ? btn("ballAgain", "Try another line") : btn("ballShow", "Reveal games", "primary")}`
 }
 <p>Live browser arithmetic with recorded Python models. Four invented examples cannot establish a reliable relationship or prove cause.</p></section></div>
 ${
   shown
     ? `<section><div class="row spread"><h2>Games 5–7 · ${f.shift ? "Changed pattern" : "Same pattern"}</h2>${btn("ballShift", f.shift ? "Restore pattern" : "Try a reversal")}</div>
 <p>Northport is listed first · ${score.rows.map((r) => r.actual + "–" + r.against).join(" · ")}. Switching changes only later results. Both models stay fixed.</p>
 <div class="grid"><div><h3>Goals · regression</h3><p>Mean absolute error in goals. Lower wins.</p>
 ${pair("Your line", fmt(score.manual))}${pair("Fitted line", fmt(score.model))}${pair("Game 4 baseline", fmt(score.baseline))}
 <p>Game 5 · fitted error distance = |${score.rows[0].actual} − ${score.rows[0].prediction}| = ${Math.abs(score.rows[0].actual - score.rows[0].prediction)}. The bars mean absolute value. Average all three distances to get MAE.</p>
 <p>${f.shift ? "The baseline wins against regression. All three new counts match game 4 despite the varying practice hits." : "The fitted line beats the baseline here. Try a reversal to see why training fit alone cannot guarantee generalisation to new games."}</p></div>
 <div><h3>Win or no win · classification</h3><p>A separate LogisticRegression learned from past labels 0, 0, 1, 1. Draws count as no win. Predict a win at 50% or above.</p>
 ${score.rows.map((r, i) => pair("G" + (5 + i) + " · " + pct(r.probability), r.win ? "Won" : "No win")).join("")}
 ${pair("Accuracy", pct(score.accuracy))}${pair("Brier score", score.brier.toFixed(3))}
 <p>Accuracy is the share of correct choices. For probability quality, a 0.3 chance and no win give (0.3 − 0)² = 0.09. Average these squared gaps for the Brier score. Lower is better. Keep it separate from goals. Three games cannot establish calibration.</p></div></div></section>`
     : ""
 }`;
}
export const ballNames = [
  "A line by hand",
  "Fit by eye",
  "Learn a line",
  "Estimate a win",
  "Repair the fit",
  "Predict from memory",
  "Transfer to robotics",
];
export const ballNotes = {
  57: [
    "Northport puts four warm-up shots on target. Can we use that known input, called a feature, to estimate the goals scored later, called the target?",
    "The name shots stores 4. We know this before kick-off. Using shots taken during the match would leak future information.",
    "Each extra practice hit adds half a goal to our estimate. This multiplier is the slope, also called a coefficient. We choose it here.",
    "At zero hits we start at zero goals. This starting height is the intercept. Try raising it in the next lesson.",
    "Python works out the right side first. The star multiplies 0.5 by 4 before adding 0. The equals sign stores 2.0.",
    "print displays the estimate. A line with a different slope gives a different answer. How could a computer choose the line?",
  ],
  59: [
    "Instead of choosing the settings, give Python examples. Regression estimates a number such as goals. A straight line is the simplest shape we will fit.",
    "from locates a module inside the scikit-learn library. The dot separates names. import makes LinearRegression available as a class, a blueprint for building a model.",
    "Capital X holds the inputs. Outer brackets collect four games. Each inner list is one row with one feature. Keep the inner brackets even for one feature.",
    "Each goal count belongs to the game in the same position in X. Mixing up one list would teach a false relationship.",
    "Empty parentheses build a fresh model using default settings. It has no fitted line yet.",
    "The dot selects fit, an action called a method. Pass inputs first and answers second, separated by a comma. This changes model by choosing the smallest sum of squared misses. Without fit, predict would fail.",
    "coef_ stores the learned multipliers. The trailing underscore marks a fitted attribute. [0] selects the first and only coefficient, 0.5.",
    "intercept_ reads the starting height, 0. No parentheses are needed to read a stored value.",
    "Each later match supplies a row of practice hits before kick-off. We group them for convenience. Future scores stay outside fit.",
    "predict applies the learned line to each row. The result is a NumPy array, a collection of numbers. For two hits we get 0 + 0.5 × 2 = 1.",
    "print shows three floating-point predictions. NumPy uses a trailing dot for whole-valued floats. Compare with actual goals only after predicting.",
  ],
  60: [
    "A goal estimate of 2 describes a count. Ask a separate yes or no question. Will Northport win?",
    "Import LogisticRegression. Despite its name this class predicts categories. Here the two categories are no win and win.",
    "Reuse only the four pre-match inputs. Each row still describes one match.",
    "Store 0 for a draw or loss and 1 for a win. These are labels. A team can score and still draw.",
    "Create an unfitted classifier. The default settings limit how extreme the fitted weights can become.",
    "fit learns from labels. It bends a straight-line score into a probability between zero and one and penalises confident mistakes.",
    "classes_ gives the column order [0, 1]. Check this before reading probabilities. Column zero is no win.",
    "Each later row contains just the known warm-up count. No later wins are supplied.",
    "predict_proba gives a pair per row. The two chances sum to one. A larger win chance is still uncertain.",
    "The first [0] selects the first match. Then [1] selects the second column, win. Reversing the brackets changes the question.",
    "round uses two decimal places for display. print shows 0.28, about 28%. Below 50% we choose no win. Keep full precision when scoring.",
  ],
};
export function ballRef(l, i) {
  if (l === 57)
    return `<h2>Warm-up hits → estimated goals</h2>${[0, 2, 4, 6].map((x) => pair(x + " hits", i >= 4 ? x * 0.5 + " goals" : "?")).join("")}<p>Try six hits by hand. What changes if the starting height increases by one?</p>`;
  return `<h2>Training pairs</h2>${fit.X.map(([x], j) => pair(x + " hits", l === 59 ? fit.goals[j] + " goals" : classifier.wins[j] ? "Win" : "No win")).join("")}<p>${i < 5 ? "Watch model change on line 5." : "Fitted on games 1–4 only."}</p>${i >= (l === 59 ? 9 : 8) ? fit.next_games.map(([x], j) => pair(x + " hits", l === 59 ? fit.predictions[j] + " goals" : pct(classifier.chances[j][1]) + " win")).join("") : ""}<details><summary>Reading Python types</summary><p>type and ABCMeta describe the imported class itself. The model is an instance built from it. ndarray is a NumPy array. float64 is a decimal number stored with finite precision.</p></details>`;
}
export function ballTask(f, l, btn, esc, note) {
  if (l === 58)
    return `<section><h2>Fit by eye</h2><p>Two extra hits correspond to one extra goal. Divide 1 by 2 to find the slope. Adjust the intercept and slope until the squared gaps disappear. Compare your line with the recorded fit. Return to Python studio for the code.</p>${btn("openBall", "Open Football Analyst", "primary")}</section>`;
  const j = l - 61;
  return `<section class="exercise"><h2>${ballNames[l - 57]}</h2><p>${["The fresh model needs to learn from X and goals. Repair the method call.", "Assume model is fitted. Write one line from memory to predict goals for the rows in next_games and store the result in predictions.", "A fitted robot model called robot predicts battery use from one feature, minutes. Predict for a single 5-minute run. Supply a table with one row directly and store the result in energy."][j]}</p>
 <textarea id="solution" rows="3" aria-label="Python solution" autocapitalize="off" spellcheck="false">${esc(f.drafts[j])}</textarea>
 ${btn("judge", "Check structure", "primary")}<p role="status">${esc(note)}</p><p>Local structure review only. No code runs. Other valid styles may need human review.</p></section>`;
}
export function ballReview(code, j) {
  return [
    /^model\.fit\( *X *, *goals *\)$/,
    /^predictions *= *model\.predict\( *next_games *\)$/,
    /^energy *= *robot\.predict\( *\[ *\[ *5 *\] *\] *\)$/,
  ][j].test(code.trimEnd())
    ? "Correct structure. Explain which inputs must be available before prediction."
    : [
        "Use fit to learn. Supply the feature rows first and the matching answers second.",
        "Call predict with only the new feature rows. Store its return value.",
        "Use robot.predict with outer brackets for the table and inner brackets for one row.",
      ][j];
}
