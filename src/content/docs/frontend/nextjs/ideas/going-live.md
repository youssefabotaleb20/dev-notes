---
title: Settings and going live
description: Environment variables, what the build tells you, and where it can run.
sidebar:
  order: 11
---

## Environment variables

Put them in `.env.local` while developing, which git ignores, and in the host's settings for the live site. Commit a `.env.example` with the names only.

- `DATABASE_URL` exists only on the server.
- `NEXT_PUBLIC_SITE_URL` is **copied into the JavaScript during the build**. Everyone can read it, and changing it needs a new build.

Reading a server variable in a Client Component gives `undefined`, not an error. If a value is mysteriously missing, look there first. The fix is never to add `NEXT_PUBLIC_` to a secret.

Check the important ones when the app starts, and stop with a clear message.

## The build

```bash
npm run build && npm start
```

The build lists every address and whether it's static, partly static or made on each visit. Read it: a page that's supposed to be static and isn't shows up here.

**Development isn't production.** Pages aren't prerendered in the same way and prefetching is off, so test with a real build before you judge speed or caching.

## Where it runs

| Place | Good to know |
| --- | --- |
| Vercel | No setup. The free plan is for non-commercial projects |
| Your own server or Docker | `output: 'standalone'` makes a small folder to run. With several copies, they need a shared cache |
| Static hosting, such as GitHub Pages | `output: 'export'`. No actions, no cookies, no server at all |

On a serverless host the code stops soon after the answer. For work that may finish later, such as writing to a log, use `after()` from `next/server`. For anything long, use a job service.

## Checking in CI

```bash
npx next typegen && npx tsc --noEmit   # types for your addresses, then the check
npx eslint .
npx vitest run
npm run build
npx playwright test
```

## Upgrading

`npx next upgrade` moves a project to a new version and changes most of the code that has to change. Do one major version at a time and read the guide for it.

## In one line

Secrets never start with `NEXT_PUBLIC_`, and only a real build shows how the site behaves.
