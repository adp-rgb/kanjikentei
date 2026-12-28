# V3.1.0 release candidate — 27 December 2026 JST

Owner accepted V3.0.0 (10/10). V3.1.0 awaits owner acceptance.

## Scope
- One responsive Question bank route within the existing workspace, for a total of 16 navigation routes.
- Read-only searchable catalog across 360 accepted general, 80 accepted division, 12 accepted supplementary, and 48 new division-targeted entries. Exact ID lookup, combined filters, pagination, answer/source reveal.
- New expansion: 24 Science and 24 Geography independent MCQs; 6 per subject per division; 12 per editorial difficulty: Foundation (Elementary), Intermediate (Middle School), Advanced (Junior Varsity), Challenge (Varsity). These are editorial study targets rather than official calibrated difficulty. Prior content is unrated, not mislabeled.
- Extra attention to Computer Science, Mathematics, Engineering, Nations & Borders, Political/Cultural Geography and Straits & Canals alongside other science and geography skills.
- Session-only practice of up to ten matching valid distinct MCQ prompts, topic-group round-robin. No buzzer entries or malformed choices are converted into MCQ. New items intentionally do not change accepted mock pool, qualifying/buzzer banks or saved analytics. The drill session is lost on refresh and explicit close. Search/filter changes do not change the current frozen drill.
- Content coverage: counts by subject, scope and topic; top 12 smallest represented groups in filtered view, full coverage CSV included. No claim that zero groups establish official syllabus omissions or topic weight. Source registration counts describe metadata, not blanket permission.
- Quality audit: namespaced ID uniqueness, required fields, MCQ answer/index/option validity, exact normalized prompt duplicates, and possible similar pairs using 0.8 token Jaccard threshold with min 5 distinct meaningful-length words. Exact flags take precedence; no semantic equivalence or authorship verdict. Old entries are retained, and invalid choices excluded from new drill.
- No new persistent storage or network requests. Original exact data and IDs retained. No GitHub write, remote run, deployment, or paid expenditure.

## Rollback
Keep the accepted V3.0.0 archive unchanged. Restore it if necessary. Separate practice results are intentionally session-only, so no storage migration or deletion is required.
