---
title: HTML and CSS cheat sheet
description: Layouts, units and fixes on one page.
sidebar:
  label: Cheat sheet
---

## Layouts to copy

```css
/* centre anything */
.stage { display: grid; place-items: center; }

/* a page with a comfortable width */
.page { width: min(100% - 2rem, 70rem); margin-inline: auto; }

/* as many columns as fit */
.cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 16rem), 1fr)); gap: 1.5rem; }

/* sidebar and content */
.with-sidebar { display: grid; grid-template-columns: 15rem minmax(0, 1fr); gap: 2rem; }

/* a footer that stays at the bottom of short pages */
body { min-height: 100dvh; display: grid; grid-template-rows: auto 1fr auto; }

/* one line with "…", or three lines */
.one { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.three { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3; overflow: hidden; }

/* only for screen readers */
.sr-only { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
```

## A small start for any project

```css
*, *::before, *::after { box-sizing: border-box; }
html { color-scheme: light dark; -webkit-text-size-adjust: none; text-size-adjust: none; }
body { margin: 0; min-height: 100dvh; line-height: 1.5; font-family: system-ui, sans-serif; }
img, svg, video { display: block; max-width: 100%; height: auto; }
button, input, select, textarea { font: inherit; color: inherit; }
h1, h2, h3 { line-height: 1.1; text-wrap: balance; }
p { text-wrap: pretty; overflow-wrap: break-word; }
:focus-visible { outline: 3px solid currentColor; outline-offset: 3px; }
```

## When it looks wrong

| See | Try |
| --- | --- |
| Page scrolls sideways | `min-width: 0` on flex and grid children, `overflow-wrap: anywhere` on long words |
| Columns aren't equal | `minmax(0, 1fr)` |
| A small thing is stretched | `justify-self: start`, `align-self: start` |
| Round image is an egg | `flex: none`, `aspect-ratio: 1`, `object-fit: cover` |
| `sticky` doesn't stick | A `top` value, no `overflow` on parents, `align-self: start` |
| `z-index` does nothing | A parent makes its own group |
| Text jumps while loading | `width` and `height` on images |
| Bottom hidden on a phone | `svh` or `dvh` instead of `vh` |
| Link lands under the header | `scroll-padding-top` on `html` |
| A style is ignored | Look for the crossed-out rule in the developer tools |

## Units

`rem` for text and space, `ch` for line length, `%` and `fr` for columns, `svh` for full screens, `px` for thin lines.
