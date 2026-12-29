# Development notes

Course-style notes on the tools I build with. Each topic explains the core ideas with demos you can run on the page, shows how I used them in my own projects, and lists the bugs I hit.

**Live site:** https://youssefabotaleb20.github.io/dev-notes/

It's a portfolio project and a study tool, not official documentation. Every page says so at the bottom.

## Topics

The [home page](https://youssefabotaleb20.github.io/dev-notes/) lists every topic, and `src/library.mjs` is the source of that list. There are two kinds:

- **Full courses** for the main skills: an overview, one page for each core idea, how I used it, pitfalls, practice with answers, and a cheat sheet.
- **Single pages** for smaller tools, with the same parts on one page.

A topic is listed once it's written, so there are no empty pages.

## Stack

- [Astro](https://astro.build) with [Starlight](https://starlight.astro.build): static pages, navigation, search (Pagefind), light and dark themes
- React 19 for the live demos only
- A small runner that executes the JavaScript examples in a web worker, so you can change them and run them
- Sandboxed frames that show HTML and CSS examples as you edit them
- [sql.js](https://sql.js.org): SQLite in the browser, for the query boxes in the SQL notes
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
| `npm run check:quotes` | Compare every quoted piece of code with its source on GitHub |
| `npm test` | Check that the demos behave the way the notes say, run every query in the SQL notes, and run every example that shows its output (needs `python3`) |

There are no environment variables.

## Edit a note

Notes are Markdown files in `src/content/docs/`. Open one, change it, save, and the page updates in `npm run dev`. Files ending in `.mdx` can also hold a live demo or a hidden answer.

## Add a core idea to a course

Add a file to the course's `ideas/` folder and set `order` in its first lines. If it goes in the middle, raise the `order` of those after it. Then add it to the reading order on the course's `index` page.

## Add a topic

1. Copy a template. For a full course: `cp -r templates/topic src/content/docs/backend/nodejs`. For a smaller tool: `cp templates/page.mdx src/content/docs/backend/stripe.mdx`
2. Replace `TOPIC` and `SECTION` in the copied files and write the notes.
3. Add the topic to `src/library.mjs`, with `kind: 'course'` or `kind: 'page'`. The sidebar and the home page both read that list.
4. If you quoted code, run `npm run check:quotes`.

The templates explain what goes in each part. Four rules:

- **Public code only.** Quote code from public repos. Anything from private or client work stays out, or becomes a generic example.
- **Tested output.** Show what an example prints with `// → 3` in JavaScript or `# → 3` in Python, and `npm test` runs it and compares. Wrap a JavaScript block in `<Run>` to make it run on the page, and an HTML block in `<Preview>` to show the page it makes.
- **Real pitfalls only.** "Pitfalls" lists bugs that happened in a project. Mistakes that are only common go under "Common mistakes".
- **No invented experience.** If no public project uses the tool, write a worked example and say that's what it is.

To change how well I know a topic, edit its `level` in `src/library.mjs`: 1 is learning, 2 is comfortable, 3 is can teach.

## Deploy

Every push to `main` runs the tests and the build, then publishes the site to GitHub Pages.

## How it works

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).
