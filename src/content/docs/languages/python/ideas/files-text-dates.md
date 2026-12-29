---
title: Files, text and dates
description: Paths, encodings, JSON, CSV, formatting and time zones with the standard library.
sidebar:
  order: 10
---

## Paths

`pathlib` joins paths correctly on every system. Start from the file, not from the folder the program happened to be started in.

```python
from pathlib import Path

base = Path("/app/reports")
path = base / "2026" / "sales.csv"
print(path.name, path.stem, path.suffix, path.parent.name)  # → sales.csv sales .csv 2026
print(path.with_suffix(".json").name)  # → sales.json
```

In a real file, use `Path(__file__).resolve().parent` for the folder it's in. `path.read_text()`, `path.write_text()`, `path.exists()` and `folder.glob("*.csv")` cover most of the rest.

**Always pass `encoding="utf-8"`.** Before Python 3.15 the default depends on the computer, so the same script can fail on Windows with Arabic text.

## JSON and CSV

```python
import csv
import io
import json

print(json.dumps({"name": "سارة", "active": True}, ensure_ascii=False))  # → {"name": "سارة", "active": true}
print(json.loads('{"n": null}'))  # → {'n': None}

rows = list(csv.DictReader(io.StringIO('name,note\nSara,"likes tea, not coffee"\n')))
print(rows[0]["note"])  # → likes tea, not coffee
```

Don't split CSV lines on commas yourself. The quoted comma above is why. When you open a CSV file, pass `newline=""`.

JSON knows nothing about dates or `Decimal`. `json.dumps(data, default=str)` turns them into text.

## Text

```python
name, price, share = "Mug", 1234.5, 0.256
print(f"{name:<6}|{price:>10,.2f}|{share:.0%}")  # → Mug   |  1,234.50|26%
print(f"{price=}")  # → price=1234.5
print(" a, b ,c ".split(","))  # → [' a', ' b ', 'c ']
print([part.strip() for part in " a, b ,c ".split(",")])  # → ['a', 'b', 'c']
print("report.pdf".removesuffix(".pdf"))  # → report
```

`strip(".pdf")` isn't the same as `removesuffix`: it removes any of those **letters** from both ends.

Strings are joined with `", ".join(parts)`. Adding to a string in a long loop makes a new copy each time.

## Regular expressions

```python
import re

line = "2026-12-29 ERROR payment failed"
match = re.match(r"(?P<date>[\d-]+) (?P<level>\w+) (?P<text>.+)", line)
print(match["level"], match["text"])  # → ERROR payment failed
print(re.sub(r"\s+", " ", "too   many    spaces"))  # → too many spaces
```

The `r` keeps backslashes as they are. `match` looks only at the start, `search` looks anywhere, `fullmatch` needs the whole string.

## Dates

A `datetime` without a time zone is called naive. It can't be compared with one that has a zone, and it means something different on every computer. Make them with a zone from the start:

```python
from datetime import UTC, datetime, timedelta
from zoneinfo import ZoneInfo

moment = datetime(2026, 12, 29, 23, 30, tzinfo=UTC)
print(moment.isoformat())  # → 2026-12-29T23:30:00+00:00

cairo = moment.astimezone(ZoneInfo("Africa/Cairo"))
print(cairo.date(), f"{cairo:%A %d %B, %H:%M}")  # → 2026-12-30 Wednesday 30 December, 01:30

print((moment + timedelta(days=3)).date())  # → 2027-01-01
print(datetime.fromisoformat("2026-01-05T09:00:00Z").hour)  # → 9
```

Store UTC, show local time. `datetime.now(UTC)` is right, and `datetime.utcnow()` is outdated because the result is naive.

## Running other programs

```python
import subprocess

result = subprocess.run(["echo", "a file; rm -rf"], capture_output=True, text=True, check=True)
print(result.stdout.strip())  # → a file; rm -rf
```

Pass a **list**, and each item stays one argument whatever is in it. With `shell=True` and a name typed by someone else, that `;` would start a second command. `check=True` raises an error if the program failed.

## In one line

Use `pathlib`, UTF-8 and dates with a time zone, and let the standard library read CSV and JSON.
