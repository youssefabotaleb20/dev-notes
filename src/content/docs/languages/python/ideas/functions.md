---
title: Functions
description: Arguments by position and by name, default values, and the one trap everybody hits.
sidebar:
  order: 4
---

## Arguments

```python
def book(patient, day, *, reason="", remind=True):
    return f"{patient} on {day}, reason: {reason or 'none'}, remind: {remind}"


print(book("Sara", "Monday", remind=False))  # → Sara on Monday, reason: none, remind: False
```

Everything after the bare `*` must be named by the caller. Use it for options: `book("Sara", "Monday", "", False)` would tell the reader nothing.

`*args` collects extra positional arguments into a tuple, and `**kwargs` collects named ones into a dict. The same signs in a call spread them out again:

```python
def show(*args, **kwargs):
    print(args, kwargs)


show(1, 2, colour="red")  # → (1, 2) {'colour': 'red'}
options = {"sep": "-"}
print("a", "b", **options)  # → a-b
```

## The default value trap

A default is created **once**, when the function is defined, and shared by every call.

```python
def add_wrong(item, basket=[]):
    basket.append(item)
    return basket


print(add_wrong("mug"))  # → ['mug']
print(add_wrong("pen"))  # → ['mug', 'pen']


def add(item, basket=None):
    if basket is None:
        basket = []
    basket.append(item)
    return basket


print(add("mug"), add("pen"))  # → ['mug'] ['pen']
```

The same goes for `def log(at=datetime.now())`: the time is fixed when the program starts. **Rule:** defaults must be immutable. Use `None` and fill it in inside.

## Returning

A function without `return` gives `None`. To return several values, separate them with commas and unpack them:

```python
def split_name(full):
    first, _, last = full.partition(" ")
    return first, last


first, last = split_name("Sara Ali")
print(last)  # → Ali
```

Handle the odd cases first and return early. The main path then stays at the left edge and reads top to bottom.

## Functions are values

Pass them around like anything else. `lambda` is a small function without a name, handy as a sort key. If it needs a name, write `def`.

## Names inside and outside

A function can read names from outside itself. Assigning makes a **local** name, unless you say `global` or `nonlocal`. If a function needs to change outer state, returning a new value or using a class is almost always clearer.

```python
total = 10


def broken():
    try:
        total += 1  # the assignment makes total local, and it has no value yet
    except UnboundLocalError as exc:
        print(type(exc).__name__)


broken()  # → UnboundLocalError
```

## In one line

Name your options with `*`, and never use a list or a dict as a default.
