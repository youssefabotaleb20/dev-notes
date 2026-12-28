import { useState } from 'react';

const START = [
  { id: 'a', name: 'Sara' },
  { id: 'b', name: 'Omar' },
];

export default function KeyedLists() {
  const [people, setPeople] = useState(START);

  function addFirst() {
    setPeople((list) => [{ id: crypto.randomUUID(), name: 'Lina' }, ...list]);
  }

  return (
    <div>
      <p>Type a note next to Sara in both lists, then add Lina to the top.</p>
      <button onClick={addFirst}>Add Lina to the top</button>
      <div className="demo-columns">
        <ul aria-label="Keyed by index">
          {people.map((person, index) => (
            <Row key={index} name={person.name} list="index" />
          ))}
        </ul>
        <ul aria-label="Keyed by id">
          {people.map((person) => (
            <Row key={person.id} name={person.name} list="id" />
          ))}
        </ul>
      </div>
    </div>
  );
}

function Row({ name, list }: { name: string; list: string }) {
  return (
    <li>
      <label>
        {name}, keyed by {list} <input placeholder="Note" />
      </label>
    </li>
  );
}
