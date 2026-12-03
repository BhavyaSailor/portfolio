// ─────────────────────────────────────────────────────────────
// EDIT ME. Replace the two PLACEHOLDER values below with your real
// email and phone number. Everything on the site (links, footer,
// contact section) reads from this file.
// ─────────────────────────────────────────────────────────────
export const profile = {
  name: 'Bhavya Sailor',
  role: 'Full stack web developer',
  openTo: 'Open to full-time roles',

  email: 'bhavyas3451@gmail.com', // PLACEHOLDER: replace with your email
  phone: '+91 9833844572', // PLACEHOLDER: replace with your phone number

  location: 'Mumbai, Maharashtra, India', // PLACEHOLDER: replace with your location

  linkedin: 'https://linkedin.com/in/bhavya-sailor',
  github: 'https://github.com/BhavyaSailor',
  resume: '/bhavya_CV.docx', // swap the file in /public to update

  // Live URL of this site. Used for the canonical link, sitemap and structured data.
  siteUrl: 'https://bhavyasailor.vercel.app',
};

export const emailHref = `mailto:${profile.email}`;
export const phoneHref = `tel:${profile.phone.replace(/[^\d+]/g, '')}`;

export const projects = [
  {
    name: 'Expense Tracker',
    stack: 'MERN stack',
    color: 'var(--blue)',
    description:
      'Track income and expenses, sort transactions into categories and see spending summaries. Routes are protected with JWT authentication and passwords are stored securely.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    links: [{ label: 'View live site', href: 'https://expense-app-gray-tau.vercel.app/' }],
  },
  {
    name: 'Todo Application',
    stack: 'MERN stack',
    color: 'var(--blue)',
    description:
      'Create, update, complete and delete tasks in a responsive interface. Each person signs in and manages their own task list.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'REST APIs'],
    links: [{ label: 'View live site', href: 'https://task-app-eight-gray.vercel.app/' }],
  },
  {
    name: 'Stock Trade Ingestion',
    stack: 'PERN stack',
    color: 'var(--green)',
    description:
      'Pulls trade data from an external API, processes it and stores it in PostgreSQL. REST endpoints start and manage ingestion jobs, and Socket.IO sends live job status to the screen.',
    tech: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Socket.IO', 'Axios'],
    links: [{ label: 'View live site', href: 'https://trade-ingestion-frontend.vercel.app/' }],
  },
  {
    name: 'Movie Discovery App',
    stack: 'React front end',
    color: 'var(--red)',
    description:
      'Browse movie information pulled from an external API. Interactive components handle the browsing experience and render API data dynamically.',
    tech: ['React', 'Appwrite', 'neonDB'],
    links: [{ label: 'View live site', href: 'https://movie-app-prac.vercel.app/' }],
  },
  {
    name: 'Hangman Game',
    stack: 'Android app',
    color: 'var(--orange)',
    description:
      'An academic capstone built on my own. I designed the interface and wrote the game logic: word selection, letter checks, attempt tracking and win or loss states.',
    tech: ['Kotlin', 'Android Studio', 'XML'],
    links: [{ label: 'View code on GitHub', href: 'https://github.com/BhavyaSailor/hangman_android_game' }],
  },
];

export const skillGroups = [
  { title: 'Languages', items: ['JavaScript', 'Java', 'Kotlin', 'TypeScript (basic)'] },
  { title: 'Front-end', items: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive design'] },
  { title: 'Back-end', items: ['Node.js', 'Express.js', 'RESTful APIs', 'API integration'] },
  { title: 'Databases', items: ['PostgreSQL', 'MySQL', 'SQL', 'MongoDB'] },
  {
    title: 'Core concepts',
    items: [
      'OOP',
      'DBMS',
      'Authentication and authorization',
      'MVC architecture',
      'Asynchronous programming',
      'Debugging and testing',
    ],
  },
  { title: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Postman', 'Vercel', 'Render'] },
];
