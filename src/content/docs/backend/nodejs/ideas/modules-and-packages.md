---
title: Modules and packages
description: ES modules and CommonJS, what package.json does, version ranges and the lock file.
sidebar:
  order: 3
---

Every file is a module. Nothing in it is visible outside unless you export it.

## Two systems

| | ES modules | CommonJS |
| --- | --- | --- |
| Import | `import { z } from 'zod'` | `const { z } = require('zod')` |
| Export | `export function parse() {}` | `module.exports = { parse }` |
| Chosen by | `"type": "module"`, or a `.mjs` file | No `type`, or a `.cjs` file |
| `await` outside a function | Yes | No |
| File endings | Required: `./app.js` | Optional |

Use ES modules in new projects. Two things from CommonJS are missing and have replacements:

```js
import { readFile } from 'node:fs/promises';

const here = import.meta.dirname; // was __dirname
const config = JSON.parse(await readFile(new URL('./config.json', import.meta.url), 'utf8'));
```

The `node:` prefix marks a built-in module. It can't be confused with an installed package of the same name.

## A module runs once

The first import runs the file and keeps the result. Every later import gets the same objects. That's why one `env` or one database connection can be shared just by importing it. It also means that code at the top of a file runs as soon as anyone imports it, including in tests.

## `package.json`

```json
{
  "type": "module",
  "engines": { "node": ">=22" },
  "scripts": {
    "dev": "tsx watch src/server.ts",
    "build": "tsc -p tsconfig.build.json",
    "start": "node dist/server.js"
  },
  "dependencies": { "express": "^5.3.0" },
  "devDependencies": { "vitest": "^3.2.7" }
}
```

- `dependencies` are needed to run. `devDependencies` are needed to build and test, and `npm ci --omit=dev` leaves them out.
- `npx name` runs a tool that's installed in the project.

## Version ranges

| Written | Allows |
| --- | --- |
| `^5.3.0` | 5.3.0 up to, but not including, 6.0.0 |
| `~5.3.0` | 5.3.x only |
| `5.3.0` | Exactly this |
| `^0.4.2` | 0.4.x only. Below 1.0, the middle number counts as breaking |

`package.json` holds the range. `package-lock.json` holds the exact version of everything that was installed, including the packages your packages use. **Commit it.**

- `npm install` may update the lock file. Use it when changing dependencies.
- `npm ci` installs exactly what's in the lock file, and fails if it doesn't match `package.json`. Use it in CI and Docker.

## Several packages in one repo

TaskFlow keeps its API and web app together with npm workspaces. The top `package.json` lists the folders, there's one lock file, and `-w` picks one:

```bash
npm test -w api
```

## Before adding a package

Node already has `fetch`, a test runner, `crypto.randomUUID()`, `parseArgs`, and `--env-file` for loading settings. Each dependency is code you didn't read that runs with your permissions.

## In one line

The lock file is what you run. `package.json` is what you'd accept.
