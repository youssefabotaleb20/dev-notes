---
title: Loading data
description: Reading data inside components, avoiding queues, and sending the page in pieces.
sidebar:
  order: 3
---

A Server Component can be `async`, so it asks for data itself. There's no endpoint, no effect and no loading state to manage:

```tsx
export default async function OrdersPage() {
  const user = await requireUser();
  const orders = await db.orders.findMany({ where: { userId: user.id } });
  return <OrderList orders={orders} />;
}
```

Don't call your own `/api` route from a Server Component. You're already on the server, so call the function behind it.

## Don't stand in a queue

Each `await` waits for the one above. If the second doesn't need the first, start them together:

```tsx
const [user, orders] = await Promise.all([getUser(id), getOrders(id)]);
```

## Don't make everyone wait for the slowest

Wrap a slow part in `<Suspense>`. The rest is sent at once, and this part follows when it's ready:

```tsx
export default function DashboardPage() {
  return (
    <>
      <h1>Dashboard</h1>
      <Suspense fallback={<ChartSkeleton />}>
        <SlowChart />
      </Suspense>
    </>
  );
}
```

The `await` has to be **inside** the wrapped component. If the page awaits before it returns, everything waits and `Suspense` can't help.

Make the fallback the same size as the real thing, or the page jumps. And don't make it look clickable.

`loading.tsx` does the same for a whole page.

## The same question from two components

The header and the page both need the user. Wrap the function in React's `cache`, and it runs once per request:

```tsx
import { cache } from 'react';

export const getUser = cache(async () => { /* reads the session */ });
```

This lasts for one request only. It has nothing to do with the caching on the next page.

## When the browser should load it

For search as you type, endless scrolling or numbers that refresh by themselves, use a Client Component with TanStack Query and an endpoint. For everything that's needed when the page opens, the server is simpler.

## In one line

Ask for data in the component that shows it, start independent requests together, and stream what's slow.
