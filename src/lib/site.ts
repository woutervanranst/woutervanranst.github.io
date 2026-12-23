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

/** Every post has one of these as its `topic`: what it is about, not its form. A book review goes where its subject goes. */
export const topics = {
  net: '.NET & C#', // the language, its libraries, and keeping a solution tidy
  azure: 'Azure & operations', // hosting, data, logging and performance of what runs
  architecture: 'Architecture', // styles, quality attributes, technology choices
  people: 'People & organisations', // leading, coaching, and how work gets organised
  projects: 'Projects', // the story of building something
  science: 'Science & society', // knowledge, behaviour, history, philosophy
} as const;
export type Topic = keyof typeof topics;
