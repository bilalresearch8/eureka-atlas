# Eureka Atlas v24 — strict Supercapacitive Swing Adsorption search

Release date: 2026-12-20

## Why this release exists

The Supercapacitive Swing Adsorption (SSA) research theme could previously admit unrelated papers because custom themes without a dedicated gate were scored from overlapping generic words such as *adsorption*, *carbon*, *electrode*, or *supercapacitor*. Crossref and OpenAlex keyword search are intentionally broad, so relevance must be enforced again after retrieval.

## Production fix

- Added a built-in **Supercapacitive Swing Adsorption** theme with deliberately narrow search phrases.
- Added a strict SSA relevance gate that runs **before** relevance scoring.
- The gate accepts explicit wording such as **“supercapacitive swing adsorption”** or a close textual construction containing *supercapacitive*, *swing*, and *adsorption* together.
- It rejects generic supercapacitor papers, pressure-swing adsorption, temperature-swing adsorption, generic activated-carbon adsorption, and unrelated electrochemical carbon-capture papers.
- The protection also detects previously saved/custom SSA themes by their theme name or keywords, so existing browser profiles receive the fix without requiring the user to recreate the topic.
- Existing exact-journal and exact-publication-date verification remain unchanged.

## Regression protection

Added `tests/supercapacitive_swing_adsorption.test.cjs` and wired it into the pull-request verification workflow. The regression test includes known-positive SSA wording and several intentionally unrelated negative examples.

## Cache

Bumped the service-worker shell cache to `eureka-atlas-v24-20261220-ssa-shell` so returning users receive the corrected search logic instead of a stale cached `index.html`.
