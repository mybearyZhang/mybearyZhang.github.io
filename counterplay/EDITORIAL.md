# Direct Pixel Code Policy template adaptation · 2026-12-08

The user explicitly requested replacing the prior imitation with the actual Pixel Code Policy template. The original published HTML, `assets/css/style.css`, and `assets/js/main.js` were downloaded from https://jianghanxiao.github.io/pixel-code-policy/ into `tmp/counterplay-template/source/` before adaptation.

`assets/css/style.css` is an unchanged byte-for-byte copy. It owns the title and author block, Inter typography, page and prose widths, whitespace, numbered headings, left navigation rail, inline contents, chips, media gallery, video controls, behavior cards, tab selectors, modal, footer and responsive breakpoints. The new `assets/css/counterplay.css` adds only the CounterPlay-specific six-model metrics and faithful interactive paper table, plus content-specific robot/media components. The old `pixel.css` and hand-built layout are no longer loaded.

The new page was created from the downloaded HTML. Its original hero, try card, overview, contents, section wrappers, behaviors, explorer, footer and modal hierarchy are retained and populated with CounterPlay material. The task gallery uses the original `gallery/task-card/thumb/name/len` markup. Custom portraits and the Pixel Code Policy wordmark were not copied; our author data and a CounterPlay wordmark fill the corresponding slots.

The original `createPlayer` implementation and its supporting helpers are reused in `assets/js/template.js`, along with the original navigation function. The single player content change replaces “Real world · autonomous” with “Recorded gameplay” so game videos are not misrepresented as robot rollouts. Diagnostic and extra-study selection uses the original `behaviors`, `beh-list`, `beh-item`, `ic`, `beh-main`, `beh-text`, `chapters` and `chapter` components. Robot counterparts use the template's result/detail selection pattern. Footer attribution links to the source site. `template-provenance.json` records downloaded source identity and checksums; it does not assert a repository license grant.

## Retained findings and metrics

The prior user-approved evidence remains: twelve games, nineteen tasks, six fixed model positions, sixty nine-second previews, endpoint HUD damage bars for TEKKEN 0.5×, recorded episode completion for other tasks, and withheld conflicting scores. Previews show six seconds at original speed plus a three-second hold. Independent source clocks remain explicit. No reaction-latency value has been invented. Provenance and metric arithmetic remain in `assets/comparisons/provenance.json` and `comparison-metrics.json`.

The HTML main table copies the paper's `capability_profile_615.json` exactly: thirty rows, six models, one-decimal displayed values, valid counts, row maxima and displayed-value margins. Hover/focus updates the six-model row comparison and robot counterpart. Original raster and radar figures remain available. Scores are composite scores; memory comparisons depend on coverage.

Four diagnostic cards represent timing, memory, physics and feedback. D2 uses raw matched seven-game means; its case recording and logs are still pending. Hollow Knight is an illustration distinct from the measured D1 three-game sweep. Cumulative retry success does not isolate feedback learning. Execution gains depend on task preparation and distribution. Visual overlap does not establish action utility. Robot counterparts remain task designs or proposed tests, with no measured transfer claim.

## Verification

The primary check for this revision is source-level reuse: unchanged source CSS, preserved template component hierarchy, and original player/navigation code. Browser checks also cover section navigation, gallery selection, six-model playback, enlarged original-template player, four diagnostic selections, robot views, three extra studies, table interaction, and responsive widths. Verification results are recorded outside the site in `output/counterplay-template-verification.json`.

## Follow-up: ability-first navigation and author size

The user requested capabilities as the first comparison entry point and smaller author names. Eight ability chips and eight template gallery cards replace game-name entry points. All nineteen playable cases remain accessible through capability-specific case selectors. Hollow Knight 1.0g and Dying Light tree jumping are classified as fine control, preserving the prior case lens. The memory category shows the measured matched-game plot, robot counterpart and an explicit case-recording-pending note rather than invented six-model media. The original template stylesheet remains untouched; author names are set to 14px (13px on phones) in the data/content extension stylesheet at the user's request.
