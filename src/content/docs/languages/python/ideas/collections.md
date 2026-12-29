---
title: Lists, dicts and sets
description: Which one to use, and how to build, search and sort them.
sidebar:
  order: 3
---

## Choosing

| | Order | Duplicates | Good at |
| --- | --- | --- | --- |
| `list` | Kept | Yes | Keeping things in order |
| `tuple` | Kept | Yes | A fixed group, such as `(lat, lng)`. Can be a dict key |
| `dict` | Order added | Keys are unique | Finding a value by its key |
| `set` | None | No | "Is it in there?" and removing duplicates |

Looking for something in a list checks one item after another. A set or a dict goes straight to it, whatever the size. If you write `if x in items` inside a loop, make `items` a set.

## Comprehensions

A loop that builds a collection, in one expression:

```python
tasks = [
    {"title": "Fix login", "done": True, "points": 3},
    {"title": "Write docs", "done": False, "points": 2},
    {"title": "Add search", "done": False, "points": 5},
]

print([t["title"] for t in tasks if not t["done"]])  # → ['Write docs', 'Add search']
print({t["title"]: t["points"] for t in tasks if t["points"] > 2})  # → {'Fix login': 3, 'Add search': 5}
print(sum(t["points"] for t in tasks))  # → 10
print(any(t["points"] > 4 for t in tasks))  # → True
```

The last two have no square brackets, so no list is built: values go straight into `sum` and `any`. If a comprehension needs two `for`s and an `if`, write a normal loop.

## Dicts

```python
stock = {"mug": 4, "pen": 0}

print(stock.get("bag"), stock.get("bag", 0))  # → None 0
for name, count in stock.items():
    print(f"{name}: {count}")
# → mug: 4
# → pen: 0

defaults = {"size": 10, "colour": "blue"}
print(defaults | {"size": 12})  # → {'size': 12, 'colour': 'blue'}
```

`stock["bag"]` raises `KeyError`. Use it when the key **must** be there, and `.get` when it might not be.

Grouping and counting come up all the time, and the standard library has both:

```python
from collections import Counter, defaultdict

words = "the cat and the dog and the bird".split()
print(Counter(words).most_common(2))  # → [('the', 3), ('and', 2)]

by_letter = defaultdict(list)
for word in sorted(set(words)):
    by_letter[word[0]].append(word)
print(dict(by_letter))  # → {'a': ['and'], 'b': ['bird'], 'c': ['cat'], 'd': ['dog'], 't': ['the']}
```

## Slices

`items[start:stop:step]`. The start is included and the stop isn't.

```python
letters = list("abcdef")
print(letters[:2], letters[-2:], letters[::-1])  # → ['a', 'b'] ['e', 'f'] ['f', 'e', 'd', 'c', 'b', 'a']
print(letters[10:12])  # → []
```

A slice past the end is empty, not an error. `letters[10]` is an error.

## Sorting

`sorted()` gives you a new list. `.sort()` changes the list and returns `None`, so `items = items.sort()` loses everything.

```python
people = [("Ziad", 30), ("Amr", 30), ("Lina", 25)]
print(sorted(people, key=lambda p: (p[1], p[0])))  # → [('Lina', 25), ('Amr', 30), ('Ziad', 30)]
print(max(people, key=lambda p: p[1]))  # → ('Ziad', 30)
```

A tuple as the key sorts by the first part, then the second. For one part backwards, use `-p[1]`.

## Looping well

```python
names = ["Sara", "Omar"]
ages = [30, 25]

for i, name in enumerate(names, start=1):
    print(i, name)
# → 1 Sara
# → 2 Omar
for name, age in zip(names, ages, strict=True):
    print(name, age)
# → Sara 30
# → Omar 25
```

`strict=True` raises an error when the lengths differ. Without it, `zip` stops at the shorter one and says nothing.

Don't remove items from a list while looping over it, because the loop skips some. Build a new list with a comprehension.

## In one line

Use a dict or a set to find things, a list to keep them in order, and a comprehension to build any of them.
