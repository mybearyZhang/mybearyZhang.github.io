# Direct Pixel Code Policy template adaptation · 2026-12-08

The user explicitly requested replacing the prior imitation with the actual Pixel Code Policy template. The original published HTML, `assets/css/style.css`, and `assets/js/main.js` were downloaded from https://jianghanxiao.github.io/pixel-code-policy/ into `tmp/counterplay-template/source/` before adaptation.

`assets/css/style.css` is an unchanged byte-for-byte copy. It owns the title and author block, Inter typography, page and prose widths, whitespace, numbered headings, left navigation rail, inline contents, chips, media gallery, video controls, behavior cards, tab selectors, modal, footer and responsive breakpoints. The new `assets/css/counterplay.css` adds only the CounterPlay-specific six-model metrics and faithful interactive paper table, plus content-specific robot/media components. The old `pixel.css` and hand-built layout are no longer loaded.

The new page was created from the downloaded HTML. Its original hero, try card, overview, contents, section wrappers, behaviors, explorer, footer and modal hierarchy are retained and populated with CounterPlay material. The task gallery uses the original `gallery/task-card/thumb/name/len` markup. Custom portraits and the Pixel Code Policy wordmark were not copied; our author data and a CounterPlay wordmark fill the corresponding slots.

The original `createPlayer` implementation and its supporting helpers are reused in `assets/js/template.js`, along with the original navigation function. The single player content change replaces “Real world · autonomous” with “Recorded gameplay” so game videos are not misrepresented as robot rollouts. Diagnostic and extra-study selection uses the original `behaviors`, `beh-list`, `beh-item`, `ic`, `beh-main`, `beh-text`, `chapters` and `chapter` components. Robot counterparts use the template's result/detail selection pattern. Footer attribution links to the source site. `template-provenance.json` records downloaded source identity and checksums; it does not assert a repository license grant.

## Retained findings and metrics

The prior user-approved evidence remains: twelve games, nineteen tasks, six fixed model positions, sixty nine-second previews, endpoint HUD damage bars for TEKKEN 0.5×, recorded episode completion for other tasks, and withheld conflicting scores. Previews show six seconds at original speed plus a three-second hold. Independent source clocks remain explicit. No reaction-latency value has been invented. Provenance and metric arithmetic remain in `assets/comparisons/provenance.json` and `comparison-metrics.json`.

The HTML main table copies the paper's `capability_profile_615.json` exactly: thirty rows, six models, one-decimal displayed values, valid counts, row maxima and displayed-value margins. Hover/focus updates the six-model row comparison and robot counterpart. Original raster and radar figures remain available. Scores are composite scores; memory comparisons depend on coverage.

Four robot-centered cards represent timing, physics, constrained planning and memory. The D3 retry experiment is retained in the additional studies, alongside controller quality, visual evidence and environment construction. D2 uses raw matched seven-game means; its case recording and logs are still pending. Hollow Knight is an illustration distinct from the measured D1 three-game sweep. Cumulative retry success does not isolate feedback learning. Execution gains depend on task preparation and distribution. Visual overlap does not establish action utility. Robot counterparts remain task designs or proposed tests, with no measured transfer claim.

## Verification

The primary check for this revision is source-level reuse: unchanged source CSS, preserved template component hierarchy, and original player/navigation code. Browser checks also cover section navigation, gallery selection, six-model playback, enlarged original-template player, four diagnostic selections, robot views, three extra studies, table interaction, and responsive widths. Verification results are recorded outside the site in `output/counterplay-template-verification.json`.

## Follow-up: ability-first navigation and author size

The user requested capabilities as the first comparison entry point and smaller author names. Eight ability chips replace game-name entry points. A later robot-story revision replaces the duplicate capability gallery with four robot-to-game mappings in the introduction. All nineteen playable cases remain accessible through capability-specific case selectors. Hollow Knight 1.0g and Dying Light tree jumping are classified as fine control, preserving the prior case lens. The memory category shows the measured matched-game plot, robot counterpart and an explicit case-recording-pending note rather than invented six-model media. The original template stylesheet remains untouched; author names are set to 14px (13px on phones) in the data/content extension stylesheet at the user's request.

## Robot-centered story revision

The narrative follows the final story in the user-referenced chat “撰写CVPR论文量子位图文推送” (01a25089-071a-7eb1-a3a6-5356c38d0fe6), also read from `output/counterplay-wechat/CounterPlay-量子位投稿稿.md`. Only the narrative was reused: that draft contains older table values. Current 615-task paper values remain authoritative (overall GPT 51.2 / Claude 40.1; GPT causal chains 36.2). The other chat's artifacts were read, not edited.

Opening: a hypothetical missed grasp after the target speeds up, with the paper's actual robot setup photo beside the nine-second six-model game comparison. Four template gallery entries map faster swing, steeper ramp, new obstacle and covered target swaps to controlled game probes. Results precede the six-model case explorer; each expanded robot-question card immediately includes game evidence and a corresponding robot measurement. Robot counterparts are visible without switching modes. Extra studies explicitly explain how controller quality, retries, visual selection and verified world rules inform the next robot test. The ending returns to the missed grasp and measurable observation → decision → action → feedback.

Four photographs were copied from the referenced article's `images/01-swing.jpg`, `03-ramp.jpg`, `05-obstacles.jpg`, `06-occlusion.jpg` into `assets/robots/`. They depict task apparatus, not successful transfer trials. No robot execution video or missing memory recording was fabricated. Original template CSS, player and navigation are unchanged. Smaller authors and capability tabs remain.

## Native radar and on-demand table recordings

The paper radar is now inline SVG generated from `profileData`, sharing the main table's current 615-task scores and valid counts. All eight axes follow the paper's clockwise order; both capability groups and the linear Human = 100 reference remain explicit. Six model toggles, all-model reset, axis focus and point focus expose exact values and coverage. The original PDF remains linked.

Each of the 180 score cells now opens a normally hidden video tooltip on hover, focus or tap. Autoplay is muted; leaving the cell/preview, Escape, scrolling, changing views or clicking outside pauses and dismisses it. Only the visible preview loads a recording. No video occupies the resting table. The clip is explicitly labeled a representative task; it is not the aggregate score.

`table-media-data.js` joins all sixty existing clips to `task_scores_615.csv` by the model-record ID. Selection requires the same model and capability; sub-capability rows additionally require the exact sub-capability. This differs from the earlier qualitative case explorer's illustrative grouping. No cross-model or parent-category substitutions are made. Seventy-one cells currently have verified recordings; 109 show a matching-recording-pending state. `table-media-provenance.json` records all 180 mappings and gaps, ready for additional source material. Missing delayed-memory recordings remain pending.

Browser checks: 180 cells / 71 video mappings / 109 pending; autoplay of a matched GPT timing recording; pending memory display; Escape dismissal; view-change dismissal; 48 radar points; model hide/reset; exact physics and timing readouts; no console errors; no overflow at 390px. Original template stylesheet and paper data remain unchanged.
