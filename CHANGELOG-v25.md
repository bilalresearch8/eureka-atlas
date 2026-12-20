# Eureka Atlas v25 — end-to-end Supercapacitive Swing Adsorption integrity

Release date: 2026-12-20

## Trigger

A user reported that the Advanced Functional Materials paper **“Lattice Bromine-Induced Pinning Effect Stabilizes Spinel Co3O4 for Durable Bromine Radical-Mediated Propylene Oxide Electrosynthesis”** was still labeled as **Supercapacitive Swing Adsorption** even though its title and abstract are about propylene-oxide electrosynthesis.

## Root cause

v24 added a strict gate during initial discovery, but later code paths could still preserve or reintroduce an invalid topic label:

1. after Semantic Scholar enrichment, the app used a fallback match object when revalidation returned no match;
2. old false-positive records already saved in IndexedDB/localStorage were not revalidated;
3. rendering trusted the stored topic label without a final evidence check.

## Fix

- SSA matching now relies on bibliographic evidence only: title, retrieved abstract, and subject metadata.
- AI-generated claims text cannot satisfy the SSA gate.
- After enrichment, records are revalidated; no fallback can force an SSA assignment.
- Current-result rendering filters any SSA record that no longer passes strict evidence validation.
- Database writes reject invalid SSA records.
- Database loading automatically identifies and deletes stale SSA false positives.
- The reported propylene-oxide paper is explicitly included as a negative regression case.
- Service-worker cache bumped so returning users receive the corrected logic.

## Expected behavior

A paper appears under **Supercapacitive Swing Adsorption** only when bibliographic evidence contains either the explicit phrase **supercapacitive swing adsorption** or a close textual construction containing **supercapacitive + swing + adsorption** together.

Generic supercapacitors, propylene electrosynthesis, pressure-swing adsorption, temperature-swing adsorption, generic activated-carbon adsorption, and unrelated electrochemical carbon-capture papers are rejected.
