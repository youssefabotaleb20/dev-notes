/**
 * The library's contents. The sidebar, the page headings, the colours and the home page are all built
 * from this list, so adding a topic means adding one entry here and one folder (or file) of notes.
 *
 * kind:  'course' = a folder with the six parts; 'page' = one file with everything on it
 * level: 1 = learning, 2 = comfortable, 3 = can teach
 * ink:   the section's highlighter colour, defined in src/styles/theme.css
 */
export const SECTIONS = [
  {
    name: 'Languages',
    ink: 'yellow',
    topics: [
      { name: 'JavaScript', dir: 'languages/javascript', kind: 'course', level: 2 },
      { name: 'TypeScript', dir: 'languages/typescript', kind: 'course', level: 2 },
      { name: 'Python', dir: 'languages/python', kind: 'course', level: 2 },
      { name: 'PHP', dir: 'languages/php', kind: 'page', level: 2 },
      { name: 'C#', dir: 'languages/csharp', kind: 'page', level: 2 },
      { name: 'Java', dir: 'languages/java', kind: 'page', level: 1 },
      { name: 'Swift and Xcode', dir: 'languages/swift', kind: 'page', level: 1 },
    ],
  },
  {
    name: 'Frontend',
    ink: 'pink',
    topics: [
      { name: 'HTML and CSS', dir: 'frontend/html-css', kind: 'course', level: 2 },
      { name: 'React', dir: 'frontend/react', kind: 'course', level: 2 },
      { name: 'Next.js', dir: 'frontend/nextjs', kind: 'course', level: 2 },
      { name: 'Tailwind CSS', dir: 'frontend/tailwind', kind: 'page', level: 2 },
      { name: 'Astro', dir: 'frontend/astro', kind: 'page', level: 2 },
      { name: 'React Router and TanStack Query', dir: 'frontend/router-and-query', kind: 'page', level: 2 },
      { name: 'Animation', dir: 'frontend/animation', kind: 'page', level: 2 },
      { name: 'Graphics and charts', dir: 'frontend/graphics', kind: 'page', level: 2 },
      { name: 'Vite', dir: 'frontend/vite', kind: 'page', level: 2 },
      { name: 'Accessibility', dir: 'frontend/accessibility', kind: 'page', level: 2 },
      { name: 'SEO', dir: 'frontend/seo', kind: 'page', level: 2 },
      { name: 'Web performance', dir: 'frontend/performance', kind: 'page', level: 2 },
      { name: 'Multilingual sites', dir: 'frontend/multilingual', kind: 'page', level: 2 },
    ],
  },
  {
    name: 'Backend',
    ink: 'green',
    topics: [
      { name: 'Node.js', dir: 'backend/nodejs', kind: 'course', level: 2 },
      { name: 'Django', dir: 'backend/django', kind: 'course', level: 2 },
      { name: 'FastAPI', dir: 'backend/fastapi', kind: 'page', level: 2 },
      { name: 'Flask', dir: 'backend/flask', kind: 'page', level: 1 },
      { name: 'ASP.NET Core', dir: 'backend/aspnet', kind: 'page', level: 2 },
      { name: 'REST APIs and OpenAPI', dir: 'backend/rest-apis', kind: 'page', level: 2 },
      { name: 'Authentication and security', dir: 'backend/authentication', kind: 'page', level: 2 },
      { name: 'WebSockets', dir: 'backend/websockets', kind: 'page', level: 2 },
      { name: 'Serverless and scheduled jobs', dir: 'backend/serverless-and-jobs', kind: 'page', level: 2 },
      { name: 'Stripe', dir: 'backend/stripe', kind: 'page', level: 2 },
      { name: 'Transactional email', dir: 'backend/email', kind: 'page', level: 2 },
      { name: 'Microservices', dir: 'backend/microservices', kind: 'page', level: 1 },
    ],
  },
  {
    name: 'Data',
    ink: 'orange',
    topics: [
      { name: 'SQL', dir: 'data/sql', kind: 'course', level: 2 },
      { name: 'SQL Server and T-SQL', dir: 'data/sql-server', kind: 'page', level: 2 },
      { name: 'MongoDB', dir: 'data/mongodb', kind: 'page', level: 2 },
      { name: 'Pandas and NumPy', dir: 'data/pandas-numpy', kind: 'page', level: 2 },
    ],
  },
  {
    name: 'DevOps',
    ink: 'blue',
    topics: [
      { name: 'Docker', dir: 'devops/docker', kind: 'course', level: 2 },
      { name: 'Kubernetes', dir: 'devops/kubernetes', kind: 'course', level: 2 },
      { name: 'OpenShift and Istio', dir: 'devops/openshift-istio', kind: 'page', level: 1 },
      { name: 'CI/CD with GitHub Actions', dir: 'devops/github-actions', kind: 'page', level: 2 },
      { name: 'Hosting', dir: 'devops/hosting', kind: 'page', level: 2 },
      { name: 'Uptime monitoring', dir: 'devops/uptime-monitoring', kind: 'page', level: 2 },
    ],
  },
  {
    name: 'AI',
    ink: 'violet',
    topics: [
      { name: 'AI APIs', dir: 'ai/ai-apis', kind: 'course', level: 2 },
      { name: 'MCP servers', dir: 'ai/mcp', kind: 'page', level: 2 },
      { name: 'IBM Watson', dir: 'ai/ibm-watson', kind: 'page', level: 1 },
    ],
  },
  {
    name: 'Testing and practice',
    ink: 'teal',
    topics: [
      { name: 'JavaScript testing', dir: 'testing/javascript-testing', kind: 'page', level: 2 },
      { name: 'Playwright', dir: 'testing/playwright', kind: 'page', level: 2 },
      { name: 'pytest and PHPUnit', dir: 'testing/pytest-and-phpunit', kind: 'page', level: 2 },
      { name: 'ESLint and Ruff', dir: 'testing/linting', kind: 'page', level: 2 },
      { name: 'Git and GitHub', dir: 'testing/git-github', kind: 'page', level: 2 },
      { name: 'Agile and the software life cycle', dir: 'testing/agile', kind: 'page', level: 2 },
    ],
  },
  {
    name: 'Design and mobile',
    ink: 'coral',
    topics: [
      { name: 'UI and UX design', dir: 'design/ui-ux', kind: 'page', level: 2 },
      { name: 'Figma and Sketch', dir: 'design/figma-sketch', kind: 'page', level: 2 },
      { name: 'React Native', dir: 'design/react-native', kind: 'page', level: 1 },
    ],
  },
];

export const LEVELS = { 1: 'Learning', 2: 'Comfortable', 3: 'Can teach' };

const TOPICS = SECTIONS.flatMap((section) => section.topics.map((topic) => ({ ...topic, ink: section.ink })));

/** The topic a page belongs to, from its address. Undefined for the home page, "Start here" and projects. */
export const topicOf = (id) => TOPICS.find(({ dir }) => id === dir || id.startsWith(`${dir}/`));

const PARTS = [
  { slug: 'how-i-used-it', label: 'How I used it' },
  { slug: 'pitfalls', label: 'Pitfalls' },
  { slug: 'practice', label: 'Practice' },
  { slug: 'cheat-sheet', label: 'Cheat sheet' },
];

/** The sidebar entry for one topic: a link, or a group with the overview, core ideas in order and the other parts. */
const topicEntry = ({ name, dir, kind }) =>
  kind === 'page'
    ? { label: name, slug: dir }
    : {
        label: name,
        collapsed: true, // the topic you're reading opens by itself
        items: [
          { label: 'Overview', slug: dir },
          { label: 'Core ideas', items: [{ autogenerate: { directory: `${dir}/ideas` } }] },
          ...PARTS.map(({ slug, label }) => ({ label, slug: `${dir}/${slug}` })),
        ],
      };

export const sidebar = [
  { label: 'Start here', slug: 'start-here' },
  ...SECTIONS.map(({ name, topics }) => ({ label: name, collapsed: true, items: topics.map(topicEntry) })),
  { label: 'Projects', collapsed: true, items: [{ autogenerate: { directory: 'projects' } }] },
];
