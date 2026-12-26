export const topics = [
  "Average laboratory",
  "Trace the average",
  "Which way did we miss?",
  "Repair the forecast",
  "Average robot speeds",
];
export const explanations = [
  [
    "What if we spread the warmth equally across all five days? Step through the calculation and watch the names fill up.",
    "Square brackets hold five temperatures in time order. The commas separate numbers. Without this list the next line has nothing to add.",
    "sum is built into Python. The parentheses pass the list to it. It returns 12 + 14 + 16 + 18 + 20 = 80. The equals sign stores that whole number in total.",
    "len means length. It returns the number of items, 5, even if a reading is zero. count stores this intermediate result for the next line.",
    "The slash divides total by count before storing prediction. 80 ÷ 5 gives 16.0. Python’s / returns a float even for an exact division. An empty list would mean dividing by zero, so check for readings first.",
    "print displays prediction. Without this call the value still exists. Keeping total and count separate helps you find the first wrong step.",
  ],
  [
    "Think of a thermometer. If you guessed 18 and saw 21, walk up three marks. Reverse them and you walk down three. Try the sliders.",
    "actual names the observation, 21. Keep the measurement separate from your earlier guess.",
    "prediction holds the guess, 18. Change it to 24 and the thermometer must go down to reach 21.",
    "The minus sign subtracts. Actual minus forecast gives 21 − 18 = +3. Positive means too low, negative means too high and zero means exact. Reversing the order flips the sign.",
    "Work from the inside out. abs takes the distance from zero, so both −3 and +3 become 3. print displays that distance. Removing abs preserves direction. Engineers compare distances so opposite misses cannot cancel.",
  ],
];
export function activity(s, btn, esc, note) {
  const field = (i, title) =>
    `<label>${title}<input type="number" step="any" id="p${i}" value="${esc(s.practice[i]).replaceAll('"', "&quot;")}"></label>`;
  const manual = s.lesson === 6;
  const j = s.lesson === 9 ? 4 : 5;
  return `<section class="exercise"><b class="eyebrow">M2 · ${manual ? "BY HAND" : "WRITE PYTHON"}</b><h2>${topics[s.lesson - 6]}</h2>${
    manual
      ? `
 <p>Imagine replacing five different temperatures with one value repeated five times, keeping the sum unchanged. That equal share is the <strong>mean</strong>, also called the average.</p>
 <div class="columns" role="img" aria-label="Five readings 12, 14, 16, 18 and 20. The dashed line marks their mean, 16 degrees.">${[12, 14, 16, 18, 20].map((v) => `<span style="height:${v * 4}%">${v}°</span>`).join("")}</div>
 ${btn("equal", "Share equally", "", "aria-pressed=false")}<p>Move 4 degrees from 20 to 12, then 2 from 18 to 14. All five would sit on the dashed line at 16°C.</p>
 <code>12 + 14 + 16 + 18 + 20 = 80<br>80 ÷ 5 = 16°C</code>
 <p>+ adds readings. ÷ divides their total by how many you have. A historical mean forecast uses that equal share for tomorrow. It smooths spikes but can lag behind a warming week.</p>
 <h3>Your turn · 6°, 8°, 10°</h3><div class="row">${field(0, "Total")}${field(1, "Mean (°C)")}</div>`
      : `
 <p>${j === 4 ? "A weather program reports 80°C instead of 16°C. The names total and count hold 80 and 5 respectively. Fix the line using both names." : "A robot moves at 2, 4 and 9 metres per second for three equal time periods. The list is named speeds. Write one line from memory to assign its average to prediction. Use sum and len so it works for any nonempty list."}</p>
 <textarea id="p${j}" aria-label="Python assignment" autocapitalize="off" spellcheck="false">${esc(s.practice[j])}</textarea><p>Single assignment · structural feedback only. Your code stays here and does not run.</p>`
  }
 ${btn("practice", manual ? "Check calculation" : "Check structure", "primary")}<p role="status">${esc(note)}</p></section>`;
}
export function assess(s) {
  const [total, avg, , , repair, transfer] = s.practice;
  if (s.lesson === 6) {
    if (!total.trim() || Number(total) !== 24)
      return "Start with the total. Six plus eight gives fourteen. Add ten more.";
    return avg.trim() && Number(avg) === 8
      ? "Correct. 24 shared three ways gives 8°C."
      : "Your total is right. Divide by the three readings. Try sharing 6 between 2 first.";
  }
  const fixing = s.lesson === 9,
    code = fixing ? repair : transfer;
  if (!/^prediction[ \t]*=/.test(code))
    return "Start at the left edge and assign to prediction.";
  if (!code.includes("/"))
    return "You need a division. Which symbol tells Python to divide?";
  const ok = fixing
    ? /^prediction\s*=\s*total\s*\/\s*count\s*$/
    : /^prediction\s*=\s*sum\(speeds\)\s*\/\s*len\(speeds\)\s*$/;
  if (/[\r\n]/.test(code) || !ok.test(code))
    return fixing
      ? "Put the total first and the count after the slash."
      : "Call both functions on speeds using parentheses. Divide the sum by the length.";
  return fixing
    ? "Correct structure. Dividing by 5 turns 80 into 16.0."
    : "Correct structure. 15 divided by 3 gives 5.0 m/s. How would adding a fourth speed change the divisor?";
}
export function thermometer(s) {
  const a = +s.practice[2],
    p = +s.practice[3],
    d = a - p;
  return `<h2>Live error · °C</h2><p>Browser calculation independent of the recorded code.</p>
 ${["Actual", "Prediction"].map((name, i) => `<label>${name} · ${s.practice[i + 2]}°C<input type="range" min="0" max="30" id="p${i + 2}" value="${s.practice[i + 2]}"></label>`).join("")}
 <div class="distance"><span style="margin-left:${(Math.min(a, p) * 100) / 30}%;width:${(Math.abs(d) * 100) / 30}%"></span></div>
 <p aria-live="polite">${a} − ${p} = ${d > 0 ? "+" : ""}${d}°C · ${d === 0 ? "Exact" : d > 0 ? "Guess too low" : "Guess too high"}<br>Distance · ${Math.abs(d)}°C</p>`;
}
