---
title: Errors and with
description: Raising, catching only what you expect, and cleaning up whatever happens.
sidebar:
  order: 7
---

## Catch what you expect

```python
def read_port(text):
    try:
        port = int(text)
    except ValueError:
        return 8000
    else:
        return port


print(read_port("3000"), read_port("abc"))  # → 3000 8000
```

| Part | Runs |
| --- | --- |
| `try` | The line that might fail, and as little else as possible |
| `except` | When that kind of error happened |
| `else` | When nothing failed. Errors here aren't caught, which is the point |
| `finally` | Always, even after `return` |

A bare `except:` also catches Ctrl+C and typing mistakes. `except Exception` is acceptable at the outer edge of a program, and only if it logs what happened with `logger.exception(...)`.

Python's habit is to try and handle the failure, not to check first. Checking that a file exists before opening it leaves a gap in which it can disappear.

## Your own errors

Give callers something they can catch by name, and keep the original:

```python
class SettingsError(Exception):
    """The settings can't be used. The message is safe to show."""


def load(text):
    try:
        return {"port": int(text)}
    except ValueError as exc:
        raise SettingsError(f"port must be a number, not {text!r}") from exc


try:
    load("abc")
except SettingsError as exc:
    print(exc)  # → port must be a number, not 'abc'
    print(type(exc.__cause__).__name__)  # → ValueError
```

`from exc` puts both errors in the log. `from None` hides the first one, for when it would only confuse.

## Reading a traceback

Read it **from the bottom**. The last line says what went wrong. The lines above it show where, with the most recent call last. The first line from the bottom that's in **your** code is usually the place to look.

## with

Files, locks, connections and transactions must be closed even when something fails. `with` does that:

```python
import tempfile
from pathlib import Path

path = Path(tempfile.mkdtemp()) / "notes.txt"
with path.open("w", encoding="utf-8") as file:
    file.write("hello")
print(file.closed, path.read_text(encoding="utf-8"))  # → True hello
```

Make your own with a generator. What's before `yield` runs at the start, and what's in `finally` runs at the end:

```python
from contextlib import contextmanager


@contextmanager
def section(name):
    print(f"start {name}")
    try:
        yield
    finally:
        print(f"end {name}")


try:
    with section("import"):
        raise RuntimeError("bad row")
except RuntimeError as exc:
    print("failed:", exc)
# → start import
# → end import
# → failed: bad row
```

## Don't use assert for checks that matter

`assert` is for things that can't be false unless the code is wrong. Python removes every `assert` when it's started with `-O`. Check input from people with `if` and `raise`.

## In one line

Catch the narrowest error you can handle, and let `with` do the closing.
