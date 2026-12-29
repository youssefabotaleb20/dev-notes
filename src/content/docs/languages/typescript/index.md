---
title: TypeScript
description: What TypeScript is, when to use it, when not to, and the order to read these notes in.
---

TypeScript is JavaScript with types. You write down what a value is supposed to be, and a compiler checks that the rest of the code agrees. Then the types are removed and plain JavaScript runs.

The idea to hold on to is that **types exist only before the program runs**. They catch mistakes in your own code. They can't check what a server, a user or a file sends you while it's running.

The examples here are checked with TypeScript 6 in strict mode. A line marked `// @ts-expect-error` is a mistake on purpose: the compiler refuses it, and the comment says why.

## When to use it

- The code will live longer than a week, or more than one person will read it.
- Data passes through several layers, such as database, API and screen, and a renamed field should break loudly in all of them.
- You refactor often. The compiler lists every place that needs changing.

## When not to

- **A short script you'll run once.** Plain JavaScript is quicker, and editors still give you hints.
- **As a replacement for checking input.** Types are gone by the time a request arrives. Use a [validator at the edges](/dev-notes/languages/typescript/ideas/data-from-outside/).
- **As a replacement for tests.** Types say a function returns a number. They don't say it's the right number.

## The vocabulary

| Word | Meaning |
| --- | --- |
| **Annotation** | A type you write yourself: `const n: number` |
| **Inference** | A type TypeScript works out from the code |
| **Union** | One of several types: `string \| null` |
| **Narrowing** | Ruling out members of a union with a check |
| **Generic** | A type with a blank that's filled in when it's used |
| **Assertion** | `value as T`. You tell the compiler to believe you. Nothing is checked |
| **`any`** | Turns checking off for a value and everything it touches |
| **`unknown`** | "Could be anything, so check before you use it" |
| **Declaration file** | A `.d.ts` file: types only, no code |

## Reading order

1. [Inference](/dev-notes/languages/typescript/ideas/inference/): what to write and what to leave out
2. [Object types](/dev-notes/languages/typescript/ideas/object-types/): shape matters, names don't
3. [Unions and narrowing](/dev-notes/languages/typescript/ideas/unions-and-narrowing/): the feature you'll use most
4. [Functions and classes](/dev-notes/languages/typescript/ideas/functions-and-classes/): optional, named and private
5. [Generics](/dev-notes/languages/typescript/ideas/generics/): keeping the link between input and output
6. [Types from values](/dev-notes/languages/typescript/ideas/types-from-values/): write a list once, get its type for free
7. [Types that calculate](/dev-notes/languages/typescript/ideas/calculating-types/): one type made from another
8. [Types for React](/dev-notes/languages/typescript/ideas/react-types/): props, events, refs and hooks
9. [Data from outside](/dev-notes/languages/typescript/ideas/data-from-outside/): where types stop helping
10. [Config and modules](/dev-notes/languages/typescript/ideas/config-and-modules/): the settings that matter, and adding types to a library

## Which version

TypeScript 7 (July 2026) is the same language with a compiler rewritten in Go. Microsoft measured full builds at 8 to 12 times faster. Version 7.0 shipped without the programming interface that tools such as typescript-eslint call, so many projects keep version 6 installed for those tools.

## Official docs

The [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html) is the reference, and the [Playground](https://www.typescriptlang.org/play) runs any example in the browser. If they disagree with these notes, trust them.
