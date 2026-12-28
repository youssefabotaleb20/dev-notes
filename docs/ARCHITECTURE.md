# Development notes architecture

A static site: Markdown goes in, HTML comes out, and there's no server or database. The [README](../README.md) covers setup and how to add a topic.

## Components

| Part | What it does |
| --- | --- |
| `src/content/docs/` | The notes. The folder path is the page's address |
| `src/library.mjs` | The list of topics and my level in each. Builds the sidebar and the home page |
| `src/repos.mjs` | The public repos the notes quote, each pinned to a commit |
| `src/demos/react/` | Live React examples, one file each |
| `src/demos/sql/` | The query box, and the practice database it starts from (`clinic.sql`) |
| `src/components/Demo.astro` | Shows a demo above its own source |
| `src/components/Source.astro` | Credits quoted code and links to its exact lines on GitHub |
| `src/components/Answer.astro` | A practice answer, hidden until opened |
| `src/components/Library.astro`, `Marker.astro` | The home page and its highlighter |
| `src/components/Footer.astro` | Starlight's footer plus the portfolio line |
| `src/styles/theme.css` | Colours, fonts and demo controls |
| `templates/topic/` | A blank topic to copy. Not part of the site |
| `test/` | Tests for the demos and for every query in the SQL notes |

## Data flow

1. `npm run build` reads the notes and `src/library.mjs` and writes one HTML page per note.
2. A page with a demo imports the component twice: once to run it, and once as text (`?raw`) to show it. The code on the page is therefore always the code that's running.
3. The links validator checks every internal link and heading, and fails the build if one is broken.
4. Pagefind indexes the finished pages. Search runs in the browser against that index.
5. In the browser, only pages with a demo load React, and only when the demo scrolls into view.
6. A query box downloads SQLite (about 690 KB, once) when someone first presses Run. Every run builds the practice database again in memory, so nothing can be broken and nothing leaves the browser.

Nothing a visitor does is stored or sent anywhere, apart from the theme choice, which stays in their browser.

## Structure of a topic

Every topic has the same six parts: overview, core ideas (one page each), how I used it, pitfalls, practice and cheat sheet. The fixed shape means you always know where to look, and writing a new topic starts from a known outline.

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
| Tests | Demos and SQL queries only | **Testing prose pages:** the build already catches broken links and type errors |
| SQL examples | SQLite in the browser | **A real MySQL server:** it costs money, and strangers' queries would need guarding. The example project uses MySQL, so the boxes stick to queries that work in both, and the notes name the differences |
| Bugs in the notes | Only ones that are fixed, avoided, or already listed as a known limit in the project's own docs | **Every bug found while writing:** pointing at open problems in live sites helps nobody. The lesson goes in as a general exercise |
| Typeface | Atkinson Hyperlegible | It was drawn to keep similar letters apart, which suits long reading and code. Self-hosted, so no outside requests |

## Known limits

- **Quoted code doesn't update itself.** It shows the project at the pinned commit. To refresh it, change the commit in `src/repos.mjs` and recheck each quote from that repo.
- **The address prefix is written into links.** Renaming the repo means replacing `/dev-notes/` in the notes. The links validator lists any that were missed.
- **`npm audit` reports issues in `svgo`'s dependencies,** which Astro uses while building. They concern untrusted input, and the build only reads files from this repo. Nothing from them reaches the site. Remove this line once Astro updates.
