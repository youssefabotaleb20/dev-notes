---
title: Endpoints and proxy
description: Answering other programs with route.ts, and running a little code before a page.
sidebar:
  order: 7
---

## Route Handlers

```ts
// app/api/notes/[id]/route.ts
import type { NextRequest } from 'next/server';

export async function GET(_request: NextRequest, { params }: RouteContext<'/api/notes/[id]'>) {
  const { id } = await params;
  const note = await getNote(id);
  if (!note) return Response.json({ error: 'Not found' }, { status: 404 });
  return Response.json(note);
}
```

The function's name is the method. `request.nextUrl.searchParams` has the query, `await request.json()` the body, and `await request.text()` the raw body, which you need to check a webhook's signature.

Use one for webhooks, sign-in callbacks, files, other programs and phone apps. Your own forms should use Server Actions, and your own pages should read data directly.

A `GET` that uses nothing from the request can be made in advance during the build. If a health check always returns the same answer, this is why. Reading the request, or `await connection()`, makes it run each time.

## Proxy

`proxy.ts`, beside the `app` folder, runs before a page. Until version 15 it was called `middleware.ts`.

```ts
import { NextResponse, type NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  if (!request.cookies.has('session')) {
    const url = new URL('/sign-in', request.url);
    url.searchParams.set('next', request.nextUrl.pathname + request.nextUrl.search);
    return NextResponse.redirect(url);
  }
}

export const config = { matcher: ['/dashboard/:path*'] };
```

Good uses are quick redirects, choosing a language, and changing headers. Keep it quick, because every matching request waits for it.

**It isn't your security.** A mistake in `matcher` leaves a page open, and Server Actions belong to the page they're used on. The check that counts is beside the data, as the next page shows.

Fixed redirects and headers don't need it. They go in `next.config.ts`.

## In one line

`route.ts` is for other programs, and `proxy.ts` is for quick decisions that aren't about security.
