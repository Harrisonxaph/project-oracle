# Oracle M15 release review

## Learning and scientific review
Start with the practice split, inspect a worked Python trace, then plan a project independently. Review the learner’s arithmetic, draft code and explanation separately. Built-in rules calculate results even if the draft contains mistakes. A human reviewer still needs to check that the draft implements the chosen method.

The Node suite passed M1–M15. M15 checks include invalid dates and missing readings, changing future values at each forecast origin, paired evaluation, restored progress and replay safeguards. Training preparation uses earlier readings only. Model choice closes before final scores appear. Small samples and repeated validation can make improvements misleading.

## Browser and accessibility review
Playwright passed in Chromium and WebKit with phone, tablet and desktop emulation, including landscape, keyboard operation, reduced motion, offline reload and progress round trips. Inspected [phone entry](evidence/project.jpg), [desktop comparison](evidence/validation15.jpg) and [tablet report](evidence/report15.jpg). Exact rows supplement charts. Small bounded datasets keep calculations local.

The touch suite passed in both engines. Chromium axe-core 4.10.3 reported zero violations under WCAG 2.0 and 2.1 A/AA tags on 108 lesson entries, ten station entries, five project stages and Progress. Automated checks and an accessibility tree assertion cover only part of assistive technology use. Physical iPhone and iPad Safari with VoiceOver remain unverified. Before device sign-off, navigate the forms by label, read the forecast rows, check focus after each transition and restore a backup offline.

## Reproducibility and privacy
All four Python generators reproduced the checked artifacts. Seven statistical and neural unit tests passed. The browser uses recorded CPython examples and local JavaScript. The release smoke test observed only local GET requests. Imported values and written answers appear in exported files. Protect these files and back up before deleting a project or clearing site storage.

The final period is hidden through the interface. Local files, earlier backups and deleted projects can expose prior results. Replay warnings depend on retained history. Disclose prior knowledge and use fresh data for a new assessment. Block release on evidence of future leakage or lost progress. No such failure appeared in tested flows. No public deployment was performed.

## Post-merge audit · GitHub Pages
**Decision — ready for a public educational pilot.** [Open Oracle](https://harrisonxaph.github.io/project-oracle/). This review supersedes the earlier deployment status. Source commit 5e38704 and Pages snapshot 9e54658 share identical runtime files. GitHub reported a successful build. All 29 served files including the root HTML and service worker matched the local bytes.

| Area | Evidence and limits |
| --- | --- |
| Correctness | M1–M15 Node checks and seven Python tests passed again. Regenerating all four Python artifact sets produced no diff. Future perturbation tests protect covered forecast origins. Local test data can still be inspected. |
| Teaching | Reviewed weather, Python stepping and model comparison renders. A learner can connect a list position to a plotted value and inspect variables. Independent drafts need human review. Test transfer with a new dataset before awarding mastery. |
| Accessibility | Repeated the Chromium axe scan described above and both browser journeys at widths 375, 390, 430, 768, 820, 844, 1024 and 1440. No automated violations in scope. Prioritize physical iOS VoiceOver, zoom, focus and download checks before accessibility sign-off. |
| Reliability | Both browsers restored backups and reopened a completed project offline. At /project-oracle/ both cached 29 entries. WebKit forced-offline emulation raised an internal reload error. With the server closed WebKit reloaded and opened a new project successfully. Live verification checked bytes, browser journeys used local servers. |
| Privacy | No external app requests in the local touch journeys. Browser storage is shared by origin across project paths. Use synthetic data on this shared Pages origin. Export before clearing storage. GitHub receives ordinary hosting requests. |
| Maintenance | The static branch excludes source documentation and test fixtures. It is a snapshot. Later main merges require a fresh Pages release. Old shell caches can consume storage. Monitor storage warnings and keep backups. |

For a new release, repeat TESTING.md, change the worker cache version if shell files changed and publish only index.html, style.css, runtime JavaScript including sw.js and an empty .nojekyll to gh-pages. Verify the served files, a fresh visit and an offline reload. If progress restoration or temporal isolation regresses, halt rollout and restore the last verified runtime with a new cache version. Preserve existing browser storage.
