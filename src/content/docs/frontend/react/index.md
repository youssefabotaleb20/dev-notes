---
title: React
description: What React is, when to use it, when not to, and the order to read these notes in.
---

React is a JavaScript library for building interfaces out of components. A component is a function that takes data and returns a description of the screen. When the data changes, React calls the function again and updates only the parts of the page that differ.

The idea to hold on to is **UI = f(state)**. You don't write "add this row, then hide that button". You describe the screen for a given state, and React works out the steps.

These notes use React 19. The demos on these pages run 19.3.

## When to use it

- The screen changes a lot in response to the user: boards, dashboards, editors, multi-step forms.
- The same pieces appear in many places and need to stay consistent.
- Several parts of the page show the same data and must agree.

## When not to

- **Mostly text pages.** A blog or a landing page can be plain HTML, or a tool like Astro that sends no JavaScript by default. This site is Astro, with React only inside the demos.
- **One small interaction.** A menu toggle doesn't justify a library.
- **You want everything decided for you.** React covers the view only. Routing, data fetching and builds come from other tools, or from a framework such as Next.js.

## The vocabulary

| Word | Meaning |
| --- | --- |
| **Component** | A function that returns JSX |
| **Props** | The inputs a parent passes in. Read-only |
| **State** | Data a component remembers between renders |
| **Render** | React calling your component to find out what the screen should be |
| **Commit** | React applying the differences to the page |
| **Hook** | A function starting with `use` that connects a component to a React feature |
| **Effect** | Code that keeps something outside React in step with your state |

## Reading order

Each idea builds on the one before it.

1. [Rendering](/dev-notes/frontend/react/ideas/rendering/): what happens when a component runs
2. [State](/dev-notes/frontend/react/ideas/state/): why a value looks out of date, and what to keep in state
3. [Lists and keys](/dev-notes/frontend/react/ideas/lists-and-keys/): how React decides that something is the same thing
4. [Building with components](/dev-notes/frontend/react/ideas/composition/): holes instead of switches
5. [Forms](/dev-notes/frontend/react/ideas/forms/): reading, checking, sending once
6. [Effects](/dev-notes/frontend/react/ideas/effects/): working with the world outside React
7. [Refs](/dev-notes/frontend/react/ideas/refs/): values that don't cause a render, and access to the page
8. [Custom hooks](/dev-notes/frontend/react/ideas/custom-hooks/): behaviour with a name
9. [Context and stores](/dev-notes/frontend/react/ideas/context-and-stores/): sharing data without passing it through every level
10. [Server data](/dev-notes/frontend/react/ideas/server-data/): loading, caching and optimistic updates
11. [Errors and loading](/dev-notes/frontend/react/ideas/errors-and-loading/): what people see when something is slow or breaks
12. [Performance](/dev-notes/frontend/react/ideas/performance/): what's worth optimising and what isn't
13. [Server Components](/dev-notes/frontend/react/ideas/server-components/): Suspense, streaming and Server Actions

## Official docs

[react.dev](https://react.dev/learn) is the reference. If it disagrees with these notes, trust it.
