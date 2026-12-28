import { useId, useState } from 'react';
import type { Database, QueryExecResult } from 'sql.js';
import wasmUrl from 'sql.js/dist/sql-wasm-browser.wasm?url';
import { openClinic } from './database';

const totalChanges = (db: Database) => Number(db.exec('SELECT total_changes()')[0].values[0][0]);

type Outcome = { tables: QueryExecResult[]; changed: number } | { error: string };

/** An editable query over the practice database. Every run starts from a new copy, so nothing can be broken. */
export default function SqlBox({ query }: { query: string }) {
  const [text, setText] = useState(query.trim());
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [running, setRunning] = useState(false);
  const id = useId();

  async function run() {
    setRunning(true);
    try {
      const db = await openClinic(() => wasmUrl);
      try {
        const before = totalChanges(db);
        const tables = db.exec(text);
        setOutcome({ tables, changed: totalChanges(db) - before });
      } finally {
        db.close();
      }
    } catch (err) {
      setOutcome({ error: err instanceof Error ? err.message : String(err) });
    } finally {
      setRunning(false);
    }
  }

  return (
    <div className="not-content sql-box">
      <label htmlFor={id}>Try it: change the query and run it</label>
      <textarea
        id={id}
        value={text}
        rows={text.split('\n').length}
        spellCheck={false}
        autoCapitalize="off"
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) void run();
        }}
      />
      <div className="demo-row">
        <button onClick={() => void run()} disabled={running}>
          {running ? 'Running…' : 'Run'}
        </button>
        <button onClick={() => { setText(query.trim()); setOutcome(null); }}>Reset</button>
      </div>
      <div role="status">{outcome && <Result outcome={outcome} />}</div>
    </div>
  );
}

function Result({ outcome }: { outcome: Outcome }) {
  if ('error' in outcome) return <p>The database refused it: {outcome.error}</p>;
  if (!outcome.tables.length) return <p>{outcome.changed ? `Done. Rows changed: ${outcome.changed}` : 'No rows.'}</p>;
  return outcome.tables.map(({ columns, values }, i) => (
    <div key={i} className="sql-table" tabIndex={0} role="region" aria-label="Result">
      <table>
        <thead>
          <tr>{columns.map((name, c) => <th key={c}>{name}</th>)}</tr>
        </thead>
        <tbody>
          {values.map((row, r) => (
            <tr key={r}>{row.map((cell, c) => <td key={c}>{cell === null ? <em>NULL</em> : String(cell)}</td>)}</tr>
          ))}
        </tbody>
      </table>
      <p>{values.length === 1 ? '1 row' : `${values.length} rows`}</p>
    </div>
  ));
}
