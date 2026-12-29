---
title: Type hints
description: What hints do and don't do, the ones you need, and checking them.
sidebar:
  order: 6
---

Hints say what goes in and what comes out. **Python ignores them while running.** Your editor and a checker such as mypy or Pyright read them, and so do FastAPI and Pydantic, which use them to check real data.

```python
def total(prices: list[float], discount: float = 0) -> float:
    return sum(prices) * (1 - discount)


print(total([10, 20], 0.5))  # → 15.0
print(total("", 0))  # → 0
```

The last call is wrong and still runs. A checker would have pointed at it.

## The ones you need

| Hint | Means |
| --- | --- |
| `list[str]`, `dict[str, int]`, `set[int]` | A collection and what's in it |
| `tuple[int, str]` | Exactly two items |
| `tuple[int, ...]` | Any number of ints |
| `str \| None` | A string or nothing |
| `Literal["bar", "line"]` | One of these exact values |
| `Any` | Anything. Turns checking off |
| `object` | Anything, but you must check before using it |
| `Callable[[int], str]` | A function that takes an int and returns a string |
| `Iterable[str]` | Anything you can loop over. Good for arguments |
| `Iterator[str]` | What a generator returns |

Accept the loose type and return the exact one: take an `Iterable[str]`, give back a `list[str]`.

## None is where the bugs are

```python
def find(users: dict[int, str], user_id: int) -> str | None:
    return users.get(user_id)


name = find({1: "Sara"}, 2)
print(name.upper() if name is not None else "nobody")  # → nobody
```

Without the check, a type checker says that `None` has no `upper`. That's the error you'd otherwise meet in production.

## Dicts with a known shape

```python
from typing import NotRequired, TypedDict


class Event(TypedDict):
    type: str
    text: NotRequired[str]


event: Event = {"type": "done"}
print(event)  # → {'type': 'done'}
```

A `TypedDict` is still an ordinary dict. Use it for JSON you pass along. If you own the data, a dataclass is nicer to work with.

## Generics

When the type that goes in decides the type that comes out:

```python
from collections.abc import Sequence


def first[T](items: Sequence[T], default: T) -> T:
    return items[0] if items else default


print(first([], "none"), first([3, 4], 0))  # → none 3
```

This way of writing it needs Python 3.12. Older code uses `T = TypeVar("T")`.

## Checking

```bash
python -m pip install mypy
mypy app --strict
```

On an old codebase, begin without `--strict` and with one folder. Run it in CI, or people stop looking at it.

## In one line

Hints document the code and let tools find mistakes, but only a checker or Pydantic enforces them.
