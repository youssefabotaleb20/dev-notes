/**
 * Compares every quoted piece of code with the file it came from, at the pinned commit.
 * Each quoted line must appear, in order, inside the lines the credit names. Lines with an ellipsis (…) stand
 * for skipped code. Needs the network, so it isn't part of the build: run it after adding or repinning a quote.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { REPOS } from '../src/repos.mjs';

const DOCS = 'src/content/docs';
const files = readdirSync(DOCS, { recursive: true }).filter((file) => file.endsWith('.mdx'));
const cache = new Map();

async function source(repo, path) {
  const { repo: slug, commit } = REPOS[repo];
  const url = `https://raw.githubusercontent.com/youssefabotaleb20/${slug}/${commit}/${path}`;
  if (!cache.has(url)) {
    cache.set(url, fetch(url).then((res) => (res.ok ? res.text() : Promise.reject(new Error(`${res.status} ${url}`)))));
  }
  return (await cache.get(url)).split('\n');
}

let checked = 0;
let failed = 0;
for (const file of files) {
  const text = readFileSync(`${DOCS}/${file}`, 'utf8');
  // A fenced block, a blank line, then its credit.
  const quotes = text.matchAll(/^( *)```[^\n]*\n((?:(?!^ *```)[^\n]*\n)*?) *```\n\s*<Source repo="(\w+)" path="([^"]+)" lines="(\d+)(?:-(\d+))?"/gm);
  for (const [, , code, repo, path, from, to = from] of quotes) {
    checked++;
    const range = (await source(repo, path)).slice(Number(from) - 1, Number(to)).map((line) => line.trim());
    let at = 0;
    for (const line of code.split('\n').map((l) => l.trim())) {
      if (!line || line.includes('…')) continue;
      const found = range.indexOf(line, at);
      if (found === -1) {
        failed++;
        console.error(`${file}: not in ${repo}/${path} lines ${from}-${to}:\n  ${line}`);
        break;
      }
      at = found + 1;
    }
  }
  const credits = text.match(/<Source /g)?.length ?? 0;
  const matched = text.match(/```\n\s*<Source /g)?.length ?? 0;
  if (credits !== matched) {
    failed++;
    console.error(`${file}: a credit has no code block right above it`);
  }
}
console.log(`${checked} quotes checked, ${failed} wrong`);
process.exitCode = failed ? 1 : 0;
