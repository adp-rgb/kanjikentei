# V3.1.0 QA and owner acceptance — 27 December 2026 JST

## Automated results
- 49 Python tests passed (including 7 new integrity, source, coverage and responsive contract tests).
- 189 Node tests passed (including 11 new pure catalog tests and 4 new actual inline-script DOM-fixture tests; prior 174 tests retained).
- 85/99 accepted files byte-identical; 14 files intentionally extended (README, index, manual validation workflow, local validation and test harness/version expectations). 20/22 existing inline script bodies byte-identical; only loader refresh and router extended. All accepted general, division, supplementary and topic payloads protected.
- New 48 questions: 24 Science and 24 Geography; six per division per subject. All have explanations, source IDs and concept references, editorial difficulty, unique IDs, valid choices; no new exact duplicates or possible-similar flags under implemented heuristic.
- Catalog: 500 entries, 310 with registered source metadata, 190 without recorded reference. 10 exact normalized-prompt duplicate groups and 102 candidate similar pairs (all existing). No structural field issues. Duplicate audit is advisory and not semantic proof; accepted entries unchanged. Source registrations are not licensed-use or factual certification.
- Mobile/desktop responsive structural and DOM fixture tests passed; the browser automation attempts were blocked by missing /usr/lib/chromium/chromium. Browser script included for 1280, 768, 390 and 320 CSS pixel viewports. Actual rendered browser and physical-device tests NOT passed here.
- Zero additional expenditure, no paid service/API, no GitHub commit, workflow dispatch, production modification or deployment. Commercialization held.

## Offline validation
From extracted bee-main:
```sh
bash run_pipeline.sh
node --test tests/test_mastery.cjs tests/test_integration.cjs tests/test_competition.cjs tests/test_revision.cjs tests/test_reports.cjs tests/test_planner.cjs tests/test_assessment.cjs tests/test_topics_safe.cjs tests/test_preparation.cjs tests/test_journey.cjs tests/test_bank_catalog.cjs
```

With already installed and usable Chromium and Playwright:
```sh
CHROMIUM_PATH=/path/to/chromium node tests/test_bank_browser.cjs
CHROMIUM_PATH=/path/to/chromium node tests/test_journey_browser.cjs
```
Prior browser suites are also preserved. Use a clean test browser profile. Local HTTP server: python3 -m http.server 8000 (open http://localhost:8000/). No GitHub run required.

## Owner acceptance checks (all pending)
1. Extract ZIP, open local app, confirm header V3.1.0 and all 16 navigation routes.
2. Open Question bank and confirm 500 entries, 48 new expansion entries and 452 accepted entries. Check 12 per page and next/previous.
3. Explore new division drills: Science/Geography × Elementary/Middle School/Junior Varsity/Varsity each yields six new questions. Test difficulty filters and Unrated for baseline.
4. Search by ID v310-g-02 (exactly one), use topic/text and combined filters; clear filters and verify zero-result state.
5. Reveal answer, explanation and source link. Confirm current official Geography Set 1 URL in new catalog and historical references clearly labeled.
6. Start filtered practice, answer once per question, next/finish and close. Verify scope/subject exact and no accepted progress/analytics change.
7. Examine coverage priorities and coverage CSV; try quality filter Exact duplicates, inspect advisory similarity and verify no new flagged item.
8. Check accepted Learning journey, qualifying, buzzer, arena, mock, reports, planner and revision remain functional and retain previously saved data. No new division drills enter accepted mock/arena counts.
9. Check source register, labels (independent practice, editorial difficulty), no subscription or official affiliation claim; no missing new question references.
10. Actual rendered desktop and mobile acceptance: Chrome/Safari, sidebar/drawer open and close, 320–390px width no horizontal overflow, query/filter/select/reveal/practice reachable, reload retains accepted progress. This rendered gate remains pending until run by owner or in a usable browser.

Stop before V3.2.0. Do not deploy before owner approval.
