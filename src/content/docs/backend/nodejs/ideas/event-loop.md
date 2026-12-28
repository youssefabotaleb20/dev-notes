---
title: The event loop
description: How one thread serves many requests, what runs first, and how to block it by accident.
sidebar:
  order: 1
---

Your JavaScript runs on one thread, one piece at a time. A piece always runs to its end. Nothing interrupts it.

Slow work happens elsewhere. When you ask for a file or a database row, Node passes the request on, remembers which function wants the answer, and moves on. When the answer is ready, that function goes in a queue. The **event loop** takes from the queue whenever the thread is free.

## What runs first

```js
console.log('1: normal code');

setTimeout(() => console.log('5: timer'), 0);
Promise.resolve().then(() => console.log('4: promise'));
process.nextTick(() => console.log('3: nextTick'));

console.log('2: normal code');
```

It prints 1 to 5 in order (in a CommonJS file):

1. All normal code finishes first.
2. Then `nextTick` callbacks, then promise callbacks. Both queues are emptied completely before anything else.
3. Then the loop moves on: timers, answers from the network and disk, and so on.

In an ES module, 3 and 4 swap, because the module itself already runs inside a promise. Don't write code that depends on that difference. The part to remember is that **a timer of 0 ms still waits for all the promises**.

## Blocking the thread

This makes every visitor wait, not only the one who asked:

```js
app.get('/report', (req, res) => {
  let total = 0;
  for (let i = 0; i < 5_000_000_000; i++) total += i; // seconds of work
  res.json({ total });
});
```

During the loop, no other request is answered, no timer fires, and the health check fails.

The usual ways to do it by accident:

- Functions ending in `Sync`, such as `readFileSync`, inside a request. They're fine at startup.
- `JSON.parse` or `JSON.stringify` on tens of megabytes.
- A badly written regular expression on text a visitor sent.
- Hashing passwords with a synchronous call.

## What to do with heavy work

| Situation | Use |
| --- | --- |
| Occasional calculation | A worker thread (`node:worker_threads`) |
| Slow, and the visitor needn't wait | A queue and a separate process |
| Loads of rows | Let the database do it |
| A long loop you can cut up | Do a part, `await setImmediate()` from `node:timers/promises`, do the next |

## `async` doesn't make code faster

An `async` function runs on the same thread. It only lets go at an `await` that's waiting for something outside. A long loop inside an `async` function blocks just as much.

## In one line

Waiting is free and calculating isn't.
