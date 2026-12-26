import data from "./neural-data.js";
export const neuralStart = () => ({
  step: 0,
  epoch: 40,
  day: 0,
  rate: 0.1,
  drafts: ["inputs = energy[stop - 2:stop + 1]", "", ""],
});
export function validateNeural(n) {
  if (
    !n ||
    ![n.day, n.epoch, n.step].every(Number.isInteger) ||
    n.day < 0 ||
    n.day >= 8 ||
    n.epoch < 0 ||
    n.epoch > data.steps ||
    n.step < 0 ||
    n.step > 10 ||
    ![0.01, 0.1].includes(n.rate) ||
    !Array.isArray(n.drafts) ||
    n.drafts.length !== 3 ||
    !n.drafts.every((x) => typeof x === "string")
  )
    throw Error("Invalid neural run");
}
export function neuron(step, rate) {
  let weight = 1;
  for (let i = 0; i < step; i++) weight -= rate * 4 * (2 * weight - 4);
  const prediction = 2 * weight;
  return {
    weight,
    prediction,
    loss: (prediction - 4) ** 2,
    gradient: 4 * (prediction - 4),
  };
}
export const examples = data.values.slice(24).map((actual, i) => {
  const past = data.values.slice(21 + i, 24 + i);
  return {
    past,
    actual,
    forecasts: [
      past[2],
      past.reduce((a, b) => a + b) / 3,
      ...data.models.map((m) => m.forecasts[i]),
    ],
  };
});
const names = ["Last hour", "Mean of three", "RNN", "LSTM"];
export const costs = [0, 0, ...data.models.map((m) => m.parameters)];
export const errors = names.map(
  (_, j) =>
    examples.reduce((sum, r) => sum + Math.abs(r.actual - r.forecasts[j]), 0) /
    examples.length,
);
const fmt = (x) => x.toFixed(3);
const pair = (label, value) =>
  `<div class="pairSummary"><span>${label}</span><strong>${value}</strong></div>`;
function lossChart(epoch) {
  const top = Math.ceil(Math.max(...data.models.flatMap((m) => m.losses)));
  const x = (i) => 36 + i * 6,
    y = (v) => 164 - (140 * v) / top;
  return `<svg viewBox="0 0 300 202" role="img" aria-label="Training mean squared errors over 40 updates. Choose an update below for exact readings.">
 <g fill="#c6d6ee" font-size="12"><text x="6" y="20">${Math.ceil(top)}</text><text x="16" y="167">0</text><text x="33" y="182">0</text><text x="268" y="182">40</text><text x="114" y="190">Updates</text></g>
 <path d="M36 22V164H276" stroke="#687995" fill="none"/>
 <path d="M${x(epoch)} 20V164" stroke="#ffbf65"/>
 ${data.models.map((m, j) => `<g stroke="${j ? "#be9eff" : "#50e5f7"}"><polyline points="${m.losses.map((v, i) => x(i) + "," + y(v)).join(" ")}" fill="none" stroke-width="2.5" stroke-dasharray="${j ? "5 4" : "none"}"/><circle cx="${x(epoch)}" cy="${y(m.losses[epoch])}" r="4"/></g>`).join("")}</svg>`;
}
export function neuralLab(n, btn, playing) {
  const { weight, prediction, loss, gradient } = neuron(n.step, n.rate);
  const row = examples[n.day],
    disabled = n.step === 10 ? "disabled" : "";
  return `<section class="gridBanner"><b class="eyebrow">M13 · NEURAL FORECASTING</b><h1>Rover energy</h1><p>Use three hours of battery use to forecast the next hour. Start with one adjustable weight, then compare two trained networks.</p>${btn("netLesson", "Build a window →")}</section>
 <div class="grid"><section><h2>One weight · live practice</h2><p>One example from a separate exercise. Input 2, target 4. Multiply by a weight to predict. Square the miss to measure loss.</p>
 <label>Learning rate<select id="netRate">${[0.01, 0.1].map((r) => `<option ${n.rate === r ? "selected" : ""}>${r}</option>`).join("")}</select></label>
 <div aria-live="polite">${pair("Update", n.step + " / 10")}${pair("Weight", fmt(weight))}${pair("Prediction", fmt(prediction))}${pair("Squared loss", fmt(loss))}${pair("Gradient", fmt(gradient))}</div>
 <p>The gradient measures how loss changes as weight increases. Here it equals twice the miss (prediction − 4) times the input 2. A negative slope tells us to increase the weight.</p>
 <p>${disabled ? "Practice complete. Reset to repeat." : "Next weight ≈ " + fmt(weight) + " − " + n.rate + " × (" + fmt(gradient) + ") = " + fmt(weight - n.rate * gradient)}</p>
 <div class="row controls">${btn("netStep", "One step", "", disabled)}${btn("netRun", playing ? "Cancel training" : "Train", "primary", disabled)}${btn("netReset", "Reset")}</div>
 <small>Live JavaScript · changing rate restarts this example. Small values may round to zero.</small></section>
 <section><h2>Recorded training</h2><p>Mean squared error · Wh²<br>━━ RNN &nbsp; ┄┄ LSTM</p>
 <div class="pitch">${lossChart(n.epoch)}</div>
 <label class="sliderLabel">Inspect update ${n.epoch}<input id="netEpoch" type="range" min="0" max="40" value="${n.epoch}"></label>
 ${data.models.map((m) => pair(m.name, fmt(m.losses[n.epoch]))).join("")}
 <p>One update uses all 21 training windows. The slider replays recorded loss. The final forecasts below always use update 40.</p></section></div>
 <section><b class="eyebrow">HELD-OUT REPLAY · HOURS 25–32</b><h2>Forecast hour ${25 + n.day}</h2>
 <div class="grid"><div><div class="blocks">${[...row.past, row.actual].map((v, j) => `<div class="${j === 3 ? "chosen" : ""}"><small>H${22 + n.day + j}</small><strong>${v}</strong><small>${j === 3 ? "Actual" : "Input"}</small></div>`).join("")}</div>
 <p>Energy used · watt-hours (Wh). Only the first three readings enter each forecast.</p>
 <div class="row controls">${btn("netPrev", "Previous hour", "", n.day ? "" : "disabled")}${btn("netNext", "Next hour", "", n.day === 7 ? "disabled" : "")}</div>
 <h3>Forecast / absolute miss · Wh</h3>${names.map((name, i) => pair(name, fmt(row.forecasts[i]) + " / " + fmt(Math.abs(row.actual - row.forecasts[i])))).join("")}</div>
 <div><h3>Eight-hour MAE / parameters</h3>${names.map((name, i) => pair(name, fmt(errors[i]) + " Wh / " + costs[i])).join("")}
 <p>Lower mean absolute error is better. Parameters count learned numbers, a rough measure of storage cost. Both networks get 40 updates. Simple rules need none.</p></div></div>
 <details><summary>What did PyTorch train?</summary><p>Recorded CPU PyTorch ${data.version} · seed ${data.seed}. Hour 1–24 only. Each example has three time steps and one feature. Input shape [21, 3, 1]. Each reading is divided by a fixed 10 for input. Outputs are restored to Wh before computing loss. The Adam optimiser adapts updates using past gradients with learning rate 0.03.</p><p>The recurrent neural network (RNN) combines each input with a three-number memory. A curved function called tanh keeps each state value between −1 and 1. Long short-term memory (LSTM) adds a separate memory and learned gates to control what to keep, write and expose. Both start fresh per window. A final weighted sum plus bias turns the last state into one estimate.</p><p>Later hours supply new observations without refitting. Eight targets and one seed cannot establish which model will work best elsewhere.</p></details></section>`;
}
export const netNames = [
  "Build a training window",
  "Give the window a shape",
  "Inside one neuron",
  "Learn one weight",
  "Carry a memory",
  "Compare neural forecasts",
  "Repair a window",
  "Write a loss",
  "Transfer to a sensor",
];
export const netNotes = {
  88: [
    "A rover reports energy used every hour. How can we turn one long log into practice questions for a network?",
    "Square brackets collect five hourly readings, oldest first. Commas separate watt-hour amounts.",
    "Three hours have passed. The first unseen position is 3 because indexing starts at zero.",
    "Subtract 3 to find the start. The colon takes positions 0 through 2, stopping before 3. This short list of inputs is a window.",
    "The value at position 3 is the answer for training. Keep this target outside the window. Including it would leak the answer.",
    "print displays 6. Move stop to 4 and the inputs become [6, 8, 6]. The next target becomes 4.",
  ],
  89: [
    "Put two windows together so a model can practise on both. This group is a batch. A tensor stores numbers arranged along one or more axes.",
    "import makes the torch library available. It handles numerical arrays and tracks operations for learning.",
    "Outer brackets group examples. Each inner list holds three hours. Both rows must have the same length.",
    "The dot selects tensor from torch. Calling it converts the nested list into a tensor with two rows and three columns.",
    "unsqueeze adds an axis of length one. The argument −1 puts it last. Each hour now holds a list of one measurement. No readings were added.",
    "shape describes dimensions. print shows batch size 2, time steps 3, features per step 1. In the training run we use decimal tensors so weights can vary smoothly.",
  ],
  90: [
    "A neuron combines inputs using multipliers called weights and a starting offset called bias. Begin with two readings.",
    "The first reading is 4. The next is 6. Keep the time order.",
    "Index 0 selects 4. The star multiplies by a chosen weight of 0.25 to give 1.",
    "Index 1 selects 6. Half of 6 contributes 3.",
    "Bias adds a fixed offset. These illustrative settings are chosen by hand.",
    "Add both contributions and the bias. 1 + 3 + 1 gives 5. Weights need not sum to one.",
    "print displays 5.0. Training adjusts settings to reduce an error measure called loss.",
  ],
  91: [
    "Try one weight without bias. Input 2 should produce 4. Watch Python find a direction for improvement.",
    "Load PyTorch for this recorded example.",
    "Create a decimal tensor holding 1.0. The named argument requires_grad=True asks PyTorch to track how changing it affects the result.",
    "SGD is an optimiser, a rule for updating parameters. Pass a list containing weight. The learning rate lr sets the size of the step.",
    "Multiply weight by the input 2. Our first prediction is 2.",
    "Subtract the training answer 4. Parentheses group the miss. Two stars raise it to the power 2, giving loss 4.",
    "zero_grad clears earlier gradients. Without this reset, repeating the example could add new gradients to old ones.",
    "backward follows the calculation back to weight. Squaring gives slope twice the miss. Multiply by input 2 to get 2 × (−2) × 2 = −8. Inspect weight.grad.",
    "step subtracts rate times gradient. 1 − 0.1 × (−8) gives 1.8. The stored prediction still belongs to the old weight. Recompute it to see 3.6.",
    "item extracts a Python number. The tensor stores a close approximation, about 1.79999995, because it uses limited binary digits. round uses two decimal places for display. print shows 1.8.",
  ],
  92: [
    "Read one hour at a time. A recurrent model passes a small memory, called a state, to the next step. Try a simple linear example.",
    "Start with no memory. Each new window gets its own fresh state.",
    "Keep half the previous state and add the first reading. Half of zero plus 4 is 4.",
    "Reuse exactly the same rule. Half of 4 plus 6 gives 8. The old state is read before assignment replaces it.",
    "Half of 8 plus 8 gives 12. Earlier inputs still contribute, but less than recent ones.",
    "print shows the final memory. This is an intermediate value. A trained network converts memory into a forecast. An LSTM learns gates that can keep useful memories for longer.",
  ],
};
export function netRef(l, i) {
  return `<h2>${netNames[l - 88]}</h2>${
    [
      pair("Inputs", i >= 3 ? "4, 6, 8" : "?") +
        pair("Next hour", i >= 4 ? "6 Wh" : "?"),
      pair("Two windows", "[2, 3]") +
        pair("One feature per hour", i >= 4 ? "[2, 3, 1]" : "?"),
      pair("First contribution", i >= 2 ? "1" : "?") +
        pair("Second contribution", i >= 3 ? "3" : "?") +
        pair("With bias", i >= 5 ? "5" : "?"),
      pair("Squared miss", i >= 5 ? "4" : "?") +
        pair("Gradient", i >= 7 ? "−8" : "?") +
        pair("New weight", i >= 8 ? "1.8" : "?"),
      [4, 8, 12]
        .map((v, j) =>
          pair("Memory after hour " + (j + 1), i >= j + 2 ? v : "?"),
        )
        .join(""),
    ][l - 88]
  }<p>${["What would happen if the slice ended one place later?", "Which dimension would change with a second sensor?", "Try a bias of zero.", "Which direction should the weight move if the prediction is too high?", "Try reversing the three inputs. Does the final state change?"][l - 88]}</p>`;
}
export function netTask(n, l, btn, esc, note) {
  if (l === 93)
    return `<section><h2>Compare neural forecasts</h2><p>Take one step with rate 0.1. Compare with 0.01. Inspect the recorded training losses and compare final errors with simple rules. Is the LSTM improvement worth more parameters? Return to Python studio to practise.</p>${btn("openNet", "Open Rover energy", "primary")}</section>`;
  const j = l - 94;
  return `<section class="exercise"><h2>${netNames[l - 88]}</h2><p>${["The target is energy[stop]. Repair the slice to give inputs exactly the three readings before the target. At least three are available.", "From memory, assign the squared difference between prediction and actual to loss. Use prediction first and the power operator.", "A sensor uses a single weight. Update weight by subtracting rate times gradient from the current weight. Use one assignment."][j]}</p>
 <textarea id="solution" rows="3" aria-label="Python solution" autocapitalize="off" spellcheck="false">${esc(n.drafts[j])}</textarea>
 ${btn("judge", "Check structure", "primary")}<p role="status">${esc(note)}</p><p>Local structure review only. No code runs. Other valid styles may need human review.</p></section>`;
}
export function netReview(code, j) {
  return [
    /^inputs *= *energy\[ *stop *- *3 *: *stop *\]$/,
    /^loss *= *\( *prediction *- *actual *\) *\*\* *2$/,
    /^weight *= *weight *- *rate *\* *gradient$/,
  ][j].test(code.trimEnd())
    ? "Correct structure. Check with small numbers before moving on."
    : [
        "Stop before the target. Count back three positions.",
        "Group the subtraction before using two stars to square it.",
        "Keep the previous weight on the right, then subtract the product.",
      ][j];
}
