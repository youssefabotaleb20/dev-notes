---
title: Rendering
description: Components, props, and what React does between a state change and the screen.
sidebar:
  order: 1
---

A component is a function. **Rendering is React calling that function.** Nothing on the page changes until React has compared the result with the last one.

```tsx
function Greeting({ name }: { name: string }) {
  return <h1>Hello, {name}</h1>;
}

<Greeting name="Sara" />;
```

`<Greeting name="Sara" />` doesn't call the function. It creates a small object saying "a Greeting goes here, with these props". React calls the function when it gets there.

## The three steps

1. **Trigger.** The first render, or a state change somewhere.
2. **Render.** React calls the component, then every component inside it, and builds a tree of what the screen should look like.
3. **Commit.** React compares that tree with the previous one and changes only the DOM nodes that differ.

So a re-render is not a page update. If the output is the same, React touches nothing.

## What makes a component render again

- Its own state changed.
- Its parent rendered.
- A context it reads changed.

Changed props are not on the list. When a parent renders, its children render too, whether their props changed or not. That's normal and usually cheap. [Performance](/dev-notes/frontend/react/ideas/performance/) covers the cases where it isn't.

## Keep rendering pure

Given the same props and state, a component must return the same thing and change nothing outside itself. React may call it twice, pause it, or throw a result away.

```tsx
// Wrong: every render changes something outside the component.
let visits = 0;
function Counter() {
  visits += 1;
  return <p>{visits} visits</p>;
}
```

In development, `<StrictMode>` renders every component twice to make this kind of bug visible. Side effects belong in event handlers first, and in [effects](/dev-notes/frontend/react/ideas/effects/) when there's no event to hang them on.

## Composition

Components take other components through `children`, so a wrapper doesn't need to know what it wraps:

```tsx
function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
```

`children` can also be a function, when the wrapper has something to hand over. TaskFlow's `Modal` passes its own `close` function to whatever is inside, so any button in the dialog can run the closing animation. See [How I used it](/dev-notes/frontend/react/how-i-used-it/#a-modal-built-on-the-browsers-own-dialog).

## In one line

Render works out what the screen should be; commit makes it so.
