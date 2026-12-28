---
title: Node.js cheat sheet
description: Commands, built-in modules, Express patterns and status codes on one page.
sidebar:
  label: Cheat sheet
---

## Commands

| Command | Does |
| --- | --- |
| `node --watch app.js` | Restart when a file changes |
| `node --env-file=.env app.js` | Load settings from a file |
| `node --test` | Run the built-in test runner |
| `node app.ts` | Run TypeScript by removing the types (22.18+). Nothing is checked |
| `npm ci` | Install exactly what's in the lock file |
| `npm ci --omit=dev` | The same, without development packages |
| `npm outdated` | List packages with newer versions |
| `npm run build -w api` | Run a script in one workspace |

## Built in

```js
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { randomUUID, randomBytes, createHash } from 'node:crypto';
import { setTimeout as sleep } from 'node:timers/promises';

const text = await readFile('notes.txt', 'utf8');
const file = path.join(import.meta.dirname, 'data', 'tasks.json');
const id = randomUUID();
const token = randomBytes(32).toString('base64url');
const digest = createHash('sha256').update(token).digest('hex');
await sleep(500);
```

## Async

```js
const [a, b] = await Promise.all([getA(), getB()]);          // together
for (const item of items) await save(item);                  // in order
sideJob().catch((err) => log.error(err));                    // on the side
await fetch(url, { signal: AbortSignal.timeout(5_000) });    // time limit
```

`fetch` throws only when there's no answer. A 404 or 500 is an answer, so check `res.ok`.

## Express

```js
app.use(helmet());                         // security headers
app.use(express.json({ limit: '100kb' })); // body into req.body
app.use('/projects', requireAuth, projectRoutes);

router.get('/:id', async (req, res) => {
  const project = await getProjectForMember(req.params.id, req.userId);
  res.json({ project });
});

app.use(notFound);                         // after all routes
app.use((err, req, res, next) => { /* four parameters */ });
```

| Read | From |
| --- | --- |
| `req.params.id` | `/projects/:id` |
| `req.query.page` | `?page=2`. Always text, or a list, or missing |
| `req.body` | The JSON that was sent |
| `req.get('authorization')` | A header |

## Status codes

200 fine · 201 created · 204 fine, empty · 400 bad input · 401 who are you · 403 not allowed · 404 not here · 409 clash · 429 too many · 500 my fault · 503 try later

## Before going live

- Settings checked at startup, and none of them in the code
- Input checked on every route
- Every query limited to what this user may see
- A limit on log-in attempts and on body size
- One error handler that never sends unknown errors to the visitor
- `SIGTERM` handled, and a health address
- `npm ci` with a committed lock file

## Quick decisions

| Question | Answer |
| --- | --- |
| Do these calls need each other's results? | No: `Promise.all` |
| May this fail without failing the request? | `.catch` on that call only |
| Will it calculate for more than a few ms? | Off the main thread |
| Must it happen only once? | Let the database enforce it |
| Is it kept in a variable between requests? | Wrong with two copies |
| Bigger than you'd like in memory? | Stream |
