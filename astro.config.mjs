import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import starlight from '@astrojs/starlight';
import linksValidator from 'starlight-links-validator';
import { sidebar } from './src/library.mjs';

export default defineConfig({
  site: 'https://youssefabotaleb20.github.io',
  base: '/dev-notes',
  integrations: [
    react(),
    starlight({
      title: 'Development notes',
      description: 'Course-style notes on the tools I build with, using code from my own projects.',
      sidebar,
      customCss: [
        '@fontsource-variable/atkinson-hyperlegible-next',
        '@fontsource-variable/atkinson-hyperlegible-mono',
        './src/styles/theme.css',
      ],
      components: { Footer: './src/components/Footer.astro' },
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/youssefabotaleb20/dev-notes' }],
      // A link to a missing page or heading fails the build.
      plugins: [linksValidator()],
    }),
  ],
});
