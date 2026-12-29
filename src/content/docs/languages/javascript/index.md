---
title: JavaScript
description: "The language of the browser and of Node.js: how it thinks, where it surprises you, and the order to read these notes in."
---

JavaScript is the language every browser runs, and with Node.js it runs on servers too. It has few data types, functions you can pass around like any other value, and one thread that never waits.

The idea to hold on to is that **a variable is a label, not a box**. Assigning an object to a second variable gives one object two labels. Most confusing bugs come from forgetting that, or from forgetting that slow work finishes later.

These notes cover the language itself and the browser. [TypeScript](/dev-notes/languages/typescript/) adds types on top, and [Node.js](/dev-notes/backend/nodejs/) covers the server. Examples with a **Run** button run on the page, and you can change them first.

## When to use it

- Anything interactive in a browser. There's no other choice that doesn't compile to it or sit beside it.
- Servers that mostly wait on other things: databases, APIs, files.
- Small scripts, when the project already has Node.js.

## When not to

- **Heavy calculation.** One thread means a long loop freezes everything. Use a worker, or a language made for it.
- **What HTML and CSS already do.** Folding sections (`<details>`), dialogs (`<dialog>`), smooth scrolling and form checks need little or no script.
- **A growing codebase without types.** Write TypeScript instead. It's the same language with a check before it runs.

## The vocabulary

| Word | Meaning |
| --- | --- |
| **Primitive** | A simple value: string, number, bigint, boolean, `undefined`, `null`, symbol. Copied when assigned |
| **Reference** | What a variable holds for an object, array or function: the way to find it, not the thing itself |
| **Scope** | The part of the code where a name can be used |
| **Closure** | A function together with the variables it can still see from where it was written |
| **Prototype** | The object another object looks in when it doesn't have a property itself |
| **Promise** | A value that will arrive later, or fail |
| **Event loop** | What picks the next piece of waiting code once the current one has finished |
| **DOM** | The page as objects that JavaScript can read and change |

## Reading order

1. [Values and types](/dev-notes/languages/javascript/ideas/values-and-types/): copying, comparing and converting
2. [Scope and closures](/dev-notes/languages/javascript/ideas/scope-and-closures/): which names a function can see, and for how long
3. [Functions and this](/dev-notes/languages/javascript/ideas/functions-and-this/): parameters, arrows and the word that changes meaning
4. [Arrays](/dev-notes/languages/javascript/ideas/arrays/): the methods that replace most loops
5. [Objects, maps and sets](/dev-notes/languages/javascript/ideas/objects-maps-sets/): copying, merging and picking the right container
6. [Classes and prototypes](/dev-notes/languages/javascript/ideas/classes-and-prototypes/): what `class` does underneath
7. [Text, numbers and dates](/dev-notes/languages/javascript/ideas/text-numbers-dates/): formatting, rounding and time zones
8. [Promises and async](/dev-notes/languages/javascript/ideas/promises-and-async/): code that waits without blocking
9. [The event loop](/dev-notes/languages/javascript/ideas/event-loop/): what runs next, and why pages freeze
10. [Errors](/dev-notes/languages/javascript/ideas/errors/): throwing, catching and what to leave alone
11. [Modules and iterators](/dev-notes/languages/javascript/ideas/modules-and-iterators/): splitting code, and values made one at a time
12. [The page](/dev-notes/languages/javascript/ideas/the-page/): finding, changing and listening to elements
13. [Browser tools](/dev-notes/languages/javascript/ideas/browser-tools/): fetch, storage, observers and workers

## Official docs

[MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript) is the reference. If it disagrees with these notes, trust it.
