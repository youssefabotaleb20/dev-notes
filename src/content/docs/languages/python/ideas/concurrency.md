---
title: Doing things at once
description: asyncio, threads or processes, and how to tell which one you need.
sidebar:
  order: 11
---

First ask what the program is waiting for.

| The program is | Use | Because |
| --- | --- | --- |
| Waiting for the network or disk, with async libraries | `asyncio` | One thread handles thousands of waits |
| Waiting, with ordinary libraries | Threads | A waiting thread lets others run |
| Calculating | Processes, or NumPy | Threads take turns running Python code |

The last row is because of the **GIL**, a lock that lets one thread at a time run Python code in a process. There's a separate build of Python without it, but the common one still has it.

## asyncio

```python
import asyncio
import time


async def load(name, seconds):
    await asyncio.sleep(seconds)
    return name


async def main():
    start = time.perf_counter()
    async with asyncio.TaskGroup() as group:
        user = group.create_task(load("user", 0.2))
        orders = group.create_task(load("orders", 0.2))
    took = time.perf_counter() - start
    print(user.result(), orders.result(), f"in about {took:.1f}s")


asyncio.run(main())  # → user orders in about 0.2s
```

- `async def` gives you a coroutine. Calling it does nothing until you `await` it or make it a task.
- `await` lets others run in the meantime.
- A `TaskGroup` waits for all of them. If one fails, it cancels the rest and raises the error.

**The big mistake** is a blocking call inside `async def`. `time.sleep(5)` or `requests.get(...)` stops the whole loop, so every other user waits too. Use an async library such as `httpx.AsyncClient`, or push the call to a thread with `await asyncio.to_thread(fn, arg)`.

## Threads

```python
import time
from concurrent.futures import ThreadPoolExecutor


def check(site):
    time.sleep(0.1)  # stands in for a request
    return f"{site} ok"


with ThreadPoolExecutor(max_workers=5) as pool:
    print(list(pool.map(check, ["a", "b", "c"])))  # → ['a ok', 'b ok', 'c ok']
```

`pool.map` keeps the order. Threads share memory, so two that change the same thing need a `Lock`. Better, don't share: give each one its input and collect what they return.

## Processes

`ProcessPoolExecutor` has the same methods and runs each job in its own Python, on its own core. Starting one is slow and data is copied in both directions, so give it few, large jobs. It must be started under `if __name__ == "__main__":`.

## In a web app

A web server already runs several requests at once. Inside one request, do several slow calls together with asyncio or a thread pool. Work that takes longer than a request should take, such as sending a thousand emails, belongs in a job queue or a scheduled command.

## In one line

Waiting calls for asyncio or threads, calculating calls for processes.
