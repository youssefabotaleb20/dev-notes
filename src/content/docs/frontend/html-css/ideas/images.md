---
title: Images
description: Sharp on every screen, light to download, and no jumping while they load.
sidebar:
  order: 11
---

```html
<img
  src="/room-800.webp"
  srcset="/room-400.webp 400w, /room-800.webp 800w, /room-1600.webp 1600w"
  sizes="(min-width: 640px) 50vw, 100vw"
  width="1600" height="1200"
  loading="lazy"
  alt="A long table by a window, set for twelve"
/>
```

- **`srcset`** lists what you have. **`sizes`** says how wide the image will be on the page. The browser picks, and knows about sharp screens and slow connections.
- **`width` and `height`** give the shape, so that the browser keeps the place free. Without them, the text jumps when the image arrives.
- **`loading="lazy"`** waits until the reader is close. Don't use it for the large image at the top. Give that one `fetchpriority="high"`.

```css
img { max-width: 100%; height: auto; }
```

## Alt text

Say what the image tells the reader. Imagine you're reading the page to someone on the phone.

| Image | `alt` |
| --- | --- |
| A photo that shows something | What matters in it: "The dining room at sunset" |
| Decoration | `alt=""`, empty but present |
| A picture that is a link or a button | Where it leads: "Home" |
| A chart | The result: "Sales doubled in June", with the numbers nearby |

If `alt` is missing completely, some screen readers read out the file name.

## Which format

| | For |
| --- | --- |
| **SVG** | Icons, logos, drawings. Always sharp |
| **AVIF, WebP** | Photos. Much smaller than JPEG |
| **PNG** | Screenshots with small text, if WebP isn't an option |
| **MP4, WebM** | Anything that moves. A GIF is ten times as large |

```html
<picture>
  <source type="image/avif" srcset="/room.avif" />
  <img src="/room.webp" alt="…" width="1600" height="1200" />
</picture>
```

## Filling a box

```css
.cover { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; object-position: 50% 30%; }
```

`cover` fills the box and cuts off the rest. `contain` shows everything and may leave space.

## Icons

Put small SVGs straight into the HTML with `fill="currentColor"`, and they take the colour of the text. If there's text beside it, hide the icon with `aria-hidden="true"`. If there isn't, name the **button** with `aria-label`.

## In one line

Give each image a size, a few widths to choose from and an alt text that says what it tells.
