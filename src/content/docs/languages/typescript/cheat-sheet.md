---
title: TypeScript cheat sheet
description: Syntax, utility types and settings on one page.
sidebar:
  label: Cheat sheet
---

## Basics

```ts
type Id = string;
type Status = 'todo' | 'done';                   // union
type Pair = [name: string, age: number];         // tuple
type Handler = (id: Id, force?: boolean) => void; // function
type Scores = Record<string, number>;            // dictionary
type Task = { id: Id; status: Status; due?: string; readonly createdAt: Date };
type Timed = Task & { hours: number };           // both
```

## Narrowing

```ts
declare const x: string | number | null | Error | { kind: 'a' } | string[];

if (x === null) { /* null */ }
else if (typeof x === 'string') { /* string */ }
else if (Array.isArray(x)) { /* string[] */ }
else if (x instanceof Error) { /* Error */ }
else if (typeof x === 'object' && 'kind' in x) { /* { kind: 'a' } */ }

const isText = (v: unknown): v is string => typeof v === 'string';
```

## Generics

```ts
function last<T>(list: T[]): T | undefined {
  return list[list.length - 1];
}
function get<T, K extends keyof T>(object: T, key: K): T[K] {
  return object[key];
}
type Result<T, E = Error> = { ok: true; value: T } | { ok: false; error: E };
```

## Types from values

| Write | Get |
| --- | --- |
| `typeof value` | The value's type |
| `keyof T` | Its property names |
| `T['field']` | The type of one field |
| `(typeof LIST)[number]` | The members of an `as const` list |
| `ReturnType<typeof fn>` | What a function returns |
| `Awaited<P>` | What a promise resolves to |
| `Parameters<typeof fn>` | A function's parameters, as a tuple |

## Utility types

`Partial` · `Required` · `Readonly` · `Pick` · `Omit` · `Record` · `Exclude` · `Extract` · `NonNullable`

## Operators

| Write | Means |
| --- | --- |
| `a?.b` | `undefined` if `a` is null or undefined |
| `a ?? b` | `b` if `a` is null or undefined. `0` and `''` are kept |
| `a ??= b` | Assign only if `a` is null or undefined |
| `a!` | "Not null, trust me." Unchecked |
| `a as T` | "It's a T, trust me." Unchecked |
| `a satisfies T` | Checked, and keeps the exact type |
| `// @ts-expect-error` | The next line must have an error |

## A good starting tsconfig for a bundler

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "verbatimModuleSyntax": true,
    "erasableSyntaxOnly": true,
    "skipLibCheck": true,
    "noEmit": true
  }
}
```

For code that Node runs, use `"module": "nodenext"`, remove `moduleResolution`, and add `"types": ["node"]`.

## Quick decisions

| Question | Answer |
| --- | --- |
| Can TypeScript infer it? | Leave it out |
| Is it a fixed set of values? | Union, or an `as const` list if you also need the values |
| Do several fields depend on each other? | Discriminated union |
| Did it come from outside? | `unknown`, then a schema |
| Does the type appear once in the function? | Not a generic |
| Is one field calculated from another? | Leave it out of the input type |
| Tempted by `as`? | Try a check first |
