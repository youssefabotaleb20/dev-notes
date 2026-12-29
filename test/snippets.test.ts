// @vitest-environment node
/**
 * Runs the examples in the notes and compares what they print with what the notes say they print.
 * An example opts in by showing its output in comments: "// → 3" in JavaScript, "# → 3" in Python.
 */
import { execFile } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
import { promisify } from 'node:util';
import { describe, expect, it } from 'vitest';

const DOCS = 'src/content/docs';
const LANGUAGES = [
  { fence: 'js', command: 'node', args: ['--input-type=module', '-e'], comment: '//' },
  { fence: 'python', command: 'python3', args: ['-I', '-c'], comment: '#' },
];
const run = promisify(execFile);

const files = readdirSync(DOCS, { recursive: true, encoding: 'utf8' }).filter((file) => /\.mdx?$/.test(file));
const examples = files.flatMap((file) => {
  const text = readFileSync(`${DOCS}/${file}`, 'utf8');
  return LANGUAGES.flatMap(({ fence, comment, ...how }) =>
    [...text.matchAll(new RegExp(`^( *)\`\`\`${fence}[^\\n]*\\n([\\s\\S]*?)^ *\`\`\``, 'gm'))]
      .map(([, indent, body], i) => ({
        name: `${file}, ${fence} block ${i + 1}`,
        code: body.replaceAll(new RegExp(`^${indent}`, 'gm'), ''),
        ...how,
      }))
      .map((example) => ({
        ...example,
        expected: [...example.code.matchAll(new RegExp(`${comment} → (.*)$`, 'gm'))].map((match) => match[1]),
      }))
      .filter((example) => example.expected.length > 0),
  );
});

describe.concurrent('examples print what the notes say', () => {
  it.each(examples)('$name', async ({ code, command, args, expected }) => {
    const { stdout } = await run(command, [...args, code], { env: { PATH: process.env.PATH, NO_COLOR: '1' } });
    expect(stdout.trimEnd().split('\n')).toEqual(expected);
  }, 20_000);
});
