# M0–M1 decisions
1. Use a static browser shell and tiny recorded Python traces to prioritise offline mobile sessions. See ARCHITECTURE for the sandbox trade-off.
2. Preserve predictability for teaching with fixed synthetic data. Generate outcomes separately from the rule. Limit scored rounds to last value until later lessons explain other methods.
3. Offer restricted structural feedback on one assignment. Never claim an interpreter ran it. Avoid automatic competency claims.
4. Keep a versioned local record with import confirmation. No telemetry, deploy configuration or paid CI.

## M2
Keep the same history boundary for both rules and preserve old results as a distinct cohort. Reuse variable-length recordings for the new examples. Separate recorded error steps from sliders so a learner can change inputs without misrepresenting Python execution.

## M3
Compare five entrants at identical forecast origins. Fix competition weights to avoid tuning after seeing outcomes. Keep votes attached to days when resizing practice windows. Preserve the last valid controls on a rejected change. Use recorded execution for repeated Python lines and a restricted structural rubric for reconstruction. No interpreter is shipped to the browser.

## M4
Use the last observed change to teach extrapolation. This keeps the arithmetic reproducible by hand. Distinguish missing change from a measured zero. Compare reversal and continuation under controlled conditions. Keep the one-day fallback outside scored rounds.

## M5
Keep the established MAE ranking. Add diagnostics for the same completed forecasts. Isolate the adjustable demonstration from competition. Use NumPy during trusted trace generation only, with ordinary Python checks for each metric. This preserves static offline use and avoids shipping a heavy numerical runtime.

## M6
Use a fixed daily calendar with transparent duplicate provenance and no backfill. This makes prefix invariance directly testable. Show both measured counts and estimates. Carrying the last observation is optional because it can distort group means. Keep the date lab separate from competition and the future seasonality milestone.

M7 keeps grid practice unscored because users can regenerate a known outcome. MWh and temperature errors stay separate. Two synthetic weeks make lag arithmetic visible but cannot establish long-term reliability.

M8 uses fixed contiguous blocks to make leakage visible. Choosing a longer lead time reduces the eligible targets. Keep the final decision frozen across reloads. Export validation and test rows separately, leaving test null before release. The report includes full validation even during partial playback.

M9 uses offline records of actual scikit-learn fits. Keep the four examples fixed so learners can reproduce the line exactly and isolate a later change in behaviour. Use binary win versus no win to make probability column order and scoring inspectable.

Mission Control uses one nearest neighbour so learners can trace the forecast to a specific historical day. Restrict changes to nested feature sets for controlled comparisons. Keep a separate original-archive validation summary so the future perturbation cannot alter selection evidence.

M11 varies one shared depth limit while preserving model seeds and ensemble sizes. This controlled comparison does not individually optimise each model. A local JSON record captures settings and scores. No hosted tracker, optimiser or optional XGBoost installation is required.

M12 uses a single ARIMA order to expose its arithmetic without a parameter search. The smoothing control selects recorded fits. A constant series demonstrates a deliberate pre-fit refusal. Numerical exceptions, nonfinite results and nonconvergence are separate failure cases. Treat this small comparison as practice.

Keep large PyTorch binaries off learner devices. Use a cancellable ten-step scalar exercise for immediate feedback and fixed 40-update CPU runs for comparison. The development trainer checks a cancellation callback at each iteration and writes the artifact only after both runs. The chart slider inspects saved losses without choosing an epoch on test data.

Compare two fixed empirical constructions at a common horizon. Keep calibration separate from evaluation so drift exposes a limitation instead of being silently incorporated into the historical distribution. Use the same path draws when changing nominal coverage.

## M15
Constrain CSV input to regular daily observations so that seven positions always represent a week. Preserve the full project for reproducibility. Use a separate progress backup for restoration. Avoid arbitrary code execution and new runtime dependencies.
