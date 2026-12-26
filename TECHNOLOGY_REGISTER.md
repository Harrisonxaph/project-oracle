# Technology register
- CPython 3.12 standard library executes trusted lines in record.py. exec updates named values, StringIO captures print, json.dumps serialises frames. Replay is exact for fixed cases only. Learner code remains text.
- ES modules support live calculations. Array.at(-1) takes an ordered array and returns its last element like Python negative indexing. Math.abs maps a signed difference to magnitude. SVG plots numbers as positions, Canvas draws scenery only. Browser storage and service workers need no accounts.
- Node 24 runs assert checks. Playwright for Python drives Chromium and WebKit. Neither ships to learners. Native controls and modules avoid React, Vite and transpilation for this small static scope.
- Future candidates only. Compare ordinary Python with statistics, NumPy, datetime, Pandas, Matplotlib, Plotly, scikit-learn, Statsmodels and PyTorch as relevant. XGBoost, Optuna and MLflow remain optional. Before adoption document purpose, input shapes, operation, underlying maths, outputs, plain equivalent, costs and alternatives. Never attribute a browser calculation to a library.

## M2 operations
CPython sum adds the numeric list, len counts entries, / produces the quotient and abs gives distance from zero. The fixed examples record intermediate values including the float returned by division. JavaScript reduce and length perform the live mean, with a nonempty finite input check. Floating-point means are approximate. No numerical library is necessary at this scale.

## M3
CPython slicing copies the selected list segment. The for statement assigns each stop in order. sys.settrace records execution of a fixed script for replay. It adds development overhead but no runtime download. In the live lab JavaScript slice and reduce select values and compute weighted products. Direct Python arithmetic remains visible in lesson 15. Use explicit arithmetic for three terms and loops for repeated operations.

## M4
CPython records subtraction, a Boolean comparison, an if/else branch and a two-argument function. sys.settrace exposes the call and return for trusted examples. JavaScript computes the same last-change rule for live inputs. The SVG diagram is an unscored illustration. There is no model fitting or new runtime dependency.

## M5
Python abs maps signed numbers to distances. ** 2 squares a value and math.sqrt returns the nonnegative square root. NumPy 2.3.5 is a development dependency for trace generation. np.array turns the aligned numeric lists into one-dimensional ndarrays. Subtraction, np.abs and powers operate element by element. np.mean collapses the array to an arithmetic mean and np.sqrt takes the root. These examples produce float64 summary values. Scalar Python sums and loops are easier to inspect for small samples. Array operations avoid explicit iteration but cannot validate temporal alignment and can broadcast incompatible intended shapes. No NumPy code executes in the browser.

## M6
Python datetime.date.fromisoformat converts an ISO string into a date. Subtracting dates yields a timedelta. Its days attribute gives elapsed days for these date-only inputs.

Pandas 2.2.3 is used during trace generation. DataFrame converts equal-length columns into a labelled table. to_datetime parses the date column. drop_duplicates removes identical rows. set_index and sort_index label and order the reports. asfreq("D") exposes missing dates. ffill carries the previous value. resample("2D").mean() averages within bins and count() counts nonmissing entries. Grouping by hand is clearer for two pairs. Pandas handles larger calendars, but requires deliberate decisions about frequency, availability, conflicts and missing values.

The live browser uses a JavaScript Map keyed by validated ISO dates, a six-date schedule and ordinary arithmetic. No pandas code executes on the learner’s device.

M7 uses plain Python lists, len and a conditional in four recorded examples. Live JavaScript uses array indexing for fixed intervals and SVG for paired week profiles. Use a date index for irregular reports. No model fitting or new runtime dependency is involved.

M8 uses Python list slices, sum, len and abs in trusted recordings. The browser uses JavaScript array slices and reductions for live scoring, CSS bars for the ordered timeline and local JSON downloads. No trained estimator, external service or additional runtime dependency.

## scikit-learn 1.8.0
Development-only CPython recordings. LinearRegression.fit takes a two-dimensional feature table and a matching target vector. It learns a slope and intercept by minimising squared residuals. predict returns an array of numerical estimates. For one feature, ordinary multiplication and addition reproduce inference. A straight line is easy to inspect but can extrapolate impossible counts.

LogisticRegression.fit uses binary labels, a logistic transformation and regularised log loss. predict_proba returns an array with one column per class in classes_ order. A threshold gives a decision. Probability quality requires separate evaluation. Prefer a simple baseline if added complexity fails on later events. Learner devices download the recorded data without Python packages.

M10 uses recorded ordinary Python lists, sum, len, abs, comparison and remainder. Browser JavaScript performs one-nearest-neighbour lookup directly on a tiny archive. Inputs are ordered numeric feature rows. The output is one earlier target in kWh. Scaling avoids favouring large-unit features, but noisy or irrelevant features can change the match. Compare with simple repetition.

## M11 tree estimators
Scikit-learn DecisionTreeRegressor.fit learns squared-error splits and leaf means from numeric rows and order counts. RandomForestRegressor averages 12 trees trained on bootstrap samples. GradientBoostingRegressor adds 12 stages at rate 0.1 to correct residuals under squared loss. Each predict call returns one numerical estimate per row. Tree depth controls complexity. All can struggle when the level shifts beyond their training examples. Compare with simple daily and weekly repeats. Python runs only during recording.

## Statsmodels 0.14.6
SimpleExpSmoothing.fit updates a level using a fixed fraction of each new gap. An ordinary Python assignment reproduces each update. ARIMA.fit estimates the dependence between consecutive changes by likelihood. With order (1,1,0) and no drift, forecast(1) restores the predicted change to a level. Both accept ordered numerical observations and return fitted objects with forecast methods. Forecast arrays contain levels. Compare with simple repeats because a short pattern can change. Patsy is a recording dependency. Neither library runs on learner devices.

## PyTorch 2.8.0 CPU
torch.tensor converts numeric lists to tensors. unsqueeze adds a singleton dimension. backward computes derivatives through recorded operations. SGD.step subtracts a scaled gradient in the introductory example. Live JavaScript reproduces that scalar update. The separate RNN and LSTM accept batch-first tensors of shape [21, 3, 1] during training. Each returns a state sequence and final memory. Linear projects the last three hidden values to one output. Adam uses moving gradient statistics. LSTM adds learned gates and cell state. Check simple baselines first because short datasets may not justify the extra weights.

M14 uses plain CPython sorted, indexing, powers and chained comparisons. Local JavaScript sorts numeric copies to interpolate quantiles, generates seeded paths and scores later observations. No probabilistic library or learned model runs. Use a dependence-aware model when independent residual draws are inappropriate.

## M15
Browser File.text() reads a selected small CSV into a string locally. The strict parser produces dated numbers and rejects unsupported formats. Use a dedicated offline CSV tool for quoted or irregular records. Browser JavaScript computes forecasts and SVG displays them. CPython supplies the recorded walkthrough. Learner drafts are inert text.
