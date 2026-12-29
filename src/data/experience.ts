// Newest first. A company can hold several roles.
export type Role = { title: string; dates: string; points: string[] };
export type Job = { company: string; dates: string; roles: Role[] };

export const experience: Job[] = [
  {
    company: 'Tecnospice Technologies Pvt. Ltd.',
    dates: 'June 2023 to present',
    roles: [
      {
        title: 'Group Product Manager',
        dates: 'November 2025 to present',
        points: [
          'Provide technical leadership across frontend and backend engineering.',
          'Guide complex coding, DSA-based problem-solving, code optimisation and application performance improvements.',
          'Guide system design, architecture, API development and the implementation of complex technical solutions.',
          'Drive AI-assisted development and engineering automation.',
          'Oversee AWS infrastructure and application-level security as a supporting responsibility.',
        ],
      },
      {
        title: 'Software Engineering Manager',
        dates: 'April 2024 to November 2025',
        points: [
          'Led frontend and backend development of large-scale HMIS and EHR applications in React.js, TypeScript and Node.js, while staying active in production code.',
          'Designed and reviewed application architecture, REST APIs and integrations across healthcare modules.',
          'Guided developers through complex coding challenges, DSA-based problem-solving, code reviews and performance optimisation.',
          'Drove improvements in AWS serverless, CI/CD, scalability and AI-assisted development.',
        ],
      },
      {
        title: 'Software Development Team Lead',
        dates: 'June 2023 to March 2024',
        points: [
          'Led frontend development in React.js, JavaScript and TypeScript, and built complex features myself.',
          'Guided frontend developers on component architecture, reusable code, coding standards and efficient implementation.',
          'Solved frontend engineering challenges using DSA concepts and performance optimisation.',
          'Worked with backend and product teams on API integrations, troubleshooting and feature delivery.',
        ],
      },
    ],
  },
  {
    company: 'Svastanibhanda Medical Pvt Ltd',
    dates: 'May 2021 to March 2023',
    roles: [
      {
        title: 'Senior Software Developer',
        dates: '',
        points: [
          'Contributed to an HMIS and EHR platform of 15+ modules, including Front Office, Pharmacy, Accounts and other hospital operations.',
          'Developed and maintained the frontend in React.js, JavaScript and TypeScript, with a reusable component architecture.',
          'Guided and coordinated frontend and backend teams across modules, from requirements and technical discussions to delivery.',
          'Owned payment gateway integration end to end: built the frontend and payment response handling, and coordinated the backend integration.',
        ],
      },
    ],
  },
  {
    company: 'Phoenix Solutions',
    dates: 'February 2020 to January 2021',
    roles: [
      {
        title: 'Junior Software Developer',
        dates: 'May 2020 to January 2021',
        points: [
          'Developed and maintained a real-time bidding application in React.js, Node.js and Redux, on both the frontend and backend.',
          'Worked directly with clients to understand requirements, clarify expected behaviour and resolve issues.',
        ],
      },
      { title: 'Software Developer Intern', dates: 'February 2020 to April 2020', points: [] },
    ],
  },
  {
    company: 'Freelance',
    dates: 'December 2018 to approximately November 2019',
    roles: [
      {
        title: 'Web Developer',
        dates: '',
        points: ['Completed web development and frontend tasks in HTML, CSS and JavaScript through Fiverr, Freelancer.com and Upwork.'],
      },
    ],
  },
];

// Non-software work, kept brief.
export const earlier = [
  { title: 'Contract-Based BPO (Non-Voice Process)', where: '', dates: 'March 2018 to approximately August 2018' },
  { title: '2D Designer, AutoCAD', where: 'Tekna Systems and Automations, Bangalore', dates: 'October 2016 to December 2017' },
];

export const education = {
  degree: 'B.E. – Aeronautical Engineering',
  school: 'KCG College of Technology, Chennai',
  dates: '2012–2016',
};
