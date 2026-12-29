---
title: Generators
description: Functions that hand out one value at a time, for large data and for streams.
sidebar:
  order: 8
---

A function with `yield` doesn't run when you call it. It gives you a generator, which runs up to the next `yield` each time someone asks for a value.

```python
def numbers():
    print("starting")
    yield 1
    print("continuing")
    yield 2


gen = numbers()
print(next(gen))
print(next(gen))
# → starting
# → 1
# → continuing
# → 2
```

## Why bother

**Memory.** A list holds everything. A generator holds one item. These lines read a file of any size:

```python
def errors(path):
    with open(path, encoding="utf-8") as file:
        for line in file:
            if "ERROR" in line:
                yield line.rstrip()
```

**Results sooner.** The first item is ready before the last one has been worked out. That's how an AI answer appears word by word.

**Stopping early.** If the reader stops, the rest is never calculated.

## Generator expressions

A comprehension in round brackets. Each step handles one item before the next begins:

```python
lines = ["3", "x", "4"]
values = (int(line) for line in lines if line.isdigit())
print(sum(values))  # → 7
print(sum(values))  # → 0
```

The second `sum` is 0 because **a generator can be used only once**. If you need the values twice, make a list.

## Passing through

`yield from` hands out everything from another generator, and gives you what that one returned:

```python
def one_round(n):
    yield f"round {n}: thinking"
    return n * 10


def answer():
    total = 0
    for n in (1, 2):
        total += yield from one_round(n)
    yield f"done: {total}"


print(list(answer()))  # → ['round 1: thinking', 'round 2: thinking', 'done: 30']
```

[How I used Python](/dev-notes/languages/python/how-i-used-it/) has a real one with this shape.

## Tools for iterators

```python
from itertools import batched, chain, islice

print(list(islice((n * n for n in range(1_000_000)), 3)))  # → [0, 1, 4]
print(list(batched("abcde", 2)))  # → [('a', 'b'), ('c', 'd'), ('e',)]
print(list(chain([1], [2, 3])))  # → [1, 2, 3]
```

`batched` is handy for APIs that accept a limited number of items at once.

## A common mistake

Nothing in a generator function runs until it's looped over, including checks at the top. If a function should fail early, do the check in a normal function that then returns the generator.

## In one line

Use a generator when values can be handled one at a time, and remember that it runs only once.
