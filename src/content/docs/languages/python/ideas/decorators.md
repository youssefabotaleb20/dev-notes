---
title: Decorators
description: What `@name` above a function does, how to write one, and the ones worth knowing.
sidebar:
  order: 9
---

A decorator takes a function and gives back another one to use in its place. These two are the same:

```python
def shout(fn):
    def wrapper():
        return fn().upper()

    return wrapper


@shout
def hello():
    return "hi"


def bye():
    return "bye"


bye = shout(bye)
print(hello(), bye())  # → HI BYE
```

## One you'd really write

It must accept any arguments, return the result, and keep the function's name. `functools.wraps` does the last part.

```python
import functools
import time


def timed(fn):
    @functools.wraps(fn)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        try:
            return fn(*args, **kwargs)
        finally:
            took = time.perf_counter() - start
            print(f"{fn.__name__} finished, under a second: {took < 1}")

    return wrapper


@timed
def add(a, b):
    return a + b


print(add(2, 3))
print(add.__name__)
# → add finished, under a second: True
# → 5
# → add
```

## With settings

`@retry(times=3)` is a function that returns a decorator, so there's one more level:

```python
import functools


def retry(times, on):
    def decorator(fn):
        @functools.wraps(fn)
        def wrapper(*args, **kwargs):
            for attempt in range(1, times + 1):
                try:
                    return fn(*args, **kwargs)
                except on:
                    if attempt == times:
                        raise

        return wrapper

    return decorator


calls = 0


@retry(times=3, on=ConnectionError)
def fetch():
    global calls
    calls += 1
    if calls < 3:
        raise ConnectionError
    return "ok"


print(fetch(), calls)  # → ok 3
```

`on` is required, so nobody retries every error by accident. Add a growing wait between tries before you use this against a real server.

## Ones that come with Python

| Decorator | Does |
| --- | --- |
| `@property` | A method that reads like an attribute |
| `@staticmethod` | A function that lives in a class and doesn't use the object |
| `@classmethod` | Gets the class. Good for other ways to create an object |
| `@functools.cache` | Remembers results. The arguments must be usable as dict keys |
| `@functools.cached_property` | Works it out once for each object |
| `@dataclass` | Writes the boring methods |

Several decorators apply from the bottom up: the one nearest the function wraps first.

Frameworks use decorators to **register** functions. `@app.get("/health")` in FastAPI returns your function unchanged and notes down that this address belongs to it.

## In one line

`@name` means "replace this function with `name(function)`".
