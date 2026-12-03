# Consolidated project homepage · 2026-12-03

The page follows one reading order: the main six-model results, four diagnostic experiments, then complementary studies. The title and opening statement state the paper's question and result directly. The original paper radar and a visible six-model comparison share one results board. Nineteen tasks switch in that same board; model observations stay attached to their media. The selected case's failure sequence and robot counterpart sit immediately below it. The earlier independent capability navigator, folded raw library and separate simulation controls are removed from the reading flow.

Reference pages reviewed for their information organization:
- https://jianghanxiao.github.io/pixel-code-policy/
- https://changxuanfan.github.io/RoboTeam/

## Sources and limits

The main radar and full profile are refreshed from the current local paper's `figures/01_teaser_counterplay.pdf` and `figures/main_results/fig3_capability_profile.pdf`. The 0–100 scale is a score scale; it is not presented as an empirically measured human baseline. Summary values use `figures/main_results/capability_profile_615.json`. Model coverage varies.

The D2 chart is redrawn from the 2026-11-27 matched seven-game author table in `output/latex/diagnostics_fig/diag_results.py`; every condition averages the same seven games. Raw means are connected without smoothing. The exact chart inputs are also in `memory-matched-data.json`. This replaces the website's earlier smoothed D2 image; no paper source is edited by this homepage revision. Other diagnostic panels retain the paper graphics and their task-specific interpretation limits.

Gameplay posters and observations use the audited manifests in `supplementary_data/expanded_case_evidence.json`. Each added poster is extracted only after the local recording matches the audited SHA256. `comparison-evidence.js` contains source records, times, hashes and poster paths. Unresolved full-record scores remain omitted. Videos are independent source excerpts; simultaneous playback does not align game time or decisions. The annotated continuous clips and selected still frames retain `evidence-provenance.json`.

Robot counterparts use crops of the paper's physical task designs for rapid reaction, changed physics, constrained planning and memory. Other counterparts are explicitly illustrative vector task designs. These are not evaluated agent rollouts or measured game-to-robot transfer.

A valid memory cue→interference→final-action recording is still pending. The D2 panel presents aggregate data and the task design, without fabricating a forgotten fact. Retry success is not equated with isolated feedback learning. Code-policy results are scoped to the tested task distributions and preparation protocol.

## Verification

All nineteen task choices render six model positions with correct available/missing videos; switching also updates the matching case. Group play/pause, video enlargement and Escape close were checked in the browser. The main board, diagnostic grid and supplementary grid were inspected at desktop and mobile widths. No horizontal overflow or console errors observed. Added comparison posters match audited source hashes. JavaScript syntax, local asset paths and final publication are checked separately.
