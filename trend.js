import { extrapolate } from "./model.js";

export const trendNames = [
  "Trend laboratory",
  "Test a reversal",
  "Check a condition",
  "Call a forecasting function",
  "Repair the difference",
  "Write a function",
  "Transfer to mission control",
];
export const trendNotes = {
  18: [
    "If yesterday was 18°C and today is 20°C, how far did the temperature move? Imagine one more step of the same size.",
    "The station stores readings from oldest to newest. Subtract each neighbour from the next to get a new list of changes. This is called differencing.",
    "The brackets select one reading. Counting from the right, −2 gives yesterday, 18. Save it as previous.",
    "The last item, at −1, gives today’s 20. Mixing up the two names reverses the direction.",
    "Subtract the older observation from the newer one. 20 − 18 = +2. Positive means rising, zero means flat and negative means falling. Reversing the subtraction gives −2.",
    "Add the same change to the latest observation. 20 + 2 = 22. Extending a pattern beyond the observations is called extrapolation. This rule assumes the last change continues.",
    "print displays 22. A forecast is still a guess. Compare this with repeating 20 when the weather turns.",
  ],
  20: [
    "A station needs to flag cooling days. First ask a yes or no question, then choose which message to print.",
    "A drop from 20 to 18 is 18 − 20 = −2. Here the minus sign in front of 2 marks a negative number.",
    "The < symbol means less than. Is −2 below zero? Yes. Python stores True in falling. A value with just two possibilities, True or False, is called a Boolean (bool). The single = stores the answer.",
    "if checks that answer. Its colon begins a block. Four leading spaces put the next instruction inside that block. Without those spaces Python would reject the program.",
    "The condition is True, so print displays Cooling. Quotes mark text, called a string. Python skips the else block. With zero or +2 the condition would be False, so the indented print under else would run instead.",
  ],
  21: [
    "Imagine several stations using the same rule with different readings. A function names a set of instructions so you can reuse it.",
    "def creates a function named forecast. The names inside parentheses are parameters, empty places for inputs. The comma separates them. The colon and indentation group the body. Python saves the instructions and skips over the body for now.",
    "Line 4 calls forecast. The numbers 18 and 20 are arguments, actual inputs in order. Inside the function, previous is 18 and latest is 20. The assignment on line 4 must wait.",
    "Inside forecast, change is a local name. Subtract 18 from 20 to get 2. A second call would have its own local names.",
    "return sends 20 + 2 back to the caller and ends this call. It does not display anything. Without return the call would give None, Python’s marker for no value.",
    "Back on line 4, the returned 22 is now stored as prediction. The local names are no longer available here. Swapping the arguments would give 18 + (18 − 20) = 16.",
    "print displays prediction. Try explaining the difference between sending a number back and showing it on screen.",
  ],
};
const signed = (n) => (n > 0 ? "+" + n : String(n));
const direction = (n) => (n === 0 ? "Flat" : n > 0 ? "Rising" : "Falling");
export function trendReference(l, a, i, chart, history, btn, note) {
  if (l === 20)
    return `<h2>Which path runs?</h2><p>Each row asks whether the change is below zero. Only the first row is the recorded example.</p>
 <table><tr><th>Change</th><th>&lt; 0</th><th>Message</th></tr>
 ${[-2, 0, 2].map((n) => `<tr class="${i >= 2 && n === -2 ? "chosen" : ""}"><td>${signed(n)}</td><td>${n < 0 ? "True" : "False"}</td><td>${n < 0 ? "Cooling" : "Flat or warming"}</td></tr>`).join("")}</table><p>Try replacing &lt; with &gt; on paper. This asks “greater than”. Which two rows would now print the wrong message?</p>`;
  if (l === 21)
    return `<h2>Follow the call</h2><p>Inputs travel into the function. One number comes back.</p>
 <div class="callpath">${["Define forecast", "18 → previous · 20 → latest", "20 − 18 = 2", "Return 22", "Store 22 in prediction", "Display 22"].map((t, k) => `<div class="${i === k + 1 ? "chosen" : ""}">${k + 1} · ${i > k ? t : ["Definition", "Inputs", "Local calculation", "Return value", "Assignment", "Output"][k]}</div>`).join("")}</div>
 <p>${a?.event === "return" ? "Return value · " + a.result : a?.scope === "forecast" ? "Inside forecast" : "Main program"}</p>`;
  return `<h2>Daily differences</h2>${chart(history, null, null, 0, null, i >= 5 ? 22 : null)}
 <div class="diffs">${history
   .slice(1)
   .map(
     (v, k) =>
       `<div><small>${v} − ${history[k]}</small><strong>${signed(v - history[k])}</strong></div>`,
   )
   .join("")}</div>
 <p>Five readings make four changes. The first reading has no earlier neighbour. The forecast uses only the last change.</p>${i >= 5 ? "<p>✦ Trend forecast · 22°C</p>" : ""}
 ${
   i >= 5
     ? `<h3>Try a fall</h3><p>Yesterday was 9°C. Today is 6°C. Use the same rule.</p>
 <div class="row trial"><label>Change (°C)<input id="delta" type="number"></label><label>Forecast (°C)<input id="estimate" type="number"></label></div>
 ${btn("calculateTrend", "Check calculation")}<p role="status">${note}</p>`
     : ""
 }`;
}
function picture(p, l, forecast, actual) {
  const values = [p, l, forecast, actual].filter(Number.isFinite);
  const lo = Math.min(...values),
    hi = Math.max(...values),
    mid = (hi + lo) / 2;
  const y = (v) => 115 - ((v - mid) * 130) / Math.max(6, hi - lo);
  const point = (x, v, col, dy) =>
    `<circle cx="${x}" cy="${y(v)}" r="5" fill="${col}"/><text x="${x}" y="${y(v) + dy}" fill="${col}">${v}°</text>`;
  const line = (x, v, col, dash) =>
    `<path d="M146 ${y(l)} L${x} ${y(v)}" stroke="${col}" stroke-width="2.5" stroke-dasharray="${dash}"/>`;
  return `<svg class="trendplot" aria-hidden="true" viewBox="0 0 320 237">
 <path d="M146 15V202" stroke="#667792" stroke-dasharray="3 5"/>
 <rect x="147" y="12" width="172" height="190" fill="#9870fc0e"/>
 ${p === null ? "" : line(32, p, "#60e0fb", "none") + point(32, p, "#60e0fb", -14)}
 ${line(254, l, "#b69bff", "3 5")}${line(294, forecast, "#64e6c6", "9 4")}
 ${point(146, l, "#60e0fb", -14)}
 <rect x="249" y="${y(l) - 5}" width="10" height="10" fill="#b69bff"/>
 <text x="254" y="${y(l) + 23}" fill="#b69bff">${l}°</text>
 ${point(294, forecast, "#64e6c6", -14)}
 ${actual === null ? "" : point(212, actual, "#ffc270", -14)}
 <text x="39" y="225">Yesterday</text><text x="146" y="225">Today</text><text x="255" y="225">Tomorrow</text></svg>`;
}
function pick(id, name, value) {
  return `<label>${name}<select id="${id}">${Array.from({ length: 31 }, (_, v) => `<option value="${v}" ${value === v ? "selected" : ""}>${v}°C</option>`).join("")}</select></label>`;
}
export function trendLab(s, btn) {
  const { previous, latest, single, actual, revealed } = s.trendLab;
  const { prediction, change } = extrapolate(
    single ? [latest] : [previous, latest],
  );
  const a = Math.abs(actual - prediction),
    b = Math.abs(actual - latest);
  return `<div class="grid"><section><b class="eyebrow">M4 · LIVE BROWSER PRACTICE</b><h2>Test a reversal</h2>
 <p>Keep today at 20°C. Switch between a rise, a flat day and a fall. Watch tomorrow’s forecast move.</p>
 <div class="row presets">${["Rise", "Flat", "Fall", "One day"].map((t, k) => btn("case" + k, t, "", `aria-pressed="${single ? k === 3 : k < 3 && [18, 20, 22][k] === previous && latest === 20}"`)).join("")}</div>
 <div class="legend"><span>● Observed</span><span class="trend">● Trend</span><span>■ Last</span>${revealed ? '<span class="outcome">● Actual</span>' : ""}</div>
 ${picture(single ? null : previous, latest, prediction, revealed ? actual : null)}
 <div class="row spread">${single ? "" : pick("previous", "Yesterday", previous)}${pick("latest", "Today", latest)}</div>
 </section><section><h2>${single ? "One observation" : direction(change)}</h2>
 <div aria-live="polite">${single ? "<p>There is no pair to subtract. Repeat the one reading as a fallback. This does not establish a flat trend.</p>" : `<p>Latest minus previous</p><code>${latest} − ${previous} = ${signed(change)}°C</code><p>Repeat the change</p><code>${latest} + (${signed(change)}) = ${prediction}°C</code>`}
 <div class="big">${prediction}°C</div><p>Last-value forecast · ${latest}°C</p></div>
 ${
   revealed
     ? `${pick("actual", "Tomorrow’s outcome", actual)}
 <p>Trend missed by ${a}°C<br>Last value missed by ${b}°C</p>
 <strong>${a === b ? "Both are equally close." : a < b ? "Trend is closer." : "Last value is closer."}</strong>
 <p>${change !== null && change * (actual - latest) < 0 ? "The direction reversed. Repeating the change took us farther away." : "Change the outcome to try a different path."} One day cannot establish a winner.</p>${btn("hideTrial", "Hide outcome")}`
     : `<p>Which rule will be closer if the direction changes?</p>${btn("showTrial", "Reveal example", "primary")}`
 }
 <p>Unscored · separate from competition</p></section></div>`;
}
export function trendChallenge(s, btn, esc, note) {
  const j = s.lesson - 22;
  const tasks = [
    "Yesterday was 18°C and today is 20°C. This line reports a fall. Repair the subtraction so change measures movement from previous to latest.",
    "From memory, define forecast with parameters previous and latest. Use three lines. Store the difference in change, then return the next forecast. Use four spaces for each body line.",
    "A fictional rover had 12 units of charge, then 9. Write the same three-line rule as a function named remaining. Use before and now as parameters and change for the difference. What should the rover expect next?",
  ];
  return `<section class="exercise"><b class="eyebrow">M4 · WRITE PYTHON</b><h2>${trendNames[j + 4]}</h2><p>${tasks[j]}</p>
 <textarea rows="5" id="solution" spellcheck="false" autocapitalize="off" aria-label="Python solution">${esc(s.trendLab.drafts[j])}</textarea>
 <div class="row">${j ? btn("indent", "Indent line") : ""}${btn("judge", "Check structure", "primary")}</div>
 <p role="status">${esc(note)}</p><p>Local structure review only. No code runs. Alternative solutions may need human review.</p></section>`;
}
export function reviewTrend(source, j) {
  const [name, first, last] =
    j === 2
      ? ["remaining", "before", "now"]
      : ["forecast", "previous", "latest"];
  const lines = source.trimEnd().split(/\r?\n/);
  const expected = [
    `def ${name}(${first}, ${last}):`,
    `change = ${last} - ${first}`,
    `return ${last} + change`,
  ];
  const hints = [
    "Start with def, then the function name and both parameters in parentheses. End the header with a colon.",
    "Subtract the earlier reading from the newer one. Check which name comes first.",
    "Use return to send back the latest value plus change. Printing alone leaves the caller without the number.",
  ];
  const tokens = (line) => JSON.stringify(line.match(/[A-Za-z_0-9]+|[^ ]/g));
  for (let i = 0; i < (j ? 3 : 1); i++) {
    const line = lines[i] || "",
      k = j ? i : 1,
      label = "Line " + (i + 1) + " · ";
    if (!line.trim()) return label + hints[k];
    if (line.match(/^ */)[0].length !== (i ? 4 : 0))
      return (
        label +
        "Start the first line at the left edge and indent the body by four spaces."
      );
    if (tokens(line) !== tokens(expected[k])) return label + hints[k];
  }
  if (lines.length !== (j ? 3 : 1))
    return "Remove extra lines for this exercise.";
  return (
    "Correct structure. " +
    (j === 2
      ? "9 − 12 gives −3. The next estimate is 6 units. Why might this rule fail near zero?"
      : j
        ? "Explain where the returned number goes when forecast(18, 20) is called."
        : "20 − 18 gives +2. What would reversing the readings do?")
  );
}
