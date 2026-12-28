/**
 * The library's contents. The sidebar and the home page are both built from this list,
 * so adding a topic means adding one entry here and one folder of notes.
 *
 * level: 1 = learning, 2 = comfortable, 3 = can teach
 */
export const SECTIONS = [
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
  items: [
    { label: 'Overview', slug: dir },
    { label: 'Core ideas', items: [{ autogenerate: { directory: `${dir}/ideas` } }] },
    ...PARTS.map(({ slug, label }) => ({ label, slug: `${dir}/${slug}` })),
  ],
});

export const sidebar = [
  { label: 'Start here', slug: 'start-here' },
  ...SECTIONS.map(({ name, topics }) => ({ label: name, items: topics.map(topicGroup) })),
  { label: 'Projects', items: [{ autogenerate: { directory: 'projects' } }] },
];
