/**
 * Work history, education and skills for /experience.html.
 * Newest first. Edit this file to update the page; leave `end` out for a current role.
 */

export interface Role {
  title: string;
  org: string;
  location: string;
  /** e.g. "Jan 2018" */
  start: string;
  end?: string;
  /** e.g. "Part-time contract" */
  type?: string;
  points: string[];
  skills?: string[];
}

export const ROLES: Role[] = [
  {
    title: 'Software Developer',
    org: 'Sunny Ingredients, LLC',
    location: 'San Diego, California',
    start: 'Jan 2018',
    type: 'Part-time contract',
    points: [
      'Designed and developed a dashboard application that displays sales data and analysis.',
      'Learned and adjusted a code base delivered by several previous contractors.',
    ],
  },
  {
    title: 'Network Engineer',
    org: 'The Core Group',
    location: 'Long Beach, California',
    start: 'Nov 2015',
    end: 'Jul 2016',
    points: [
      'Problem-solved and troubleshot technical questions for clients, both in person and over remote connections.',
      'Worked closely with clients on-site to understand and convey their needs and concerns.',
      'Deployed server designs in server rooms with unique space and power constraints, set up new user accounts, and worked with clients to minimize office downtime.',
    ],
  },
];

export interface Study {
  degree: string;
  field: string;
  school: string;
  location: string;
  years: string;
}

export const EDUCATION: Study[] = [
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
  Languages: ['JavaScript', 'Python', 'Java', 'C#', 'C++', 'HTML/CSS'],
  'Frameworks & tools': ['React', 'Node.js', 'jQuery', 'Bootstrap', 'Unity', 'Git', 'UNIX command line'],
  Data: ['MySQL', 'MongoDB', 'Google Firebase'],
  'Spoken languages': ['English', 'Spanish'],
};
