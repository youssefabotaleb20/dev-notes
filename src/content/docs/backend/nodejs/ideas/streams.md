---
title: Streams
description: Handling data a piece at a time, so a large file doesn't have to fit in memory.
sidebar:
  order: 7
---

Reading a 2 GB file with `readFile` puts 2 GB in memory. Ten visitors at once make it 20. A stream reads a small piece, passes it on, and reads the next.

```js
import { createReadStream, createWriteStream } from 'node:fs';
import { createGzip } from 'node:zlib';
import { pipeline } from 'node:stream/promises';

await pipeline(
  createReadStream('visits.csv'),
  createGzip(),
  createWriteStream('visits.csv.gz'),
);
```

Memory stays about the same whether the file is 2 MB or 2 GB.

## The four kinds

| Kind | Example |
| --- | --- |
| Readable | A file being read, a request's body |
| Writable | A file being written, a response |
| Transform | Goes in one way, comes out changed: gzip |
| Duplex | Both ways: a network connection |

`req` and `res` are streams. That's why a file can go straight from disk to a visitor.

## Use `pipeline`

It connects the parts, waits for the end, and closes everything if any part fails. The older `a.pipe(b)` doesn't pass errors on, so a failed read leaves the output open and the visitor waiting.

It also handles the difference in speed. When the visitor downloads slowly, the disk is told to wait. This is called **backpressure**. Without it, the difference piles up in memory.

## Line by line

A readable stream works in a `for await` loop:

```js
import { createReadStream } from 'node:fs';
import { createInterface } from 'node:readline';

let late = 0;
const lines = createInterface({ input: createReadStream('visits.csv') });
for await (const line of lines) {
  if (line.endsWith(',late')) late++;
}
console.log(late);
```

## When you don't need them

If the data is small and you need all of it before doing anything, `readFile` and `res.json()` are simpler. An API that returns pages of 20 rows has nothing to stream. TaskFlow's API uses none directly.

## In one line

If it might not fit in memory, don't put it there.
