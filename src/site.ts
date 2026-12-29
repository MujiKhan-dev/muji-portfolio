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

  email: '[ADD EMAIL]',
  linkedin: '[ADD LINKEDIN URL]', // e.g. https://www.linkedin.com/in/your-name
  github: '[ADD GITHUB PROFILE URL]', // e.g. https://github.com/your-name

  // The "Book a call" picker needs the Cloudflare Worker and a Cal.com account (see README).
  // It cannot work on GitHub Pages, so it is off.
  booking: false,

  about: [
    'I trained as an aeronautical engineer and started out as a 2D designer, drafting in AutoCAD. Freelance web work with HTML, CSS and JavaScript led to an internship, and then to building software full time.',
    'Most of my work since has been on enterprise healthcare platforms. I joined as a developer and went on to lead frontend and backend teams, and I have stayed close to the code throughout: building features, designing APIs, reviewing architecture and working through the hard problems with the team.',
    'A lot of that work is DSA-based problem-solving and performance optimisation. More recently I have been putting AI to work inside engineering itself, in workflows that read tickets, study performance logs and suggest fixes, with a developer approving what ships.',
  ],
};

/** The value, or '' while it is still a placeholder. */
export const filled = (value: string) => (value.startsWith('[') ? '' : value);

/** A path on this site, including the folder it is served from on GitHub Pages. */
export const path = (to = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${to}`;
