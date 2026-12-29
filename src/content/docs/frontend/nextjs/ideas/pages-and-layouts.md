---
title: Pages and layouts
description: Folders become addresses, and a few file names have a special meaning.
sidebar:
  order: 1
---

```bash
npx create-next-app@latest my-app
npm run dev      # http://localhost:3000
```

```text
app/
  layout.tsx              around everything. Must contain <html> and <body>
  page.tsx                /
  pricing/page.tsx        /pricing
  blog/[slug]/page.tsx    /blog/anything
  docs/[...path]/page.tsx /docs/a, /docs/a/b
  (marketing)/about/page.tsx   /about: brackets group files, not addresses
  api/health/route.ts     an endpoint, not a page
```

A folder is an address only when it has a `page.tsx` or `route.ts`. Other files can sit beside them safely, so keep a component next to the page that uses it.

| File | What it does |
| --- | --- |
| `page.tsx` | The page |
| `layout.tsx` | Around the pages below it. Keeps its state when you move between them |
| `loading.tsx` | Shown while the page loads |
| `error.tsx` | Shown when it fails |
| `not-found.tsx` | Shown for `notFound()` |
| `route.ts` | An endpoint |

**Groups** such as `(marketing)` let two parts of a site have different layouts without changing the address.

## Reading the address

`params` and `searchParams` are promises, because the page can start before they're known:

```tsx
export default async function PostPage({ params, searchParams }: PageProps<'/blog/[slug]'>) {
  const { slug } = await params;
  const { page = '1' } = await searchParams;
  const post = await getPost(slug);
  if (!post) notFound();
  return <h1>{post.title}</h1>;
}
```

`PageProps` and `LayoutProps` are made by Next.js from your folders, so a typing mistake in the address is an error.

A value in `searchParams` can be a string, a list or missing. It comes from the visitor, so check it.

If you know the slugs, let the build make those pages:

```tsx
export async function generateStaticParams() {
  return (await getAllPosts()).map((post) => ({ slug: post.slug }));
}
```

## Links

`<Link href="/pricing">` moves without reloading the page and starts loading the target when the link comes into view. Use a plain `<a>` for other sites and for endpoints.

In a Client Component, `useRouter()` moves from code, and `usePathname()` tells you where you are, for example to mark the current menu item.

## In one line

The folder is the address, `page.tsx` is the page, and `layout.tsx` is what stays when you move.
