import { history0, moving } from "./model.js";
export const titles = [
  "Moving windows",
  "Change the window",
  "Roll through time",
  "Give days different weights",
  "Repair a slice",
  "Rebuild the loop",
  "Transfer to football",
];
export const guidance = {
  11: [
    "The week is warming up. What if only the newest three days mattered? A window is a group of consecutive readings. A moving average repeats the same rule as new days arrive.",
    "Read left to right. The first item has index 0. From the right, −1 means the last item and −3 means the third from last, 16.",
    "A colon selects a slice. Start at −3, include it and continue to the end because the right side is blank. [2:5] gives the same three values here. Stop BEFORE index 5. Without the colon you get one number, not a list.",
    "sum adds only the selected readings. 16 + 18 + 20 = 54. Using temperatures instead would include two older days.",
    "len counts those same three readings. If the window changes, the count must change too.",
    "Divide 54 by 3. Python stores 18.0 as a float. This forecast follows a predefined rule. No model was trained.",
    "print shows 18.0. Tomorrow could differ. A shorter window responds faster to change but can also chase a one-day spike.",
  ],
  13: [
    "Imagine making the same three-day forecast each evening. A loop repeats a group of instructions. Predict which day drops out each time.",
  ],
  14: [
    "Suppose today counts three times, yesterday twice and the earlier day once. Think of six votes. Their average gives the newest reading more influence.",
    "recent holds the three readings in time order. Reversing them would give the oldest day the most influence.",
    "weights pairs one vote count with each reading at the same index. Equal weights would reproduce the simple average.",
    "The star means multiply. The first reading gets one vote. 16 × 1 = 16 starts the running total.",
    "Python reads the old total on the right before replacing it on the left. Multiplication comes first. 16 + 18 × 2 = 52.",
    "Add today’s three votes. 52 + 20 × 3 = 112. Leaving this line out would drop the most influential day.",
    "Divide by the number of votes, 1 + 2 + 3 = 6. Dividing by three days instead would inflate the result. Zero votes would make division impossible.",
    "print shows about 18.67°C. Compare 18°C with equal votes. Try changing one weight in Change the window. More recent emphasis can also amplify a bad reading.",
  ],
};
export function loopText(a, last) {
  if (last)
    return "No more stops. Python exits the loop. The three printed forecasts used only the days available at each step.";
  const { stop, recent, prediction } = a.values;
  if (!stop)
    return "Start with the five readings. We will replay earlier evenings by limiting the slice to what was known then.";
  const lead = "Iteration " + (stop - 2) + " of 3 · ";
  if (a.number === 2)
    return (
      lead +
      "for takes the next number in the list and stores it in stop (" +
      stop +
      "). The colon starts the repeated block. Four spaces place each following line inside it. The chart previews this window. Old values stay until reassigned."
    );
  if (a.number === 3)
    return (
      lead +
      "Subtract three from " +
      stop +
      " for the start. [" +
      (stop - 3) +
      ":" +
      stop +
      "] selects " +
      recent.join(", ") +
      ". The right boundary is excluded. Including another day would peek ahead."
    );
  if (a.number === 4)
    return (
      lead +
      recent.join(" + ") +
      " gives " +
      recent.reduce((a, b) => a + b, 0) +
      ". Divide by 3 for the day " +
      (stop + 1) +
      " forecast of " +
      prediction +
      "°C."
    );
  return (
    lead +
    "Print this forecast. Without indentation, print would run just once after the loop."
  );
}
export function cells(values) {
  return `<div class="strip">${history0.map((v, i) => `<div class="${values.includes(v) ? "included" : ""}"><small>${i}</small><strong>${v}°</strong><small>${i - 5}</small></div>`).join("")}</div><p>Index above · negative index below<br>Selected · ${values.join(", ") || "none yet"}</p>`;
}
const rounded = (x) => +x.toFixed(2);
export function windowLab(s, chart, btn, note, selected) {
  const { size, weights } = s.windows,
    w = weights.slice(-size);
  const { recent, simple, weighted, total, divisor } = moving(
    history0,
    size,
    w,
  );
  return `<div class="grid"><section><b class="eyebrow">M3 · LIVE BROWSER CALCULATION</b><h2>Change the window</h2>
 <p>Keep the five readings fixed. Choose how many recent days to use. Try two days, then five.</p>
 <div class="row sizes">${history0.map((_, i) => btn("size" + (i + 1), i + 1, size === i + 1 ? "active" : "", `aria-pressed="${size === i + 1}" aria-label="Use ${i + 1} days"`)).join("")}</div>
 <div class="legend"><span class="moving">✚ Simple ${rounded(simple)}°C</span><span class="weighted">▼ Weighted ${rounded(weighted)}°C</span></div>
 ${chart(history0, null, null, 0, { simple, weighted })}${cells(recent)}
 <p>Inspecting day ${selected + 1} · ${history0[selected]}°C</p>
 <code>temperatures[-${size}:] → [${recent.join(", ")}]</code>
 <p>Start at index ${5 - size}. Stop before 5. A window of one repeats today. Five uses the whole history.</p></section>
 <section><h2>Tomorrow’s forecast</h2><p>Simple · each day counts once</p>
 <code>(${recent.join(" + ")}) ÷ ${size}</code><div class="big">${rounded(simple)}°C</div>
 <h3>Weighted average</h3><p>Give each day votes. Multiply each reading by its votes, add the products and divide by all votes. Zero votes ignores a day.</p>
 <div class="days">${recent.map((v, i) => `<label>${v}°<select id="weight${i}" aria-label="Votes for ${v} degrees">${Array.from({ length: 10 }, (_, k) => `<option ${k === w[i] ? "selected" : ""}>${k}</option>`).join("")}</select></label>`).join("")}</div>
 <code>${recent.map((v, i) => v + "×" + w[i]).join(" + ")} = ${total}<br>${total} ÷ ${divisor} votes</code>
 <div class="big">${rounded(weighted)}°C</div><p role="status">${note}</p>
 ${btn("defaults", "Restore three days")}</section></div>`;
}
export function adjust(s, id, value) {
  const { size, weights } = s.windows;
  const before = moving(history0, size, weights.slice(-size));
  const next = id === "size" ? value : size,
    updated = [...weights];
  if (id !== "size") updated[5 - size + id] = value;
  const after = moving(history0, next, updated.slice(-next));
  Object.assign(s.windows, { size: next, weights: updated });
  return (
    (id === "size"
      ? "Days " + size + " → " + next
      : "Votes for " + before.recent[id] + "° changed to " + value) +
    ". Simple " +
    rounded(before.simple) +
    " → " +
    rounded(after.simple) +
    "°C. Weighted " +
    rounded(before.weighted) +
    " → " +
    rounded(after.weighted) +
    "°C."
  );
}
export function challenge(s, btn, esc, note) {
  const j = s.lesson - 15;
  const prompts = [
    "The weather program needs a list of the last three readings. It gets just 16. Repair the single assignment using a negative start and an open stop.",
    "From memory, write four lines. Loop with stop over [3, 4, 5]. Inside the loop assign the preceding three temperatures to recent, compute prediction using sum and len, then print it. Use four spaces for each body line.",
    "Fictional Rovers scored 1, 3, 2 and 4 goals. Repeat the four-line loop for goals with stops [2, 3, 4] and a two-match window. Keep the names stop, recent and prediction.",
  ];
  return `<section class="exercise"><h2>${titles[j + 4]}</h2><p>${prompts[j]}</p>
 <code>${j === 2 ? "goals = [1, 3, 2, 4]" : "temperatures = [12, 14, 16, 18, 20]"}</code>
 <textarea rows="6" id="solution" spellcheck="false" autocapitalize="off" aria-label="Python solution">${esc(s.windows.drafts[j])}</textarea>
 <div class="row">${btn("indent", "Indent line")}${btn("judge", "Check structure", "primary")}</div>
 <p role="status">${esc(note)}</p><p>Local structure review only. No code runs. Other valid styles may need human review.</p></section>`;
}
export function reviewWindow(source, j) {
  const lines = source.trimEnd().split(/\r?\n/);
  if (!j)
    return /^recent *= *temperatures\[ *-3 *: *\]$/.test(source.trimEnd())
      ? "Correct structure. The slice returns [16, 18, 20]."
      : "Keep recent and temperatures. Start three places from the end. Use a colon to continue to the end.";
  const football = j === 2;
  const expected = [
    football ? "for stop in [2,3,4]:" : "for stop in [3,4,5]:",
    football ? "recent=goals[stop-2:stop]" : "recent=temperatures[stop-3:stop]",
    "prediction=sum(recent)/len(recent)",
    "print(prediction)",
  ];
  const hints = [
    "Check for, stop, in, the list of stops and the final colon.",
    "Check the list name. Start one window before stop and exclude stop.",
    "Divide the sum of recent by its length.",
    "Call print with prediction inside parentheses.",
  ];
  for (let i = 0; i < 4; i++) {
    const line = lines[i] || "",
      prefix = "Line " + (i + 1) + ". ";
    if (!line) return prefix + hints[i];
    if (line.match(/^\s*/)[0].length !== (i ? 4 : 0) || line.includes("\t"))
      return (
        prefix +
        "Start the header at the left edge. Use four spaces inside the loop."
      );
    const tokens = (t) => t.match(/[a-zA-Z_0-9]+|[^ ]/g);
    if (JSON.stringify(tokens(line)) !== JSON.stringify(tokens(expected[i])))
      return prefix + hints[i];
  }
  return lines.length === 4
    ? "Correct structure. Explain which observation leaves when the window moves."
    : "Use just four lines in this exercise.";
}
