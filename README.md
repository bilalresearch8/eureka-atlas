# Eureka Atlas

**Research and patent intelligence for scientists, engineers, builders, founders, investors, and R&D leaders.**

## Launch Eureka Atlas

**Use the live software here:**  
### [Open Eureka Atlas →](https://bilalresearch8.github.io/eureka-atlas/)

No installation is required. Open the link in a modern browser, apply the recommended setup, choose your topics, journals, patents, and date range, then run the search.

**Current public release:** v25

Eureka Atlas searches exact elite journals and patent sources, verifies publication dates, ranks unseen records, extracts quantitative evidence, identifies scale-up risks, and stores every delivered result in a local no-repeat research database.

**v24 search-integrity hotfix:** the Supercapacitive Swing Adsorption theme now uses a strict phrase/concept gate before relevance scoring. Papers about generic supercapacitors, pressure/temperature swing adsorption, activated-carbon adsorption, or unrelated electrochemical carbon capture are rejected unless the retrieved title/abstract/subject evidence explicitly contains the supercapacitive + swing adsorption concept. The same protection applies to previously saved custom SSA themes.

**v25 SSA integrity fix:** SSA validity is now enforced end-to-end, not just during initial discovery. The app revalidates the topic after Semantic Scholar enrichment, suppresses invalid SSA records before rendering, rejects them before database writes, and automatically removes stale SSA false positives from the local saved-paper database. The exact Advanced Functional Materials propylene-oxide electrosynthesis false positive reported by the user is covered by regression tests.

Eureka Atlas runs as a public, browser-based scientific research workspace.

## What it does

- Searches selected journals by verified ISSN and exact-title fallback.
- Supports editable research themes and keywords.
- Searches US and worldwide patents with date-controlled links and optional Gemini rescue.
- Enforces strict journal identity so similarly named journals are not substituted.
- Extracts field-specific quantitative metrics and commercialization implications, including up to 12 source-grounded measurements during deep analysis.
- Includes an **Electrochemical Benchmark Lab** for condition-aware study comparisons and industry-readiness analysis.
- **No AI key required for the literature snapshot:** fetch DOI-verified Crossref bibliographic neighbors with clear evidence labels. If Gemini reaches HTTP 429 quota, the app gracefully falls back to metadata and preserves previously extracted target metrics where available.
- Crossref identity verification does not validate numerical measurements. Unsupported numerical state-of-the-art claims are suppressed and readiness scores stay unscored in metadata-only mode.
- **Industrial reference explorer:** a no-key, interactive numerical chart against cited 2026 U.S. DOE low-temperature PEM, liquid alkaline, or high-temperature electrolysis targets. It requires explicit user confirmation of matching engineering conditions and a figure/table citation before reporting even a provisional threshold comparison. It is not a certification.
- **Evidence Plots (v23):** no-key, source-linked visualization of electrochemical measurements. Add DOI/figure/table citations, retain normalization basis and operating conditions, switch between scientific metrics, choose a comparison anchor, inspect provenance, and import compatible quantitative evidence from saved deep analyses. Unit conversions are deterministic; bars never imply verified like-for-like tests or validated industrial state-of-the-art claims.
- **Evidence audit (v23):** deterministic, domain-specific reporting prompts and protocol mismatch explanations for every plotted study; separate evidence-identity status, DOI links, and downloadable comparison audit JSON. These are missing-in-summary checks, not claims about what a publication contains or scientific quality scores.
- **Electrochemical Scale-up Studio (v21):** no-key, first-principles engineering calculator for H₂ electrolysis, CO₂-to-CO electrolysis, and lithium membrane recovery. Reports material throughput, Faradaic efficiency losses, stack electricity (where applicable), required area, and a visual throughput comparison. Source-linked constants and exportable JSON make calculations auditable. User-entered operating measurements are not independently verified. It does not estimate missing industrial costs, fouling, purity, or system losses.
- Metadata-only peer searches now apply the selected 12/36/60/120-month publication horizon with strict online-first dates.
- Gemini API requests explicitly use `store=false` to opt out of optional provider logging under its October 26, 2026 policy. Data still goes to Google for processing and is subject to provider terms.
- Generates scale-up challenges, recommended validation experiments, and best-fit beneficiaries.
- Stores delivered papers and patents in IndexedDB so future searches skip duplicates.
- Exports readable multi-page PDF reports and CSV datasets.
- Accepts a paper PDF for full-paper Gemini analysis of text, figures, tables, methods, and evidence.
- Runs as a static browser application; no server is required for the core interface.

## Evidence Plots quick start (v23)

Open the **Evidence Plots** tab, select an electrochemical system and a quantitative metric. Enter a DOI-linked measurement with a title, figure/table/page location, cell configuration, normalization basis and experimental conditions. Compare measurements on the same numerical axis; the source details show whether the DOI identity has been checked through Crossref. Only records with the same declared system, metric, configuration, normalization basis and textual protocol are marked as candidate comparable. The new comparison audit names missing fields and mismatch reasons for each visible paper and exports the screening results. This is **not** an independent scientific review, a claim of the state of the art, or industrial certification. Select **Import from saved deep analyses** to retrieve unit-parseable evidence from local research records; these AI-extracted numbers remain marked unverified. Export JSON before clearing browser data.

## Quick start

1. For normal use, open the [live Eureka Atlas website](https://bilalresearch8.github.io/eureka-atlas/). Developers can also run `index.html` locally.
2. Press **Apply recommended setup**.
3. Review the selected topics, keywords, journals, patents, and date range.
4. Press **Find newest research now**.
5. Open **Benchmark Lab** to compare studies. With no Gemini key, results are Crossref bibliographic leads, not numeric performance benchmarks. Gemini adds deeper evidence extraction when enabled and within quota.
6. Open the **Industrial reference explorer** for a standalone, source-linked, no-key comparison against U.S. DOE water-electrolysis guideposts. Carefully confirm equivalent conditions before treating any numerical comparison as provisional.
7. Open **Scale-up Studio** to enter measured cell, reactor or membrane parameters and compute first-principles engineering throughput and area requirements without a Gemini key. Export JSON to preserve assumptions and trace the input values.

## Offline reliability

The service worker precaches only repository-owned resources that exist. Successful same-origin assets are cached for offline use; offline script/style requests never return HTML. Missing scientific APIs still require internet access. The PWA currently uses an SVG icon, which may have limited installation support on older platforms.

## GitHub Pages deployment

This repository includes `.github/workflows/static.yml`. After the files are pushed:

1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **GitHub Actions** as the source.
4. Open the **Actions** tab and wait for **Deploy static content to Pages** to finish.
5. The published URL appears in the deployment summary and in **Settings → Pages**.

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for browser, command-line, and GitHub Desktop instructions.

## API keys and privacy

- No API key is embedded in this repository.
- User-entered keys are stored only in that user's browser when **Save research settings** is selected.
- Never paste a real API key into `index.html`, README files, Git commits, issues, or screenshots.
- Search history and the research database are stored locally in the browser using IndexedDB or localStorage.
- Attached PDFs are held in browser memory and sent to Gemini only when the user requests an analysis.
- Gemini calls explicitly request `store=false`, reducing optional provider logging; this does **not** mean Google cannot process or retain content under other applicable policies.
- The site does not bypass publisher paywalls.

Read [SECURITY.md](SECURITY.md) and [PRIVACY.md](PRIVACY.md) before public deployment.

## Repository structure

```text
.
├── index.html                     Main application
├── scaleup-studio.js               Auditable first-principles electrochemical calculator
├── scaleup-studio.css              Responsive calculator visualization
├── evidence-explorer.js             Source-linked measurement plots and unit normalization
├── evidence-explorer.css            Responsive provenance-aware comparison UI
├── evidence-audit.js                Domain-specific evidence/reporting audit
├── evidence-audit.css               Comparison audit layout
├── benchmark-lab.js               Electrochemical SOTA / industrial comparison engine
├── benchmark-fallback.js          Crossref metadata fallback and evidence safety checks
├── benchmark-targets.js           DOE guidepost data and source-aware evidence comparison
├── benchmark-targets.css          Industrial visual comparison styles
├── benchmark-lab.css              Benchmark Lab interface styles
├── manifest.webmanifest           Installable web-app metadata
├── sw.js                          Offline application-shell cache
├── assets/
│   └── icons/eureka-atlas.svg      Bundled vector app/fav icon
├── .github/workflows/static.yml   GitHub Pages deployment with tests
├── .github/workflows/verify.yml   PR regression test gate
├── docs/DEPLOYMENT.md             Publishing instructions
├── SECURITY.md                    Key and vulnerability guidance
├── PRIVACY.md                     Browser-data and external-service disclosure
└── CONTRIBUTING.md                Contribution workflow
```

## Browser support

Use a current version of Chrome, Edge, Firefox, or Safari. Chromium-based browsers provide the most consistent PDF export, IndexedDB, and installable-app behavior.

## Important operating limits

Eureka Atlas depends on external scholarly and patent services. Results can be affected by source metadata quality, API quotas, indexing delay, CORS policy, temporary outages, and the user's API plan. The coverage audit distinguishes successful retrieval, a valid search with no qualifying results, and a temporarily paused fallback route.

Deep analysis must not fabricate unavailable evidence. Metrics not supported by accessible source text should remain marked as not reported or require verification from the paper or patent.

## Public contact and support information

The footer intentionally publishes the collaboration and Zelle details requested by the project owner. Remove or replace those fields before publishing if they should not be public.

## Ownership and licensing

Copyright © 2026 Muhammad Bilal. No open-source license is included in this package. Public availability of the repository does not itself grant permission to copy, modify, or redistribute the code. Add an explicit license before accepting code reuse outside the project.
