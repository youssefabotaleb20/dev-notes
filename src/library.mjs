/**
 * The library's contents. The sidebar and the home page are both built from this list,
 * so adding a topic means adding one entry here and one folder of notes.
 *
 * level: 1 = learning, 2 = comfortable, 3 = can teach
 */
export const SECTIONS = [
  {
    name: 'Languages',
    topics: [
      {
        name: 'TypeScript',
        dir: 'languages/typescript',
        level: 2,
        summary: 'Unions, generics and types from values, and where types stop helping.',
      },
    ],
  },
  {
    name: 'Frontend',
    topics: [
      {
        name: 'React',
        dir: 'frontend/react',
        level: 2,
        summary: 'Components, state, effects and data, with demos you can run on the page.',
      },
    ],
  },
  {
    name: 'Backend',
    topics: [
      {
        name: 'Node.js',
        dir: 'backend/nodejs',
        level: 2,
        summary: 'The event loop, Express, errors, security and running it for real.',
      },
    ],
  },
  {
    name: 'Data',
    topics: [
      {
        name: 'SQL',
        dir: 'data/sql',
        level: 2,
        summary: 'Joins, indexes and transactions, with queries you can run on the page.',
      },
    ],
  },
  {
    name: 'DevOps',
    topics: [
      {
        name: 'Docker',
        dir: 'devops/docker',
        level: 2,
        summary: 'Images, layers, volumes and Compose, from two real projects.',
      },
    ],
  },
];

export const LEVELS = { 1: 'Learning', 2: 'Comfortable', 3: 'Can teach' };

export const PARTS = [
  { slug: 'how-i-used-it', label: 'How I used it' },
  { slug: 'pitfalls', label: 'Pitfalls' },
  { slug: 'practice', label: 'Practice' },
  { slug: 'cheat-sheet', label: 'Cheat sheet' },
];

/** The sidebar group for one topic: overview, core ideas in order, then the other four parts. */
const topicGroup = ({ name, dir }) => ({
  label: name,
  collapsed: true, // the topic you're reading opens by itself
  items: [
    { label: 'Overview', slug: dir },
    { label: 'Core ideas', items: [{ autogenerate: { directory: `${dir}/ideas` } }] },
    ...PARTS.map(({ slug, label }) => ({ label, slug: `${dir}/${slug}` })),
  ],
});

export const sidebar = [
  { label: 'Start here', slug: 'start-here' },
  ...SECTIONS.map(({ name, topics }) => ({ label: name, items: topics.map(topicGroup) })),
  { label: 'Projects', collapsed: true, items: [{ autogenerate: { directory: 'projects' } }] },
];
