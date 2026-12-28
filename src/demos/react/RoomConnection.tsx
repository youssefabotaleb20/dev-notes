import { useEffect, useState } from 'react';

export default function RoomConnection() {
  const [room, setRoom] = useState('design');
  const [draft, setDraft] = useState('');
  const [log, setLog] = useState<string[]>([]);

  useEffect(() => {
    // Stands in for opening a real connection, such as a WebSocket.
    setLog((lines) => [...lines, `Connected to ${room}`]);
    return () => setLog((lines) => [...lines, `Disconnected from ${room}`]);
  }, [room]); // typing in the draft re-renders, but doesn't reconnect

  return (
    <div>
      <div className="demo-row">
        <label>
          Room{' '}
          <select value={room} onChange={(e) => setRoom(e.target.value)}>
            <option>design</option>
            <option>backend</option>
          </select>
        </label>
        <label>
          Draft <input value={draft} onChange={(e) => setDraft(e.target.value)} />
        </label>
      </div>
      <ol aria-label="Connection log">
        {log.map((line, i) => (
          <li key={i}>{line}</li>
        ))}
      </ol>
    </div>
  );
}
