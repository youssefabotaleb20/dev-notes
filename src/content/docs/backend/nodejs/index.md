---
title: Node.js
description: What Node.js is, when to use it, when not to, and the order to read these notes in.
---

Node.js runs JavaScript outside the browser. It's the same language, with files, network connections and processes where the browser has a page.

The idea to hold on to is **one thread that never waits**. Your code runs on a single thread. When it asks for something slow, such as a database query, Node hands the request to the system and carries on with other work until the answer arrives. One process can serve thousands of people this way, as long as no single piece of your code holds the thread.

The examples were run on Node 22. The project code is TaskFlow's API, which uses Express 5, TypeScript and MongoDB.

## When to use it

- **APIs that mostly wait:** read from a database, call another service, send JSON.
- **Many open connections at once,** such as chat or live updates.
- **The same language on both sides.** Types and validation can be shared between the server and the web app.
- **Command-line tools and build scripts.**

## When not to

- **Heavy calculation.** Video, large images or machine learning would hold the one thread. Use worker threads, a queue, or another language.
- **When a framework would already give you everything.** An admin site with accounts and forms is quicker in Django or Laravel. I used Django for Cedar Clinic for that reason.

## The vocabulary

| Word | Meaning |
| --- | --- |
| **Event loop** | The cycle that picks the next finished piece of work and runs its callback |
| **Blocking** | Code that holds the thread, so nothing else can run |
| **Module** | A file that exports things. ESM uses `import`, CommonJS uses `require` |
| **Middleware** | A function that sees a request before the route does |
| **Stream** | Data handled a piece at a time |
| **Process** | One running program, with its own memory |
| **Environment variable** | A setting given to the process from outside |
| **Serverless** | The host starts your code when a request comes, and stops it when it's quiet |

## Reading order

1. [The event loop](/dev-notes/backend/nodejs/ideas/event-loop/): how one thread serves everyone
2. [Async code](/dev-notes/backend/nodejs/ideas/async-code/): one after another, or all together
3. [Modules and packages](/dev-notes/backend/nodejs/ideas/modules-and-packages/): imports, `package.json` and lock files
4. [Files and scripts](/dev-notes/backend/nodejs/ideas/files-and-scripts/): small tools without packages
5. [Requests and middleware](/dev-notes/backend/nodejs/ideas/requests-and-middleware/): the path a request takes through Express
6. [Errors](/dev-notes/backend/nodejs/ideas/errors/): expected ones, bugs, and one place to answer them
7. [Talking to a database](/dev-notes/backend/nodejs/ideas/databases/): a pool, safe values and transactions
8. [Security basics](/dev-notes/backend/nodejs/ideas/security-basics/): input, passwords, tokens and secrets
9. [Streams](/dev-notes/backend/nodejs/ideas/streams/): large data in small pieces
10. [Testing an API](/dev-notes/backend/nodejs/ideas/testing/): real requests against a real database
11. [Events and workers](/dev-notes/backend/nodejs/ideas/events-and-workers/): telling, stopping and calculating elsewhere
12. [Running it for real](/dev-notes/backend/nodejs/ideas/running-it-for-real/): settings, shutdown and serverless

## Which version

Use an even-numbered version. Those get long-term support: 22, 24 and 26 are supported now, and 26 is the newest. Write the version in `engines` in `package.json` and use the same one in CI and in Docker.

## Official docs

[nodejs.org/docs](https://nodejs.org/docs/latest/api/) for Node and [expressjs.com](https://expressjs.com/) for Express. If they disagree with these notes, trust them.
