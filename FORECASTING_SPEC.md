# Protocol
At day t the input is exactly t−4 through t. The horizon is one day. The human and rule share this list. lock copies it, records the guess and reads the final item. Reveal alone creates the next measurement for a new scored round. Saved completed rounds are verified by replay during import. Client-side concealment is educational. Source inspection and replays can reveal the sequence. Never treat replay as unseen evaluation.

Rank by mean absolute distance over identical completed rounds, including ties. No classification or training occurs. Keep forecasts separate from measurements. Do not rank Explore or mix archived sessions. Display rounding can obscure very small differences.

Later use contiguous train, validation and protected final segments. At each origin fit all transforms, imputation and models only on available training rows. Select settings on earlier validation, freeze before final testing. Compare expanding and rolling histories at matching origins and horizons. No shuffled evaluation, future features or backfilled targets. Test prefix invariance. Label leakage demonstrations and isolate them. Report uncertainty coverage on unseen data. Patterns change, correlation cannot establish causation and complex fits can overfit noise.

## M2 protocol
The historical mean uses all five readings visible at this origin, including zeros. New tickets store the arithmetic mean before reveal alongside the human and last-value forecasts. No fitted parameters. The outcome generator is unchanged. History before the displayed five days is outside the experiment input. Rank within equal sets of competitors only. M1 tickets, even those awaiting reveal, retain their original two entrants. Report M1 and M2 groups separately. Never silently add forecasts to completed rounds.

## M3 protocol
Fix the trailing window at three in competition. For the three most recent values a, b and c in chronological order, the simple rule gives (a + b + c) / 3. The weighted rule gives (a + 2b + 3c) / 6. The chosen weights illustrate recency and were never fitted. Store both before reveal alongside all M2 forecasts. Rank only matched tickets within each experiment and competitor set. Earlier pending tickets keep their original methods even across upgrades.

Practice permits lengths 1–5 with integer votes 0–9 per observation. Reject empty, partial or oversized windows, mismatched weights and zero total votes. Zero votes removes influence without moving the time boundary. The five-day reference replay shows later readings dimmed for teaching. Each calculation excludes the stop position and all later observations.

## M4 protocol
Difference means newer value minus older value. From the common five-day prefix, subtract the penultimate reading from the last and add that signed change to the last. Store this one-step trend forecast before generating the outcome. It is an unfitted rule. Report six-way mean absolute distances only on matched M4 rounds. M1–M3 tickets retain their original forecast sets, even across a pending reveal.

For a single observation the practice lab repeats that value with an unknown change. Reject empty, nonfinite and invalid histories. Keep extrapolated values unclipped even if they exceed the permitted input range. Otherwise the forecast would no longer match the lesson. Reversal examples are unscored and independent of the scored weather generator.

## M5 evaluation
Every metric uses the same completed rows within each existing competitor group. For each day subtract forecast from actual. Bias here means the sample mean of those signed residuals. Positive means predictions ran low. Opposite signs can cancel. MAE averages absolute values, MSE averages squared values and RMSE takes the nonnegative square root of MSE. Report MSE in °C² and the other measures in °C. Only MAE sets the competition order. Live calculations retain unrounded values.

The separate four-day illustration varies a single outlier or the sign pattern of B. The relative penalty for large misses can reverse rankings between MAE and RMSE. MSE and RMSE have identical ordering. Choose a cost measure before evaluating, and avoid inferring systematic bias from a short run. Percentage errors are undefined at zero and unstable near zero. Ratios of Celsius readings also depend on an arbitrary origin.

## M6 time boundaries
Limit input to dates on or before the selected cutoff before deduplication and daily alignment. Collapse confirmed identical retransmissions only. Reject conflicts. Never replace a measured zero. Forward filling may carry a previous observation into a gap but must preserve a separate observed field. Leave a leading gap empty. There are no learned preprocessing parameters. Rebuild every prefix independently and check invariance when later values change.

The recorded four-day pandas grid spans its first and last reports. The live grid uses the known schedule through the cutoff, including a trailing missing day. The next-day practice mean uses available daily values, including estimates only when requested. An estimate is never a scoring target. Two-day summaries display observed counts and omit incomplete periods. A start label does not mean the period was available then. The Jan 3–4 summary first becomes usable after Jan 4 closes. Scored competition is unchanged.

## M7 protocol
At each week-two hour t, slice history strictly before t and copy the values 1, 24 and 168 places back. Use a single shared denominator for mean absolute errors. Losing slot 168 excludes targets 168, 169 and 192. The week-three practice trial locks predictions before reveal and stays separate from scored weather rounds.

Estimate daily growth from mean week-over-week differences divided by seven. Remove growth, then centre each hour and weekday mean around the adjusted grand mean. Restore growth to the grand mean for the trend. Residual equals reading minus all three estimates. This uses the entire completed history and never supplies forecast features. Gaps can distort the estimates.

## M8 · Ordered evaluation
Initial training covers days 1–8. For validation, start after day 8. For the final test start after day 16. Advance the origin by one day while origin plus horizon stays inside the respective eight-day block. Horizons of one, two and three days therefore provide eight, seven and six paired observations. Never pool these horizons.

At each origin both rules receive exactly the prefix through that day or its last four observations. Copy the last value and compute the arithmetic mean before reading the target. Newly observed days enter later histories. Each retrospective score belongs to its own origin. With overlapping horizons a previous miss may become known after the next forecast was issued. No scores feed predictions.

Choose settings on validation. Freeze window, horizon and chosen rule before computing final scores. Report both predeclared baselines to contextualise the frozen choice. Replays cannot restore unseen status. A static client can teach this discipline but cannot enforce secrecy against source inspection or restoration of an earlier backup.

## M9 · Frozen models
Fit once on games 1–4. A pre-match warm-up count is available before each prediction. Grouping later inputs for inference is equivalent to independent predictions because the estimators stay fixed and there is no batch preprocessing. No test label enters training or parameter selection. Compare three goal estimates on games 5–7 by mean absolute error. The baseline repeats the last training score for every game.

For win classification a draw or loss is 0. Threshold the probability of class 1 at 0.5 inclusive for accuracy. For the Brier score take the mean squared distance between the unrounded win probability and the binary outcome. Keep unitless classification scores separate from MAE in goals. The alternate scenario changes only later outcomes. All replays are exploration. Three examples cannot certify calibration or generalisation.

## M10 · Feature selection
At cutoff t, use reports 1 through t. Build training rows for origins 3 through t−1 with labels from the following day. Each row uses only its own latest reading, trailing three-day mean and the known weekend indicator of its target. The prediction row ends at t. Every selected input has an explicit source in the audit.

Compute each range from training inputs alone. Sum absolute differences divided by their ranges, substituting 1 for a zero range. Copy the target of the closest row. Within 1e−12 retain the earliest match. Compare nested feature sets and a repeat-latest baseline at identical cutoffs 14–20. MAE measures daily use in kWh. Remaining charge equals current charge minus predicted use. The seven validation errors support exploration and selection only. No final generalisation estimate is claimed.

## M11 · Supply Chain protocol
Days 1–3 supply initial history. Train on targets 4–28. Each target uses the prior day's orders, the mean of the three preceding days and the target's preannounced promotion flag. Estimators remain fixed while lags update daily. Predictions are batched only after independently constructing each chronological row. No fitted transformations or temporal shuffling. Forest bootstrap sampling stays within training.

Compare a single tree, random forest, gradient boosting, previous day and previous week on identical one-day forecasts. Select a shared maximum depth from 1, 3 or 8 using days 29–35 only. Freeze before revealing days 36–42. Rank by MAE in orders. Never pool training, validation and test scores. Replays use seen data. As in M8, the static shell and restored backups cannot enforce secrecy against deliberate inspection.

## M12 · One-day statistical replay
At the close of each day 14–21 fit to the complete prefix. Forecast days 15–22 using last value, trailing three-day mean, simple exponential smoothing and ARIMA(1,1,0) without drift. Smoothing starts at the first observation. Weights 0.2, 0.5 and 0.8 are fixed alternatives. No fitting uses the next observation. The ARIMA forecast is already in degrees. Verify it against the latest temperature plus the fitted autoregressive coefficient times the latest change.

Rank nothing across different periods. Compute MAE in °C over shared successful days only. Skip unavailable rows for every competitor. Expose a missing score when no common days remain. Interactive weight comparisons are exploratory validation. The charts use only the displayed prefix. Switching the plot to changes leaves the forecast models unchanged.

## M13 · Neural comparison
For each target t, inputs are exactly t−3 through t−1. Fit on targets 4–24. Freeze both networks after 40 full-batch Adam updates at rate 0.03. Use seed 42 per model, CPU, one thread and deterministic algorithms. Each example starts with zero state. Divide readings by a fixed 10, apply the recurrent cell, project the final state to one estimate and multiply by 10. Minimise training mean squared error in Wh².

Evaluate targets 25–32 at one-hour horizons. Previously observed test hours may enter later input windows. No test label enters training or parameter selection. Compare unrounded MAE in Wh against the last hour and trailing mean of three. Parameter count measures storage complexity. It does not measure runtime. One sequence and one seed cannot demonstrate reliable superiority.

## M14 · Interval evaluation
Use days 1–41 for calibration. Freeze the 40 signed misses from predicting days 2–41 with the previous day and the 40 observed levels on those same days. For nominal coverage c use lower and upper quantiles (1−c)/2 and (1+c)/2. Sort ascending and interpolate at zero-based position p times (n−1). Add the residual bounds to the latest known level. Direct bounds remain fixed.

For targets 42–61 score the same revealed days for both methods. Endpoints count as inside. Report empirical coverage and mean upper-minus-lower width in points. Prior test levels become available after reveal. They never enter calibration. Replays and settings changes are exploration. No finite-sample coverage guarantee.

Separately simulate 200 five-step paths from the latest visible observation. Sample calibration residuals with replacement and add each to the preceding simulated level. Report empirical endpoint quantiles. Independent increments can be misleading for differenced noise or changing behaviour. Keep these exploratory paths out of one-step scores.

## M15 comparison
Reserve the last 20 days in two chronological blocks of ten. Start each block with only preceding history. At horizon h (1–3 days), predict the hth day ahead, then advance one day. Each method scores 11 − h identical targets per block. Newly observed days enter later histories. Last reading or expanding mean sets the baseline. Compare two distinct rules on validation, then freeze one for final scoring. Lower mean absolute error is better in the target unit. A revision can lose. Report that result.
