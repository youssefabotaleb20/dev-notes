# Development notes architecture

A static site: Markdown goes in, HTML comes out, and there's no server or database. The [README](../README.md) covers setup and how to add a topic.

## Components

| Part | What it does |
| --- | --- |
| `src/content/docs/` | The notes. The folder path is the page's address |
| `src/library.mjs` | The list of topics, my level in each and each subject's colour. Builds the sidebar and the home page |
| `src/repos.mjs` | The public repos the notes quote, each pinned to a commit |
| `src/demos/react/` | Live React examples, one file each |
| `src/demos/sql/` | The query box, and the practice database it starts from (`clinic.sql`) |
| `src/demos/js/run.ts`, `src/components/Run.astro` | Runs a JavaScript example, or the reader's own version of it, in a web worker |
| `src/components/Preview.astro` | Shows the page that an HTML and CSS example makes, in a frame without scripts, and follows the reader's changes |
| `src/components/Demo.astro` | Shows a demo above its own source |
| `src/components/Source.astro` | Credits quoted code and links to its exact lines on GitHub |
| `src/components/Answer.astro` | A practice answer, hidden until opened |
| `src/components/Flow.astro`, `Compare.astro` | A sequence drawn as connected stops, and a wrong and a right version together |
| `src/components/Library.astro`, `Marker.astro` | The home page and its highlighter |
| `src/components/Head.astro` | Starlight's page head plus the subject's highlighter colour |
| `src/components/PageTitle.astro` | The page heading: the topic, the place in the course, the title and what the page answers |
| `src/components/Footer.astro` | Starlight's footer plus the portfolio line |
| `src/styles/theme.css` | Colours, fonts and demo controls |
| `templates/` | A blank course (`topic/`) and a blank single page (`page.mdx`) to copy. Not part of the site |
| `scripts/check-quotes.mjs` | Compares every quote with its source at the pinned commit |
| `test/` | Tests for the demos, every query in the SQL notes, and every example that shows its output (`snippets.test.ts`) |

## Data flow

1. `npm run build` reads the notes and `src/library.mjs` and writes one HTML page per note.
2. A page with a demo imports the component twice: once to run it, and once as text (`?raw`) to show it. The code on the page is therefore always the code that's running.
3. The links validator checks every internal link and heading, and fails the build if one is broken.
4. Pagefind indexes the finished pages. Search runs in the browser against that index.
5. In the browser, only pages with a demo load React, and only when the demo scrolls into view.
6. A query box downloads SQLite (about 690 KB, once) when someone first presses Run. Every run builds the practice database again in memory, so nothing can be broken and nothing leaves the browser.
7. A **Run** button starts the example in a web worker made for that run and stops it after three seconds at most, so an endless loop can't freeze the page.

Nothing a visitor does is stored or sent anywhere, apart from the theme choice, which stays in their browser.

## Structure of a topic

There are two shapes, set by `kind` in `src/library.mjs`:

- **Course**, for the main skills. Six parts: overview, core ideas (one page each), how I used it, pitfalls, practice and cheat sheet.
- **Single page**, for smaller tools. The same parts as headings on one page.

The fixed shapes mean you always know where to look, and writing a new topic starts from a known outline. A topic that no public project uses has a worked example instead of "How I used it", and says so.

## Look

White paper, pen-blue ink and a pack of highlighters, one colour for each subject. The home page is an index marked up like a textbook: **colour** is the subject, **size** is how much there is to read, and **coverage** is my level. Inside a topic the same colour marks the live demos, the place in the sidebar and the one line worth remembering.

`Head.astro` sets one CSS variable, `--marker`, from the page's section. Everything else reads that variable, so a new subject needs only an entry in `src/library.mjs` and two colours in `theme.css`.

## Hosting

GitHub Pages, through `.github/workflows/site.yml`. Every push to `main` publishes the site once the tests and build pass. The site is served from `/dev-notes/`, set as `base` in `astro.config.mjs`. Links inside notes include that prefix.

## Key decisions

| Decision | Choice | What I turned down, and why |
| --- | --- | --- |
| Format | Markdown files in a repo | **A Notion-style editor app:** a large project of its own that would delay the writing. Worth another look after about 20 notes, if Markdown is what slows me down |
| Site tool | Astro Starlight | **Docusaurus:** sends React to every page. **A hand-built site:** search, navigation, dark mode and accessibility would all need building first |
| Organised by | Topic | **By project:** one skill appears in many projects, so notes would repeat. Project pages exist, but only link to topics |
| Example code | Quoted from public repos, pinned to a commit | **Linking to `main`:** line numbers move as the code changes, and the link would point at the wrong lines |
| Demo source | Imported from the running file | **Pasting it into the note:** the two copies would drift apart |
| Runnable JavaScript | A web worker on the page | **An embedded editor such as CodeSandbox:** loads a lot, and depends on another company staying up. **`eval` in the page:** an endless loop would freeze it |
| Live HTML and CSS | A sandboxed `iframe` with the example inside | **Putting the example into the page:** its styles would leak into the notes, and `@media` would look at the window instead of the example |
| Tests | Demos, SQL queries and examples that show output | **Testing prose pages:** the build already catches broken links and type errors |
| SQL examples | SQLite in the browser | **A real MySQL server:** it costs money, and strangers' queries would need guarding. The example project uses MySQL, so the boxes stick to queries that work in both, and the notes name the differences |
| Bugs in the notes | Only ones that are fixed, avoided, or already listed as a known limit in the project's own docs | **Every bug found while writing:** pointing at open problems in live sites helps nobody. The lesson goes in as a general exercise |
| Home page | One index of names | **A card for each topic:** with this many topics it becomes a wall of boxes that all look alike, and size and colour already say what a card would |
| Typeface | Atkinson Hyperlegible | It was drawn to keep similar letters apart, which suits long reading and code. Self-hosted, so no outside requests |

## Known limits

- **Not every example is tested on each change.** `npm test` runs the SQL boxes and the JavaScript and Python examples that show their output. Examples for other languages and tools (MySQL, PHP, C#, Docker, React and so on) were run once by hand while writing, so run them again when you edit them. The few that couldn't be run say so.
- **Quoted code doesn't update itself.** It shows the project at the pinned commit. To refresh it, change the commit in `src/repos.mjs` and run `npm run check:quotes`, which lists any quote that moved.
- **The address prefix is written into links.** Renaming the repo means replacing `/dev-notes/` in the notes. The links validator lists any that were missed.
- **`npm audit` reports issues in `svgo`'s dependencies,** which Astro uses while building. They concern untrusted input, and the build only reads files from this repo. Nothing from them reaches the site. Remove this line once Astro updates.
