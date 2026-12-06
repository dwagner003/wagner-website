export interface TerminalLine {
  command: string;
  output: string;
  delay?: number;
}

export interface Experience {
  title: string;
  company: string;
  period: string;
  highlights: string[];
  tech: string[];
}

export const terminalLines: TerminalLine[] = [
  { command: 'whoami', output: 'Devin Wagner' },
  { command: 'cat role.txt', output: 'Full Stack Software Engineer' },
  { command: 'ls skills/', output: 'C#  .NET  Angular  React  MongoDB  AWS' },
  { command: 'cat status.txt', output: 'Building great software in Denver, CO' },
];

export const aboutBio = {
  greeting: "Hey, I'm Devin.",
  paragraphs: [
    "I'm a Senior Software Engineer at AbsenceSoft, where I've spent six years building the C#, .NET and Angular software employers use to manage employee leave and keep up with changing leave laws.",
    "I'm drawn to the parts of a system you only notice when they break: well-designed APIs and good monitoring. I've built the DataDog dashboards and monitors our team uses to validate releases, and run sessions teaching other engineers to use them. I also like helping people ramp up: I onboarded five engineers onto our integration team, and mentored interns at Billtrust, where I started my career.",
    "I have a B.S. in Computer Science and an M.S. in Software Engineering from Regis University, and I once spent a season running the video replay system for Major League Soccer matches in Denver. These days you'll usually find me camping somewhere in Colorado.",
  ],
  photo: {
    src: '/assets/ProfilePic.jpg',
    alt: 'Devin Wagner smiling, kneeling in a grassy Colorado field',
  },
};

export const skills = [
  { name: 'C#' },
  { name: '.NET' },
  { name: 'Angular' },
  { name: 'React' },
  { name: 'MongoDB' },
  { name: 'AWS' },
  { name: 'TypeScript' },
];

export const experiences: Experience[] = [
  {
    title: 'Senior Software Engineer',
    company: 'AbsenceSoft',
    period: 'Jun 2024 - Present',
    highlights: [],
    tech: ['C#', '.NET', 'Angular', 'DataDog', 'AWS'],
  },
  {
    title: 'Software Engineer',
    company: 'AbsenceSoft',
    period: 'Mar 2021 - Jun 2024',
    highlights: [
      "Contribute to the full SDLC to ensure AbsenceSoft meets legislative compliance standards, bolstering the company's reputation for regulatory adherence",
      'Demonstrate leadership by mastering DataDog and Sumo, constructing dashboards and monitors, and presenting findings at engineering team sessions, fostering knowledge sharing and development',
      'Play a pivotal role in designing and developing new APIs using the ONION architecture, ensuring alignment with organizational goals and best practices',
      'Spearhead documentation of technical support processes and streamline DataDog dashboards, enhancing efficiency in release validations and showcasing a commitment to operational excellence',
      'Refactor existing functionality in Angular, C#, JavaScript, and Razor to prioritize scalability and sustainability delivering high-quality code within designated timelines for long-term project success',
    ],
    tech: ['C#', '.NET', 'Angular', 'JavaScript', 'Razor', 'DataDog', 'Sumo'],
  },
  {
    title: 'Integration Engineer',
    company: 'AbsenceSoft',
    period: 'Aug 2020 - Mar 2021',
    highlights: [
      'Led collaborative efforts to gather, analyze, and refine detailed requirements for data feeds, orchestrated timelines for their development, internal testing, and delivery to external customers, ensured seamless alignment with organizational goals and priorities',
      'Established comprehensive processes and development standards for the integration team, while mentoring and guiding the onboarding process for five new team members, accelerating their contributions to organizational success',
    ],
    tech: ['C#', '.NET', 'SQL'],
  },
  {
    title: 'Associate Software Developer',
    company: 'Billtrust',
    period: 'Jun 2018 - Aug 2020',
    highlights: [
      'Collaborated within a fast-paced Agile/Scrum team to deliver new and refactored features for a SaaS application, ensuring alignment with security, performance, and scalability standards',
      'Mentored and supported development interns in the Denver and Boulder office to help provide an enjoyable learning experience',
    ],
    tech: ['C#', '.NET', 'Angular', 'JavaScript'],
  },
];

export const socialLinks = {
  github: 'https://github.com/dwagner003',
  linkedin: 'https://www.linkedin.com/in/dtwagner55/',
  email: 'devinwagner003@gmail.com',
};
