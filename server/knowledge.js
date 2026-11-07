import { profile, projects, skillGroups } from '../src/data/profile.js';
import { chatFacts } from './chatFacts.js';

// Placeholder values must never be handed to recruiters as if they were real.
const isPlaceholder = (v) =>
  !v || /example\.com|00000|^your /i.test(String(v));

export function buildKnowledge() {
  const { projectNotes, ...facts } = chatFacts;
  const contact = {};
  if (!isPlaceholder(profile.email)) contact.email = profile.email;
  if (!isPlaceholder(profile.phone)) contact.phone = profile.phone;
  if (!isPlaceholder(profile.location)) contact.location = profile.location;
  contact.linkedin = profile.linkedin;
  contact.github = profile.github;

  return {
    name: profile.name,
    role: profile.role,
    availability: profile.openTo,
    contact,
    contactNote:
      'If a contact method is not listed, it is not available here; point the visitor to LinkedIn or GitHub.',
    ...facts,
    skills: Object.fromEntries(skillGroups.map((g) => [g.title, g.items])),
    projects: projects.map((p) => ({
      name: p.name,
      stack: p.stack,
      description: p.description,
      technologies: p.tech,
      links: p.links.map((l) => l.href),
      ...(projectNotes?.[p.name] ? { note: projectNotes[p.name] } : {}),
    })),
  };
}
