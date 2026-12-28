# Development notes

Course-style notes on the tools I build with. Each topic explains the core ideas with demos you can run on the page, shows how I used them in my own projects, and lists the bugs I hit.

**Live site:** not published yet. It will be at `https://youssefabotaleb20.github.io/dev-notes/`.

It's a portfolio project and a study tool, not official documentation. Every page says so at the bottom.

## Topics

| Topic | Status |
| --- | --- |
| React | Written: 9 core ideas, 5 live demos, 5 project examples, 7 pitfalls, practice, cheat sheet |

A topic is added when a project uses the tool, so there are no empty pages.

## Stack

- [Astro](https://astro.build) with [Starlight](https://starlight.astro.build): static pages, navigation, search (Pagefind), light and dark themes
- React 19 for the live demos only
- Vitest and React Testing Library
- GitHub Actions and GitHub Pages

## Run it locally

You need Node.js 22.23.4 or newer.

```bash
npm install
npm run dev      # http://localhost:4321/dev-notes/
```

| Command | What it does |
| --- | --- |
| `npm run build` | Type check, build to `dist/`, and fail on any broken internal link |
| `npm run preview` | Serve the built site. Search only works here, not in `npm run dev` |
| `npm test` | Check that the demos behave the way the notes say |

There are no environment variables.

## Edit a note

Notes are Markdown files in `src/content/docs/`. Open one, change it, save, and the page updates in `npm run dev`. Files ending in `.mdx` can also hold a live demo or a hidden answer.

## Add a topic

1. Copy the template: `cp -r templates/topic src/content/docs/backend/nodejs`
2. Replace `TOPIC` and `SECTION` in the copied files and write the notes.
3. Add the topic to `src/library.mjs`. The sidebar and the home page both read that list.

The template explains what goes in each part. Two rules:

- **Public code only.** Quote code from public repos. Anything from private or client work stays out, or becomes a generic example.
- **Real pitfalls only.** A bug goes in if it happened in a project.

To change how well I know a topic, edit its `level` in `src/library.mjs`: 1 is learning, 2 is comfortable, 3 is can teach.

## Deploy

Pushing to `main` runs the tests and the build. Once the repo is public and GitHub Pages is on (Settings, Pages, Source: GitHub Actions), the same workflow also publishes the site.

## How it works

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).
