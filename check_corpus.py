# check_corpus.py  -- PRE-EXAM HELPER (not part of the agent; run before ingest.py)
#
#   python check_corpus.py
#
# 1. Prefix check   : every file in docs/ must start with REF_ A2_ A3_ A4_ A5_ A6_ MT_ FB_ EX_
# 2. Readability    : files the agent cannot read (images, .doc, .env, scans with 0 chunks)
# 3. Secret scan    : passwords, connection strings, hashes, keys, personal data
# Exit code 1 if anything needs fixing, so you can't forget it.
import re
import sys
from pathlib import Path

DOCS = Path("docs")
LAYERS = {
    "REF_": "Required (instruction sheets: Activity 2-6 + Midterm)",
    "A2_": "Application Database Blueprint",
    "A3_": "README, DB docs, roles docs, troubleshooting, .env.example, schema/seed SQL, PDF progress",
    "A4_": "Activity 4 plans/scripts/reports (name with group no., e.g. A4_G05_roles.sql)",
    "A5_": "Activity 5 plans/scripts/reports",
    "A6_": "Activity 6 plans/scripts/reports",
    "MT_": "Midterm: Flaw Register rows, design sheets, investigation report, designer review",
    "FB_": "Feedback on own project: Activity 3 Testing Log + Flaw Register rows (CSV)",
    "EX_": "Execution evidence as text (psql, tests, VACUUM/EXPLAIN, pg_dump/pg_restore, checksums)",
}
READABLE = {".pdf", ".md", ".txt", ".docx", ".sql", ".csv", ".xlsx", ".xls"}
UNREADABLE_HINT = {
    ".png": "image: invisible to the agent. Paste the output into an EX_*.txt",
    ".jpg": "image: invisible to the agent. Paste the output into an EX_*.txt",
    ".jpeg": "image: invisible to the agent. Paste the output into an EX_*.txt",
    ".doc": "old Word format: save as .docx",
    ".log": "not indexed: copy to .txt",
    ".sh": "not indexed: copy to .txt or .sql",
    ".env": "SECRETS FILE: remove it. Only .env.example (placeholders) belongs here",
    ".dump": "binary backup: not readable. Put the pg_restore/pg_dump LOG in an EX_*.txt",
    ".sqlite": "binary: remove",
}

PLACEHOLDER = re.compile(
    r"(your_|<.+>|\{.+\}|\$\{|xxx+|\*{3,}|changeme|change_me|example|placeholder|password_here|"
    r"redacted|removed|secret_here|\.\.\.|^[<\[{$])",
    re.I,
)
SECRET_PATTERNS = [
    ("password assignment", re.compile(r"(?i)(?<![a-z])(pass(word|wd)?|pwd|secret|token|api[_-]?key)[a-z_]*\s*[:=]\s*['\"]?([^\s'\"]{3,})")),
    ("SQL password literal", re.compile(r"(?i)\bPASSWORD\s+'([^']+)'")),
    ("PGPASSWORD", re.compile(r"(?i)PGPASSWORD\s*=\s*(\S+)")),
    ("connection string with credentials", re.compile(r"(?i)\b[a-z][a-z0-9+.-]*://[^\s:/@]+:([^\s@/]+)@")),
    ("password hash", re.compile(r"(\$2[aby]\$\d{2}\$[./A-Za-z0-9]{20,}|\$argon2\w*\$\S+|SCRAM-SHA-256\$\S+|\bmd5[0-9a-f]{32}\b)")),
    ("API key", re.compile(r"\b(sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|gh[pousr]_[A-Za-z0-9]{30,}|AIza[0-9A-Za-z_-]{35})\b")),
    ("private key", re.compile(r"-----BEGIN [A-Z ]*PRIVATE KEY-----")),
]
PERSONAL_PATTERNS = [
    ("email address (personal data?)", re.compile(r"\b[\w.+-]+@(?!example\.(com|org)|test\.|localhost)[\w-]+\.[\w.]+\b")),
    ("phone number (personal data?)", re.compile(r"(?<!\d)(\+?63|0)9\d{2}[ -]?\d{3}[ -]?\d{4}(?!\d)")),
]


def mask(v: str) -> str:
    return v[:2] + "*" * max(len(v) - 2, 3)


def scan_text(name: str, text: str, problems: list, warnings: list):
    for lineno, line in enumerate(text.splitlines(), 1):
        for label, pat in SECRET_PATTERNS:
            for m in pat.finditer(line):
                val = m.group(m.lastindex) if m.lastindex else m.group(0)
                if label in ("password assignment", "SQL password literal", "PGPASSWORD",
                             "connection string with credentials") and PLACEHOLDER.search(val):
                    continue
                problems.append(f"{name}:{lineno}  {label}: {mask(val)}")
        for label, pat in PERSONAL_PATTERNS:
            if pat.search(line):
                warnings.append(f"{name}:{lineno}  {label}")


def main() -> int:
    if not DOCS.exists():
        print("docs/ not found. Run this from the project folder.")
        return 1
    # imported late: importing ingest opens chroma_db but never calls Ollama
    from ingest import chunk, read_file, TEXT, TABULAR
    from tabular import read_tabular

    files = sorted(p for p in DOCS.rglob("*") if p.is_file() and p.name != ".gitkeep")
    problems, warnings, seen = [], [], {k: 0 for k in LAYERS}
    print(f"{'file':55} {'chunks':>6}  layer")
    print("-" * 80)
    for p in files:
        ext = p.suffix.lower()
        prefix = next((k for k in LAYERS if p.name.upper().startswith(k)), None)
        if ext == ".env" or p.name.lower() == ".env":
            problems.append(f"{p.name}: SECRETS FILE. Remove it (only .env.example belongs in docs/)")
            continue
        if prefix is None:
            problems.append(f"{p.name}: no layer prefix (REF_ A2_ A3_ A4_ A5_ A6_ MT_ FB_ EX_). Rename or remove")
        else:
            seen[prefix] += 1
        if ext in UNREADABLE_HINT:
            problems.append(f"{p.name}: {UNREADABLE_HINT[ext]}")
            continue
        if ext not in READABLE:
            problems.append(f"{p.name}: extension {ext or '(none)'} is not indexed")
            continue
        if prefix in ("A4_", "A5_", "A6_") and not re.match(r"(?i)^A[456]_G\d{2}_", p.name):
            warnings.append(f"{p.name}: name it with the group number, e.g. {prefix}G05_name{ext}")
        if p.name.lower() == "a3_.env.example" or p.name.lower().endswith(".env.example"):
            pass
        try:
            if ext in TABULAR:
                batches = read_tabular(p)
                n = sum(len(c) for _, c in batches)
                text = p.read_text(encoding="utf-8", errors="ignore") if ext == ".csv" else "\n".join(
                    c for _, cs in batches for c in cs
                )
            else:
                text = read_file(p)
                n = len(chunk(text))
        except Exception as e:  # noqa: BLE001
            problems.append(f"{p.name}: cannot be read ({e})")
            continue
        print(f"{p.name[:54]:55} {n:>6}  {prefix or '??'}")
        if n == 0:
            problems.append(f"{p.name}: 0 chunks (no text layer? scanned PDF needs OCR)")
        scan_text(p.name, text, problems, warnings)

    print("\nLayers present:")
    for k, desc in LAYERS.items():
        print(f"  {'OK ' if seen[k] else 'MISSING'}  {k:5} {desc}  ({seen[k]} file(s))")
        if not seen[k]:
            warnings.append(f"no {k}* files yet")

    if warnings:
        print("\nWARNINGS (check, may be fine):")
        for w in warnings:
            print("  -", w)
    if problems:
        print("\nFIX BEFORE INGESTING:")
        for x in problems:
            print("  x", x)
        return 1
    print("\nNo blocking problems. Next: delete chroma_db, then python ingest.py")
    return 0


if __name__ == "__main__":
    sys.exit(main())
