/**
 * Work history, education and skills for /experience.html.
 * Newest first. Edit this file to update the page; leave `end` out for a current role.
 */

export interface Role {
  title: string;
  org: string;
  location?: string;
  /** e.g. "2022" */
  start: string;
  end?: string;
  /** e.g. "Part-time contract" */
  type?: string;
  points: string[];
  skills?: string[];
}

export const ROLES: Role[] = [
  {
    title: 'Software Development Engineer II',
    org: 'Included Health',
    start: '2026',
    points: ['Supported AI-forward development and practices on the Care Application.'],
  },
  {
    title: 'Software Development Engineer II',
    org: 'Pushpay',
    start: '2022',
    end: '2025',
    points: ['Supported development on the Church Management System and the Insights Analytics Platform.'],
  },
  {
    title: 'Software Engineer',
    org: 'MUFG Union Bank',
    start: '2017',
    end: '2021',
    points: ['Developed automation processes for commercial lending.'],
  },
];

export interface Study {
  degree: string;
  field: string;
  school: string;
  location: string;
  years?: string;
}

export const EDUCATION: Study[] = [
  {
    degree: 'Certificate',
    field: 'AI/ML Development',
    school: 'University of California, Berkeley',
    location: 'Berkeley, California',
    years: '2025',
  },
  {
    degree: 'M.Sc.',
    field: 'Computer Science',
    school: 'University of Edinburgh',
    location: 'Edinburgh, United Kingdom',
    years: '2016–2017',
  },
  {
    degree: 'B.S.',
    field: 'Cognitive Science, emphasis in Neuroscience, minor in Computer Science',
    school: 'University of California, San Diego',
    location: 'San Diego, California',
    years: '2010–2014',
  },
  {
    degree: 'Certificate course',
    field: 'Full-stack web development',
    school: 'The Coding Bootcamp at UCSD',
    location: 'San Diego, California',
    years: 'Fall 2017',
  },
];

export const SKILLS: Record<string, string[]> = {
  Languages: ['TypeScript', 'JavaScript', 'Go', 'Python', 'Java', 'C#', 'C++', 'HTML/CSS'],
  'Frameworks & tools': ['React', 'Node.js', 'Claude Code', 'jQuery', 'Bootstrap', 'Unity', 'Git', 'UNIX command line'],
  Data: ['MySQL', 'MongoDB', 'Google Firebase'],
  'Spoken languages': ['English', 'Spanish'],
};
