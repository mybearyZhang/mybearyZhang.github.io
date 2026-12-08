# Media-led research homepage · 2026-12-08

The page follows the requested order: six-model comparisons and the paper radar, four diagnostic experiments, then three complementary studies. The opening states the main finding and illustrates it with a 12-second film made from original-speed gameplay. Two six-model comparisons are expanded by default. Nineteen selected tasks from twelve games form a media gallery; each opens all six model positions together. The original radar has its own large figure after the gallery. Each diagnostic and supplementary study has a full-width narrative with its result beside the relevant evidence.

Reference pages reviewed for information organization:
- https://jianghanxiao.github.io/pixel-code-policy/
- https://changxuanfan.github.io/RoboTeam/

## Sources and limits

The main radar and full profile use the current local paper's `figures/01_teaser_counterplay.pdf` and `figures/main_results/fig3_capability_profile.pdf`. The 0–100 scale is a score scale, not an empirically measured human baseline. Summary values use `figures/main_results/capability_profile_615.json`. Model coverage varies.

The D2 chart uses the 2026-11-27 matched seven-game author table in `output/latex/diagnostics_fig/diag_results.py`; every condition averages the same seven games. Raw means are connected without smoothing. Exact inputs are in `memory-matched-data.json`. Other diagnostics retain the paper graphics and task-specific interpretation limits.

Gameplay posters and observations use audited manifests in `supplementary_data/expanded_case_evidence.json`. Added posters were extracted after the local recording matched the audited SHA256. `comparison-evidence.js` contains source records, times, hashes and poster paths. Unresolved full-record scores remain omitted. Videos are independent source excerpts; simultaneous playback does not align game time or decisions. Annotated clips and selected stills retain `evidence-provenance.json`.

The overview uses six original recordings, with four seconds per chapter at original speed. Each excerpt ends at its audited observation timestamp. `assets/overview/sources.json` records titles, source record IDs, endpoint times and SHA256. The paired trajectories are explicitly independent. Caption text distinguishes a visible local accomplishment from full-task success.

Robot counterparts use crops of the paper's physical task designs for rapid reaction, changed physics, constrained planning and memory. Other counterparts are explicitly illustrative vector task designs. These are not evaluated agent rollouts or measured game-to-robot transfer.

A valid memory cue→interference→final-action recording is still pending. D2 presents aggregate data and a task design without fabricating a forgotten fact. Retry success is not equated with isolated feedback learning. Code-policy results are scoped to the tested task distributions and preparation protocol.

## Verification

Browser checks cover two expanded comparisons, nineteen gallery choices, six model positions per comparison, four diagnostics, group playback, enlarged video, capability filters, Escape close, overview chapter seeking and Dying Light event seeking. Desktop and 390-CSS-pixel layouts have no horizontal overflow. The overview is 12 seconds and loads playable media. No browser console errors observed. Local asset paths, JavaScript syntax, source hashes and publication are checked separately.
