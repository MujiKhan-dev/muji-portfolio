// Everything personal lives here. Edit this file first.
// A value still written as '[ADD ...]' is a placeholder: the contact section shows it as plain
// text, and it is never turned into a link.
export type IconName = 'linkedin' | 'github' | 'mail' | 'pin';

export const site = {
  name: 'Mujibullah Khan',
  headline: 'AI Product Engineer | Senior Software Developer | Full-Stack Engineer',
  // The first thing people read.
  intro: 'I build scalable software products, solve complex engineering problems, and create AI-powered workflows that make development and operations smarter.',
  support: '6+ years of software development in React.js, TypeScript and Node.js: enterprise healthcare platforms, DSA-based performance work, AWS and serverless systems, and practical AI engineering with LLMs, agents and Claude AI.',
  // Page description for search engines and link previews.
  description: 'Mujibullah Khan is a full-stack engineer in Coimbatore, India, building enterprise healthcare software with React.js, TypeScript and Node.js, and AI-powered engineering workflows.',
  location: 'Coimbatore, Tamil Nadu, India',

  email: 'mujikhan777@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mujibullah-khan-967335111',
  github: 'https://github.com/MujiKhan-dev',

  // The "Book a call" picker needs the Cloudflare Worker and a Cal.com account (see README).
  // It cannot work on GitHub Pages, so it is off.
  booking: false,

  about: {
    headline: 'From aircraft engineering to enterprise software',
    // The opening statement, shown larger.
    intro: "I'm a full-stack engineer who builds enterprise healthcare software, makes slow systems fast, and puts AI to work in everyday engineering.",
    // One entry per paragraph. `label` is the short bold lead-in; leave it out for none.
    story: [
      { text: 'I trained as an aeronautical engineer and began my career drafting 2D designs in AutoCAD. Freelance web projects drew me into code, an internship made it my profession, and I have been building software ever since.' },
      { label: 'Building for healthcare.', text: 'Since 2021, most of my work has been on hospital management and health record platforms spanning 15+ modules. I joined as a senior developer and grew into leading frontend and backend engineering, while staying hands-on: writing production code in React.js, TypeScript and Node.js, designing APIs and reviewing architecture.' },
      { label: 'Solving for speed.', text: 'I enjoy the problems where data structures, algorithms and careful analysis make a visible difference. Across 500+ APIs, that work brought response times down from several seconds, and in some cases more than 20, to approximately 100–300 milliseconds.' },
      { label: 'Engineering with AI.', text: 'I now build AI-assisted workflows that interpret development tickets, find recurring bottlenecks in performance logs and suggest code-level fixes. A developer reviews and approves every change before it ships.' },
    ] as { label?: string; text: string }[],
  },
};

/** The value, or '' while it is still a placeholder. */
export const filled = (value: string) => (value.startsWith('[') ? '' : value);

/** A path on this site, including the folder it is served from on GitHub Pages. */
export const path = (to = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${to}`;
