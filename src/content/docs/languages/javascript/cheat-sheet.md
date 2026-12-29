---
title: JavaScript cheat sheet
description: Syntax, methods and rules on one page.
sidebar:
  label: Cheat sheet
---

## Everyday syntax

```js
const { name, tags: [first] = [], ...rest } = user; // take apart
const next = { ...user, name: 'Sara' }; // copy with a change
const list = [...items, extra];
const city = user?.address?.city ?? 'unknown';
settings.theme ??= 'light'; // set only if missing
const label = count === 1 ? 'item' : 'items';
const text = `Hello ${name}, you have ${count} ${label}`;
```

## Arrays

| Want | Write |
| --- | --- |
| Change each | `items.map((x) => x.id)` |
| Keep some | `items.filter((x) => x.done)` |
| Find one | `items.find((x) => x.id === id)` |
| Last item | `items.at(-1)` |
| Sum | `items.reduce((sum, x) => sum + x.price, 0)` |
| Sort a copy by number | `items.toSorted((a, b) => a.age - b.age)` |
| Sort a copy by text | `items.toSorted((a, b) => a.name.localeCompare(b.name))` |
| Remove duplicates | `[...new Set(items)]` |
| Group | `Object.groupBy(items, (x) => x.status)` |
| 0 to n - 1 | `Array.from({ length: n }, (_, i) => i)` |
| Drop empty values | `items.filter(Boolean)` |

## Objects

| Want | Write |
| --- | --- |
| Loop over it | `for (const [key, value] of Object.entries(o))` |
| Change every value | `Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v * 2]))` |
| Leave one key out | `const { password, ...safe } = user` |
| Deep copy | `structuredClone(o)` |
| Has its own key | `Object.hasOwn(o, 'id')` |

## Async

```js
const [a, b] = await Promise.all([getA(), getB()]);
const results = await Promise.allSettled(jobs);
await new Promise((resolve) => setTimeout(resolve, 500));

const res = await fetch(url, { signal: AbortSignal.timeout(10_000) });
if (!res.ok) throw new Error(`HTTP ${res.status}`);
const data = await res.json();
```

## The page

```js
const el = document.querySelector('.card');
el.textContent = text; // never innerHTML with other people's text
el.classList.toggle('open', isOpen);
list.addEventListener('click', (e) => {
  const row = e.target.closest('[data-id]');
  if (row) open(row.dataset.id);
});
const data = Object.fromEntries(new FormData(form));
```

## Falsy values

`false`, `0`, `-0`, `0n`, `''`, `null`, `undefined`, `NaN`. Everything else is truthy, including `[]` and `{}`.

## Quick decisions

| Question | Answer |
| --- | --- |
| `\|\|` or `??` for a default? | `??`, so that `0` and `''` survive |
| Object or Map? | Known fields: object. Keys from data: Map |
| `for...of` or `forEach`? | `for...of`. It works with `await`, `break` and `return` |
| Arrow or normal function? | Arrow for callbacks, method syntax inside objects and classes |
| Where do I put `try`? | Where you can do something about the failure |
| Money? | Whole numbers of cents |
| Time? | ISO text in UTC, formatted with `Intl` at the end |

## Order of running

Current code, then all microtasks (promises), then drawing if it's due, then the next task (timers, clicks, messages).
