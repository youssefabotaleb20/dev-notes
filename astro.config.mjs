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
      description: 'Study notes on the tools and skills I build with: how each one works, how to use it, and what goes wrong.',
      sidebar,
      customCss: [
        '@fontsource-variable/atkinson-hyperlegible-next',
        '@fontsource-variable/atkinson-hyperlegible-mono',
        './src/styles/theme.css',
      ],
      components: {
        Head: './src/components/Head.astro',
        PageTitle: './src/components/PageTitle.astro',
        Footer: './src/components/Footer.astro',
      },
      expressiveCode: { styleOverrides: { borderRadius: '0.5rem', codeFontSize: '0.9375rem' } },
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/youssefabotaleb20/dev-notes' }],
      // A link to a missing page or heading fails the build.
      plugins: [linksValidator()],
    }),
  ],
});
