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
