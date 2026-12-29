// `figure` is the measured or stated result, shown large. Keep it to what the text supports.
export const achievements: { title: string; figure: string; unit: string; text: string; ongoing?: string }[] = [
  {
    title: 'API performance optimisation',
    figure: '500+',
    unit: 'APIs optimised',
    text: 'Across multiple healthcare modules, response times came down from several seconds, with some exceeding 20 seconds, to approximately 100–300 milliseconds through performance analysis and backend optimisation.',
  },
  {
    title: 'AWS cost optimisation',
    figure: '30%',
    unit: 'lower infrastructure cost',
    text: 'Reduced AWS infrastructure costs through resource optimisation and infrastructure monitoring.',
  },
  {
    title: 'React version migration',
    figure: 'Zero',
    unit: 'downtime',
    text: 'Led the migration of legacy React applications from deprecated to supported versions across multiple modules, without application downtime or client disruption.',
  },
  {
    title: 'Secure CI/CD implementation',
    figure: 'No',
    unit: 'SSH keys on developer laptops',
    text: 'Led the move to a centralised CI/CD deployment pipeline, so individual developers no longer store SSH keys on their machines.',
  },
  {
    title: 'AI-driven performance analysis and code optimisation',
    figure: 'Live',
    unit: 'log analysis',
    text: 'An AI-assisted workflow reads AWS performance logs, identifies recurring API bottlenecks and suggests code-level optimisations based on the existing codebase. Developers review and approve each suggestion before it is implemented.',
    ongoing: 'The log analysis is live. The overall optimisation workflow is still in progress.',
  },
];
