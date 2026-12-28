import { useState } from 'react';

export default function SnapshotCounter() {
  const [count, setCount] = useState(0);

  function addThreeWrong() {
    setCount(count + 1); // count is 0 for this whole render,
    setCount(count + 1); // so all three calls ask for 1
    setCount(count + 1);
  }

  function addThree() {
    setCount((c) => c + 1); // each call gets the result of the one before
    setCount((c) => c + 1);
    setCount((c) => c + 1);
  }

  return (
    <div className="demo-row">
      <output>{count}</output>
      <button onClick={addThreeWrong}>Add 3 with count + 1</button>
      <button onClick={addThree}>Add 3 with an updater</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}
