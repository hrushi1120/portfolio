export interface ProjectLink {
  label: string;
  href: string;
  type: 'live' | 'code';
}

export interface ProjectItem {
  title: string;
  label: string;
  tagline: string;
  description: string;
  stack: readonly string[];
  highlights: readonly string[];
  image: string;
  imagePosition: string;
  year: string;
  status: string;
  links: readonly ProjectLink[];
}

export const profile = {
  name: 'Hrushikesh Donthula',
  shortName: 'Hrushikesh Donthula',
  firstName: 'Hrushikesh',
  lastName: 'Donthula',
  initials: 'HD',
  role: 'Computer Science Undergraduate',
  targetRole: 'Full Stack Web Development & Software Engineering',
  location: 'Hyderabad, India',
  phone: '8688848355',
  email: 'donthulahrushi@gmail.com',
  // Paste your GitHub and LinkedIn URLs below when ready:
  github: '',
  linkedin: '',
};

// ADDING OR UPDATING A PROJECT
// 1. Copy or edit an object in this array.
// 2. Save a project screenshot in public/projects/ and reference its path below.
// 3. Add live demo and GitHub repository links inside the links array.
export const projects: readonly ProjectItem[] = [
  {
    title: 'PrepMate',
    label: 'Web App',
    tagline: 'An AI mock interview coach.',
    description:
      'A full stack app that asks interview questions and gives instant AI feedback on each answer, including English corrections. React frontend on Vercel, Node.js and Express backend on Render, powered by the Gemini API.',
    stack: ['React', 'Node.js', 'Express.js', 'Gemini API'],
    highlights: [
      'Live on the web',
      'Secure API key on server',
      'REST API with JSON',
    ],
    image: '/projects/prepmate.png',
    imagePosition: 'center top',
    year: '2026',
    status: 'Live',
    links: [
      {
        label: 'Live Demo',
        href: 'https://prepmate-yjhw.vercel.app',
        type: 'live',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/hrushi1120/prepmate',
        type: 'code',
      },
    ],
  },
  {
    title: 'Personal Portfolio',
    label: 'Web Build',
    tagline: 'A clean home for my profile and engineering work.',
    description:
      'A responsive, data-driven portfolio website built to showcase my Computer Science academics, MERN Full Stack training, and technical toolkit.',
    stack: ['Next.js', 'React', 'TypeScript', 'CSS'],
    highlights: [
      'Responsive layout',
      'Data-driven content',
      'Clean editorial UI',
    ],
    image: '/og.png',
    imagePosition: 'center center',
    year: '2026',
    status: 'Live',
    links: [],
  },
];

export const skillGroups = [
  {
    number: '01',
    title: 'Programming',
    description:
      'Core languages for problem solving, scripting, and web application logic.',
    skills: [
      { name: 'Python', icon: '/skills/python.svg' },
      { name: 'JavaScript', icon: '/skills/javascript.svg' },
    ],
  },
  {
    number: '02',
    title: 'Frontend',
    description:
      'Semantic markup, responsive layouts, and component-driven interfaces.',
    skills: [
      { name: 'HTML', icon: '/skills/html5.svg' },
      { name: 'CSS', icon: '/skills/css3.svg' },
      { name: 'React', icon: '/skills/react.svg' },
    ],
  },
  {
    number: '03',
    title: 'Backend',
    description:
      'Server-side JavaScript runtime and lightweight frameworks for APIs and routing.',
    skills: [
      { name: 'Node.js', icon: '/skills/nodedotjs.svg' },
      { name: 'Express.js', icon: '/skills/express.svg' },
    ],
  },
  {
    number: '04',
    title: 'Database & Stack',
    description:
      'Relational data querying alongside structured full stack engineering training.',
    skills: [
      { name: 'SQL', icon: '/skills/sql.svg' },
      { name: 'MERN Stack', icon: '/skills/mern.svg' },
    ],
  },
] as const;

export const training = {
  program: 'NxtWave',
  role: 'MERN Full Stack',
  location: 'Full Stack Training',
  period: 'In Progress · Undergraduate Track',
  summary:
    'Pursuing MERN Full Stack training through NxtWave alongside my Computer Science degree, strengthening end-to-end skills across frontend interfaces, backend APIs, and relational databases.',
  highlights: [
    'Building responsive, component-driven web interfaces using HTML, CSS, JavaScript, and React.',
    'Developing server-side logic, routing, and API workflows with Node.js and Express.js.',
    'Designing relational tables and writing structured queries using SQL.',
    'Applying Python and JavaScript fundamentals to build clean, maintainable software.',
  ],
};

export const education = {
  degree: 'B.Tech — Computer Science and Engineering',
  school: 'Malla Reddy Engineering College',
  period: '3rd Year, 2nd Sem · Expected 2028',
  score: 'CGPA 8.42 / 10',
};

export const focusSummary = {
  title: 'Full Stack Web Development',
  detail:
    'Combining Computer Science fundamentals with hands-on MERN stack training to build responsive user interfaces, backend APIs, and SQL-backed web applications.',
  label: 'Current Track',
  badge: 'CS & MERN Stack',
};
