# Vyoma Predict: synthetic consumer concept lab

## Scope and implementation plan

This implementation turns the Predict dashboard into an Indian FMCG/D2C concept-screening workflow. The existing Workspace layout is reused: fonts, product rail, contextual navigation, cards, controls, image banner, account, search, and mobile menu. The other dashboards and authentication store remain in place.

The plan implemented was:

1. Import the supplied seed personas and define study/concept/panel/method schemas.
2. Build a four-step concept, panel, method, and review workflow, including packaging uploads.
3. Persist account-scoped studies and background-run progress.
4. Add explicit demo fixtures and an opt-in live reaction/embedding pipeline.
5. Show purchase-intent distributions, concept comparisons, segments, coded themes, response groups, raw reactions, and method provenance.
6. Import real anonymous ratings and fit a candidate mapping temperature on training concepts, then report held-out results.
7. Verify math, failure modes, access boundaries, and the full local browser workflow.

## Run locally

Use Node 22.13+ and `npm.cmd run dev`. Sign in, choose Vyoma Predict, and open **Explore a demo study**. Complete the four steps, save the study, then choose **Run demo study**. No provider key is needed for this path.

The application remains one Next.js service. There is no separate FastAPI server to configure, and no cross-service authentication proxy. The engine is TypeScript with equivalent vector operations. Python is supplied for offline calibration, not as a second web backend.

## Live configuration

### Manual pilot access and credits

Public pages: `/predict/pricing` and `/predict/demo`. The public sample is a bundled fictional fixture with no user records, authentication, or model calls. It supports the existing results UI and local PDF/CSV exports. Pricing CTAs prefill the existing contact form for the selected offer. That form opens the visitor's email application or copies an enquiry; it does not silently send or store a sales lead.

All existing and newly registered accounts receive `users.study_credits = 0` via an additive migration. Live study launches require a positive credit balance or an existing credit reservation for that same study. Demo launches are unchanged. The live route enforces this independently of the UI and returns `402 / NO_STUDY_CREDITS` when needed. Configuration and consent checks still apply even with credits.

After agreeing scope and confirming payment manually, an authorised local operator can grant credits:

```
node scripts/grant-predict-credits.cjs --email buyer@example.com --credits 5 --reference unique-invoice-reference
```

Run from the project directory against the intended database. The account must exist. Use a distinct invoice/reference for each legitimate grant; repeating the same reference and details does not grant twice. No public credit-management endpoint exists. Reload the dashboard after a grant.

One new live study reserves one credit when it starts. A failed/interrupted run can retry using that same reservation; duplicating a study requires a new credit. Attempts rejected for configuration, consent, an already running/completed study, or another active run do not consume a new credit. Reservations and grants are retained as account-linked audit records. Credit reservation uses a SQLite transaction around launch; study execution still has the local-worker limitations described below.

The 6-month Growth Pack validity, per-offer panel sizes, taxes, and delivery scheduling are agreed and administered manually. There is no automatic expiry, recurring subscription, tax calculation, payment gateway, or plan-specific feature gating. PDF and CSV exports stay available. Before fulfilling a large agreed study, the operator must configure a sufficient `PREDICT_MAX_LIVE_CALLS`: total reactions equal variants times draws, up to 900 for three 300-draw variants. The conservative default remains 150. Supported seed coverage remains NCCS A/B/C and Tier 1/Tier 2, not every Indian segment.

Copy `.env.example` to `.env.local` and configure your own server-side key. Never use a `NEXT_PUBLIC_` variable for it. Restart the development server after environment changes.

```
OPENAI_API_KEY=your-key
PREDICT_LIVE_ENABLED=true
PREDICT_REACTION_MODEL=gpt-4o-mini
PREDICT_EMBEDDING_MODEL=text-embedding-3-small
PREDICT_CONCURRENCY=6
PREDICT_MAX_LIVE_CALLS=150
```

Live mode is unavailable unless both the key and enable setting are present. The run screen requires explicit acknowledgement before sending concepts, images, and fictional persona context to OpenAI. Calls can incur charges. No fixed per-study cost or runtime is promised. `PREDICT_MAX_LIVE_CALLS` limits reaction generations, not the total HTTP request count: there is also an anchor embedding batch and one reaction embedding request per draw. The upper bound is 900 reactions (300 draws times 3 concepts); the default limit is 150.

Concurrency is bounded from 1 to 12. Provider 429/5xx responses have bounded retries; individual requests time out. A failed live run is marked failed and never replaced by demo data. Only one active study per account is allowed. No real paid provider calls were executed during implementation; tests mock that boundary.

## Research and mapping decisions

Research reference: [Maier et al., arXiv:2510.08338v1](https://arxiv.org/html/2510.08338v1), and the [PyMC Labs overview](https://www.pymc-labs.com/blog-posts/AI-based-Customer-Research).

The paper's SSR mapping is minimum-shift cosine similarity followed by normalization, with optional power temperature. Its reported default uses epsilon zero and temperature one, and its main experiments average six anchor sets. This implementation uses the one five-statement anchor set supplied in the brief, with an editable recorded version. It is not a full reproduction of the paper's experiments.

The brief's temperature-softmax mapping is implemented separately as **Softmax variant**, with a starting value of 0.07. That value is not described as calibrated. The original minimum-shift mapping defaults to one. Flat similarities yield a uniform distribution instead of NaN. Negative cosine values and extreme temperatures are handled in log space.

Weighted purchase intent is the mean of the aggregated five-bin probability distribution. Top-two-box is probability mass at ratings four and five. KS similarity compares discrete cumulative distributions directly; it does not round expected scores into fake observations. Pearson across concepts is unavailable for fewer than three concepts or constant means. Raw Pearson is not the paper's test-retest correlation attainment.

Live qualitative response groups use deterministic cosine k-means over reaction embeddings, labelled from their coded themes. Quotes come directly from recorded reactions. Demo groups use fixture probability vectors and are explicitly identified as such. Group names and coded themes require review.

## Persona coverage and evidence boundaries

`backend/data/indian_personas.json` contains all 20 user-supplied fictional seed profiles. Actual coverage is Tier 1 and Tier 2, NCCS-label groups A/B/C. There are no Tier-3 or D/E seeds, despite the attachment's broader introductory claim. Unsupported filters are disabled; a no-match panel is rejected server-side. NCCS labels are supplied labels, not classifications derived from an asset/education survey.

Panels cycle through the eligible seed pool. Up to 300 response draws per concept do not imply 300 unique people or statistically independent consumers. Results show both draws and distinct seed IDs. The configured channel and chosen reaction language are passed to the live prompt. Cross-language anchors and regional validity still require benchmarking.

Demo mode generates deterministic illustrative similarities and fixture text. It does not use an LLM, generate real embeddings, analyse image content, or establish a meaningful concept ranking. Live synthetic outputs are also not real respondent observations, population estimates, or validated demand forecasts. The US study's reported performance is not a claim about this implementation or Indian buyers.

## Human benchmarking and calibration

The results page accepts JSON or a simple CSV:

```csv
concept_id,rating
concept-a,4
concept-a,3
concept-b,2
```

Use actual ratings of those exact concepts in the same purchase context. The downloaded JSON template has empty arrays deliberately, not fabricated human observations. Browser-imported ratings are analysed in memory and are not uploaded or retained server-side. Export a calibration report if needed.

Select training concepts and leave at least one other concept held out. Candidate temperatures are selected on training mean KS only. The held-out report is separate, and the original study result is not overwritten. A tiny split does not validate an entire market or category.

The supplied calibration script had syntactically missing `human_ratings` arrays and compared rounded expected ratings rather than full distributions. The corrected standalone version uses real input files, stable mappings, proper ordinal CDF comparison, explicit split, and undefined-correlation handling:

```
python backend/predict/calibrate_ssr.py --study predict-study.json --human human-ratings.json --train concept-a
```

It requires only the Python standard library. Replace concept IDs with those in the actual export. There is no automatic panel recruitment, Prolific/Cint/Toluna integration, billing, or paid human validation purchase.

## Storage, access, and operational limits

Studies and packaging bytes are in `.data/predict.sqlite`, excluded from Git and public assets. The existing account/session remains in `.data/workspace.sqlite`. Every read, mutation, and image request checks the signed-in owner; writes also require a matching Origin. Payload size, concept count, ranges, supported image types, pixel limits, and panel matches are checked on the server. Packaging is re-encoded to WebP with metadata stripped and served with private no-store headers.

Completed studies are duplicated for edits to preserve recorded outputs. Draft/failed studies can be edited. A running study cannot be edited or deleted. Deleting a study deletes an associated image only when no other saved study references it. Unattached images older than 24 hours are pruned when that account next uploads an image. Database journals/backups require their own retention policy. Profile and ordinary tool attachments keep their existing behaviour.

Background execution uses the installed Next.js `after` hook. It works in this local long-running server; it is not a durable distributed job queue. The worker has a local deadline, the route duration is configured, and stale running records become retryable failures. For production, use a durable queue/worker, encrypted managed storage, deployment-specific limits, operational rate limiting, and verified provider/retention agreements. No production deployment has been performed.

Legacy Predict forecast briefs remain untouched in the original `work` table. They are not silently converted into synthetic consumer studies.

## Executive PDF teardown

On a completed study, select a concept and click **Export Teardown PDF**. The browser downloads a single landscape A4 report named `{ProductName}_VyomaPredict_Teardown.pdf`. It includes the selected packaging, INR price, purchase-intent metrics, tier split, vector probability bars, recorded synthetic reaction excerpts, and a price-pack experiment hypothesis.

`POST /api/generate-teardown-summary` accepts the saved study and concept IDs. It verifies account ownership and reads authoritative results rather than accepting client-supplied metrics. Summaries are cached per study result, concept, model, and template version in the private Predict database; deleting the study removes its summary cache. Concurrent requests share a pending cache entry.

Demo reports use a labelled deterministic summary without provider calls. Live reports make a structured summary request using `PREDICT_SUMMARY_MODEL` (default `gpt-4o-mini`) and the existing server-side provider configuration. Only recorded reaction IDs may be selected as quotes; their text and metadata are resolved from the saved study. Invalid provider output fails explicitly and can be retried. Provider transient-error retries use the existing bounded retry policy. These reports do not claim human validation, calibrated personas, or guaranteed turnaround/conversion.

PDF rendering uses a lazy-loaded `@react-pdf/renderer` in the browser. Locally bundled static Noto fonts include the rupee glyph and supported Indic scripts; their OFL license is in `public/fonts/teardown`. Packaging remains WebP in storage and is converted to PNG in browser memory for the PDF image decoder. Charts and text remain vector content.

## Verification

```
node tests/predict.test.cjs
npm.cmd run build
```

Tests isolate storage in a temporary directory. They cover mappings, normalization, degenerate vectors, discrete KS, undefined correlations, seed coverage, held-out calibration, Python parity, ownership, duplicate-run protection, demo, a mocked live provider, concurrency, clustering, and provider failures without fallback. Browser verification covers authenticated setup, image upload, saved A/B demo runs, distributions, reactions, human benchmark import, calibration, reload, and responsive results.
