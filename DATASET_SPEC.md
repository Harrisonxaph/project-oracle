# Weather v1
One fictional reading per consecutive day, oldest first, °C. Begin with 12, 14, 16, 18, 20. The next measurement is the final reading plus 1. For subsequent zero-based round n multiply n + 42 by 2654435761 modulo 2^32, take the unsigned high 16 bits modulo 7 and subtract 3 for the change. Clamp to [−100,100]. This fixed-seed exercise is reproducible and has no physical weather interpretation. Slide by one on the next round.

Explore accepts five finite numbers including zero and negatives within those bounds. Reject blank, missing, out-of-range or short inputs. Applying edits replaces the unscored trial only. Its change is always −2 before clamping, independent of the scored generator. No CSV or remote data in M1.

## M4 examples
The practice thermometer offers whole values from 0 to 30°C. Its default sequence of 18, 20 and 17 illustrates a reversal. The third value is used only for comparison. The forecast function receives just the selected history. With one day it receives only today. The fictional rover exercise uses evenly spaced charge measurements in arbitrary units.

## M5 illustrative records
Two 20°C observations and forecasts of 18 and 22 yield errors +2 and −2. The hand exercise instead uses 10°C and forecasts 7 and 13. The live comparison holds four observations at 20°C. A predicts 20 on the first three days and 20 minus the selected miss (0–12) on the last. B alternates 18 and 22, or stays at 18. These are constructed examples of error patterns, excluded from scored experiments and model fitting.

## M6 daily station fixture
Fictional January 2025 calendar dates represent one daily report each. The four packets for the first recording arrive in day order 4, 1, 2, 4 with temperatures 8, 0, 4, 8°C. Day 4 is an exact confirmed retransmission. Distinct dates with equal values must remain separate. Day 3 has no report. The live lab adds day 5 at 10°C and day 6 at 14°C, editable to 0 or 30°C. Report date is the availability date in this simplified fixture. A real feed with delayed reporting would need separate arrival timestamps.

Use ISO calendar dates with no local timezone conversions. Compare a daily grid and disjoint two-day intervals anchored on January 1. This small fixture has no daylight-saving transitions, partial-day measurements or multiple stations.

## Energy Grid
Index 0 starts Monday at midnight. Each of 336 consecutive slots represents one hour of energy in MWh. Fixed intervals omit clock changes. The hidden target is slot 336. Start at 100, add growth times completed days, then scaled zero-mean hour and weekday profiles. Integer mixing of slot and seed yields a reproducible noise term from −3 to 3 before scaling. Seed 42 is the default. Optional outage replaces slot 168 with null without shifting timestamps.

## Depot orders
Twenty-four fictional daily counts use seed 17. For zero-based position i, start at 10, add one per completed three days, then add the remainder of (17 + 11i + i²) divided by seven. Subtract five from day 19 onward. This deliberate shift challenges validation choices. No gaps, timestamps, learned preprocessing or outside inputs.

## Northport
Fictional chronological games. For each of six pre-match shots record whether it was on target, then count hits. Training hit counts 0, 2, 4, 6 pair with goals 0, 1, 2, 3 and win labels 0, 0, 1, 1. Later games have hits 2, 4, 6 and opposition scores 1, 1, 2. Northport scores 1, 2, 3 in the continuation or 3, 3, 3 in the reversal. Both examples are deliberately constructed. No live data or random seed is needed.

## Mission Control
A fixed synthetic 21-day series in telemetry.js begins Monday. Each daily total in kWh arrives at the closing UTC midnight. There is no recharge. Initial energy is 180 kWh. The prepublished calendar determines weekend status for the following day. The demonstration adds 5 kWh to all reports strictly after the selected cutoff. Moving to another day restores the source series. Validation always uses the original archive.

## Supply Chain
Generate 42 days starting Monday with Python Random seed 42. Add inclusive integer noise from −3 to 3 to 12 orders, plus 8 for published Friday and Saturday sales. Starting on day 36 add 9 to the level. This change is absent from model inputs. The fixed simulation illustrates a structural break without requiring external data.

## Temperature Patterns
A fixed synthetic 22-day Celsius record in statistical.py includes drift, reversals and unchanged days. Each observation arrives at day end. A separate constant example uses eight 12°C readings to demonstrate undefined autocorrelation and a pre-fit guard. It contributes no scores.

## Rover Energy
Thirty-two fictional hourly watt-hour totals in neural.py follow an approximate four-hour operating cycle. Samples arrive in order at hour end. Training uses 21 overlapping windows of length three. Eight later windows test the frozen models. The separate one-weight example uses input 2 and target 4 and contributes no rover metrics.

## Market Simulator
A fictional index starts from a level of 100 plus a fresh integer noise draw between −6 and +6 each day. Xorshift32 seeds 42, 17 and 91 give 61 reproducible readings. The drift scenario adds one point on days 42–43, two on days 44–45 and so on. The first 41 observations and all noise draws remain paired. Monte Carlo sampling uses a separate deterministic stream. No external feed, assets, recommendations or trading connection.

## M15 daily series
Harbour orders and Ridge temperature each provide 56 synthetic daily readings. For local files use an unquoted date,value header and 42–365 consecutive ascending YYYY-MM-DD rows up to 32 KiB. Magnitudes may reach one million. Zero is observed. Only training values after the first may be blank. Carry the latest value forward or use the mean of up to three prior prepared readings. Both can hide variation. Record which you used.
