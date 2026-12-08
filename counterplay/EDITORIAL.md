# Compact interactive page · 2026-12-08

## Layout and type

The user requested Pixel Code Policy's layout and typography. The reference was inspected in the browser: Inter at 400/500/600/700, 18px body with 1.6 line-height, 30px section headings at 1.25 line-height and -0.02em letter spacing, 1120px wide media and 780px prose. This site uses those dimensions, the same Inter files (SIL Open Font License included), a #f9f9f9 background, numbered sections, restrained pill tabs and selected-card styling. The former separate explanatory blocks and repeated long narratives are replaced by a short robot-led opening and selective panels.

## Six models in each game

All twelve games and nineteen selected tasks expose six fixed model positions. Sixty playable previews were produced, each with six seconds at original speed and three seconds holding the last frame. Missing recordings are explicitly marked. Excerpts are independent and do not synchronize source time or decisions. `comparison-clips.js` and `assets/comparisons/provenance.json` record source files, hashes, clocks and cuts.

For audited records the original source recording SHA256 is checked against the paper's expanded/curated manifest and `comparison-evidence.js`, and the preview ends at the audited timestamp. Other records use the end of an existing selected excerpt, with the source excerpt SHA256 retained.

Metrics sit directly below each model. TEKKEN 0.5× uses endpoint opponent health depleted: GPT ≥50% is a lower bound from the audited target crossing; Claude 46% is 100−54% remaining; Gemini 0% is 100−100%; Qwen 5% is 100−95%; DeepSeek 0% is the audited PERFECT loss. GLM's numeric damage remains unavailable. The GLM clip endpoint is not a timeout. `comparison-metrics.json` and `metric-data.js` record these sources. No reaction-latency value has been invented.

Other bars explicitly represent the existing full-record completion field rather than video-time progress. The conflicting Isaac Gemini/Qwen and Tainted Grail Qwen T3 values remain withheld. Isaac also displays observed, violated or unverified task predicates. Unknown predicates are not counted as failures or successes.

Each game has a robot counterpart attached. Some counterparts are paper task designs; where a design is repurposed to explain another test, it is labelled illustrative or proposed rather than an evaluated robot rollout.

## Original main table in HTML

`profile-data.js` and `capability-profile-data.json` copy the paper's `figures/main_results/capability_profile_615.json` exactly. All thirty rows, six models, category/subcategory labels and one-decimal displayed values are preserved. The original raster table remains one click away. Row maxima and best-versus-second margins follow displayed values; the pastel blocks and seven-step colors follow the source figure convention. Table scores are composite scores, not success percentages. Valid counts are available on focus/hover; memory coverage differences remain disclosed.

Pointer or keyboard focus highlights the row and column, shows the exact displayed score and n, and updates a six-model row comparison beneath the table. A sub-capability toggle compacts the same table; a separate tab retains the original paper radar. This is a presentation change, not a data recalculation or change to the paper.

## Four selectable diagnostic cards

Timing, memory, physics and feedback form a reference-style vertical card list with a single expanded panel. Selection updates the intervention, measured plot, concise result, relevant clip or memory protocol, and adjacent robot design together. Keyboard arrow/Home/End selection is supported. The three complementary studies use the same selective display, each with a robot counterpart.

D2 remains raw matched seven-game means from the 2026-11-27 author table (71.4–100% for GPT). The cue/log/final-action recording is pending. Hollow Knight illustrates a physical change separately from the three-game D1 sweep. The fixed-speed TEKKEN contrast does not itself measure the slowdown intervention. Cumulative retries do not isolate feedback learning; prepared code gains depend on task distribution and preparation; visual human overlap does not establish task utility. Robot rankings and intervention gains require independent validation.

## Verification

Source-data equality, sixty preview files/durations, metric arithmetic, all nineteen task selections, six model positions, group play and pause, four-card selection, robot correspondence, original-table values, row highlight, tooltip, sub-capability collapse, radar switching, mobile overflow and published asset loading are verified. Detailed results are saved outside the web root in `output/counterplay-pixel-layout-verification.json`.
