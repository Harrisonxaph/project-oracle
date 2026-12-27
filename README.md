# Project Oracle
Interactive AI Forecasting and Prediction Laboratory · AI Engineering Academy · Build 06 · Catalogue 12

Predict tomorrow at a fictional weather station. Compare your forecast with the latest reading, five-day mean, two three-day averages and a trend rule. Step through the Python that selects the last item and try writing it yourself.

![Forecast lab](evidence/desktop.jpg)
[Phone](evidence/phone.jpg) · [Python studio](evidence/studio.jpg)

## Start
Serve this folder with `python -m http.server 8050 --bind 127.0.0.1` and visit http://127.0.0.1:8050/. Any static HTTPS host including Vercel can serve the root as-is without a build. On a phone visit the hosted root once online, allow the service worker to install and reload before going offline. No account or Python installation needed for learners. File URLs and plain HTTP LAN addresses lack reliable offline support.

## First three minutes
1. Read the five dots left to right. Tap Day 5. Try 22°C, lock and reveal. Compare the distances from the observation.
2. Open Python studio. Step through variables. Choose lesson 3 and watch the rightmost dot as the forecast is assigned.
3. Try lesson 4, check the broken position, repair it and check again. Save a backup under Progress. Return for lessons 5 and 6 from memory.

Explore changes a separate set of readings. Reset archives completed competition rounds. Scores are practice only. This static app runs browser arithmetic and replays recorded CPython examples. Assignment checks are limited structural feedback. See TESTING.md for verification and ROADMAP.md for boundaries.

## M2 · Average laboratory
Choose **Average laboratory** in the forecast panel or lesson 7 in Python studio. Share the five temperatures equally, then try three smaller numbers. Step through the recorded sum, count and division. In lesson 9 move the actual and predicted values independently. Try to make the error change sign without changing its distance. Finish by repairing a division and writing a robot speed forecast.

[Manual exercise](evidence/average.jpg) · [Calculation trace](evidence/mean.jpg) · [Live error](evidence/error.jpg)

## M3 · Moving windows
Open **Moving windows** beneath the weather chart or choose lesson 12 in Python studio. The next seven lessons are independently selectable.

1. Step through the three-day slice. Predict the result before the division.
2. Change the window from three to two days. Compare simple and weighted results, then give one day zero votes. Practice controls leave competition settings unchanged.
3. In **Roll through time**, stop at step 8. Identify which day dropped out and explain why the fifth observation is dimmed.
4. Watch the weighted calculation, repair a missing colon, rebuild the loop, then transfer it to fictional football scores. Use **Indent line** on touch keyboards.

[Phone lab](evidence/windows.jpg) · [Tablet loop](evidence/rolling.jpg) · [Competition](evidence/competition.jpg)

## M4 · Trend laboratory
Open **Trend laboratory** below the weather chart or choose lesson 19 in Python studio. Lessons 19–25 cover daily changes, extrapolation, conditions, function calls and a rover charge exercise.

1. Step through the rise from 18 to 20. Try the hand calculation for a fall from 9 to 6.
2. Open **Test a reversal**. Reveal the example, then change tomorrow’s observation from 17 to 23. Which forecast wins now? Try the one-day case.
3. In lesson 22 pause at step four. Explain why 22 has been returned but nothing has printed. Step twice more and compare. Repair the subtraction in lesson 23 and rebuild the function from memory.

[Phone experiment](evidence/reversal.jpg) · [Tablet function replay](evidence/function.jpg) · [Six-way competition](evidence/trend.jpg)

## M5 · Prediction errors
Open **Prediction errors** in Forecast lab or lesson 26 in Python studio. Lessons 26–33 start with a pencil-and-paper example and finish with an energy-demand exercise.

1. Can a forecast miss twice and have zero bias? Calculate the four scores, then step through the ordinary Python examples.
2. In lesson 29 compare a 6°C outlier with four 2°C misses. Move the slider to 4 and 8. Switch B to consistently low forecasts and see which scores change.
3. In lesson 30 step through real recorded NumPy operations. Then repair a misplaced absolute value and write two short calculations from memory.

After revealing competition outcomes, open **Compare error metrics** under the leaderboard. The ranking still uses MAE. No library download is required for learners.

[Phone experiment](evidence/errors.jpg) · [NumPy trace](evidence/numpy.jpg) · [Competition metrics](evidence/scorecard.jpg)

## M6 · Time laboratory
Open **Time laboratory** from Forecast lab or choose lesson 34 in Python studio. Lessons 34–42 follow one short sensor log from date parsing to a forecast.

1. Step through the two dates. Count elapsed days and missing reports separately.
2. Build the table, identify the retransmission, then set the date index and sort. Expand variables to compare the original, regular daily and forward-filled tables.
3. Group days in pairs. In lesson 39 keep the cutoff at Jan 4, change the Jan 6 reading and check the forecast. Move the cutoff to Jan 6 and compare again.
4. Repair the daily frequency, reconstruct the fill operation and transfer resampling to hourly solar power readings.

[Phone calendar](evidence/calendar.jpg) · [DataFrame inspector](evidence/daily.jpg) · [Desktop lab](evidence/time.jpg)

Python and pandas are only needed by developers regenerating recorded examples. See TESTING.md for versions.

## M7 · Seasons
Open Python studio at lesson 43. Step through two days of six-hour blocks. Before line 3, count four places back to predict Wednesday at midnight. Then switch to hourly readings and explain why last Monday is 168 positions back.

In Forecast lab choose Energy Grid. Lock a Monday guess, then reveal it. Turn growth and noise down to zero one at a time. Look for a perfect weekly repeat and check whether yesterday works as well. Remove Monday’s first reading and explain why a rule must abstain. Return to lessons 47–50 for missing history, repair, independent practice and stadium transfer.

[Phone grid](evidence/energy.jpg) · [Python replay](evidence/season.jpg) · [Forecast reveal](evidence/grid.jpg)

## M8 · Forecast testing
Start at Python studio lesson 51. A depot receives 4, 6 and 8 orders. Hide day three and forecast from day two. When would the answer first be available?

Open Prediction Laboratory in Forecast lab. Step through validation, then fast-forward. Switch from expanding history to four days and repeat at the same horizon. Compare completed runs, choose a rule and freeze the settings for the final test. Export the experiment JSON to inspect every origin and miss calculation. Progress export is separate and includes lesson drafts.

[Phone backtest](evidence/backtest.jpg) · [Final comparison](evidence/final-test.jpg)

## M9 · Machine learning
Begin at Python studio lesson 58. Four warm-up shots hit the target. What would half a goal per hit predict? In Football Analyst, adjust the slope and intercept to pass through the four training points. Show the recorded fit. Compare the three goal forecasts and separate win chances before revealing later matches.

Try a reversal. Why does the unchanged baseline now beat the fitted line? Return to lessons 60–64 to trace training, inspect probabilities, repair a method call and apply prediction to a robot. All teams and scores are fictional.

[Phone line editor](evidence/football.jpg) · [Win probabilities](evidence/classifier.jpg) · [Baseline win](evidence/reversal9.jpg)

## M10 · Feature engineering
Start at Python studio lesson 65. Stop after three readings and identify tomorrow’s target. Build a row containing lag one, a moving mean and the next day’s weekend flag.

Open Mission Control. At the end of day 14 compare lag alone with all three inputs. Expand the nearest match, predict how much of the 89 kWh charge will remain, then reveal day 15. Change future reports and check which quantities stay fixed. Move to a new day and try the three final coding tasks in lessons 70–72.

[Phone timeline](evidence/mission.jpg) · [Changed telemetry](evidence/mission-audit.jpg)

## M11 · Model competition
Start at Python studio lesson 73. Predict which branch a scheduled sale takes. Average three tree predictions, apply half a correction and watch scikit-learn fit a small tree.

Open Supply Chain. Compare depth 1 with depth 8 on the same seven validation days. Check training error too. Select a depth, freeze it and inspect the first day of the final week. Compare the rankings and export the run JSON. Why might repeating yesterday adapt faster than a frozen model? Lessons 78–80 offer repair, independent coding and cooling-system transfer.

[Phone comparison](evidence/supply.jpg) · [Tree replay](evidence/tree.jpg) · [Final week](evidence/supply-test.jpg)

## M12 · Statistical forecasting
Start at Python studio lesson 81. Move halfway from 10°C towards 14°C, turn levels into changes and pair neighbours. In lesson 84 trace a real Statsmodels ARIMA fit and check why its forecast is already in degrees.

In Temperature Patterns, compare the lag plots for temperatures and changes. Try a higher smoothing weight, reveal tomorrow and inspect the next forecast. Compare all four methods over the same eight days. Try constant readings to see why some calculations are unavailable. Lessons 86–88 cover repair, independent implementation and altitude transfer.

[Phone station](evidence/stat-lab.jpg) · [ARIMA replay](evidence/arima.jpg) · [Differenced series](evidence/stat-diff.jpg)

## M13 · Neural forecasting
Begin at Python studio lesson 89. Turn three hourly rover readings into one training example. Inspect how two examples form a tensor, calculate a weighted sum and watch PyTorch adjust one weight. Trace a simple memory before comparing recurrent models.

Open Rover Energy. Step once at learning rate 0.1. Try 0.01 and cancel or reset the ten-step exercise. Move the recorded training slider and inspect the first held-out forecast. Does the small change in average error justify the extra parameters? Lessons 95–97 cover window repair, independent loss calculation and sensor transfer.

[Phone lab](evidence/rover.jpg) · [Gradient replay](evidence/gradient.jpg) · [Held-out comparison](evidence/rover-test.jpg)

## M14 · Uncertainty
Start at Python studio lesson 98. Calculate the median, spread and a signed miss. Build a prediction interval from quartiles and check whether an outcome on its edge counts.

Open Market Simulator. Keep seed 42 and the 80% target. Reveal one day, then all 20. Compare coverage with mean width. Add upward drift and repeat. Which method misses more often? Inspect a five-day Monte Carlo path and explain why it might be misleading. Lessons 104–106 offer repair, independent implementation and weather transfer. The fictional index is disconnected from trading and uses no real prices.

[Phone simulator](evidence/market.jpg) · [Quartiles](evidence/interval.jpg) · [Drift experiment](evidence/drift.jpg)

## Independent Project · M15
Open Forecast lab → Independent Project. Try Harbour orders first. Describe what you want to predict and how many days ahead. Compare a three-day average with the same weekday last week. Which does better on a busy day? Check the individual misses before choosing a rule. Freeze the choice, explain the final errors and download your report.

Lessons 107–108 support the project. Python drafts stay local for review. The live charts score built-in JavaScript rules. Use synthetic data for practice and keep personal reports and backups private. See [CSV requirements](DATASET_SPEC.md) and [release evidence](RELEASE_REVIEW.md).

## Live application
[Open Oracle on GitHub Pages](https://harrisonxaph.github.io/project-oracle/) · [Release audit](RELEASE_REVIEW.md#post-merge-audit--github-pages)
