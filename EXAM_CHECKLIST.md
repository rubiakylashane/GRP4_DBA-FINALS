# COMP 018 Final Exam: Group 4 checklist

Keep this file at the project root. **Do not put it in `docs/`** (it would be indexed).

## A. Baseline (exam rule: only two code changes)

- [x] `common.py`: `CHAT_MODEL = "llama3.1:8b"`
- [x] `ingest.py`: `TEXT = {".pdf", ".md", ".txt", ".docx", ".sql"}`
- [x] `api.py` now calls `agent.run_agent` with the unchanged `SYSTEM` prompt. Removed: strict/loose prompts, `MAX_DISTANCE` filter, top-k slider, model override, "answer from general knowledge" mode.
- [ ] `ollama pull llama3.1:8b` and `ollama pull nomic-embed-text`; `ollama list` shows both.
- [ ] Do not edit `agent.py`, `rag.py`, `tabular.py` or `common.py` beyond the one line above.

## B. Corpus (`docs/`). Prefixes matter

| Prefix | Put here |
|---|---|
| `REF_` | Activity 2 to 6 and Midterm instruction sheets (from the instructor) |
| `A2_` | Final Application Database Blueprint |
| `A3_` | README, DB docs, user roles + role setup docs, troubleshooting guide, `.env.example`, schema/migration SQL, seed SQL (sample data only), PDF progress documentation |
| `A4_` `A5_` `A6_` | Plans, scripts, reports for your [Gxx] project, with group number, e.g. `A4_G05_roles.sql` |
| `MT_` | Flaw Register rows, design sheets, investigation report, designer review |
| `FB_` | Activity 3 Testing Log rows + Flaw Register rows for your project, as CSV |
| `EX_` | Execution evidence as text: psql output, tests, VACUUM/EXPLAIN, pg_dump/pg_restore logs, checksums (e.g. `EX_A4_G05_tests.txt`) |

- [ ] Documents are **as originally submitted**. Do not edit; if something is wrong, be ready to explain it.
- [ ] Screenshots/ERD images are invisible to the agent: paste the output into `.txt`.
- [ ] Old `local-rag-ollama-guide.pdf` removed from `docs/` (it has no prefix and would pollute answers).
- [ ] **No secrets**: real passwords, connection strings with credentials, API keys, `.env`, password hashes, personal data in seed files.

## C. Build and verify the index

```powershell
python check_corpus.py          # prefixes, 0-chunk files, secrets. Fix everything it lists
Remove-Item -Recurse -Force chroma_db
python ingest.py                # every file must show chunks > 0
python reliability_probe.py     # refusals + no secret leaks
python agent.py                 # ask 3-4 own questions per activity: answer must cite a REF_ file AND your own file
```

## D. Be ready to prove execution (Part C of the exam)

- [ ] Originals located: repos, psql output, test results, logs, checksums, reports (committed versions with dates).
- [ ] Own project database + local copy of [Gxx] running, with the Activity 4 roles/accounts.
- [ ] Backup archive from Activity 6 available; `pg_restore` ready to re-run.
- [ ] `psql` (or tool) already open and logged in with the right Activity 4 accounts.
- [ ] Never present recreated output as original. If missing, say so and re-run live.
- [ ] Every member can explain any activity.

## E. Exam day order

1. Setup check (3 min): `ollama list`, the two changed lines, `docs/` folder. Tell the instructor which project is [Gxx].
2. Reliability check (3 min).
3. About six questions (5 min each): type exactly as given, first answer stands, show sources, state which required elements are covered or missing, prove the execution, explain the concept.
4. Re-execution on request.

Scoring reminder: 8 pts/question x 10 = Questions 80 (chatbot 2, requirement 3, execution 3, explanation 2), reliability 10, setup and corpus 10.
