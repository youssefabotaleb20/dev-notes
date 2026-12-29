---
title: Changing data
description: Forms that call a function on the server, with checks, messages and a waiting state.
sidebar:
  order: 5
---

A Server Action is a function marked `"use server"`. A form can use it directly, and it works even before the JavaScript has loaded.

```tsx
// app/notes/actions.ts
'use server';

import { updateTag } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';

const Note = z.object({ title: z.string().trim().min(1, 'Give it a title').max(80) });

export type FormState = { error?: string };

export async function addNote(_previous: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();                       // 1. who is it?
  const parsed = Note.safeParse(Object.fromEntries(formData)); // 2. is it valid?
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  await db.notes.create({ data: { ...parsed.data, userId: user.id } }); // 3. do it
  updateTag(`notes:${user.id}`);                          // 4. the cached list is out of date
  redirect('/notes');                                     // 5. go on
}
```

```tsx
'use client';

export function NoteForm() {
  const [state, formAction, pending] = useActionState(addNote, {});
  return (
    <form action={formAction}>
      <label>Title <input name="title" required maxLength={80} /></label>
      {state.error ? <p role="alert">{state.error}</p> : null}
      <button disabled={pending}>{pending ? 'Saving…' : 'Save'}</button>
    </form>
  );
}
```

## It's a public endpoint

**Anyone can call a Server Action** with any values, not just your form. TypeScript's types say nothing about what arrives. Every action starts with the same two steps: who is it, and is the input valid? Then check that the thing being changed belongs to that person.

A hidden field like `<input type="hidden" name="price">` can be edited by the visitor. Send an id and look the price up.

## Return or throw

- **Expected problems**, such as a missing title, are returned and shown beside the field.
- **Bugs and outages** are thrown and reach `error.tsx`.

`redirect()` works by throwing. If it's inside a `try`, your `catch` swallows it, so call it after.

## A smaller button

`useFormStatus()` gives a button the state of the form it's in. One `<SubmitButton>` then works everywhere. It must be a component **inside** the form, not the one that draws it.

## Showing it at once

For a like or a tick box, `useOptimistic` shows the new state immediately and goes back if the action fails. Don't use it where people must be sure, such as payments.

## Not for reading

Actions run one after the other and always as a POST. To load data, use a Server Component or an endpoint.

## In one line

Treat every action like an endpoint on the open internet: check the person, check the input, change it, refresh, redirect.
