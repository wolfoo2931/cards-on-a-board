import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitepress';

const REPOSITORY = 'https://github.com/wolfoo2931/cards-on-a-board';

const path = (relative: string) => fileURLToPath(new URL(relative, import.meta.url));

export default defineConfig({
  title: 'cards-on-a-board',
  description: 'A small React component for boards with draggable columns and cards.',

  // For GitHub Pages, which serves the site under /cards-on-a-board/.
  base: process.env.DOCS_BASE ?? '/cards-on-a-board/',
  cleanUrls: true,
  lastUpdated: true,

  vite: {
    resolve: {
      // Lets the demos import the package by its name, as an application would.
      alias: [
        { find: /^cards-on-a-board$/, replacement: path('./theme/instrumented.tsx') },
        { find: /^cards-on-a-board\/styles\.css$/, replacement: path('../../src/styles.css') },
      ],
    },
  },

  themeConfig: {
    nav: [
      { text: 'Guide', link: '/guide/getting-started' },
      { text: 'Reference', link: '/reference/api' },
    ],

    sidebar: [
      {
        text: 'Introduction',
        items: [
          { text: 'What it is', link: '/' },
          { text: 'Getting started', link: '/guide/getting-started' },
        ],
      },
      {
        text: 'Guide',
        items: [
          { text: 'Columns and cards', link: '/guide/columns-and-cards' },
          { text: 'Drag handles and clicks', link: '/guide/drag-handles' },
          { text: 'Handling changes', link: '/guide/changes' },
          { text: 'Styling', link: '/guide/styling' },
        ],
      },
      {
        text: 'Reference',
        items: [
          { text: 'API', link: '/reference/api' },
          { text: 'DOM and CSS', link: '/reference/dom' },
          { text: 'Accessibility', link: '/accessibility' },
        ],
      },
    ],

    socialLinks: [{ icon: 'github', link: REPOSITORY }],

    editLink: {
      pattern: `${REPOSITORY}/edit/main/docs/:path`,
      text: 'Edit this page on GitHub',
    },

    search: { provider: 'local' },
  },
});
