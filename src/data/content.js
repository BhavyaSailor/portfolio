// Content for the sections added in this update. Edit freely.

export const navGroups = [
  {
    title: 'Work',
    links: [
      { label: 'Projects', href: '#projects' },
      { label: 'Capabilities', href: '#capabilities' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'What I do', href: '#services' },
      { label: 'How I work', href: '#process' },
      { label: 'Delivery', href: '#pipeline' },
    ],
  },
  {
    title: 'About',
    links: [
      { label: 'Skills', href: '#skills' },
      { label: 'About me', href: '#about' },
    ],
  },
];

export const capabilities = [
  {
    key: 'auth',
    title: 'Sign-in and protected routes',
    text: 'Private data stays private. The API checks credentials, issues a JWT, and middleware verifies it before any protected route responds. Passwords are handled securely.',
    stats: [
      { value: '2', label: 'projects with sign-in' },
      { value: 'JWT', label: 'token-based sessions' },
    ],
    steps: [
      'The React app sends the login form to the API.',
      'The API checks the user in MongoDB and returns a JWT.',
      'Middleware verifies the token before a private route responds.',
    ],
  },
  {
    key: 'rest',
    title: 'REST APIs and data storage',
    text: 'Node.js and Express APIs with create, read, update and delete endpoints, backed by MongoDB or PostgreSQL and called from a React interface.',
    stats: [
      { value: '3', label: 'Node and Express back ends' },
      { value: '2', label: 'databases: MongoDB, PostgreSQL' },
    ],
    steps: [
      'The React app sends a request to an endpoint.',
      'Express validates it and runs the database query.',
      'The result returns to the interface as JSON.',
    ],
  },
  {
    key: 'realtime',
    title: 'Live status updates',
    text: 'Long-running work should not leave the screen guessing. In the trade ingestion project, each job reports its progress to the browser as it runs.',
    stats: [
      { value: '1', label: 'real-time project' },
      { value: 'Socket.IO', label: 'status without refreshing' },
    ],
    steps: [
      'A job is started from the interface through the API.',
      'The API pulls trade data from an external API with Axios.',
      'Records and job details are saved in PostgreSQL.',
      'Each status change is pushed back to the screen over Socket.IO.',
    ],
  },
];

export const services = [
  {
    title: 'Front-end development',
    color: 'var(--blue)',
    text: 'Responsive React interfaces that load data from an API and handle loading, empty and error states.',
    tags: ['React.js', 'Tailwind CSS', 'HTML5', 'CSS3', 'Responsive design'],
  },
  {
    title: 'Back-end development',
    color: 'var(--green)',
    text: 'REST APIs in Node.js and Express with authentication middleware and third-party API integration.',
    tags: ['Node.js', 'Express.js', 'JWT', 'REST', 'API integration'],
  },
  {
    title: 'Full-stack features',
    color: 'var(--red)',
    text: 'A feature built end to end: database, API, interface and deployment, on a MERN or PERN stack.',
    tags: ['MERN', 'PERN', 'Auth', 'MVC', 'Git and GitHub'],
  },
  {
    title: 'Databases',
    color: 'var(--orange)',
    text: 'Data models and queries for document and relational stores, used by real apps.',
    tags: ['MongoDB', 'PostgreSQL', 'MySQL', 'SQL', 'DBMS'],
  },
  {
    title: 'Real-time features',
    color: 'var(--yellow)',
    text: 'Live updates pushed to the browser, so users see progress without refreshing the page.',
    tags: ['Socket.IO', 'Axios', 'Async JavaScript'],
  },
  {
    title: 'Android basics',
    color: 'var(--ink)',
    text: 'Native Android screens and game logic, from an academic capstone built on my own.',
    tags: ['Kotlin', 'Android Studio', 'XML'],
  },
];

export const processSteps = [
  {
    time: 'Day 1',
    title: 'Understand the goal',
    text: 'I read the brief and ask who the users are, what data is involved and what the deadline is.',
    outcome: 'A shared list of what ships first.',
  },
  {
    time: 'Days 2 to 3',
    title: 'Design the data and API',
    text: 'I model the database, list the REST endpoints and decide how sign-in and permissions work.',
    outcome: 'A schema and endpoint list you can review.',
  },
  {
    time: 'Weeks 1 to 2',
    title: 'Build the interface and API together',
    text: 'I connect React to the Node.js back end early, so every screen runs on real data.',
    outcome: 'A working slice you can click through.',
  },
  {
    time: 'Throughout',
    title: 'Test and debug',
    text: 'I check endpoints in Postman, test database operations and fix problems as they appear.',
    outcome: 'Known behavior before anything is released.',
  },
  {
    time: 'Final days',
    title: 'Ship and iterate',
    text: 'I deploy the app, share the link and work through feedback.',
    outcome: 'A live app and a short list of next fixes.',
  },
];

export const pipelineStages = [
  { name: 'Plan', text: 'Scope the features and decide how the data and API fit together.', tools: ['Data model', 'API endpoints'] },
  { name: 'Build', text: 'Write the interface and the server code side by side.', tools: ['React.js', 'Node.js', 'Express.js', 'VS Code'] },
  { name: 'Test', text: 'Check every endpoint and user flow before release.', tools: ['Postman', 'Debugging'] },
  { name: 'Deploy', text: 'Push the code and publish the front end and API.', tools: ['Git', 'GitHub', 'Vercel', 'Render'] },
  { name: 'Support', text: 'Fix bugs and ship updates after launch.', tools: ['Bug fixes', 'Updates'] },
];
