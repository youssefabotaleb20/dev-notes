---
title: Errors and loading
description: What visitors see when something is missing, slow or broken.
sidebar:
  order: 9
---

| Situation | Use |
| --- | --- |
| It doesn't exist | `notFound()`, shown by `not-found.tsx` |
| The form is wrong | Return the message from the action |
| It broke | `error.tsx` catches it |
| The outer layout broke | `global-error.tsx`, with its own `<html>` |
| It's slow | `loading.tsx` or `<Suspense>` |

```tsx
// app/dashboard/error.tsx
'use client'; // always a Client Component

export default function DashboardError({ error, retry }: { error: Error; retry: () => void }) {
  useEffect(() => reportError(error), [error]);
  return (
    <div role="alert">
      <h1>This page didn't load</h1>
      <p>Your data is safe. It's usually the connection.</p>
      <button onClick={retry}>Try again</button>
    </div>
  );
}
```

It catches errors from the pages below it, **not** from the `layout.tsx` in the same folder. The layout stays, so the menu still works. `retry` loads the data again and draws the page. Older code uses `reset`, which only draws.

For one part of a page, `catchError` from `next/error` makes a boundary you can put around any component.

## What isn't caught

Boundaries catch errors while drawing. Errors in `onClick` or a timer aren't part of that. Catch those yourself and show a message.

## What the visitor may know

In production, an error from the server reaches the browser without its text, only with a `digest`: a code that also appears in your server's log. So don't count on `error.message` for the visitor. Write the sentence yourself, and say what they can do.

## In one line

Expected problems are answers, unexpected ones go to `error.tsx`, and both should tell people what to do next.
