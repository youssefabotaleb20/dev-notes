/** Runs every query box in the SQL notes, and checks the box itself. */
import { readFileSync, globSync } from 'node:fs';
import { afterEach, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SqlBox from '../src/demos/sql/SqlBox';
import { openClinic } from '../src/demos/sql/database';

afterEach(cleanup);

const boxes = globSync('src/content/docs/data/sql/**/*.mdx').flatMap((file) =>
  [...readFileSync(file, 'utf8').matchAll(/<SqlBox client:visible query=\{`(.*?)`\} \/>/gs)].map((m) => ({ file, query: m[1] })),
);

it('every query in the notes runs, except the one that shows a refused insert', async () => {
  expect(boxes.length).toBeGreaterThan(20);
  const refused: string[] = [];
  for (const { file, query } of boxes) {
    const db = await openClinic();
    try {
      db.exec(query);
    } catch (err) {
      refused.push(`${file}: ${(err as Error).message}`);
    }
    db.close();
  }
  expect(refused).toEqual(['src/content/docs/data/sql/ideas/tables-and-rules.mdx: FOREIGN KEY constraint failed']);
});

it('shows rows, changed rows and errors, and starts fresh on every run', async () => {
  const user = userEvent.setup();
  render(<SqlBox query="DELETE FROM patients WHERE id = 5" />);
  const run = () => user.click(screen.getByRole('button', { name: 'Run' }));
  await run();
  expect(await screen.findByText('Done. Rows changed: 1')).toBeTruthy();

  const box = screen.getByRole('textbox');
  await user.clear(box);
  await user.type(box, 'SELECT name, phone FROM patients WHERE id = 5');
  await run();
  expect(await screen.findByRole('cell', { name: 'Adam' })).toBeTruthy();
  expect(screen.getByRole('cell', { name: 'NULL' })).toBeTruthy();

  await user.clear(box);
  await user.type(box, 'SELEC');
  await run();
  expect(await screen.findByText(/The database refused it/)).toBeTruthy();
});
