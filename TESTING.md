# Verification
Use Python 3.12 and Node 24 from the project root. No CI or deployment is needed.

1. Install the recording dependencies with `python -m pip install numpy==2.3.5 pandas==2.2.3 scikit-learn==1.8.0 scipy==1.17.0 statsmodels==0.14.6 patsy==1.0.2` in a development environment. Install CPU PyTorch with `python -m pip install torch==2.8.0 --index-url https://download.pytorch.org/whl/cpu` on Linux. Run `python neural.py`, `python record.py`, `python supply.py` and `python statistical.py` then `git diff --exit-code traces.js supply-data.js stat-data.js neural-data.js`. Fifty-two trusted CPython programs must reproduce every line, namespace, type and printed output. The generator also asserts final outputs 21.5, 12, 20, 16.0 and 3 for the first five examples. M3 adds a slice, loop and weighted forecast.
2. Run `node test.mjs`. Checks five-value ordering, bad inputs, baseline isolation, reproducible reveals across 100 rounds, scoring, import integrity and structural review.
3. For development only install Playwright for Python (tested 1.62.0) with Chromium and WebKit and their platform dependencies. Run `python browser_test.py` on Linux. It launches temporary loopback HTTP servers, prefers system Chromium, saves screenshots under /tmp, closes each server and reloads through the service worker.

## M1 run
Passed Python reference generation, Node checks and Chromium and WebKit browser flows. Both checked 375, 390, 430, 768, 820, 1024, 1440 and 844×390 layouts for page overflow on lab, result, studio and progress. Tested reduced-motion mode, keyboard Enter on a labelled chart point, submit and reveal separation across reloads, archived reset, negative edit, variables, stepping, playback controls, repair feedback, independent and transfer assignments, export, storage clearing, import and offline resume. Inspected desktop lab, phone lab and results, and tablet studio renders. Evidence folder contains selected screenshots.

## Manual follow-up
Run VoiceOver with Safari on real iPhone and iPad, large text, split view and both orientations. Check focus across rerenders, chart button order, announcements, decimal keyboard and storage eviction. Confirm motion settings visually. Exercise quota errors and long histories before expanding scope. Browser viewport emulation and keyboard smoke checks do not certify accessibility, physical performance or iOS behaviour.

## M2 run
Passed Python reference regeneration, Node model and review checks, and Chromium and WebKit at the same widths. Node covers empty inputs, signed values, precision, mean tampering and v1 migration with a completed and a pending round. Browser checks include the locked mean, sharing bars, manual feedback, five-step replay, float display, slider keyboard adjustment, repair, transfer, backup import and offline draft resume. Inspected phone and tablet screenshots. No physical devices or assistive technology sessions.

## M3 run
Regenerated trusted examples with Python 3.12. Confirmed the selected windows, intermediate total 54, count 3, quotient 18.0, rolling outputs 14.0, 16.0 and 18.0 and weighted result 112 / 6. Node checks cover invalid sizes and votes, equal inputs to both rules, prefix changes outside the window, tampering, v1/v2 pending ticket migration and first-line feedback.

Chromium and WebKit passed the expanded browser suite including all existing widths, selected cells, five-day layout, zero vote rejection, change feedback, replay across reload, earlier origins, backward stepping, weighted output, repair, loop and transfer checks, JSON restore and server-offline draft recovery. Reviewed desktop competition, tablet loop and phone lab screenshots. No real-device or screen-reader run.

## M4 run
CPython assertions check the signed change forecast, skipped branch, call order, bound arguments and returned 22. Node checks cover rising, falling, flat, negative and single readings, rejected inputs, unclipped extrapolation, v3 ticket migration, tampering, function scope and targeted feedback.
Chromium and WebKit passed the expanded suite including the previous viewport matrix, correct and incorrect manual arithmetic, reversal and continuation, one-day fallback, Boolean replay, reload at return, repair, reconstruction, rover transfer, export/import and offline resume. Inspected phone, tablet and desktop renders. Physical iOS and assistive technology remain unverified.

## M5 run
CPython 3.12 and NumPy 2.3.5 regenerated all 14 programs. Matched scalar and vector summaries on opposite signs, zeros, an isolated outlier and unequal errors. Node verified unrounded MAE agreement with each competitor, cancellation, units via expected squared and root values, ties, rank reversal, rejection of empty and nonfinite errors, assessment feedback and v4 migration.

Chromium and WebKit passed the expanded suite across the existing viewport matrix. Checks included a visible expanded six-row scorecard after resize, wrong and corrected arithmetic, scalar and NumPy output, keyboard outlier adjustment, bias switching, reload, three coding prompts, JSON restoration and offline resume. Inspected phone experiment and diagnostic rows, tablet NumPy replay and desktop comparisons. Browser emulation only. Physical iOS and VoiceOver remain outstanding.

## M6 run
CPython 3.12 with pandas 2.2.3 and NumPy 2.3.5 regenerated all nineteen programs. Compared browser-model rows and grouped counts and means with pandas snapshots. Node checks cover every cutoff with filling on and off, later-value perturbations, reversed arrival order, leading gaps, observed zero, confirmed repeats, conflicts, invalid dates and cutoff, partial bins, v5 migration and structural feedback.

Chromium and WebKit passed the expanded Playwright suite across the existing widths. Tested step controls, daily table disclosure, NaN and estimate highlighting, hand grouping, future edits before and after the cutoff, reload, three writing tasks, backup restoration and offline resume. Inspected phone calendar, tablet DataFrames and desktop simulator. Physical devices and screen readers remain unverified.

## M7 run
CPython trace regeneration and Node checks passed. Chromium and WebKit passed browser_test.py with reduced motion at widths 375, 390, 430, 768, 820, 1024, 1440 and 844 landscape. Coverage includes keyboard hour selection, zoom, locked reload, reveal, control changes, missing matches, reset, residual feedback, code practice, export, import and offline resume after server shutdown. Screenshots reviewed. Browser emulation only. Physical iOS and VoiceOver remain unverified.

## M8 run
Regenerated CPython recordings and checked Node assertions including hand-calculated MAE, invalid horizons, missing inputs, v7 migration and future perturbations at every origin across both windows and all three horizons. Chromium and WebKit passed the M7 viewport matrix with reduced motion, playback controls, final lock, report download, structural practice, import and offline reload. Desktop alignment now has a regression assertion after screenshot review caught nested periods. Reviewed phone and desktop screenshots. Device emulation only, without physical iOS or VoiceOver verification.

## M9 run
Python 3.12.14 with scikit-learn 1.8.0 recorded the manual line and two real estimator fits. Node checked fitted state, hand predictions, class order, probability scoring, hidden results, unchanged forecasts under later outcome changes, v8 migration and malformed controls. Chromium and WebKit passed the eight-width reduced-motion suite including line editing, lock and reload, probability display before reveal, reversal, both model traces, three code tasks, progress import and offline resume. Reviewed phone, tablet and desktop screenshots. Physical iOS and VoiceOver remain untested. Numerical library differences can affect the final digits of a regenerated classifier trace.

## M10 run
Node checks cover each of 21 cutoff and feature combinations, truncated and perturbed futures, zero ranges, day alignment, missing inputs, structural review and v9 migration. An independent Python check using calendar dates and exact fractions confirmed validation MAEs of 15/7, 18/7, 8/7 and 5/7 kWh. Chromium and WebKit passed the eight-width reduced-motion suite including the input audit, changed reports, reload, coding tasks, progress import and offline resume. A reload failure exposed a shared button prefix with M5. Restricted that handler to numbered controls and verified that mission actions preserve the M5 value. Reviewed phone and desktop screenshots. Physical iOS and VoiceOver remain untested.

## M11 run
Regenerated all 37 programs and the nine scikit-learn benchmark fits without differences. supply.py changes future demand after days 28, 35 and 41 and checks training errors and prediction prefixes. Node checks matched origins, baseline arithmetic, overfitting, ranking, migration and the sealed report. Chromium and WebKit passed the eight-width reduced-motion suite including the new lessons, day navigation, depth log, export before and after freezing, reload, progress import and offline resume. Reviewed phone, tablet and desktop screenshots. Physical iOS and VoiceOver remain untested.

## M12 run
Run `python -m unittest test_statistical` with the recording dependencies. Four tests passed covering invalid histories, simulated numerical exceptions, nonconvergence, nonfinite output and changed future values at every cutoff. The constant demonstration is a pre-fit guard. Node verified all smoothing updates and level reconstructions, lag statistics, matched exclusions, progress migration and feedback. Chromium and WebKit passed the eight-width reduced-motion suite including plot switching, reveal, the unavailable state, saved settings, practice, import and offline resume. Reviewed phone, tablet and desktop screenshots. Physical iOS and VoiceOver remain untested.

## M13 run
Run `python -m unittest test_neural` in the CPU recording environment. Three tests passed covering every input window and target, invalid boundaries, cancellation, repeatability and perturbations at every held-out cutoff for both models. Regenerated the neural record and all 46 lesson programs without differences. Node checked shapes, step arithmetic, cost, forecast alignment, scoring, migration and structural feedback. Chromium and WebKit passed the eight-width reduced-motion suite including live cancellation, the ten-update cap, keyboard slider, reload, coding tasks, import and offline resume. Reviewed phone, tablet and desktop screenshots. Physical iOS and VoiceOver remain untested. Other CPU builds may differ in the last numerical digits.

## M14 run
Regenerated all 51 Python recordings without differences. Node checked quantile interpolation, inclusive endpoints, deterministic simulations, migration, structural review, nested intervals and prefix invariance at 20 cutoffs across 18 settings. Independently checked statistics, widths and hit counts against NumPy for all settings. Chromium and WebKit passed the eight-width reduced-motion suite including seed and target changes, drift, replay, reload, coding tasks, progress import and offline resume. Reviewed phone, tablet and desktop screenshots. Physical iOS and VoiceOver remain untested.

## M15
Run node test.mjs and python browser_test.py. With Playwright installed, run python release_test.py for touch, overflow, escaping and local request checks. Set AXE_JS to the absolute path of a local axe-core 4.10.3 axe.min.js for Chromium accessibility checks. Without this variable the axe scan is skipped. See RELEASE_REVIEW.md for scope.
