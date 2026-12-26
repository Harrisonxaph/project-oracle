import {
  workLab,
  finalNames,
  finalNotes,
  finalRef,
  finalTask,
} from "./capstone.js";
import {
  project,
  parseSeries,
  advanceProject,
  markReplays,
  reportProject,
} from "./engineer.js";
import {
  riskLab,
  riskNames,
  riskNotes,
  riskRef,
  riskTask,
  riskReview,
} from "./market.js";
import {
  neuralLab,
  netNames,
  netNotes,
  netRef,
  netTask,
  netReview,
} from "./neural.js";
import {
  statsLab,
  statsNames,
  statsNotes,
  statsRef,
  statsTask,
  statsReview,
} from "./statistics.js";
import {
  cupLab,
  cupNames,
  cupNotes,
  cupRef,
  cupTask,
  cupReview,
  cupReport,
} from "./competition.js";
import {
  missionLab,
  missionNames,
  missionNotes,
  missionRef,
  missionTask,
  missionReview,
} from "./mission.js";
import {
  football,
  ballNames,
  ballNotes,
  ballRef,
  ballTask,
  ballReview,
} from "./football.js";
import { setting, report } from "./backtest.js";
import {
  testing,
  titles as testTitles,
  notes as testNotes,
  reference as testRef,
  exercise as testExercise,
  reviewTest,
} from "./testing.js";
import {
  seasonNames,
  seasonNotes,
  seasonRef,
  seasonTask,
  gridLab,
  updateReading,
  reviewSeason,
} from "./seasons.js";
import {
  history as gridHistory,
  defaults,
  compare,
  forecasts,
  controls,
} from "./grid.js";
import {
  timeNames,
  timeNotes,
  timeRef,
  timeTable,
  timeLab,
  timeExercise,
  reviewTime,
} from "./time.js";
import {
  errorNames,
  errorNotes,
  errorReference,
  manual,
  experiment,
  checkMath,
  errorChallenge,
  reviewError,
  scorecard,
} from "./errors.js";
import {
  trendNames,
  trendNotes,
  trendReference,
  trendLab,
  trendChallenge,
  reviewTrend,
} from "./trend.js";
import {
  titles,
  guidance,
  loopText,
  cells as windowCells,
  windowLab,
  adjust,
  challenge,
  reviewWindow,
} from "./windows.js";
import {
  topics,
  explanations,
  activity,
  assess,
  thermometer,
} from "./average.js";

import {
  mean,
  start,
  restore,
  past,
  lock,
  reveal,
  miss,
  score,
  review,
  explore,
  history0,
} from "./model.js";
import { landscape } from "./sky.js";
import traces from "./traces.js";
const $ = (q) => document.querySelector(q),
  app = $("#app");
const key = "oracle.1",
  tabs = ["Forecast lab", "Python studio", "Progress"];
const icons = {
  chart: "M3 19V5M3 19H21M6 14L10 10L14 12L21 5",
  code: "M7 6L1 12L7 18M17 6L23 12L17 18M14 3L10 21",
  stats: "M4 20V14M11 20V4M18 20V9",
  target: "M21 12A9 9 0 1 1 12 3M17 12A5 5 0 1 1 12 7M12 12L21 3M17 3H21V7",
  lock: "M5 10H19V21H5ZM8 10V7A4 4 0 0 1 16 7V10",
  cloud: "M6 18A5 5 0 1 1 7 8A7 7 0 0 1 20 12A3 3 0 0 1 19 18Z",
  book: "M12 6Q6 3 2 5V19Q6 17 12 20Q18 17 22 19V5Q18 3 12 6V20",
  reset: "M4 11A8 8 0 1 1 6 18M4 4V11H11",
};
const icon = (k) =>
  '<svg width="20" height="20" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' +
  icons[k] +
  '"/></svg>';
const btn = (id, label, c = "", attrs = "") =>
  `<button data-id="${id}" class="${c}" ${attrs}>${label}</button>`;
const esc = (t) =>
  String(t)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
const num = (x) => +x.toFixed(2);
let s = start(),
  selected = 4,
  timer,
  speed = 1300,
  feedback = "",
  storageIssue = false;
try {
  const saved = localStorage.getItem(key);
  if (saved) s = restore(saved);
  selected = rollingOrigin();
} catch {
  storageIssue = true;
}
function save() {
  try {
    if (storageIssue) throw Error();
    localStorage.setItem(key, JSON.stringify(s));
    $("#save").textContent = "Saved on this device";
  } catch {
    $("#save").textContent = "Storage unavailable · export progress";
  }
}
function highlighted() {
  if (s.tab !== 1) return [];
  if (s.lesson === 18 && s.step >= 2) return s.step === 2 ? [18] : [18, 20];
  if (s.lesson === 12) return history0.slice(-s.windows.size);
  if (s.lesson === 13 && s.step >= 2) {
    const stop = traces[13][s.step - 1].values.stop;
    return history0.slice(stop - 3, stop);
  }
  if (s.lesson === 11 || s.lesson === 14)
    return traces[s.lesson][s.step - 1]?.values.recent || [];
  return [];
}
function rollingOrigin() {
  return s.tab === 1 && s.lesson === 13 && s.step >= 2
    ? traces[13][s.step - 1].values.stop - 1
    : 4;
}
function chart(h, ticket, result, offset = 0, live, exampleTrend = null) {
  const origin = rollingOrigin();
  const rolling = s.tab === 1 && s.lesson === 13;
  const frame = rolling ? traces[13][s.step - 1] : null;
  const ready = frame && (frame.number >= 4 || s.step === traces[13].length);
  const active = highlighted();

  const small = s.tab === 1 || innerWidth < 600,
    W = small ? 310 : 700,
    x = (i) =>
      small && ticket ? (i === 5 ? 268 : 30 + 40 * i) : 34 + ((W - 66) * i) / 5;
  const trend = ticket?.trend ?? exampleTrend;
  const all = [...h, ticket?.human, result?.actual, trend].filter(
    Number.isFinite,
  );
  const gap = Math.max(1, Math.ceil((Math.max(...all) - Math.min(...all)) / 4));
  const bottom = Math.floor(Math.min(...all)) - gap;
  const y = (v) => 248 - ((v - bottom) * 35) / gap;
  const path = h.map((v, i) => [x(i), y(v)].join(",")).join(" ");
  const label = (a, b, t, color = "#a3afca") =>
    `<text x="${a}" y="${b}" fill="${color}" text-anchor="middle">${t}</text>`;
  const cyan = "#56e3fa",
    purple = "#b29aff",
    gold = "#ffc069",
    green = "#62e7ab";
  const proj = (v, color, dy, shape) =>
    `<path d="M${x(origin)} ${y(h[origin])}L${x(origin + 1) + dy} ${y(v)}" fill="none" stroke="${color}" stroke-width="2" stroke-dasharray="5 4"/><g transform="translate(${x(origin + 1) + dy} ${y(v)})" fill="${color}">${shape}</g>`;
  return `<div class="plot ${small ? "compact" : ""}"><svg aria-hidden="true" viewBox="0 0 ${W} 292">
 <defs><linearGradient id="wash" x2="0" y2="1"><stop stop-color="#35d8ff" stop-opacity=".28"/><stop offset="1" stop-color="#35d8ff" stop-opacity="0"/></linearGradient></defs>
 <rect x="${x(origin)}" y="34" width="${W - x(origin)}" height="214" fill="#9380ff" opacity=".055"/>
 ${Array.from({ length: 7 }, (_, i) => label(12, 252 - i * 35, num(bottom + i * gap) + "°") + `<path d="M30 ${248 - i * 35}H${W}" stroke="#29344c" stroke-dasharray="4 5"/>`).join("")}
 <path d="M${x(origin)} 30V249" stroke="#828fae" stroke-dasharray="4 4"/>
 ${label(x(origin), 17, "NOW", cyan)}
 <polygon points="${x(0)},248 ${path} ${x(4)},248" fill="url(#wash)"/>
 ${h.map((v, i) => (active.includes(v) ? `<rect x="${x(i) - 17}" y="34" width="34" height="214" rx="8" fill="#9870fc2b" stroke="#ba9bff" stroke-dasharray="3 4"/>` : "")).join("")}
 <polyline points="${path}" fill="none" stroke="${cyan}" stroke-width="3"/>
 ${h.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="${i === selected ? 13 : 0}" fill="#55e4ff33"/><circle cx="${x(i)}" cy="${y(v)}" r="5" stroke="${cyan}" stroke-width="3" fill="#101b2c"/>` + label(x(i), y(v) - 17, num(v) + "°", cyan)).join("")}
 ${s.tab === 1 && s.lesson === 7 && s.step >= 4 ? `<path d="M${x(0)} ${y(16)}H${x(5)}" stroke="#ff98da" stroke-width="2" stroke-dasharray="6 4"/>${label(x(5), y(16) - 8, "16°", "#ff98da")}` : ""}
 ${origin < 4 ? `<rect x="${x(origin) + 18}" y="28" width="${W - x(origin) - 18}" height="222" fill="#10192a" opacity=".66"/>` : ""}
 ${ready ? proj(frame.values.prediction, purple, 0, '<rect x="-5" y="-5" width="10" height="10"/>') : ""}
 ${live ? proj(live.simple, "#90caff", -8, '<path stroke="#90caff" stroke-width="3" d="M-5 0H5M0 -5V5"/>') + proj(live.weighted, "#ffe7a2", 8, '<path d="M0 6L6 -5H-6Z"/>') : ""}
 ${trend != null ? proj(trend, "#64e6c6", exampleTrend === null ? (small ? 12 : -36) : 0, '<path d="M0 -7L2 -2L7 0L2 2L0 7L-2 2L-7 0L-2 -2Z"/>') : ""}
 ${ticket?.simple != null ? proj(ticket.simple, "#90caff", small ? 36 : 26, '<path stroke="#90caff" stroke-width="3" d="M-5 0H5M0 -5V5"/>') + proj(ticket.weighted, "#ffe7a2", small ? -36 : -48, '<path d="M0 6L6 -5H-6Z"/>') : ""}
 ${ticket?.mean != null ? proj(ticket.mean, "#ff98da", -24, '<path d="M0 -7L6 5H-6Z"/>') : ""}
 ${exampleTrend !== null || rolling || live || (s.tab === 1 && s.lesson === 7 && s.step >= 4) ? "" : ticket ? proj(ticket.baseline, purple, -12, '<rect x="-5" y="-5" width="10" height="10"/>') + proj(ticket.human, gold, small ? 24 : 15, '<path d="M0 -7L7 0L0 7L-7 0Z"/>') : `<circle cx="${x(5)}" cy="142" r="16" stroke="${purple}" stroke-dasharray="4 3" fill="#292448"/>` + label(x(5), 147, "?", purple)}
 ${result ? proj(result.actual, green, 0, '<circle r="6"/>') : ""}
 ${[0, 1, 2, 3, 4, 5].map((i) => label(x(i), 277, i === 5 ? "Next" : "Day " + (i + 1 + offset), i === 5 ? purple : undefined)).join("")}</svg>
 ${h.map((v, i) => btn("pt" + i, "", "point", `style="left:${(100 * x(i)) / W}%;top:${(100 * y(v)) / 292}%" aria-label="Day ${i + 1 + offset}, ${v} degrees, index ${i}" aria-pressed="${selected === i}"`)).join("")}</div>`;
}
function currentProject() {
  return s.work.projects[s.work.active];
}
function workFocus() {
  render();
  const heading = $("#workStage") || $("main h1");
  heading?.focus({ preventScroll: true });
  heading?.scrollIntoView({ block: "start" });
}
function createProject(source, rows) {
  s.work.active = s.work.projects.push(project(source, rows)) - 1;
  markReplays(s.work);
  workFocus();
}
function lab() {
  const choose = `<div class="switch stations" aria-label="Environment">${["Weather Station", "Energy Grid", "Prediction Laboratory", "Football Analyst", "Mission Control", "Supply Chain", "Temperature Patterns", "Rover Energy", "Market Simulator", "Independent Project"].map((label, i) => btn("station" + i, label, s.station === i ? "active" : "", `aria-pressed="${s.station === i}"`)).join("")}</div>`;
  return (
    choose +
    (s.station === 9
      ? workLab(s.work, btn, esc)
      : s.station === 8
        ? riskLab(s.risk, btn)
        : s.station === 7
          ? neuralLab(s.net, btn, !!timer)
          : s.station === 6
            ? statsLab(s.stats, btn)
            : s.station === 5
              ? cupLab(s.cup, btn)
              : s.station === 4
                ? missionLab(s.mission, btn)
                : s.station === 3
                  ? football(s.ball, btn)
                  : s.station === 2
                    ? testing(s.test, btn, !!timer)
                    : s.station
                      ? gridLab(s, btn, feedback)
                      : weatherLab())
  );
}
function weatherLab() {
  const free = s.mode,
    rs = s.rounds,
    n = rs.length,
    r = free ? s.play : !s.locked && s.shown ? rs.at(-1) : null;
  const t = r || (!free && s.locked),
    h = t ? t.history : past(s),
    offset = free ? 0 : n - (r ? 1 : 0);
  const mode = free ? "Explore" : "Competition";
  return `<section class="hero"><canvas width="1600" height="320" aria-hidden="true"></canvas><div><b class="eyebrow">${icon("cloud")} ENVIRONMENT 01</b><h1>Weather Station</h1><p>Use five days of fictional readings to predict tomorrow’s temperature.</p></div></section>
 <div class="toolbar"><div class="switch">${["Competition", "Explore"].map((m, i) => btn("mode" + i, m, i === free ? "active" : "", `aria-pressed="${i === free}"`)).join("")}</div>
 <div class="row"><strong>${free ? "Unscored" : "Round " + String(offset + 1).padStart(2, "0")}</strong>${btn("reset", icon("reset"), "quiet", 'aria-label="Reset experiment" title="Reset experiment"')}</div></div>
 <div class="grid"><section><div class="row spread"><h2>Temperature history</h2><span class="badge">°C</span></div>
 <div class="legend"><span>● Observed</span><span>◆ You</span><span>■ Last</span>${t?.mean != null ? '<span class="pink">▲ Mean</span>' : ""}${t?.simple != null ? '<span class="moving">✚ Moving</span><span class="weighted">▼ Weighted</span>' : ""}${t?.trend != null ? '<span class="trend">✦ Trend</span>' : ""}${r ? "<span class='actual'>✓ Actual</span>" : ""}</div>
 ${chart(h, t, r, offset)}
 <div class="readout" aria-live="polite">Day ${selected + 1 + offset} &nbsp; · &nbsp; ${num(h[selected])}°C <code>[${selected}] or [${selected - 5}]</code></div>
 ${!t || t.simple != null ? `<div class="windowInfo"><strong>Three-day forecasts</strong><p>✚ Moving averages ${h.slice(-3).map(num).join(", ")}°C equally. ▼ Weighted gives those days 1, 2 and 3 votes, newest last.</p>${btn("windows", "Moving windows →")}</div>` : ""}
 ${!t || t.trend != null ? `<div class="windowInfo"><strong class="trend">✦ Trend forecast</strong><p>Repeat the last change from ${num(h[3])}°C to ${num(h[4])}°C. A reversal can undo the pattern.</p>${btn("trend", "Trend laboratory →")}</div>` : ""}
 ${free ? `<p>Change any day to start a new trial. Values run from −100 to 100°C.</p><div class="days">${h.map((v, i) => `<label>Day ${i + 1}<input type="number" step="any" value="${v}" id="d${i}"></label>`).join("")}</div>${btn("edit", "Apply readings")}` : ""}</section>
 <section class="panel"><h2>${icon("target")} ${r ? "Round results" : t ? "Forecast locked" : "Your forecast"}</h2>
 ${
   r
     ? `<p>Observed on day ${offset + 6}</p><div class="big">${num(r.actual)}°C</div>
 ${competitors(r)
   .sort((a, b) => miss(r, a) - miss(r, b))
   .map(
     (k) =>
       `<p>${labels[k]} · ${num(r[k])}°C<br>Off by <strong>${num(miss(r, k))}°C</strong></p>`,
   )
   .join("")}
 <p>Distance ignores direction. Closest wins. One result can be luck.</p>${btn("next", free ? "Try again" : "Next round →", "primary")}`
     : t
       ? `<p>◆ Your prediction</p><div class="big">${t.human}°C</div><p>■ Last · ${num(t.baseline)}°C</p>${t.mean != null ? `<p>▲ Mean · ${num(t.mean)}°C</p>` : ""}${t.simple != null ? `<p>✚ Moving · ${num(t.simple)}°C<br>▼ Weighted · ${num(t.weighted)}°C</p>` : ""}${t.trend != null ? `<p>✦ Trend · ${num(t.trend)}°C</p>` : ""}<p>All forecasts are saved. Reveal what the station actually measured.</p>${btn("reveal", "Reveal outcome →", "primary")}`
       : `<p>What temperature do you expect on day ${offset + 6}?</p>
 <div class="stepper">${btn("minus", "−", "", 'aria-label="Decrease temperature"')}<label><input id="guess" type="number" min="-100" max="100" step="any" aria-label="Your prediction in Celsius" value="${h[4]}">°C</label>${btn("plus", "+", "", 'aria-label="Increase temperature"')}</div>
 ${btn("submit", free ? "Try forecast →" : icon("lock") + " Lock prediction", "primary")}
 <p class="hint">${free ? "Explore without changing your score." : "Lock your guess before the reveal."}</p>`
 }
 <div class="rule"><strong>■ &nbsp;Last-value baseline</strong><p>A simple rule repeats the latest reading (${num(h[4])}°C). No model is trained.</p>${!t || t.mean != null ? `<strong class="pink">▲ Historical mean</strong><p>Add all five readings and divide by five. That gives ${num(mean(h))}°C.</p>` : ""}${btn("average", "Average laboratory →")}</div><div role="alert"></div></section></div>
 <section class="lesson row spread"><div><b class="eyebrow">M6 · TIME LABORATORY</b><h2>What happened to the missing day?</h2></div>${btn("time", "Time laboratory →")}</section>
 <section class="lesson row spread"><div><b class="eyebrow">M5 · EVALUATION</b><h2>How far off were the forecasts?</h2></div>${btn("errors", "Prediction errors →")}</section>
 <section class="lesson row spread"><div class="row">${icon("book")}<div><b class="eyebrow">PYTHON LESSON ${s.lesson + 1} / ${names.length}</b><h2>${names[s.lesson]}</h2></div></div>${btn("resume", s.step || s.lesson ? "Resume lesson →" : "Start lesson →")}</section>
 <details><summary>How to play · ${mode}</summary><p>A forecast is a guess about a future measurement. Live browser calculation with fictional data. Read left to right, oldest to newest. Tap a dot to see its list positions. In competition, you and the rules see the same five days. The question mark conceals tomorrow. Reset replays the same fictional weather, so remembered answers give you an advantage. Explore uses a separate, fixed cooling example.</p></details>
 ${!free && n ? results(rs) : ""}`;
}
const labels = {
  human: "◆ You",
  baseline: "■ Last",
  mean: "▲ Mean",
  simple: "✚ Moving",
  weighted: "▼ Weighted",
  trend: "✦ Trend",
};
const competitors = (r) => Object.keys(labels).filter((k) => r[k] != null);
function results(rs) {
  const current = rs.filter((r) => r.mean != null && r.simple == null),
    legacy = rs.filter((r) => r.mean == null);
  return [
    [legacy, "M1"],
    [current, "M2"],
    [rs.filter((r) => r.simple != null && r.trend == null), "M3"],
    [rs.filter((r) => r.trend != null), "M4"],
  ]
    .map(([rows, title]) => {
      if (!rows.length) return "";
      const keys = competitors(rows[0]).sort(
        (a, b) => score(rows, a) - score(rows, b),
      );
      return `<details open><summary>${title === "M4" ? "Six competitors" : title} · ${rows.length} scored</summary><p>Average distance in °C, lowest first. Add each miss and divide by rounds. Equal distances tie. Scores use unrounded values.</p>${keys.map((k) => `<div class="row spread">${labels[k]}<strong>${num(score(rows, k))}°C</strong></div>`).join("")}
 ${scorecard(rows, keys, labels)}
 ${rows
   .map(
     (r) =>
       `<details><summary>Round ${rs.indexOf(r) + 1} · Actual ${num(r.actual)}°C</summary>${competitors(
         r,
       )
         .map(
           (k) =>
             `<p>${labels[k]} · ${num(r[k])}°C · off by ${num(miss(r, k))}°C</p>`,
         )
         .join("")}</details>`,
   )
   .join("")}</details>`;
    })
    .join("");
}
const names = [
  "From observations to predictions",
  "Read a Python list",
  "Find the latest reading",
  "Repair an index",
  "Write your own forecast",
  "Transfer to robotics",
  ...topics,
  ...titles,
  ...trendNames,
  ...errorNames,
  ...timeNames,
  ...seasonNames,
  ...testTitles,
  ...ballNames,
  ...missionNames,
  ...cupNames,
  ...statsNames,
  ...netNames,
  ...riskNames,
  ...finalNames,
];
const lessons = [
  [
    "Today the station measured 20°C. You think tomorrow might be 21.5°C. How can we keep these numbers separate?",
    "Python starts at the top. = stores the value on the right under the name on the left. today is a variable, a name for a value. 20 is a whole number (int).",
    "guess holds a decimal number (float). Changing this guess leaves today alone. Remove this line and Python won’t know guess.",
    "print is a function. Parentheses call it with guess as its input. It displays 21.5 without changing the observation. Remove this call and nothing prints.",
  ],
  [
    "Keep five days together in time order. Day 1 is the oldest. Tap each dot to compare its day with its position.",
    "Square brackets around several values create a list. Commas separate readings. temperatures names the whole list. Reversing it swaps oldest and newest.",
    "Brackets after a name select one item. The index counts jumps from the start. Day 1 takes zero jumps, so [0] gives 12. [1] would give 14.",
    "print displays first, the selected number. Printing temperatures instead would show all five numbers. Try finding day 3 with two jumps.",
  ],
  [
    "A baseline is a simple forecast for comparison. Suppose tomorrow stays like today. Count one place back from the end of the list.",
    "The same five observations become one list. The most recent is on the right. No future reading appears here.",
    "The minus sign in −1 means count from the end. [-1] picks 20, just like [4] here. [-2] picks 18. = saves the selected value as prediction.",
    "print shows the forecast, 20°C. If tomorrow is 23°C, the gap is 23 − 20 = 3°C. Repeating today is a rule. No learning took place.",
  ],
];
lessons[7] = explanations[0];
lessons[8] = explanations[1];
Object.assign(
  lessons,
  guidance,
  trendNotes,
  errorNotes,
  timeNotes,
  seasonNotes,
  testNotes,
  ballNotes,
  missionNotes,
  cupNotes,
  statsNotes,
  netNotes,
  riskNotes,
  finalNotes,
);
function studio() {
  const l = s.lesson,
    i = s.step,
    f = traces[l],
    a = f?.[i - 1] ?? f?.[0]?.initial,
    prev = i === 1 ? f?.[0]?.initial : f?.[i - 2],
    j = l - 3;
  const program =
    f?.[0]?.source?.map((line) => ({ line })) ?? (l === 13 ? f.slice(0, 5) : f);
  const cells = (frame) =>
    Object.entries(frame?.values || {})
      .map(([k, v]) =>
        frame.types[k] === "DataFrame"
          ? `<details class="frameTable"><summary>${k} · DataFrame · ${v.rows.length} rows</summary>${timeTable(frame, k)}</details>`
          : `<div>${k} · ${frame.types[k]} <code>${v === null ? "None" : frame.types[k] === "bool" ? (v ? "True" : "False") : ["float", "float64"].includes(frame.types[k]) && Number.isInteger(v) ? v.toFixed(1) : JSON.stringify(v)}</code></div>`,
      )
      .join("") || "Empty";
  return `<h1>Python studio</h1><label>Choose a lesson <select id="lessons">${names.map((n, k) => `<option value="${k}" ${k === l ? "selected" : ""}>${k + 1}. ${n}</option>`).join("")}</select></label>
 ${
   f
     ? `<div class="grid"><section><b class="eyebrow">RECORDED CPYTHON 3.12${f[0].torch ? " + PYTORCH " + f[0].torch : ""}${f[0].statsmodels ? " + STATSMODELS " + f[0].statsmodels : ""}${f[0].sklearn ? " + SCIKIT-LEARN " + f[0].sklearn : ""}${f[0].pandas ? " + PANDAS " + f[0].pandas : ""}${f[0].version ? " + NUMPY " + f[0].version : ""} · STEP ${i} / ${f.length}</b><p>${lessons[l][0]}</p>
 <div class="program">${program.map((u, k) => `<code class="${(a?.number ?? i) === k + 1 ? "on" : ""}">${k + 1}  ${esc(u.line)}</code>`).join("")}</div>
 <div class="row controls">${btn("restart", icon("reset"), "", 'aria-label="Restart"')}${btn("back", "Back", "", i ? "" : "disabled")}${btn("play", timer ? "Pause" : "Play")}${btn("step", "Step →", "primary", i === f.length ? "disabled" : "")}<select id="speed" aria-label="Playback speed">${[2600, 1300, 650].map((v) => `<option value="${v}" ${speed === v ? "selected" : ""}>${1300 / v}×</option>`).join("")}</select></div>
 <p aria-live="polite">${i ? (l === 13 ? loopText(a, i === f.length) : lessons[l][i]) : "Predict what line 1 will store, then press Step."}</p>
 <h3>Variables now${a?.scope ? (a.scope === "forecast" ? " · inside forecast" : " · main program") : ""}</h3>${cells(a)}${a?.event === "return" ? `<p>Returned · ${a.result}</p>` : ""}<p>Output · <code class="${l >= 34 && l <= 37 ? "tableOutput" : ""}">${a?.output || "Nothing printed"}</code></p><details><summary>Previous variables & history</summary>${cells(prev)}${f
   .slice(0, i)
   .map(
     (u) =>
       "<div>" +
       esc(u.line) +
       " → " +
       cells(u) +
       (u.event === "return" ? "Returned " + u.result : "") +
       "<code>" +
       esc(u.output) +
       "</code></div>",
   )
   .join("")}</details></section>
 <section>${l === 106 ? finalRef(i) : l >= 97 ? riskRef(l, i) : l >= 88 ? netRef(l, i) : l >= 80 ? statsRef(l, i) : l >= 72 ? cupRef(l, i) : l >= 64 ? missionRef(l, i) : l >= 57 ? ballRef(l, i) : l >= 50 ? testRef(l, i) : l >= 42 ? seasonRef(l, i, s, btn) : l >= 33 ? timeRef(l, a, i, s, btn) : l >= 25 ? errorReference(l, i) : l >= 18 ? trendReference(l, a, i, chart, history0, btn, feedback) : l === 8 ? `<div id="thermo">${thermometer(s)}</div>` : `<h2>Reference weather</h2>${chart(history0)}${l >= 11 ? windowCells(highlighted()) : ""}${l === 13 && i >= 2 ? `<p>After day ${rollingOrigin() + 1} · predicting day ${rollingOrigin() + 2}. Dimmed observations are outside this forecast. The violet square appears when the average is ready.</p>` : ""}<p>Day ${selected + 1} · ${history0[selected]}°C</p><code>temperatures[${selected}] → ${history0[selected]}</code><p>Same position from the end · <code>[${selected - 5}]</code></p><p>This chart always uses the original five days.</p>${l === 7 && i >= 4 ? "<p>Mean forecast · 16°C. Compare that with the last reading of 20°C.</p>" : ""}`}</section></div>`
     : l === 107
       ? finalTask(btn)
       : l >= 97
         ? riskTask(s.risk, l, btn, esc, feedback)
         : l >= 88
           ? netTask(s.net, l, btn, esc, feedback)
           : l >= 80
             ? statsTask(s.stats, l, btn, esc, feedback)
             : l >= 72
               ? cupTask(s.cup, l, btn, esc, feedback)
               : l >= 64
                 ? missionTask(s.mission, l, btn, esc, feedback)
                 : l >= 57
                   ? ballTask(s.ball, l, btn, esc, feedback)
                   : l >= 50
                     ? testExercise(s.test, l, btn, esc, feedback)
                     : l >= 42
                       ? seasonTask(s, btn, esc, feedback)
                       : l === 38
                         ? timeLab(s, btn)
                         : l >= 39
                           ? timeExercise(s, btn, esc, feedback)
                           : l === 25
                             ? manual(s, btn)
                             : l === 28
                               ? experiment(s, btn)
                               : l >= 30
                                 ? errorChallenge(s, btn, esc, feedback)
                                 : l === 19
                                   ? trendLab(s, btn)
                                   : l >= 22
                                     ? trendChallenge(s, btn, esc, feedback)
                                     : l === 12
                                       ? windowLab(
                                           s,
                                           chart,
                                           btn,
                                           feedback,
                                           selected,
                                         )
                                       : l >= 15
                                         ? challenge(s, btn, esc, feedback)
                                         : l >= 6
                                           ? activity(s, btn, esc, feedback)
                                           : `<section class="exercise"><h2>${names[l]}</h2><p>${["Someone used the day number as an index. Five positions run from 0 to 4. Repair the line so it still selects the latest reading when the list grows.", "From memory, assign the newest temperature to prediction. Make it work even if the list grows.", "A robot records speed each second in metres per second. Repeat its newest speed as prediction, even when the list grows."][j]}</p>
 <code>${["temperatures = [12, 14, 16, 18, 20]", "temperatures = [9, 8, 6, 3]", "speeds = [7, 3, 5]"][j]}</code>
 <p>Write one simple assignment using a negative integer index. Try a wrong position and repair it.</p>
 <textarea autocapitalize="off" spellcheck="false" aria-label="Python assignment">${esc(s.drafts[j])}</textarea>
 ${btn("check", "Check structure", "primary")}<p role="status">${esc(feedback)}</p><p>Static review only. No Python runs here. Other valid styles may fall outside this exercise.</p></section>`
 }
 <div class="row spread">${btn("earlier", "← Previous", "", l ? "" : "disabled")}${btn("later", l === names.length - 1 ? "View progress" : "Next lesson →")}</div>`;
}
function progress() {
  return `<h1>Progress</h1><section><h2>Learning record</h2><p>Resume lesson ${s.lesson + 1} · ${names[s.lesson]}</p>${btn("resume", "Resume Python →", "primary")}
 <p>Python · ${s.attempts.filter((a) => [3, 4, 5, 9, 10, 15, 16, 17, 22, 23, 24, 30, 31, 32, 39, 40, 41, 47, 48, 49, 54, 55, 56, 61, 62, 63, 69, 70, 71, 77, 78, 79, 85, 86, 87, 94, 95, 96, 103, 104, 105].includes(a.task) && a.note !== "Viewed").length} code checks<br>Maths · ${s.attempts.filter((a) => (a.task === 6 && a.note !== "Viewed") || ([18, 25, 37, 44].includes(a.task) && a.source !== "")).length} calculation checks<br>AI engineering · ${[s.rounds, ...s.archive].flat().length} rounds observed</p>
 <p>All three competency levels remain 0 (unassessed here). Scores and structural checks alone cannot prove independent skill.</p>
 <details><summary>Activity & attempts (${s.attempts.length})</summary>${s.attempts
   .slice()
   .reverse()
   .map(
     (a) =>
       `<p>${names[a.task]} · ${esc(a.note)}<br><code>${esc(a.source)}</code></p>`,
   )
   .join("")}</details>
 ${s.archive.map((rs, i) => "Experiment " + (i + 1) + results(rs)).join("")}
 <p>Independent projects · ${s.work.projects.length} saved · ${s.work.projects.filter((p) => p.stage === 4).length} reports completed</p>${btn("openEngineer", "Open independent project")}<p>Backups include local CSV observations and learner code. Progress and drafts stay in this browser. Export before clearing website data. Import replaces this device’s record.</p>
 ${btn("export", "Export JSON")} <label>Import JSON <input type="file" id="import" accept=".json"></label><p role="alert"></p></section>`;
}
function render() {
  const old = document.activeElement.dataset.id;
  $("nav").innerHTML = tabs
    .map((n, i) =>
      btn(
        "tab" + i,
        icon(["chart", "code", "stats"][i]) + n,
        i === s.tab ? "current" : "",
        i === s.tab ? 'aria-current="page"' : "",
      ),
    )
    .join("");
  app.innerHTML = [lab, studio, progress][s.tab]();
  if ($("canvas")) landscape($("canvas"));
  if (old)
    document
      .querySelector('[data-id="' + old + '"]')
      ?.focus({ preventScroll: true });
  save();
}
function moveTest(n) {
  const b = s.test,
    last = 9 - b.horizon;
  b.step = Math.max(0, Math.min(n, last));
  if (b.step === last) {
    pause();
    if (!b.final) b.runs.push(setting(b));
  }
  render();
}
function pause() {
  clearInterval(timer);
  timer = null;
}
function advance(i) {
  s.step = i;
  selected = s.lesson === 1 && i >= 2 ? 0 : rollingOrigin();
  if (i === traces[s.lesson].length) {
    pause();
    s.attempts.push({
      task: s.lesson,
      source: "",
      note: "Guided replay finished",
    });
  }
  render();
}
function lesson(n) {
  s.lesson = n;
  s.step = 0;
  selected = 4;
  s.attempts.push({ task: n, source: "", note: "Viewed" });
}
function read(q) {
  const v = $(q).valueAsNumber;
  if (!Number.isFinite(v) || Math.abs(v) > 100)
    throw Error("Enter a temperature between −100 and 100.");
  return v;
}
document.addEventListener("click", (e) => {
  const id = e.target.closest("button")?.dataset.id;
  if (!id) return;
  const n = Number(id.at(-1));
  const playing = timer;
  pause();
  try {
    if (id.startsWith("pt")) {
      selected = n;
      refreshChart();
      return;
    }
    feedback = "";
    if (id === "resume") {
      s.tab = 1;
      selected = s.lesson === 1 && s.step >= 2 ? 0 : rollingOrigin();
      window.scrollTo(0, 0);
      s.attempts.push({ task: s.lesson, source: "", note: "Viewed" });
    }
    if (id.startsWith("tab")) {
      s.tab = n;
      selected = s.lesson === 1 && s.step >= 2 && n === 1 ? 0 : rollingOrigin();
      if (n === 1)
        s.attempts.push({ task: s.lesson, source: "", note: "Viewed" });
      window.scrollTo(0, 0);
    }
    if (id.startsWith("mode")) {
      s.mode = n;
      selected = 4;
    }
    if (id.startsWith("size")) {
      try {
        feedback = adjust(s, "size", n);
      } catch (e) {
        feedback = e.message;
      }
    }
    if (/^miss[0-9]+$/.test(id)) s.errors.miss = Number(id.slice(4));
    if (/^cut[1-6]$/.test(id)) s.time.cut = n;
    switch (id) {
      case "testLesson":
        s.tab = 1;
        lesson(50);
        window.scrollTo(0, 0);
        break;
      case "openTest":
        s.station = 2;
        s.tab = 0;
        window.scrollTo(0, 0);
        break;
      case "rewindTest":
        return moveTest(0);
      case "prevTest":
        return moveTest(s.test.step - 1);
      case "nextTest":
        return moveTest(s.test.step + 1);
      case "finishTest":
        return moveTest(9);
      case "playTest":
        if (!playing)
          timer = setInterval(() => moveTest(s.test.step + 1), 1250);
        break;
      case "unlockTest":
        s.test.final = true;
        break;
      case "ballLesson":
        s.tab = 1;
        lesson(57);
        window.scrollTo(0, 0);
        break;
      case "openBall":
        s.station = 3;
        s.tab = 0;
        window.scrollTo(0, 0);
        break;
      case "ballFit":
        s.ball.stage = 1;
        break;
      case "ballShow":
        s.ball.stage = 2;
        break;
      case "ballShift":
        s.ball.shift = !s.ball.shift;
        break;
      case "ballAgain":
        s.ball.stage = 0;
        s.ball.shift = false;
        break;
      case "missionLesson":
        s.tab = 1;
        lesson(64);
        window.scrollTo(0, 0);
        break;
      case "openMission":
        s.station = 4;
        s.tab = 0;
        window.scrollTo(0, 0);
        break;
      case "missionPrev":
      case "missionNext":
        s.mission.stop += id === "missionNext" ? 1 : -1;
        s.mission.changed = false;
        s.mission.revealed = false;
        break;
      case "missionShow":
        s.mission.revealed = true;
        break;
      case "missionChange":
        s.mission.changed = !s.mission.changed;
        break;
      case "cupLesson":
        s.tab = 1;
        lesson(72);
        window.scrollTo(0, 0);
        break;
      case "openCup":
        s.station = 5;
        s.tab = 0;
        window.scrollTo(0, 0);
        break;
      case "cupPrev":
      case "cupNext":
        s.cup.day += id === "cupNext" ? 1 : -1;
        break;
      case "cupFreeze":
        s.cup.locked = true;
        s.cup.day = 0;
        window.scrollTo(0, 0);
        break;
      case "statsLesson":
        s.tab = 1;
        lesson(80);
        window.scrollTo(0, 0);
        break;
      case "openStats":
        s.station = 6;
        s.tab = 0;
        window.scrollTo(0, 0);
        break;
      case "statsPrev":
      case "statsNext":
        s.stats.index += id === "statsNext" ? 1 : -1;
        s.stats.shown = false;
        break;
      case "statsDiff":
        s.stats.diff = !s.stats.diff;
        break;
      case "statsFlat":
        s.stats.flat = !s.stats.flat;
        break;
      case "statsShow":
        s.stats.shown = true;
        break;
      case "netLesson":
        s.tab = 1;
        lesson(88);
        window.scrollTo(0, 0);
        break;
      case "openNet":
        s.station = 7;
        s.tab = 0;
        window.scrollTo(0, 0);
        break;
      case "netPrev":
      case "netNext":
        s.net.day += id === "netNext" ? 1 : -1;
        break;
      case "netStep":
        s.net.step++;
        break;
      case "netReset":
        s.net.step = 0;
        break;
      case "netRun":
        if (!playing)
          timer = setInterval(() => {
            s.net.step++;
            if (s.net.step >= 10) pause();
            render();
          }, 600);
        break;
      case "riskLesson":
        s.tab = 1;
        lesson(97);
        window.scrollTo(0, 0);
        break;
      case "openRisk":
        s.station = 8;
        s.tab = 0;
        window.scrollTo(0, 0);
        break;
      case "riskNext":
        s.risk.step++;
        break;
      case "riskAll":
        s.risk.step = 20;
        break;
      case "riskReplay":
        s.risk.step = 0;
        break;
      case "riskShift":
        s.risk.shift = !s.risk.shift;
        s.risk.step = 0;
        break;
      case "auditLesson":
        s.tab = 1;
        lesson(106);
        window.scrollTo(0, 0);
        break;
      case "openEngineer":
        s.station = 9;
        s.tab = 0;
        window.scrollTo(0, 0);
        break;
      case "newHarbour":
        return createProject(0);
      case "newRidge":
        return createProject(1);
      case "advanceWork":
        advanceProject(currentProject());
        if (currentProject().stage === 3) markReplays(s.work);
        return workFocus();
      case "removeWork":
        if (
          confirm(
            "Delete this project including its data and drafts from this browser?",
          )
        ) {
          s.work.projects.splice(s.work.active, 1);
          s.work.active = Math.max(0, s.work.active - 1);
          workFocus();
        }
        return;
      case "station0":
      case "station9":
      case "station8":
      case "station7":
      case "station6":
      case "station5":
      case "station4":
      case "station3":
      case "station2":
      case "station1":
        s.station = n;
        break;
      case "openGrid":
        s.station = 1;
        s.tab = 0;
        window.scrollTo(0, 0);
        break;
      case "seasonLesson":
        s.tab = 1;
        lesson(42);
        window.scrollTo(0, 0);
        break;
      case "zoomGrid": {
        const guess = $("#gridGuess")?.value;
        s.grid.zoom = !s.grid.zoom;
        if (s.grid.zoom) s.grid.cursor = Math.max(s.grid.cursor, 288);
        render();
        if (guess !== undefined) $("#gridGuess").value = guess;
        return;
      }
      case "gridReset": {
        const { answer, drafts } = s.grid;
        s.grid = { ...defaults(), answer, drafts };
        break;
      }
      case "lockGrid": {
        const value = $("#gridGuess").valueAsNumber;
        if (!Number.isFinite(value) || value < 0 || value > 300)
          throw Error("Enter a forecast from 0 to 300 MWh.");
        s.grid.guess = value;
        s.grid.ticket = forecasts(gridHistory(s.grid));
        break;
      }
      case "revealGrid":
        if (s.grid.ticket) s.grid.revealed = true;
        break;
      case "retryGrid":
        Object.assign(s.grid, { ticket: null, guess: null, revealed: false });
        break;
      case "checkSeason": {
        const note =
          s.grid.answer === 2
            ? "Correct. The explained total is 21 MWh. Adding 2 gives the measured 23 MWh."
            : "Add 20 and 4, then subtract 3. What must you add to reach 23?";
        s.attempts.push({
          task: 44,
          source: "Residual " + (s.grid.answer ?? "blank"),
          note,
        });
        $("[role=status]").textContent = note;
        save();
        return;
      }
      case "time":
        s.tab = 1;
        lesson(33);
        window.scrollTo(0, 0);
        break;
      case "resetTime":
        Object.assign(s.time, { cut: 4, sixth: 14, fill: true });
        break;
      case "checkPairs": {
        const [one, two] = s.time.answers;
        const note =
          one !== 4
            ? "First pair · Add 2 and 6. Share the total between two days."
            : two !== 8
              ? "First mean correct. Start a new group at 6 and average it with 10."
              : "Correct. The two means are 4°C and 8°C.";
        s.attempts.push({ task: 37, source: s.time.answers.join(", "), note });
        $("[role=status]").textContent = note;
        save();
        return;
      }
      case "errors":
        s.tab = 1;
        lesson(25);
        window.scrollTo(0, 0);
        break;
      case "checkErrors": {
        const source = s.errors.answers.join(", "),
          note = checkMath(s.errors.answers);
        s.attempts.push({ task: 25, source, note });
        $("[role=status]").textContent = note;
        save();
        return;
      }
      case "trend":
        s.tab = 1;
        lesson(18);
        window.scrollTo(0, 0);
        break;
      case "case0":
      case "case1":
      case "case2":
      case "case3":
        Object.assign(s.trendLab, {
          previous: [18, 20, 22, 18][n],
          latest: 20,
          single: n === 3,
          actual: 17,
          revealed: false,
        });
        break;
      case "showTrial":
      case "hideTrial":
        s.trendLab.revealed = id === "showTrial";
        break;
      case "windows":
        s.tab = 1;
        lesson(11);
        window.scrollTo(0, 0);
        break;
      case "defaults":
        Object.assign(s.windows, { size: 3, weights: [1, 1, 1, 2, 3] });
        break;
      case "indent": {
        const el = $("#solution"),
          pos = el.selectionStart;
        const start = el.value.lastIndexOf("\n", pos - 1) + 1;
        el.setRangeText("    ", start, start, "end");
        el.setSelectionRange(pos + 4, pos + 4);
        el.focus();
        el.dispatchEvent(new Event("input", { bubbles: true }));
        return;
      }
      case "calculateTrend": {
        const delta = $("#delta"),
          estimate = $("#estimate");
        const note =
          delta.valueAsNumber !== -3
            ? "Check the sign first. Start at 9 and move down three marks to 6."
            : estimate.valueAsNumber !== 3
              ? "The change is correct. Move three more marks down from 6."
              : "Correct. 6 − 9 = −3, then 6 + (−3) = 3°C.";
        s.attempts.push({
          task: 18,
          source: "Change " + delta.value + ", forecast " + estimate.value,
          note,
        });
        $("[role=status]").textContent = note;
        save();
        return;
      }
      case "judge": {
        if (s.lesson >= 103) {
          const j = s.lesson - 103,
            source = s.risk.drafts[j];
          feedback = riskReview(source, j);
          s.attempts.push({ task: s.lesson, source, note: feedback });
          break;
        }
        if (s.lesson >= 94) {
          const j = s.lesson - 94,
            source = s.net.drafts[j];
          feedback = netReview(source, j);
          s.attempts.push({ task: s.lesson, source, note: feedback });
          break;
        }
        if (s.lesson >= 85) {
          const j = s.lesson - 85,
            source = s.stats.drafts[j];
          feedback = statsReview(source, j);
          s.attempts.push({ task: s.lesson, source, note: feedback });
          break;
        }
        if (s.lesson >= 77) {
          const j = s.lesson - 77,
            source = s.cup.drafts[j];
          feedback = cupReview(source, j);
          s.attempts.push({ task: s.lesson, source, note: feedback });
          break;
        }
        if (s.lesson >= 69) {
          const j = s.lesson - 69,
            source = s.mission.drafts[j];
          feedback = missionReview(source, j);
          s.attempts.push({ task: s.lesson, source, note: feedback });
          break;
        }
        if (s.lesson >= 61) {
          const j = s.lesson - 61,
            source = s.ball.drafts[j];
          feedback = ballReview(source, j);
          s.attempts.push({ task: s.lesson, source, note: feedback });
          break;
        }
        if (s.lesson >= 54) {
          const j = s.lesson - 54,
            source = s.test.drafts[j];
          feedback = reviewTest(source, j);
          s.attempts.push({ task: s.lesson, source, note: feedback });
          break;
        }
        if (s.lesson >= 47) {
          const j = s.lesson - 47,
            source = s.grid.drafts[j];
          feedback = reviewSeason(source, j);
          s.attempts.push({ task: s.lesson, source, note: feedback });
          break;
        }
        if (s.lesson >= 39) {
          const j = s.lesson - 39,
            source = s.time.drafts[j];
          feedback = reviewTime(source, j);
          s.attempts.push({ task: s.lesson, source, note: feedback });
          break;
        }
        if (s.lesson >= 30) {
          const j = s.lesson - 30,
            source = s.errors.drafts[j];
          feedback = reviewError(source, j);
          s.attempts.push({ task: s.lesson, source, note: feedback });
          break;
        }
        const trendTask = s.lesson >= 22,
          j = s.lesson - (trendTask ? 22 : 15),
          source = (trendTask ? s.trendLab : s.windows).drafts[j];
        feedback = trendTask ? reviewTrend(source, j) : reviewWindow(source, j);
        s.attempts.push({ task: s.lesson, source, note: feedback });
        break;
      }
      case "plus":
      case "minus":
        $("#guess").value = num(
          Math.min(
            100,
            Math.max(-100, read("#guess") + (id === "plus" ? 1 : -1)),
          ),
        );
        return;
      case "edit":
        s.sandbox = history0.map((_, i) => read("#d" + i));
        s.play = null;
        break;
      case "submit": {
        const t = lock(past(s), read("#guess"));
        if (s.mode) s.play = explore(t);
        else s.locked = t;
        break;
      }
      case "reveal":
        s.rounds.push(reveal(s.locked, s.rounds.length));
        s.locked = null;
        s.shown = true;
        break;
      case "next":
        if (!s.mode) s.shown = false;
        s.play = null;
        selected = 4;
        break;
      case "reset":
        if (
          !confirm(
            "Restart this experiment? Completed scores stay in Progress.",
          )
        )
          return;
        if (s.mode) {
          s.sandbox = [...history0];
          s.play = null;
        } else {
          if (s.rounds.length) s.archive.push(s.rounds);
          s.rounds = [];
          s.shown = false;
          s.locked = null;
        }
        selected = 4;
        break;
      case "step":
        return advance(s.step + 1);
      case "restart":
        return advance(0);
      case "back":
        return advance(s.step - 1);
      case "play":
        if (!playing) {
          if (s.step === traces[s.lesson].length) advance(0);
          timer = setInterval(() => advance(s.step + 1), speed);
        }
        break;
      case "later":
      case "earlier":
        if (s.lesson === names.length - 1 && id === "later") s.tab = 2;
        else lesson(s.lesson + (id === "later" ? 1 : -1));
        window.scrollTo(0, 0);
        break;
      case "equal": {
        const bars = $(".columns");
        const equal = bars.classList.toggle("equal");
        const button = e.target.closest("button");
        button.textContent = equal ? "Restore readings" : "Share equally";
        button.setAttribute("aria-pressed", equal);
        bars
          .querySelectorAll("span")
          .forEach(
            (el, i) => (el.textContent = (equal ? 16 : history0[i]) + "°"),
          );
        bars.setAttribute(
          "aria-label",
          equal
            ? "Five equal shares of 16 degrees"
            : "Original readings 12, 14, 16, 18 and 20 degrees",
        );
        return;
      }
      case "average":
        s.tab = 1;
        lesson(6);
        window.scrollTo(0, 0);
        break;
      case "practice": {
        feedback = assess(s);
        const source =
          s.lesson === 6
            ? s.practice.slice(0, 2).join(", ")
            : s.practice[s.lesson - 5];
        s.attempts.push({ task: s.lesson, source, note: feedback });
        break;
      }
      case "check": {
        const source = s.drafts[s.lesson - 3];
        feedback =
          review(source, s.lesson - 3) ||
          "Correct structure. The final item is " +
            [20, 3, 5][s.lesson - 3] +
            ". Explain why the index still works after a new observation.";
        s.attempts.push({ source, task: s.lesson, note: feedback });
        break;
      }
      case "workReport":
      case "cupExport":
      case "report":
      case "export": {
        const link = document.createElement("a");
        link.download =
          id === "workReport"
            ? "oracle-project.json"
            : id === "cupExport"
              ? "oracle-supply.json"
              : id === "report"
                ? "oracle-experiment.json"
                : "oracle-v15.json";
        link.href = URL.createObjectURL(
          new Blob(
            [
              JSON.stringify(
                id === "workReport"
                  ? reportProject(currentProject())
                  : id === "cupExport"
                    ? cupReport(s.cup)
                    : id === "report"
                      ? report(s.test)
                      : s,
              ),
            ],
            {
              type: "application/json",
            },
          ),
        );
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 5000);
        return;
      }
    }
    render();
    if (id === "submit" || id === "reveal" || id === "next")
      $(".panel .primary").focus();
  } catch (err) {
    const alert = $("[role=alert]");
    if (!alert) throw err;
    alert.textContent = err.message;
    if (s.station === 9) alert.focus();
  }
});
app.oninput = (e) => {
  if (e.target.dataset.writing) {
    currentProject()[e.target.dataset.writing] = e.target.value;
    save();
    return;
  }

  if (e.target.id === "hourPick") {
    s.grid.cursor = Number(e.target.value);
    updateReading(s.grid);
    save();
    return;
  }
  if (e.target.id === "residual") {
    const v = e.target.valueAsNumber;
    s.grid.answer = Number.isFinite(v) ? v : null;
    $("[role=status]").textContent = "";
    save();
    return;
  }
  if (/^pair[01]$/.test(e.target.id)) {
    const v = e.target.valueAsNumber;
    s.time.answers[Number(e.target.id.at(-1))] = Number.isFinite(v) ? v : null;
    $("[role=status]").textContent = "";
    save();
    return;
  }
  if (/^answer[0-3]$/.test(e.target.id)) {
    s.errors.answers[Number(e.target.id.at(-1))] = e.target.value;
    $("[role=status]").textContent = "";
    save();
    return;
  }
  if (e.target.id === "outlier") {
    s.errors.miss = Number(e.target.value);
    const tmp = document.createElement("div");
    tmp.innerHTML = experiment(s, btn);
    const host = $(".errorSeries").parentElement;
    host
      .querySelector(".errorSeries")
      .replaceWith(tmp.querySelector(".errorSeries"));
    host.querySelector(".sliderLabel").firstChild.data =
      tmp.querySelector(".sliderLabel").firstChild.data;
    host.querySelector(".presets").replaceWith(tmp.querySelector(".presets"));
    host.querySelector("p:last-child").textContent = tmp.querySelector(
      "section:first-child p:last-child",
    ).textContent;
    host.nextElementSibling.replaceWith(
      tmp.querySelector("section:last-child"),
    );
    save();
    return;
  }
  if (["delta", "estimate"].includes(e.target.id))
    $("[role=status]").textContent = "";
  if (e.target.id === "solution") {
    if (s.lesson >= 103) s.risk.drafts[s.lesson - 103] = e.target.value;
    else if (s.lesson >= 94) s.net.drafts[s.lesson - 94] = e.target.value;
    else if (s.lesson >= 85) s.stats.drafts[s.lesson - 85] = e.target.value;
    else if (s.lesson >= 77) s.cup.drafts[s.lesson - 77] = e.target.value;
    else if (s.lesson >= 69) s.mission.drafts[s.lesson - 69] = e.target.value;
    else if (s.lesson >= 61) s.ball.drafts[s.lesson - 61] = e.target.value;
    else if (s.lesson >= 54) s.test.drafts[s.lesson - 54] = e.target.value;
    else if (s.lesson >= 47) s.grid.drafts[s.lesson - 47] = e.target.value;
    else if (s.lesson >= 39) s.time.drafts[s.lesson - 39] = e.target.value;
    else if (s.lesson >= 30) s.errors.drafts[s.lesson - 30] = e.target.value;
    else if (s.lesson >= 22) s.trendLab.drafts[s.lesson - 22] = e.target.value;
    else s.windows.drafts[s.lesson - 15] = e.target.value;
    $("[role=status]").textContent = "";
    save();
    return;
  }
  if (/^p[0-5]$/.test(e.target.id)) {
    const el = e.target;
    s.practice[+el.id[1]] = el.value;
    if (el.type === "range") {
      const tmp = document.createElement("div");
      tmp.innerHTML = thermometer(s);
      const current = $("#thermo");
      current
        .querySelectorAll("label")
        .forEach(
          (label, i) =>
            (label.firstChild.data =
              tmp.querySelectorAll("label")[i].firstChild.data),
        );
      current
        .querySelector(".distance")
        .replaceWith(tmp.querySelector(".distance"));
      current.querySelector("[aria-live]").innerHTML =
        tmp.querySelector("[aria-live]").innerHTML;
    } else $("[role=status]").textContent = "";
    save();
    return;
  }
  if (e.target.matches("textarea")) {
    s.drafts[s.lesson - 3] = e.target.value;
    $("[role=status]").textContent = "";
    save();
  }
};
app.onchange = async (e) => {
  const el = e.target;
  if (el.dataset.option) {
    const k = el.dataset.option;
    if (k === "active") {
      s.work.active = +el.value;
      return workFocus();
    }
    const p = currentProject();
    p[k] = +el.value + (k === "horizon" ? 1 : 0);
    if (k === "first" && p.first === p.second) p.second = (p.first + 1) % 4;
    render();
    $("#" + el.id).focus({ preventScroll: true });
    return;
  }
  if (el.id === "engCSV" && el.files.length) {
    const file = el.files[0];
    try {
      if (file.size > 32768) throw Error("CSV exceeds 32 KB.");
      const rows = parseSeries(await file.text());
      if (el.isConnected) createProject(2, rows);
    } catch (err) {
      if (el.isConnected) {
        el.value = "";
        const alert = $("[role=alert]");
        alert.textContent = err.message;
        alert.focus();
      }
    }
    return;
  }
  if (["testH", "testW", "testRule"].includes(el.id) && !s.test.final) {
    pause();
    if (el.id === "testRule") s.test.rule = el.selectedIndex;
    else {
      s.test.step = 0;
      if (el.id === "testH") s.test.horizon = +el.value;
      else s.test.rolling = !!el.selectedIndex;
    }
    render();
    $("#" + el.id).focus();
    return;
  }
  if (["ball-slope", "ball-start"].includes(el.id) && !s.ball.stage) {
    s.ball[el.id.slice(5)] = Number(el.value);
    render();
    $("#" + el.id).focus({ preventScroll: true });
    return;
  }
  if (el.id === "missionCount") {
    s.mission.count = Number(el.value);
    render();
    $("#missionCount").focus({ preventScroll: true });
    return;
  }
  if (el.id === "cupDepth" && !s.cup.locked) {
    s.cup.depth = Number(el.value);
    s.cup.log.push(s.cup.depth);
    render();
    $("#cupDepth").focus({ preventScroll: true });
    return;
  }
  if (el.id === "statsAlpha") {
    s.stats.alpha = Number(el.value);
    render();
    $("#statsAlpha").focus({ preventScroll: true });
    return;
  }
  if (el.id === "netRate" || el.id === "netEpoch") {
    pause();
    if (el.id === "netRate") {
      s.net.rate = Number(el.value);
      s.net.step = 0;
    } else s.net.epoch = Number(el.value);
    render();
    $("#" + el.id).focus({ preventScroll: true });
    return;
  }
  if (["risk-level", "risk-seed"].includes(el.id)) {
    s.risk[el.id.slice(5)] = Number(el.value);
    s.risk.step = 0;
    render();
    $("#" + el.id).focus({ preventScroll: true });
    return;
  }
  if (el.dataset.grid) {
    const key = el.dataset.grid,
      old = s.grid[key],
      before = compare(gridHistory(s.grid));
    const value = key === "gap" ? el.checked : Number(el.value);
    Object.assign(s.grid, {
      [key]: value,
      ticket: null,
      revealed: false,
      guess: null,
    });
    const after = compare(gridHistory(s.grid));
    feedback =
      (controls.find((c) => c[0] === key)?.[1] ?? "Missing slot") +
      " · " +
      old +
      " → " +
      value +
      ". " +
      (key === "gap"
        ? "Shared hours " + before.count + " → " + after.count
        : "Weekly MAE " +
          num(before.mae[2]) +
          " → " +
          num(after.mae[2]) +
          " MWh.");
    render();
    $("#" + el.id).focus({ preventScroll: true });
    return;
  }
  if (el.id === "fillDay" || el.id === "sixth") {
    if (el.id === "fillDay") s.time.fill = el.checked;
    else s.time.sixth = Number(el.value);
    render();
    $("#" + el.id).focus({ preventScroll: true });
    return;
  }
  if (el.id === "biasMode") {
    s.errors.low = el.checked;
    render();
    $("#biasMode").focus({ preventScroll: true });
    return;
  }
  if (["previous", "latest", "actual"].includes(el.id)) {
    s.trendLab[el.id] = Number(el.value);
    if (el.id !== "actual") s.trendLab.revealed = false;
    render();
    $("#" + el.id).focus();
    return;
  }
  if (el.id.startsWith("weight")) {
    try {
      feedback = adjust(s, Number(el.id.at(-1)), +el.value);
    } catch (e) {
      feedback = e.message;
    }
    render();
    $("#" + el.id).focus();
    return;
  }
  if (el.id === "lessons") {
    pause();
    feedback = "";
    lesson(+el.value);
    render();
    $("#lessons").focus();
  }
  if (el.id === "speed") {
    pause();
    speed = +el.value;
    render();
    $("#speed").focus();
  }
  if (el.id === "import" && el.files.length) {
    try {
      const copy = restore(await el.files[0].text());
      if (confirm("Replace local progress including all projects?")) {
        localStorage.setItem(key, JSON.stringify(copy));
        s = copy;
        storageIssue = false;
        feedback = "";
        render();
      }
    } catch {
      $("[role=alert]").textContent =
        "Cannot read this Oracle v1 through v15 file. Progress unchanged.";
    }
  }
};
function refreshChart() {
  const open = [...app.querySelectorAll("details")].map((el) => el.open);
  const drafts = [...app.querySelectorAll("input[type=number]")].map((el) => [
    el.id,
    el.value,
  ]);
  render();
  app.querySelectorAll("details").forEach((el, i) => (el.open = open[i]));
  for (const [id, value] of drafts) $("#" + id).value = value;
}
let small = innerWidth < 600;
window.onresize = () => {
  if (small !== innerWidth < 600) {
    small = !small;
    if (s.tab === 0 && !s.station) refreshChart();
    else if (s.tab === 0 && s.station === 1) updateReading(s.grid);
  }
};
render();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js");
