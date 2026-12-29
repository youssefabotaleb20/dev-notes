---
title: Fresh after a change
description: Three ways to tell the cache that something is out of date, and when to use each.
sidebar:
  order: 6
---

Give cached data a name when you store it:

```tsx
async function getNotes(userId: string) {
  'use cache';
  cacheTag(`notes:${userId}`);
  cacheLife('hours');
  return db.notes.findMany({ where: { userId } });
}
```

Then use that name when the data changes:

| Call | Where | What the next visitor sees |
| --- | --- | --- |
| `updateTag(tag)` | Server Actions only | The new data, after a short wait |
| `revalidateTag(tag, 'max')` | Actions and Route Handlers | The old data once more, while the new is made |
| `revalidateTag(tag, { expire: 0 })` | Actions and Route Handlers | The new data, after a short wait |
| `revalidatePath('/notes')` | Actions and Route Handlers | Everything on that page again |

**People must see their own change.** Somebody who adds a note and doesn't see it adds it again. So use `updateTag` in actions. For a blog post that was edited in another system, `revalidateTag(tag, 'max')` is fine, and nobody waits.

## From outside

When the change happens in another system, that system calls you: a payment provider or a CMS sends a **webhook** to a Route Handler, which checks the signature and calls `revalidateTag`. Then a long cache is safe, because it's cleared the moment something changes.

## Names

Name them after the data, not the page: `product:42`, `products`. One function can have several tags, so both the single product and the list can clear it. `revalidatePath` is for when you don't know what's on the page.

## When it stays old

Go through these in order:

1. Is the tag spelled the same in both places? A small function that builds the name prevents that.
2. Is it the browser's copy? Navigation can reuse one for a few minutes. A Server Action that updates a tag clears it, and a webhook can't.
3. Does each server copy have its own memory? See [Where it's kept](/dev-notes/frontend/nextjs/ideas/caching/#where-its-kept).

## In one line

Tag the data, `updateTag` when a person changed it, `revalidateTag` when another system did.
