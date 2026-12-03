// Build-time SEO for a client-rendered React app.
//
// The page ships an empty <div id="root"> that React fills in the browser.
// Many crawlers (and most AI crawlers such as GPTBot or PerplexityBot) read the
// raw HTML without running JavaScript, so they would see an empty page. This
// plugin writes the key content as plain HTML inside #root (React replaces it on
// load), adds JSON-LD structured data, and emits sitemap.xml and llms.txt.
// Everything is generated from src/data/profile.js and server/chatFacts.js,
// so updating those files updates the SEO content too.
import { profile, projects, skillGroups } from '../src/data/profile.js';
import { chatFacts } from '../server/chatFacts.js';

const site = profile.siteUrl.replace(/\/+$/, '');
const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const today = () => new Date().toISOString().slice(0, 10);
const liveUrl = (p) => p.links[0]?.href;
const allSkills = skillGroups.flatMap((g) => g.items);

const intro =
  `${profile.name} is a full stack web developer (MERN and PERN stack) based in Mumbai, India. ` +
  `${profile.name} builds web applications with React.js on the front end, Node.js and Express.js on the back end, ` +
  'and MongoDB or PostgreSQL databases, including REST APIs, JWT authentication and real-time updates with Socket.IO.';

function jsonLd() {
  const degree = chatFacts.education[0];
  const person = {
    '@type': 'Person',
    '@id': `${site}/#person`,
    name: profile.name,
    url: `${site}/`,
    jobTitle: 'Full Stack Web Developer',
    description: intro,
    email: `mailto:${profile.email}`,
    telephone: profile.phone,
    address: { '@type': 'PostalAddress', addressLocality: 'Mumbai', addressRegion: 'Maharashtra', addressCountry: 'IN' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: degree.institution },
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'degree',
      name: degree.qualification,
    },
    knowsAbout: allSkills,
    knowsLanguage: chatFacts.languagesSpoken,
    sameAs: [profile.github, profile.linkedin],
  };
  const website = {
    '@type': 'WebSite',
    '@id': `${site}/#website`,
    url: `${site}/`,
    name: `${profile.name} Portfolio`,
    inLanguage: 'en',
    publisher: { '@id': `${site}/#person` },
  };
  const page = {
    '@type': 'ProfilePage',
    '@id': `${site}/#profilepage`,
    url: `${site}/`,
    name: `${profile.name} | Full Stack Developer in Mumbai`,
    isPartOf: { '@id': `${site}/#website` },
    mainEntity: { '@id': `${site}/#person` },
    dateModified: today(),
    hasPart: {
      '@type': 'ItemList',
      name: 'Projects',
      itemListElement: projects.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'SoftwareApplication',
          name: p.name,
          description: p.description,
          applicationCategory: p.stack.includes('Android') ? 'GameApplication' : 'WebApplication',
          operatingSystem: p.stack.includes('Android') ? 'Android' : 'Web browser',
          url: liveUrl(p),
          keywords: p.tech.join(', '),
          creator: { '@id': `${site}/#person` },
        },
      })),
    },
  };
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': [person, website, page] }).replace(/</g, '\\u003c');
}

function fallbackHtml() {
  const projectItems = projects
    .map(
      (p) =>
        `<li><h3>${esc(p.name)} (${esc(p.stack)})</h3><p>${esc(p.description)}</p>` +
        `<p>Built with: ${esc(p.tech.join(', '))}. <a href="${esc(liveUrl(p))}">${esc(p.links[0].label)}</a></p></li>`
    )
    .join('');
  const skillItems = skillGroups.map((g) => `<li><strong>${esc(g.title)}:</strong> ${esc(g.items.join(', '))}</li>`).join('');
  const edu = chatFacts.education
    .map((e) => `<li>${esc(e.qualification)}, ${esc(e.institution)} (${esc(e.result)}, ${esc(e.dates)})</li>`)
    .join('');

  return `<div class="seo-fallback">
<header><h1>${esc(profile.name)}: Full Stack Web Developer in Mumbai</h1>
<p>${esc(profile.openTo)}. React.js, Node.js, Express.js, MongoDB and PostgreSQL.</p></header>
<main>
<section><h2>About ${esc(profile.name)}</h2><p>${esc(intro)}</p><p>${esc(chatFacts.summary)}</p></section>
<section><h2>Full stack projects</h2><ul>${projectItems}</ul></section>
<section><h2>Skills</h2><ul>${skillItems}</ul></section>
<section><h2>Education</h2><ul>${edu}</ul></section>
<section><h2>Hire a full stack developer in Mumbai</h2>
<p>Email <a href="mailto:${esc(profile.email)}">${esc(profile.email)}</a>, call <a href="tel:${esc(profile.phone.replace(/[^\d+]/g, ''))}">${esc(profile.phone)}</a>,
or find ${esc(profile.name)} on <a href="${esc(profile.github)}">GitHub</a> and <a href="${esc(profile.linkedin)}">LinkedIn</a>.
<a href="${esc(profile.resume)}">Download resume</a>.</p></section>
</main></div>`;
}

function llmsTxt() {
  return `# ${profile.name}: Full Stack Web Developer, Mumbai

> ${intro}

${profile.openTo}. Location: ${profile.location}.

## Projects
${projects.map((p) => `- [${p.name}](${liveUrl(p)}): ${p.stack}. ${p.description} Tech: ${p.tech.join(', ')}.`).join('\n')}

## Skills
${skillGroups.map((g) => `- ${g.title}: ${g.items.join(', ')}`).join('\n')}

## Education
${chatFacts.education.map((e) => `- ${e.qualification}, ${e.institution} (${e.result}, ${e.dates})`).join('\n')}

## Contact
- Website: ${site}/
- Email: ${profile.email}
- Phone: ${profile.phone}
- GitHub: ${profile.github}
- LinkedIn: ${profile.linkedin}
`;
}

const sitemap = () => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${site}/</loc>
    <lastmod>${today()}</lastmod>
  </url>
</urlset>
`;

export default function seoPlugin() {
  return {
    name: 'portfolio-seo',
    transformIndexHtml: {
      order: 'pre', // replace %SITE_URL% before Vite parses the URLs in the HTML
      handler: (html) => html
        .replaceAll('%SITE_URL%', site)
        .replace('<div id="root"></div>', `<div id="root">${fallbackHtml()}</div>`)
        .replace('</head>', `  <script type="application/ld+json">${jsonLd()}</script>\n  </head>`),
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap() });
      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: llmsTxt() });
    },
  };
}
