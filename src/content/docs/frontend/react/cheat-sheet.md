---
title: React cheat sheet
description: Hooks, patterns and rules on one page.
sidebar:
  label: Cheat sheet
---

## Hooks

| Hook | Use it for |
| --- | --- |
| `useState(initial)` | A value that's on the screen |
| `useReducer(reducer, initial)` | Several values that change together |
| `useRef(initial)` | A DOM element, or a value that shouldn't cause a render |
| `useEffect(fn, deps)` | Staying in step with something outside React |
| `useLayoutEffect(fn, deps)` | Measuring before the browser paints |
| `useEffectEvent(fn)` | Reading the latest values from inside an effect (19.2+) |
| `useContext(Context)` | Reading the nearest provider's value |
| `useSyncExternalStore(subscribe, get)` | Subscribing to a store outside React |
| `useMemo(fn, deps)` | Keeping a slow result |
| `useCallback(fn, deps)` | Keeping a function the same for a `memo` child |
| `useDeferredValue(value)` | Letting a slow part lag behind |
| `useTransition()` | Marking an update as not urgent |
| `useId()` | An id for labels that matches on server and client |
| `useOptimistic(value)` | Showing a result before the server confirms it |
| `useActionState(action, initial)` | A form action's result and pending state |
| `useFormStatus()` | Whether the form around you is being sent (from `react-dom`) |
| `use(promiseOrContext)` | Reading a promise or context. Can be called inside a condition |

## Rules of hooks

- Call them at the top level of a component or another hook. Not in loops, conditions or event handlers. `use` is the exception.
- List every value an effect uses in its dependencies.
- Never read or write `ref.current` while rendering.

## State

```tsx
setCount((c) => c + 1);                                     // from the previous value
setUser((u) => ({ ...u, name }));                           // object
setItems((list) => [...list, item]);                        // add
setItems((list) => list.filter((i) => i.id !== id));        // remove
setItems((list) => list.map((i) => (i.id === id ? next : i))); // change one
const [data] = useState(() => readStorage());               // slow first value
```

## Effect with cleanup

```tsx
useEffect(() => {
  const id = setInterval(tick, 1000);
  return () => clearInterval(id);
}, []);
```

## Common types

```tsx
type Props = { title: string; children: React.ReactNode; onPick?: (id: string) => void };
type ButtonProps = React.ComponentProps<'button'> & { loading?: boolean };

const input = useRef<HTMLInputElement>(null);
const onChange = (e: React.ChangeEvent<HTMLInputElement>) => setText(e.target.value);
```

## Conditional rendering

```tsx
{isOpen && <Panel />}
{items.length > 0 && <List items={items} />} {/* `items.length &&` would print 0 */}
{error ? <Alert /> : <Content />}
```

## Quick decisions

| Question | Answer |
| --- | --- |
| Can I calculate it? | Don't store it |
| Did the user cause it? | Event handler, not an effect |
| Is it on the screen? | State. Otherwise a ref |
| Is it from a server? | Query cache |
| Does it change many times a second? | External store or a ref |
| Need to reset a component? | Change its `key` |
