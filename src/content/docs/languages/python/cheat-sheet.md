---
title: Python cheat sheet
description: Syntax, collections and tools on one page.
sidebar:
  label: Cheat sheet
---

## Start a project

```bash
python3 -m venv .venv && source .venv/bin/activate
python -m pip install -r requirements.txt
python -m pip freeze > requirements.txt
python -m package.module    # run a module inside a package
```

## Collections

| Want | Write |
| --- | --- |
| Change each | `[f(x) for x in items]` |
| Keep some | `[x for x in items if x.ok]` |
| First match or nothing | `next((x for x in items if x.id == 3), None)` |
| Any, all | `any(x > 3 for x in items)`, `all(...)` |
| Sum | `sum(x.price for x in items)` |
| Sort by two things | `sorted(items, key=lambda x: (x.age, x.name))` |
| Without duplicates, in order | `list(dict.fromkeys(items))` |
| Count | `Counter(items).most_common(3)` |
| Group | `d = defaultdict(list)`, then `d[key].append(x)` |
| Merge dicts | `a \| b` (b wins) |
| With a position | `for i, x in enumerate(items, start=1)` |
| Two lists together | `for a, b in zip(xs, ys, strict=True)` |
| Last three | `items[-3:]` |
| Reversed copy | `items[::-1]` |

## Text formats

| Write | Get |
| --- | --- |
| `f"{1234.5:,.2f}"` | `1,234.50` |
| `f"{0.256:.0%}"` | `26%` |
| `f"{7:03d}"` | `007` |
| `f"{name!r}"` | With quotes, for logs |
| `f"{x=}"` | `x=5`, for debugging |
| `f"{day:%d %B %Y}"` | `29 December 2026` |

## Patterns

```python
@dataclass(frozen=True)
class Point:
    x: float
    y: float


match command.split():
    case ["go", direction]:
        move(direction)
    case ["quit"]:
        stop()
    case _:
        print("I don't know that one")

if (row := find(id)) is not None:  # assign and test in one step
    show(row)

logger = logging.getLogger(__name__)
logger.exception("Saving %s failed", name)  # inside except: adds the traceback
```

## Quick decisions

| Question | Answer |
| --- | --- |
| dict, dataclass or Pydantic? | Loose data, your own data, data from outside |
| `[]` or `.get()`? | `[]` if it must be there, `.get()` if it may not |
| Default list argument? | `None`, then fill it in inside |
| `os.path` or `pathlib`? | `pathlib` |
| Money? | `Decimal("9.99")`, or whole cents |
| Now? | `datetime.now(UTC)` |
| Print or log? | `logging` in anything that runs without you watching |
| Several slow requests? | `asyncio` with an async library, otherwise a thread pool |

## False values

`False`, `None`, `0`, `0.0`, `""`, `[]`, `{}`, `()`, `set()`. Everything else is true, unless the class says otherwise.
