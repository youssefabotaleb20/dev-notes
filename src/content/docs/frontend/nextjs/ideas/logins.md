---
title: Logins
description: Sessions in cookies, and putting the real check beside the data.
sidebar:
  order: 8
---

Next.js has no login of its own. The choices are a library such as Auth.js or Better Auth, a paid service, or a small session of your own on top of a sign-in provider. The rules are the same for all.

## The session

After signing in, the visitor gets a cookie. Either it holds a random id and the data is in your database, or it holds the data itself, encrypted.

| | Id in the cookie | Data in the cookie |
| --- | --- | --- |
| Needs a database | Yes | No |
| Sign someone out from the server | Delete the row | Not possible until it runs out |
| Size | Small | At most about 4 KB |

```ts
cookieStore.set('session', value, {
  httpOnly: true,   // scripts can't read it
  secure: true,     // HTTPS only
  sameSite: 'lax',  // not sent with posts from other sites
  path: '/',
  maxAge: 60 * 60 * 24 * 7,
});
```

Cookies can be **read** in any server code, but **set** only in Server Actions, Route Handlers and the proxy. A Server Component can't, because its response may already be on the way.

## Three layers

1. **Proxy:** no cookie, so go to the sign-in page. Quick, and only for convenience.
2. **Page:** `const user = await requireUser()`, so nobody sees a page that isn't theirs.
3. **Data:** the query contains the user, `where: { id, userId: user.id }`.

If you do only one, do the third. **Don't check only in a layout.** Layouts aren't drawn again when you move between their pages, and a page can be loaded without the check in its layout having stopped it.

```ts
import 'server-only';
import { cache } from 'react';

export const getUser = cache(async () => (await getSession()).user ?? null);

export async function requireUser() {
  const user = await getUser();
  if (!user) redirect('/sign-in');
  return user;
}
```

## Signing in with GitHub or Google

1. Send the visitor to the provider with a random `state`, and remember it in a short-lived cookie.
2. They come back with a `code` and the `state`. If it isn't the same, stop: someone else started this.
3. Your server exchanges the code and its secret for a token, and asks who it is.
4. Create the session and go to where they wanted to be.

That last address usually comes from `?next=`. **Accept only addresses on your own site.**

## Passwords

If you must store them, use Argon2 or bcrypt, limit the attempts, and give the same answer in the same time whether or not the email exists. [Node.js pitfalls](/dev-notes/backend/nodejs/pitfalls/) shows how that goes wrong. Leaving it to a provider is usually wiser.

## In one line

The proxy is for convenience and the query is for security.
