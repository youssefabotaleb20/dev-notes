import { memo, useDeferredValue, useState } from 'react';

export default function DeferredFilter() {
  const [text, setText] = useState('');
  const [defer, setDefer] = useState(true);
  const deferredText = useDeferredValue(text);

  return (
    <div>
      <div className="demo-row">
        <label>
          Filter <input value={text} onChange={(e) => setText(e.target.value)} />
        </label>
        <label>
          <input type="checkbox" checked={defer} onChange={(e) => setDefer(e.target.checked)} /> Use the deferred value
        </label>
      </div>
      <SlowList text={defer ? deferredText : text} />
    </div>
  );
}

// memo matters: without it the list re-renders on every keystroke, deferred value or not.
const SlowList = memo(function SlowList({ text }: { text: string }) {
  const rows = Array.from({ length: 150 }, (_, i) => `Task ${i + 1}`).filter((row) => row.includes(text));
  return (
    <ul aria-label="Tasks" className="demo-scroll">
      {rows.map((row) => (
        <SlowRow key={row} text={row} />
      ))}
    </ul>
  );
});

function SlowRow({ text }: { text: string }) {
  const start = performance.now();
  while (performance.now() - start < 1) {
    // One millisecond of pretend work per row.
  }
  return <li>{text}</li>;
}
