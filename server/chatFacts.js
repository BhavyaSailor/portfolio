// Resume facts the chatbot may use, beyond what already lives in
// src/data/profile.js (contact details, projects, skills).
// Only put facts here that are true and that you are happy to share publicly.
// If a fact is not here or in profile.js, the assistant will say it doesn't have it.

export const chatFacts = {
  summary:
    'B.Sc. Information Technology graduate with hands-on experience developing full-stack web applications using JavaScript, React.js, Node.js, Express.js, and databases such as MongoDB and PostgreSQL. Experienced in building RESTful APIs, implementing authentication, integrating frontend and backend systems, and developing responsive user interfaces. Understands how technology impacts business processes and uses modern development tools and emerging technologies. A strong communicator and adaptable team player.',

  education: [
    {
      qualification: 'Bachelor of Science in Information Technology',
      institution: 'KES Shroff College',
      result: 'CGPA 8.59',
      dates: 'June 2023 to May 2026',
    },
    {
      qualification: 'Higher Secondary Certificate (HSC)',
      institution: 'Amrutben Jivanlal College of Commerce and Economics',
      result: '88.5%',
      dates: 'June 2021 to May 2023',
    },
    {
      qualification: 'Secondary School Certificate (SSC)',
      institution: 'St. Louis High School',
      result: '89.40%',
      dates: 'June 2020 to May 2021',
    },
  ],

  certifications: ['AI Techfest Workshop', 'NPTEL Project Management Course (SWAYAM)'],
  generativeAiTools: [
    'ChatGPT',
    'Claude',
    'Google Gemini',
    'Nano Banana',
    'Prompt engineering',
    'AI-assisted development',
    'Generative AI workflows',
  ],
  workExperience:
    'Fresher, The résumé does not list employment or internships. It lists five projects: four web and software projects and one Android capstone.',

  languagesSpoken: ['English', 'Hindi', 'Marathi', 'Gujarati'],
  softSkills: ['Communication', 'Adaptability', 'Teamwork', 'Problem-solving', 'Time management'],
  hobbies: ['Speedcubing'],

  // Extra context for specific projects that is true to the résumé.
  projectNotes: {
    'Hangman Game': 'Individual academic capstone project.',
  },
};
