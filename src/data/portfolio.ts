
export type LinkValue = {
  label: string;
  href: string;
};

export type Project = {
  id: string;
  index: string;
  title: string;
  kicker: string;
  summary: string;
  features: string[];
  stack: string[];
  link: string;
  theme: 'solar' | 'space' | 'campus';
};


export const profile = {
  name: 'Manish Kumar',
  role: 'Full-Stack Developer',

  intro:
    'I build thoughtful digital products that connect real-world needs with reliable, human-centered technology.',

  photo: '/images/manish-kumar.jpg',
  resume: '/resume/manish-kumar-resume.pdf',

  email: 'manishkr906530@gmail.com',

  github: 'https://github.com/KumarManish90',

  linkedin: 'https://www.linkedin.com/in/manish-kumar-31bbb4286/',
};


export const projects: Project[] = [
  {
    id: 'solar-for-all',
    index: '01',
    title: 'Solar For All',
    kicker: 'Energy for everyone',
    summary:
      'A solar planning platform that turns location and energy needs into clear, actionable guidance.',
    features: [
      'Solar cost and kilowatt estimation',
      'CO₂ analysis',
      'Solar panel recommendation',
      'AI chatbot',
      'Maintenance reminders',
    ],
    stack: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
    ],
    link: 'https://harsh-black.vercel.app/#home',
    theme: 'solar',
  },

  {
    id: 'campus-nest',
    index: '02',
    title: 'Campus Nest',
    kicker: 'Find your perfect space',
    summary:
      'A room rental platform designed to help students discover suitable accommodation near their colleges and campuses.',
    features: [
      'Property listings',
      'Room discovery',
      'Accommodation search',
      'Student-focused rental experience',
    ],
    stack: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
    ],
    link: 'https://campusnest-wi4v.onrender.com/',
    theme: 'space',
  },

  {
    id: 'campusmate',
    index: '03',
    title: 'CampusMate',
    kicker: 'A connected campus',
    summary:
      'A mobile-first campus social and matching platform for GGITS, GGCT and GGCE.',
    features: [
      'Stories, events, clubs and matching',
      'Real-time communication',
      'Authentication and protected routes',
    ],
    stack: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Framer Motion',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT',
      'Socket.IO',
    ],
    link: 'https://campusmate-chi-teal.vercel.app/',
    theme: 'campus',
  },

  {
    id: 'maths-wallah',
    index: '04',
    title: 'Maths Wallah',
    kicker: 'Making mathematics accessible',
    summary:
      'A mathematics-focused online learning project designed to support students in their learning journey.',
    features: [
      'Mathematics learning platform',
    ],
    stack: [],
    link: 'https://maths-wallah-frontend.onrender.com/',
    theme: 'space',
  },
];

export const skills = [
  'C++',
  'Python',
  'JavaScript',
  'SQL',
  'HTML',
  'CSS',
  'React',
  'Vite',
  'Tailwind CSS',
  'Framer Motion',
  'Node.js',
  'Express.js',
  'MongoDB',
  'JWT',
  'Socket.IO',
  'Git',
  'GitHub',
  'VS Code',
  'DSA',
  'DBMS',
  'Operating Systems',
  'OOP',
  'Computer Networks',
];
