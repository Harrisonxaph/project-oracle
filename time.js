export const timeNames = [
  "Time laboratory",
  "Build a weather table",
  "Sort by date",
  "Find the missing day",
  "Group days in pairs",
  "Move the forecast date",
  "Repair the frequency",
  "Rebuild a daily series",
  "Transfer to solar power",
];
export const timeNotes = {
  33: [
    "Your weather station sends a reading on Thursday and another on Saturday. They are neighbours in the log. Are they one day apart?",
    "import loads datetime, Python’s standard library for dates and times. You can now use its tools by name.",
    "Quotes mark text. Read 2025-01-02 as year, month, day. A dot looks up a tool. date is a class, a blueprint for calendar dates. Its fromisoformat method converts this text into a date stored as first.",
    "Do the same for 4 January. next_day names the next report. Without conversion, subtracting two text strings would fail.",
    "Subtract the earlier date from the later one. Python stores the elapsed time as a timedelta. Here it spans two days. Swapping the dates gives a negative gap.",
    "gap.days reads the whole days in this interval. There are no parentheses after days because it is a stored attribute. print displays 2. A daily station missed one report.",
  ],
  34: [
    "How do we keep each temperature attached to its day when reports arrive out of order? Imagine a spreadsheet with one report per row.",
    "pandas is an extra Python library for labelled tables. import loads it. as pd gives it a short local name. This recording already has pandas installed.",
    "days is a list of date strings in arrival order. Keep the two 4 January entries for now so you can inspect them.",
    "values holds the matching readings in °C. Position 0 goes with position 0. Zero is a real observation. Reordering this list alone would pair readings with the wrong days.",
    "Curly braces make a dictionary. Each quoted key names a column. A colon connects it to a list. A comma separates the two pairs. The lists must have equal lengths here.",
    "pd.DataFrame calls a class to build a table from the dictionary. Each row has a numerical label for now. A DataFrame keeps columns together while sorting.",
    "print shows the table. Read across each row. Which date appears twice? Which date between the first and last calendar days is absent?",
  ],
  35: [
    "Start with pd and log from the previous recording. The sensor is meant to send one report each day. The second identical 4 January packet was confirmed as a retransmission.",
    "Square brackets with a quoted column name select that column. pd.to_datetime converts the strings into timestamps. The assignment on the left replaces that column. Invalid text can raise an error.",
    "A method is a function attached to an object. log.drop_duplicates() returns a table without repeated identical rows. Empty parentheses call it with default settings. Conflicting readings need investigation. Equal temperatures on different days are valid.",
    "set_index uses day as the row label. This date index lets pandas find and group rows by time. It does not sort them.",
    "sort_index() returns the rows ordered by date, earliest first. A forecast must use the latest time available, not the last packet received.",
    "print shows 1, 2 and 4 January. Sorting did not create an observation for 3 January.",
  ],
  36: [
    "Start with ordered from the last lesson. A blank date and a reading of zero have different meanings.",
    "asfreq asks for a regular frequency. D inside quotes means daily. Between the first and last dates, pandas inserts 3 January with NaN, a missing numeric value. It preserves 0°C on 1 January.",
    "ffill means forward fill. It copies the previous known 4°C into the gap. This estimate could be wrong. Keep daily to remember which values were measured. A leading gap would stay missing.",
    "print shows filled. The decimal points reflect the numeric type used when a missing value entered this column. The 4.0 on 3 January is an estimate. Never score it as a real outcome.",
  ],
  37: [
    "Start with daily and filled from the last lesson. By hand, group days 1–2 and 3–4. Their means are (0 + 4) ÷ 2 = 2 and (4 + 8) ÷ 2 = 6°C.",
    "resample groups a date-indexed table into time intervals. The string 2D makes two-day groups starting at the first midnight here. mean() averages each group. This changes the time scale. It is not a sliding window.",
    "count() counts nonmissing values. Using the original daily table shows that only one actual observation supports the second group. Counting filled would hide that gap.",
    "print shows the means labelled by each group’s start. The value labelled 3 January is only available after the 4 January report. Using it earlier would leak future information.",
  ],
};
export const iso = (day) => "2025-01-" + String(day).padStart(2, "0");
export function reports(sixth = 14) {
  return [
    [4, 8],
    [1, 0],
    [2, 4],
    [4, 8],
    [5, 10],
    [6, sixth],
  ].map(([day, value]) => ({ date: iso(day), value }));
}
export function dailyPrefix(rows, cut, fill) {
  if (
    !Array.isArray(rows) ||
    !Number.isInteger(cut) ||
    cut < 1 ||
    cut > 6 ||
    typeof fill !== "boolean"
  )
    throw Error("Choose a day from 1 to 6.");
  const seen = new Map();
  for (const row of rows) {
    if (
      !row ||
      typeof row.date !== "string" ||
      !/^2025-01-0[1-6]$/.test(row.date)
    )
      throw Error("Invalid station date.");
    if (row.date > iso(cut)) continue;
    if (!Number.isFinite(row.value)) throw Error("Check the reading.");
    const existing = seen.get(row.date);
    if (existing && existing.value !== row.value)
      throw Error("Conflicting readings need review.");
    seen.set(row.date, { value: row.value, count: (existing?.count ?? 0) + 1 });
  }
  let last = null;
  return Array.from({ length: cut }, (_, i) => {
    const date = iso(i + 1),
      item = seen.get(date);
    if (item) last = item.value;
    return {
      date,
      observed: item?.value ?? null,
      value: item ? item.value : fill ? last : null,
      count: item?.count ?? 0,
    };
  });
}
const average = (values) =>
  values.length ? values.reduce((sum, v) => sum + v, 0) / values.length : null;
export function groups(daily) {
  const bins = [];
  for (let i = 0; i + 1 < daily.length; i += 2) {
    const pair = daily.slice(i, i + 2);
    bins.push({
      first: i + 1,
      count: pair.filter((x) => x.count > 0).length,
      mean: average(pair.map((x) => x.value).filter((x) => x !== null)),
    });
  }
  return bins;
}
const degrees = (v) => (v === null ? "—" : Number(v.toFixed(2)) + "°C");
function calendar(daily) {
  return `<div class="calendar">${Array.from({ length: 6 }, (_, i) => {
    const day = daily[i],
      status = !day
        ? "Later"
        : day.count > 1
          ? "Repeat"
          : day.count
            ? "Read"
            : day.value === null
              ? "Gap"
              : "Filled";
    return `<div class="dateCell ${status}"><small>Jan ${i + 1}</small><strong>${day ? degrees(day.value) : "·"}</strong><small>${status}</small></div>`;
  }).join("")}</div>`;
}
export function timeLab(s, btn) {
  const { cut, fill, sixth } = s.time;
  const days = dailyPrefix(reports(sixth), cut, fill);
  const used = days.map((x) => x.value).filter((v) => v !== null);
  const pairs = groups(days);
  return `<div class="grid"><section><b class="eyebrow">M6 · LIVE BROWSER PRACTICE</b><h2>Move the forecast date</h2>
 <p>January 2025 · Tap the last day the station may use. Later reports stay outside the calculation.</p>
 <div class="row dayPick">${daysButtons(cut, btn)}</div>
 ${calendar(days)}
 <p>Jan 1 measured zero.${cut >= 3 ? " Jan 3 has no report." : ""}${cut >= 4 ? " The station sent Jan 4 twice. Count it once." : ""}</p>
 <label class="biasToggle"><input type="checkbox" id="fillDay" ${fill ? "checked" : ""}>Carry the last reading into the gap</label>
 <h3>Complete two-day groups</h3>
 ${pairs.map((p) => `<div class="pairSummary"><span>Jan ${p.first}–${p.first + 1}</span><small>${p.count} measured</small><strong>${degrees(p.mean)}</strong></div>`).join("") || "<p>Wait for the second day to close this group.</p>"}
 <p>Each mean uses available values, including estimates only when enabled. An unfinished pair stays out.</p></section>
 <section><h2>Forecast for Jan ${cut + 1}</h2><div aria-live="polite"><p>Mean of ${used.length} available daily values</p><code>(${used.join(" + ")}) ÷ ${used.length}</code>
 <div class="big" id="datePrediction">${degrees(average(used))}</div>
 <p>${days.filter((x) => x.count).length} observed · ${used.length - days.filter((x) => x.count).length} estimated</p></div>
 ${cut === 4 ? "<p>Filling the gap changes the second pair’s mean but leaves this forecast at 4°C. The extra 4 equals the original average.</p>" : ""}
 <h3>Test for future information</h3><p>Set the cutoff to Jan 4. Change the Jan 6 report, then move the cutoff to Jan 6. When does the forecast change?</p>
 <label>Jan 6 report <select id="sixth">${[0, 14, 30].map((v) => `<option value="${v}" ${v === sixth ? "selected" : ""}>${v}°C</option>`).join("")}</select></label>
 <p role="status">${cut < 6 ? "Excluded. This later report cannot affect earlier days." : "Included. This reading is now part of the history."}</p>
 ${btn("resetTime", "Reset dates")}<p>Fictional practice · unscored</p></section></div>`;
}
function daysButtons(cut, btn) {
  return Array.from({ length: 6 }, (_, i) =>
    btn(
      "cut" + (i + 1),
      i + 1,
      cut === i + 1 ? "active" : "",
      `aria-pressed="${cut === i + 1}" aria-label="Use reports through January ${i + 1}"`,
    ),
  ).join("");
}
export function timeTable(frame, name) {
  const value = frame.values[name];
  const headers = [
    value.columns.includes("day") ? "Row" : "Date",
    ...value.columns,
  ];
  const dates = value.rows.map((r) => r[value.columns.includes("day") ? 1 : 0]);
  return `<table class="timeTable"><caption>${name} · DataFrame</caption><tr>${headers.map((h) => `<th>${h}</th>`).join("")}</tr>${value.rows.map((r, index) => `<tr class="${r.includes(null) ? "absent" : dates.indexOf(dates[index]) !== index ? "duplicate" : name === "filled" && dates[index] === iso(3) ? "estimated" : ""}">${r.map((v) => `<td>${v === null ? "NaN" : v}</td>`).join("")}</tr>`).join("")}</table>`;
}
export function timeRef(l, a, i, s, btn) {
  if (l === 33)
    return `<h2>Count the days</h2><p>January 2025 · daily readings</p><div class="dateGap"><span>Thu 2<br>4°C</span><span>Fri 3<br>Missing</span><span>Sat 4<br>8°C</span></div><p>Thursday to Friday is one day. Friday to Saturday adds another. Two elapsed days leave one missing report.</p>`;
  if (l === 37)
    return `<h2>Check the groups</h2>${i ? timeTable(a, i === 1 ? "pairs" : "counts") : ""}${calendar(dailyPrefix(reports(), 4, true))}<p>Without filling, the second mean uses just 8°C. Carrying 4°C forward changes it to 6°C.</p>
 <h3>Your turn</h3><p>Two pairs of measured temperatures are [2, 6] and [6, 10]. Find the two means in order.</p>
 ${["First", "Second"].map((n, k) => `<label class="metricInput">${n} mean (°C)<input type="number" step="any" id="pair${k}" value="${s.time.answers[k] ?? ""}"></label>`).join("")}
 ${btn("checkPairs", "Check means", "primary")}<p role="status"></p>`;
  const keys = Object.keys(a?.types ?? {}).filter(
    (k) => a.types[k] === "DataFrame",
  );
  return `<h2>Inspect the table</h2>${keys.length ? timeTable(a, keys.at(-1)) : "<p>Step to the table creation line to see each date paired with its reading.</p>"}
 <p>${l === 34 ? "The repeated report is highlighted once the table appears. A date must travel with its own temperature." : l === 35 ? "A numerical row label tracks the original order until day becomes the index. Sorting moves whole rows." : "Jan 3 is missing in daily. Only filled contains an estimate. Expand the two tables under Variables now to compare."}</p>
 <details><summary>Why pandas?</summary><p>You can group small lists by hand. For many dates, pandas keeps labels and measurements together and can insert daily gaps automatically. It cannot decide if a duplicate is legitimate or if yesterday is a good estimate.</p></details>`;
}
export function timeExercise(s, btn, esc, note) {
  const j = s.lesson - 39;
  return `<section class="exercise"><h2>${timeNames[s.lesson - 33]}</h2><p>${["The sorted table ordered has a gap on Jan 3. This line skips days. Repair it to make one row per calendar day and store the result in daily.", "From memory, write two lines. Use the date-indexed table ordered to create daily with one row per day. Then carry each last known reading forward into a new table called filled.", "A spacecraft sends one power reading per hour. The date-indexed table power is sorted and complete. Store consecutive two-hour means in pairs. Use the frequency string 2h."][j]}</p>
 <textarea id="solution" rows="4" aria-label="Python solution" autocapitalize="off" spellcheck="false">${esc(s.time.drafts[j])}</textarea>
 ${btn("judge", "Check structure", "primary")}<p role="status">${esc(note)}</p><p>Local structural review of the requested form only. Learner code does not run.</p></section>`;
}
export function reviewTime(source, j) {
  const lines = source.trimEnd().split(/\r?\n/);
  if (j === 2)
    return /^pairs *= *power\.resample\( *(["'])2h\1 *\)\.mean\( *\)$/.test(
      source.trimEnd(),
    )
      ? "Correct structure. When can you first use the mean for the 00:00–02:00 group?"
      : "Group power with resample and the quoted two-hour frequency. Call mean on that group.";
  if (!/^daily *= *ordered\.asfreq\( *(["'])D\1 *\)$/.test(lines[0]))
    return "Line 1 · Use asfreq with the quoted letter for one day. Two-day spacing would skip dates.";
  if (j === 1 && !/^filled *= *daily\.ffill\( *\)$/.test(lines[1] || ""))
    return "Line 2 · Keep daily unchanged. Use ffill with empty parentheses and save the result as filled.";
  return lines.length === j + 1
    ? "Correct structure. Explain why 0°C must stay in the data."
    : "Check the requested number of lines.";
}
