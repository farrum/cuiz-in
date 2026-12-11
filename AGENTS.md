# Architecture rules

- Admin sitemap tools share a read-only audit service that traverses the live sitemap index and compares deduplicated question IDs with the database count RPC, so categories are not limited by a hardcoded UI list; report sitemap-source coverage separately from public delivery and Google indexing.- Keyword landing pages (/gk-quiz, /gk-questions, /cricket-quiz, /bollywood-quiz) take their title, description, questions and FAQ from `src/data/landingQuestions.json`, read by both `gk-quiz-content.cjs` (pre-built HTML) and the React pages, so crawlers and visitors see the same hand-checked answers.
- `public/robots.txt` keeps one `User-agent: *` group; per-bot groups make that crawler skip the shared Disallow lines.
