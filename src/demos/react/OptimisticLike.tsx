import { useOptimistic, useState, useTransition } from 'react';

/** A pretend server: one second, then yes or no. */
const saveLike = (liked: boolean, fail: boolean) =>
  new Promise<boolean>((resolve, reject) => {
    setTimeout(() => (fail ? reject(new Error('The server said no')) : resolve(liked)), 1000);
  });

export default function OptimisticLike() {
  const [liked, setLiked] = useState(false); // what the server last confirmed
  const [shown, setShown] = useOptimistic(liked); // what the visitor sees
  const [fail, setFail] = useState(false);
  const [error, setError] = useState('');
  const [isPending, startTransition] = useTransition();

  function toggle() {
    setError('');
    startTransition(async () => {
      setShown(!liked); // at once
      try {
        const saved = await saveLike(!liked, fail);
        startTransition(() => setLiked(saved));
      } catch (e) {
        setError((e as Error).message); // `shown` falls back to `liked` by itself
      }
    });
  }

  return (
    <div className="demo-row">
      <button onClick={toggle} disabled={isPending} aria-pressed={shown}>
        {shown ? 'Liked' : 'Like'}
      </button>
      <label>
        <input type="checkbox" checked={fail} onChange={(e) => setFail(e.target.checked)} /> Make the server refuse
      </label>
      <span role="status">{isPending ? 'Saving' : error}</span>
    </div>
  );
}
