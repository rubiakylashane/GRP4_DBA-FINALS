"""Pre-exam corpus check. Run from the project folder:  python check_corpus.py
1) Shows which required prefixes are present/missing in docs/
2) Scans docs/ for likely secrets (passwords, keys, hashes, connection strings)
3) Warns about files the indexer cannot read (images, empty/scanned PDFs, other types)
Does not modify anything."""
import re
import sys
from pathlib import Path

DOCS = Path("docs")
READABLE = {".pdf", ".md", ".txt", ".docx", ".sql", ".csv", ".xlsx", ".xls"}
PREFIXES = {
    "REF_": "Instruction sheets: Activities 2-6 + Midterm (from instructor)",
    "A2_": "Final Application Database Blueprint",
    "A3_": "README, DB docs, roles docs, troubleshooting, .env.example, schema/migration SQL, seed SQL, progress PDF",
    "A4_": "Activity 4 plans/scripts/reports for your [Gxx] project",
    "A5_": "Activity 5 plans/scripts/reports for your [Gxx] project",
    "A6_": "Activity 6 plans/scripts/reports for your [Gxx] project",
    "MT_": "Flaw Register rows, design sheets, investigation report, designer review",
    "FB_": "Activity 3 Testing Log + Flaw Register rows (CSV)",
    "EX_": "Execution evidence as .txt (psql, tests, VACUUM/EXPLAIN, pg_dump/restore, checksums)",
}
SECRET_PATTERNS = {
    "password assignment": re.compile(r"(?i)\b(password|passwd|pwd)\b\s*[:=]\s*['\"]?(?!<|your|changeme|xxx|\*+|example|placeholder)[^\s'\"]{3,}"),
    "SQL PASSWORD clause": re.compile(r"(?i)\bPASSWORD\s+'[^']+'"),
    "connection string w/ creds": re.compile(r"(?i)\b(postgres(ql)?|mysql|mongodb)://(?!(user(name)?|your[_-]?user|<)[^\s:@/]*:(pass(word)?|your[_-]?pass|<)[^\s@]*@)[^\s:@/]+:[^\s@]+@"),
    "API key / token": re.compile(r"(?i)\b(api[_-]?key|secret|token)\b\s*[:=]\s*['\"]?[A-Za-z0-9_\-]{12,}"),
    "key prefix": re.compile(r"\b(sk-[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{30,}|AKIA[0-9A-Z]{16})\b"),
    "password hash": re.compile(r"(\$2[aby]\$\d{2}\$[./A-Za-z0-9]{50,}|SCRAM-SHA-256\$\S+|md5[0-9a-f]{32}\b)"),
    "private key": re.compile(r"-----BEGIN [A-Z ]*PRIVATE KEY-----"),
}


def read_text(p: Path) -> str:
    ext = p.suffix.lower()
    try:
        if ext == ".pdf":
            from pypdf import PdfReader
            return "\n".join((pg.extract_text() or "") for pg in PdfReader(p).pages)
        if ext == ".docx":
            from docx import Document
            d = Document(p)
            return "\n".join([x.text for x in d.paragraphs] + [c.text for t in d.tables for r in t.rows for c in r.cells])
        if ext in {".xlsx", ".xls"}:
            import pandas as pd
            return "\n".join(df.to_string() for df in pd.read_excel(p, sheet_name=None, dtype=str).values())
        return p.read_text(encoding="utf-8", errors="ignore")
    except Exception as e:
        print(f"  ! cannot read {p.name}: {e}")
        return ""


def main():
    files = [p for p in DOCS.rglob("*") if p.is_file()]
    print(f"== Prefix coverage ({len(files)} files in docs/) ==")
    for pre, what in PREFIXES.items():
        n = [p.name for p in files if p.name.startswith(pre)]
        print(f"[{'OK' if n else 'MISSING'}] {pre:<5} {len(n)} file(s)  - {what}")
    unprefixed = [p.name for p in files if not any(p.name.startswith(x) for x in PREFIXES)]
    if unprefixed:
        print("\nFiles with NO valid prefix (the agent cites names, so rename them):")
        for n in unprefixed:
            print("  -", n)

    print("\n== Readability ==")
    problems = 0
    for p in files:
        if p.suffix.lower() not in READABLE:
            print(f"  ! {p.name}: type {p.suffix or 'none'} is NOT indexed (images/others are invisible; paste output into .txt)")
            problems += 1
        elif p.suffix.lower() == ".pdf" and not read_text(p).strip():
            print(f"  ! {p.name}: PDF has no text layer (will give 0 chunks)")
            problems += 1
    if not problems:
        print("  all files readable")

    print("\n== Secret scan ==")
    found = 0
    for p in files:
        if p.suffix.lower() not in READABLE:
            continue
        for i, line in enumerate(read_text(p).splitlines(), 1):
            for label, rx in SECRET_PATTERNS.items():
                if rx.search(line):
                    snippet = line.strip()[:90]
                    print(f"  ! {p.name}:{i} [{label}] {snippet}")
                    found += 1
    if p_env := [p.name for p in files if p.name.lower().startswith(".env") and p.name != ".env.example"]:
        print("  ! .env files in docs/:", p_env)
        found += len(p_env)
    print("  no likely secrets found" if not found else f"\n  {found} possible secret(s). Review each: redact or remove BEFORE ingesting.")
    print("  (Heuristic only - also eyeball seed files for personal data.)")
    sys.exit(1 if found else 0)


if __name__ == "__main__":
    main()
