# Verification
Use Python 3.12 and Node 24 from the project root. No CI or deployment is needed.

1. Run `python record.py` then `git diff --exit-code traces.js`. Five trusted CPython programs must reproduce every line, namespace, type and printed output. The generator also asserts final outputs 21.5, 12, 20, 16.0 and 3.
2. Run `node test.mjs`. Checks five-value ordering, bad inputs, baseline isolation, reproducible reveals across 100 rounds, scoring, import integrity and structural review.
3. For development only install Playwright for Python (tested 1.62.0) with Chromium and WebKit and their platform dependencies. Run `python browser_test.py` on Linux. It launches temporary loopback HTTP servers, prefers system Chromium, saves screenshots under /tmp, closes each server and reloads through the service worker.

## M1 run
Passed Python reference generation, Node checks and Chromium and WebKit browser flows. Both checked 375, 390, 430, 768, 820, 1024, 1440 and 844×390 layouts for page overflow on lab, result, studio and progress. Tested reduced-motion mode, keyboard Enter on a labelled chart point, submit and reveal separation across reloads, archived reset, negative edit, variables, stepping, playback controls, repair feedback, independent and transfer assignments, export, storage clearing, import and offline resume. Inspected desktop lab, phone lab and results, and tablet studio renders. Evidence folder contains selected screenshots.

## Manual follow-up
Run VoiceOver with Safari on real iPhone and iPad, large text, split view and both orientations. Check focus across rerenders, chart button order, announcements, decimal keyboard and storage eviction. Confirm motion settings visually. Exercise quota errors and long histories before expanding scope. Browser viewport emulation and keyboard smoke checks do not certify accessibility, physical performance or iOS behaviour.

## M2 run
Passed Python reference regeneration, Node model and review checks, and Chromium and WebKit at the same widths. Node covers empty inputs, signed values, precision, mean tampering and v1 migration with a completed and a pending round. Browser checks include the locked mean, sharing bars, manual feedback, five-step replay, float display, slider keyboard adjustment, repair, transfer, backup import and offline draft resume. Inspected phone and tablet screenshots. No physical devices or assistive technology sessions.
