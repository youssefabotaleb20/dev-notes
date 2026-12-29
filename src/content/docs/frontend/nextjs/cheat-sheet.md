---
title: Next.js cheat sheet
description: Files, functions and decisions on one page. For version 16.
sidebar:
  label: Cheat sheet
---

## Files in `app/`

| File | For |
| --- | --- |
| `page.tsx`, `layout.tsx` | A page, and the frame around pages |
| `loading.tsx`, `error.tsx`, `not-found.tsx` | Slow, broken, missing |
| `route.ts` | An endpoint |
| `[id]`, `[...path]`, `[[...path]]` | One part, one or more, none or more |
| `(group)` | Own layout, same address |
| `_private` | Never an address |
| `sitemap.ts`, `robots.ts`, `manifest.ts`, `opengraph-image.tsx` | What their names say |

`proxy.ts` and `next.config.ts` go beside `app/` or, for the proxy, inside `src/` if you use it.

## Where does it come from?

| Import from | Get |
| --- | --- |
| `next/navigation` | `redirect`, `notFound`, `useRouter`, `usePathname`, `useSearchParams` |
| `next/headers` | `cookies`, `headers` |
| `next/cache` | `cacheLife`, `cacheTag`, `updateTag`, `revalidateTag`, `revalidatePath`, `refresh` |
| `next/server` | `NextRequest`, `NextResponse`, `connection`, `after` |
| `react` | `Suspense`, `cache`, `useActionState`, `useOptimistic` |
| `react-dom` | `useFormStatus` |

`params`, `searchParams`, `cookies()` and `headers()` must all be awaited.

## Quick decisions

| Question | Answer |
| --- | --- |
| Needs a click or state? | `"use client"` on that piece only |
| Needed when the page opens? | Server Component |
| Same for everyone for a while? | `"use cache"` and `cacheLife` |
| Personal or always new? | `<Suspense>` |
| My own form? | Server Action |
| Another program calls? | `route.ts` |
| A person changed it? | `updateTag` |
| A webhook changed it? | `revalidateTag(tag, { expire: 0 })` |

## Every Server Action

```tsx
const user = await requireUser();
const input = Schema.safeParse(Object.fromEntries(formData));
if (!input.success) return { error: '…' };
// change it, with the user in the condition
updateTag(tag);
redirect('/next');
```

## Which error is it?

| You see | Usually |
| --- | --- |
| Hydration failed | Time, random, `localStorage` or wrong nesting |
| "useState only works in a Client Component" | `"use client"` is missing |
| "Functions cannot be passed to Client Components" | An ordinary function as a prop |
| Uncached data outside `<Suspense>` | Wrap it or cache it |
| A variable is `undefined` in the browser | It's server only |
| Works in development, old in production | A cache. See [Fresh after a change](/dev-notes/frontend/nextjs/ideas/revalidating/) |
| `redirect` does nothing | It's inside `try` |
