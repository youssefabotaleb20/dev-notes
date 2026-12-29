---
title: Python
description: A readable language for web servers, data and scripts, and the order to read these notes in.
---

Python reads almost like English and comes with a large standard library. Indentation is part of the language: it marks what belongs together, where others use braces.

The idea to hold on to is that **a name is a label tied to an object**. Assigning never copies. Two names can lead to the same list, and a function that changes a list changes it for everyone who holds it.

These notes use Python 3.12 or newer. [Django](/dev-notes/backend/django/) builds on them, and so do the notes on FastAPI and Pandas.

## When to use it

- Working with data, documents or AI models. Most of those tools are made for Python first.
- Web servers with a lot of logic behind them, where Django gives you the admin, accounts and database layer.
- Scripts that rename files, clean spreadsheets or call an API.

## When not to

- **In the browser.** That's JavaScript.
- **Heavy calculation in plain Python.** A loop over ten million numbers is slow. Use NumPy or Pandas, which do the loop in C.
- **Phone apps**, or programs that must start instantly and ship as one small file. Go or Swift fit better.

## The vocabulary

| Word | Meaning |
| --- | --- |
| **Interpreter** | The program that runs your code: `python3` |
| **Virtual environment** | A private folder of packages for one project |
| **Module, package** | One `.py` file, and a folder of them |
| **Mutable** | Can be changed in place: list, dict, set. The opposite is **immutable**: str, int, tuple |
| **Iterable** | Anything a `for` loop can go through |
| **Comprehension** | A list, dict or set built in one expression |
| **Decorator** | `@something` above a function, which wraps it in more behaviour |
| **Context manager** | What `with` uses to clean up after itself |
| **Type hint** | A note about what a value should be. Checked by tools, not while running |

## Reading order

1. [Setting up](/dev-notes/languages/python/ideas/setting-up/): environments, packages and running code
2. [Values and names](/dev-notes/languages/python/ideas/values-and-names/): what's shared, what's copied, what counts as empty
3. [Lists, dicts and sets](/dev-notes/languages/python/ideas/collections/): choosing one and building it in one line
4. [Functions](/dev-notes/languages/python/ideas/functions/): arguments, defaults and the trap in them
5. [Classes and dataclasses](/dev-notes/languages/python/ideas/classes/): objects with little typing
6. [Type hints](/dev-notes/languages/python/ideas/type-hints/): catching mistakes before running
7. [Errors and with](/dev-notes/languages/python/ideas/errors-and-with/): failing clearly and always cleaning up
8. [Generators](/dev-notes/languages/python/ideas/generators/): one value at a time
9. [Decorators](/dev-notes/languages/python/ideas/decorators/): adding behaviour around a function
10. [Files, text and dates](/dev-notes/languages/python/ideas/files-text-dates/): everyday work with the standard library
11. [Doing things at once](/dev-notes/languages/python/ideas/concurrency/): asyncio, threads and processes

## Official docs

The [Python tutorial](https://docs.python.org/3/tutorial/) and the [standard library reference](https://docs.python.org/3/library/). If they disagree with these notes, trust them.
