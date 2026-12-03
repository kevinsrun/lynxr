# Mission 013 — evidence review, 2026-12-03

**No existing format signal has demonstrated held-out predictive effectiveness.**
This increment audits genuine observations, implements reproducible descriptive
creator contrasts, and exports permission-aware recommendation review artifacts.
It does not train a model or turn source rankings into forecasts. Research remains
separate from the native runtime, production, private backups and provider clients.

## Actual inventory

Recomputed from the existing read-only catalog and digest-verified originals:

| Source | Records / Reels | Creator handles | Outcome/clock evidence | Rights and eligibility |
|---|---:|---:|---|---|
| Bright Data pinned sample | 1,000 / 983 | 987 overall / 971 for Reels | Native post IDs; publication timestamps; no metric-observation or collection clock; one counter snapshot | Existing sample-evaluation scope only, no media or redistribution grant; descriptive use only |
| Tvorogov educational annotations | 300 / 300 | 21 | Shortcodes, no native post/creator IDs; calendar publication/coding dates; displayed, possibly rounded views/comments; one snapshot | CC BY 4.0 metadata/annotations; no video-media permission; source-selected descriptive use |
| Authorized creator exports | **0 supplied/processed** | 0 | Existing importer/ledger can admit qualifying exports, but no genuine export has been supplied | No private account, production data or credentials accessed |

Source: [Bright Data sample policy](https://brightdata.com/products/datasets/samples)
and [pinned repository](https://github.com/luminati-io/Instagram-Reels-dataset-samples/tree/06fb48c75b91d4a635f15336aee73c22c012c602).
Its public sample remains evaluation material, not an open license or commercial
recommendation corpus. No new sample, media or private data was acquired.

Licensed annotation attribution: Grigorii Tvorogov (2026), *Educational Instagram
Reels: Coded Dataset of 300 Reels from 21 Accounts, with Codebook and Technical
Report*, v1.0, [doi:10.5281/zenodo.23301344](https://doi.org/10.5281/zenodo.23301344),
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes: research
projections and exploratory statistics; no endorsement. Workbook SHA-256:
`134a35bfd11252c60fa56ff3c7b72faaceb5450d0dfbbf210b7b1bb7c55add16`.
Existing source receipts/license review are retained; media reuse is not inferred.

Handles are grouping proxies, not verified independent creator identities.
There is no independent format-instance clustering or media fingerprint, so
repeated/near-duplicate content cannot be independently excluded. Discovery,
skipped noneducational posts, private/deleted posts and retention procedures have
unknown inclusion probabilities. The two sources/metric definitions are not pooled.
There are no measured retention curves, impressions, exposure denominators or
followers-at-publication; the human retention-potential judgment is not retention.

New annotation/outcome analysis reads **237 posts / 16 train/development handles**
from the unchanged Mission 007 manifest. **63 posts / five handles remain sealed**;
only their non-outcome identity/clock metadata participates in inventory. Full
corpus exploration predates that split, so it is not a pristine confirmatory
holdout. The new real-data test guards against decoding any sealed payload.

Analyzed posts have 237 known views, zero measured zero-view posts and two below
1,000 views. Low absolute views are not relative failure. Publication dates span
2026-02-04–2026-09-30, coding dates 2026-09-02–2026-10-01, calendar ages 0–233 days.
No missing view is turned into zero. Unknown/deleted coverage remains unknown.
Source missingness/permissions, full per-field category support, imbalances and
publication cohorts travel with the reproducible private report.
Metadata-only presence counts across all source rows: Bright Data supplies views,
comments and duration on 1,000, likes on 940 and play counts on 983; the minimized
projection has no follower field. The educational source supplies views, comments,
duration and coding-snapshot followers on 300, but no likes/play counts. Those
followers are not a measured exposure denominator or audience-at-publication.

## Format representation and scientific scope

`observed-format-v1` projects source-attributed hook categories, global pace,
delivery style, overlay presence, CTA category, topic and information-density
judgment. Quality is explicitly single nonblinded coder, with unknown independent
reliability/confidence. It preserves nulls for opening promise, spoken/visual hook,
first payoff, ordered narrative beats, curiosity gap, cut rate, camera structure,
payoff, product integration, CTA positioning, audience, novelty and repetition.
Source labels never become a transcript, visual observation by Lynxr or measured
retention. All source references, original row numbers and permissions are attached.

Valid now: source-separated inventory, annotation coverage, creator-age-stratum
descriptive contrasts and inspection priorities. Not valid: population adoption,
causality, representative success rates, extraction accuracy, script performance
or future virality. Missing original footage, paired extraction outputs, brand
facts and independent labels block those claims. No real scripts were generated
or graded by a model in this mission.

## Baseline and noise checks

The design in [mission013-design.md](mission013-design.md) fixes 15 codebook
contrasts. Primary outcome is log1p displayed views; each eligible creator/age
stratum requires two posts with and two without a label. Compute median contrast
within strata, average strata per handle, then report the median across handles.
The transform accommodates actual zero, avoids division by a zero median and
reduces extreme-count dominance. It is a contemporaneous descriptive comparison,
not a pre-publication historical baseline.

At least five informative handles are needed for the exploratory uncertainty
calculation. Use 1,000 fixed-seed handle-cluster bootstrap medians and exact
creator-sign flips of the mean contrast, reported separately. BH adjustment covers
the six estimable members of the 15 prespecified contrasts; nine receive no p/q
because of inadequate within-creator breadth. These rules are engineering
analysis conditions, not Schedule B or product acceptance criteria.

| Label | Informative handles | Median log1p contrast | Bootstrap range | Reference p | BH q |
|---|---:|---:|---|---:|---:|
| Fact | 9 | 0.261 | −0.673 to 1.045 | .891 | .969 |
| Problem | 7 | −0.037 | −0.566 to .206 | .672 | .969 |
| Question | 7 | .417 | .222 to .922 | .047 | **.281** |
| Story | 7 | −.070 | −.519 to .324 | .969 | .969 |
| Surprise | 6 | .089 | −.510 to 1.010 | .656 | .969 |
| Visual | 6 | .347 | −.569 to .582 | .750 | .969 |

**None survives q < .05.** A positive exploratory bootstrap range is not proof of
an independent or practical predictive effect. The source is purposive, clusters
are few and symmetry/exchangeability assumptions are unverified. Hook categories
overlap; their effects cannot be attributed independently.

Question's contrast falls from .417 to **.022** with publication-month matching
(six informative handles), versus .304 in the creator-only sensitivity (eight).
The top-5% view clipping check leaves its primary contrast .417. Thus the result
is more sensitive to cohort/baseline choice than to this particular outlier cap.
The fixed ID-hash placebo gives .179, range −.065 to .909, reference p .051, despite
having no creative interpretation. The creator-constant control supplies zero
informative strata. Removing all format labels gives a zero contrast by
construction; it is a mechanical ablation, not a demonstrated forecasting win.
More sophisticated shrinkage is deferred: exact age/exposure, independent units
and genuinely future targets are missing. A neural model would not repair them.

A deterministic unit check initially caught a mismatch between a median sign-flip
statistic and the intended mean-contrast reference test. The statistic and output
definition were corrected before final verification; earlier output is not the
reported result. No candidate, cohort or threshold was tuned to improve a finding.

## Explicit predictive test

**NOT EVALUABLE: zero qualifying frozen predictions.** Exact observation and
collection clocks are missing on all 1,300 catalog records; source coding dates
and local download receipts cannot substitute. Pre-outcome feature availability
and independent prediction receipts are absent. Native creator identity and
age-comparable historical baselines are also unresolved. Rank correlation, hit
enrichment, precision/recall, calibration and baseline-improvement intervals are
null. Neither the reserved creator split nor retrospective sorting fixes time
leakage. PR #12's synthetic evaluation is not relabeled as real evidence.

Keep four concepts separate: selected historical outperformance is the contrast
above; cross-creator repeatability is unvalidated; publication cohort counts are
not adoption momentum; predictive effectiveness is NOT EVALUABLE.

## Recommendation and script interface

`format-recommendation-review-v1` emits exploratory hook review candidates with
sample/handle breadth, separate contrasts/uncertainty, source/license, missing
structure and explicit `generation_eligible: false`. Brand fit is null because no
authorized brief is supplied. There is no performance ranking or media export.
These artifacts must not be cast into native `synthetic_design` definitions or
treated as commercially cleared footage. Existing native authored designs and
the unconnected staging adapter remain distinct.

The existing pure `script_checks` bridge now also reports CTA repetition,
placeholder text, beat intervals/gaps and missing visual directions. Semantic hook
clarity, coherence, product truth, speaking feasibility, source/format fidelity
and filmability remain human review. Missing timing stays unscored, never a pass.
It does not import the backup-reading/paid `eval_scripts` runner or PR #10's
synthetic evidence wrapper. No evaluator is trained to prefer its own generations.

## Next authorized measurements

1. Obtain one creator's scoped, current export/annotation research permission,
   withdrawal terms and permitted native identity mapping. Use the existing offline
   importer, preserving original files, definitions, actual clocks and null attempts.
2. Start a fixed, consented panel with all eligible posts included. Record a warm-up
   of at least five posts per creator at 48h ±1h; this establishes a prospective
   age-matched baseline, not retrospectively reconstructed counts. Preserve earlier
   2h/24h captures when actually collected to support velocity.
3. Before the next post's outcome, freeze prediction ID, candidate/version,
   authorized feature/brand references, baseline forecasts, target definition and
   availability cutoff in the existing append-only ledger with an independent
   timestamp receipt. Collect 48h outcomes and all missing/deleted/refused attempts.
4. Expand to multiple independently consented creators with within-creator format
   variation; for an initial engineering pilot, aim for ten creators with five
   warm-up plus four later posts each. **That is not a powered efficacy sample.**
   Predeclare meaningful lift, hit threshold, folds, duplicate rules and cluster
   power/precision analysis before any confirmatory evaluation.
5. Use new independently annotated, blinded permitted footage/creator annotations
   for the missing hook/CTA intervals, beats, cuts, product/reveal and speech
   modalities. License metadata does not grant video processing rights. Require
   an independent subset and adjudicated codebook before extraction investment.

No collector, credentials, paid inference or production connection is enabled.

## Reproduce

From the research checkout, using the existing data directories outside Git:

```sh
python3 -m research.quant_lab.format_signals \
  --data-dir /absolute/Lynxr-Quant-Terminal-Data \
  --split /absolute/Lynxr-Structure-Validation-Data/creator-split-v1.json \
  > /absolute/private/mission013-review.json
python3 -m research.quant_lab.test_format_signals \
  --data-dir /absolute/Lynxr-Quant-Terminal-Data \
  --split /absolute/Lynxr-Structure-Validation-Data/creator-split-v1.json
python3 -m unittest research.quant_lab.test_lab research.quant_lab.test_intelligence \
  research.observation_ledger.test_ledger
```

The opt-in test verifies deterministic output, pinned originals, unchanged source
files, no network, 237/16 scope, no held-out payload decoding, null unsupported
fields, permission-blocked recommendations and NOT EVALUABLE prediction outputs.
Unit math inputs are artificial boundary tests, never the real analysis dataset.
Full per-record artifacts stay outside Git, including the existing Bright sample.

Observed verification: **4/4** new checks (including the opt-in real-record test),
**64** existing ledger/lab/intelligence tests (**63 passed, one opt-in full-corpus
test skipped**), and **32/32** repository offline test scripts. The existing runner
now includes the new math/boundary tests; it does not need research files in CI.
Targeted Ruff checks passed. Existing ledger tests emit unclosed-connection
ResourceWarnings under Python 3.14; no new report connection is left open. No
full-corpus label-bearing opt-in test was run because the reserved partition stays
sealed for new development.

Actual deterministic result digest:
`26e1c426c3ad6847da6921dd5c44799c7814cea696e72ea43a8518f771a1da73`.
The canonical payload excludes its own digest field. The report's source/file
digests are integrity/provenance checks, not independent clock or legal attestations.
