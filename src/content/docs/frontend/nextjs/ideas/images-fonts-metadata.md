---
title: Images, fonts and metadata
description: Pictures that don't jump, fonts that don't flash, and what search engines and previews read.
sidebar:
  order: 10
---

## Images

```tsx
import Image from 'next/image';
import photo from './team.jpg';

<Image src={photo} alt="The team at the front desk" sizes="(min-width: 768px) 50vw, 100vw" />
```

It makes smaller versions in a modern format, loads them when they come near the screen, and reserves the space so nothing jumps.

- For an address instead of an import, give `width` and `height`, or `fill` inside a box with a position and a size.
- **`sizes` says how wide it will be shown.** Leave it out on a responsive image, and phones may get the desktop version.
- The large image at the top shouldn't load late. Give it `loading="eager"` and `fetchPriority="high"`. (Older code says `priority`.)
- Images from another site need its address in `images.remotePatterns`. Hosts may also count and limit how many images they convert.

## Fonts

```tsx
import { Instrument_Sans } from 'next/font/google';

const body = Instrument_Sans({ subsets: ['latin'], variable: '--font-body' });
// <html className={body.variable}>
```

The files are downloaded during the build and served from your own site, so visitors make no request to Google. It also adjusts the replacement font, so that the text hardly moves when the real one arrives.

## Metadata

```tsx
// app/layout.tsx
export const metadata: Metadata = {
  metadataBase: new URL('https://example.com'),
  title: { default: 'Lumen', template: '%s | Lumen' },
  description: 'Uptime monitoring for small teams',
};
```

```tsx
// app/blog/[slug]/page.tsx
export async function generateMetadata({ params }: PageProps<'/blog/[slug]'>): Promise<Metadata> {
  const post = await getPost((await params).slug);
  return { title: post?.title, alternates: { canonical: `/blog/${post?.slug}` } };
}
```

A page's `title` goes into the template. `metadataBase` turns short addresses into full ones, which previews need.

## Files that become addresses

| File in `app/` | Becomes |
| --- | --- |
| `icon.svg`, `apple-icon.png` | The tab and home screen icons |
| `opengraph-image.tsx` or `.png` | The picture in a shared link |
| `sitemap.ts` | `/sitemap.xml` |
| `robots.ts` | `/robots.txt` |
| `manifest.ts` | What an installed site is called and looks like |

Pages behind a login should say `robots: { index: false }`. `robots.txt` alone only asks crawlers not to look. It doesn't keep an address out of the results.

## In one line

Use the built-in image and font tools, give every public page its own title and description, and let files make the rest.
