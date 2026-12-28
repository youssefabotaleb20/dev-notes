/** The notes make claims about what each demo does. These tests hold the demos to them. */
import { afterEach, expect, it } from 'vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import DeferredFilter from '../src/demos/react/DeferredFilter';
import KeyedLists from '../src/demos/react/KeyedLists';
import OptimisticLike from '../src/demos/react/OptimisticLike';
import RoomConnection from '../src/demos/react/RoomConnection';
import SnapshotCounter from '../src/demos/react/SnapshotCounter';

afterEach(cleanup);
const user = userEvent.setup();
const press = (name: string | RegExp) => user.click(screen.getByRole('button', { name }));

it('state: count + 1 three times adds 1, the updater adds 3', async () => {
  render(<SnapshotCounter />);
  await press(/count \+ 1/);
  expect(screen.getByRole('status').textContent).toBe('1');
  await press(/updater/);
  expect(screen.getByRole('status').textContent).toBe('4');
});

it('keys: a note stays with the row for index keys, and with the person for id keys', async () => {
  render(<KeyedLists />);
  await user.type(screen.getByLabelText(/Sara, keyed by index/), 'hi');
  await user.type(screen.getByLabelText(/Sara, keyed by id/), 'hi');
  await press(/Add Lina/);
  const value = (label: RegExp) => screen.getByLabelText<HTMLInputElement>(label).value;
  expect(value(/Lina, keyed by index/)).toBe('hi');
  expect(value(/Sara, keyed by index/)).toBe('');
  expect(value(/Sara, keyed by id/)).toBe('hi');
});

it('effects: disconnects before reconnecting, and ignores typing', async () => {
  render(<RoomConnection />);
  await user.type(screen.getByLabelText('Draft'), 'hello');
  await user.selectOptions(screen.getByLabelText('Room'), 'backend');
  const lines = within(screen.getByRole('list')).getAllByRole('listitem');
  expect(lines.map((line) => line.textContent)).toEqual([
    'Connected to design',
    'Disconnected from design',
    'Connected to backend',
  ]);
});

it('optimistic: shows the like at once, then keeps it or takes it back', async () => {
  render(<OptimisticLike />);
  await press('Like');
  screen.getByRole('button', { name: 'Liked' });
  await expect.poll(() => screen.getByRole<HTMLButtonElement>('button').disabled, { timeout: 2000 }).toBe(false);
  expect(screen.getByRole('button').textContent).toBe('Liked');

  await user.click(screen.getByRole('checkbox'));
  await press('Liked');
  expect(screen.getByRole('button').textContent).toBe('Like');
  await screen.findByText('The server said no', undefined, { timeout: 2000 });
  await expect.poll(() => screen.getByRole('button').textContent).toBe('Liked');
});

it('deferred: the list catches up with the text', async () => {
  render(<DeferredFilter />);
  await user.type(screen.getByLabelText('Filter'), '150');
  await expect.poll(() => screen.getAllByRole('listitem').length).toBe(1);
});
