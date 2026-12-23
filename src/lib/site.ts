export const site = {
  title: 'Wouter on Architecture',
  description: 'Random musings mostly on cloud architecture, Azure, and .NET.',
  slogan: 'If it looks simple, it was hard.',
  author: 'Wouter van Ranst',
  github: 'https://github.com/woutervanranst',
  linkedin: 'https://www.linkedin.com/in/woutervanranst',
  about: [
    'I’m Wouter van Ranst, and this site is where I publish notes and essays on software architecture, Azure, distributed systems, and .NET.',
    'Most posts are practical: tradeoffs, lessons learned, and patterns that hold up in production.',
  ],
};

/** Every post has one of these as its `topic`. */
export const topics = {
  net: '.NET & C#',
  architecture: 'Architecture & cloud',
  people: 'People & teams',
  projects: 'Projects',
  ideas: 'Books & ideas',
} as const;
export type Topic = keyof typeof topics;
