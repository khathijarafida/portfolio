import {
  Github,
  Linkedin,
  Mail,
  Code2,
  Lightbulb,
  Rocket,
  Code,
  Database,
  Palette,
  Terminal,
  Globe,
  Layers,
  GraduationCap,
  Award,
  Trophy,
  Languages as LanguagesIcon,
  Sparkles,
} from 'lucide-react';

// PROFILE
export const profile = {
  name: 'Khathija Rafida',
  tagline: 'Full Stack Web Developer',
  intro:
    'I am a Computer Science Engineering student and Full Stack Web Developer passionate about building responsive, user-friendly web applications. I enjoy solving real-world problems and developing practical solutions using modern technologies.',
  email: 'khathijarafida00@gmail.com',
  phone: '',
  linkedin: 'https://www.linkedin.com/in/khathija-rafida-8bb763332',
  resume: '/resume.pdf',
};

// SOCIAL LINKS
export const socials = [
  {
    label: 'GitHub',
    href: 'https://github.com/khathijarafida',
    icon: Github,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/khathija-rafida-8bb763332',
    icon: Linkedin,
  },
  {
    label: 'Email',
    href: 'mailto:khathijarafida00@gmail.com',
    icon: Mail,
  },
];

// ABOUT SECTION
export const aboutCards = [
  {
    num: '01',
    icon: Code2,
    title: 'Full Stack Development',
    description:
      'Building responsive and interactive web applications using React, JavaScript, TypeScript, Node.js, Express.js, and modern web technologies.',
  },
  {
    num: '02',
    icon: Lightbulb,
    title: 'Problem Solving',
    description:
      'Passionate about solving real-world problems through creative thinking, debugging, and developing practical software solutions.',
  },
  {
    num: '03',
    icon: Rocket,
    title: 'Continuous Learning',
    description:
      'Exploring new technologies, gaining practical industry experience, and continuously improving my development skills.',
  },
];

// PROFESSIONAL EXPERIENCE
export const experience = [
  {
    company: 'Infotech Solutions',
    role: 'Java Developer',
    period: 'November 2026 – Present',
    responsibilities: [
      'Working as a Java Developer on the ShadowBase detection project.',
      'Developing and maintaining Java-based features and resolving bugs.',
      'Collaborating with developers to complete project tasks.',
    ],
  },
  {
    company: 'Oasis Infobyte',
    role: 'Web Developer',
    period: 'August 2026 – September 2026',
    responsibilities: [
      'Developed responsive web pages using HTML, CSS, and JavaScript.',
      'Implemented new website features and resolved bugs.',
      'Collaborated with developers to complete web development tasks.',
    ],
  },
  {
    company: 'Zephyr Technologies and Solutions Private Limited',
    role: 'Full Stack Developer Intern',
    period: 'June 2026 – July 2026',
    responsibilities: [
      'Contributed to full-stack web application development across frontend and backend.',
      'Wrote clean, efficient, and maintainable code.',
      'Worked with senior developers to implement features and resolve bugs.',
    ],
  },
];

// EDUCATION
export const education = {
  degree: 'Bachelor of Engineering',
  field: 'Computer Science and Engineering',
  period: '2023 – 2027',
  details: [
    'Pursuing Computer Science and Engineering.',
    'Developing technical knowledge in programming, databases, and full-stack development.',
    'Working on practical academic and software development projects.',
  ],
};

// TECHNICAL SKILLS
export const skillGroups = [
  {
    category: 'Programming Languages',
    items: [
      { name: 'Java', icon: Code },
      { name: 'JavaScript', icon: Code },
      { name: 'TypeScript', icon: Code },
      { name: 'Python', icon: Code },
      { name: 'PHP', icon: Code },
    ],
  },
  {
    category: 'Frontend Development',
    items: [
      { name: 'HTML5', icon: Globe },
      { name: 'CSS3', icon: Palette },
      { name: 'React.js', icon: Code2 },
      { name: 'Tailwind CSS', icon: Palette },
      { name: 'Responsive Design', icon: Layers },
    ],
  },
  {
    category: 'Backend Development',
    items: [
      { name: 'Node.js', icon: Terminal },
      { name: 'Express.js', icon: Terminal },
      { name: 'REST APIs', icon: Code },
    ],
  },
  {
    category: 'Database Management',
    items: [
      { name: 'MySQL', icon: Database },
      { name: 'PostgreSQL', icon: Database },
      { name: 'Supabase', icon: Database },
    ],
  },
  {
    category: 'Tools & Platforms',
    items: [
      { name: 'Git', icon: Github },
      { name: 'GitHub', icon: Github },
      { name: 'VS Code', icon: Code },
      { name: 'Figma', icon: Palette },
    ],
  },
];

// PROJECTS
export const projects = [
  {
    icon: Code2,
    title: 'AI JOB PORTAL',
    stack: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    description:
      'An AI-powered job portal that connects job seekers, employers, and administrators through a role-based recruitment platform for posting jobs, applying for opportunities, managing applications, and streamlining the hiring process.',
    github: 'https://github.com/khathijarafida/jobportal',
    available: true,
  },
  {
    icon: Sparkles,
    title: 'FOOD LABEL ANALYZER',
    stack: ['React', 'TypeScript', 'JavaScript', 'Supabase'],
    description:
      'A smart food label analyzer that scans food products, evaluates nutritional information, and provides a health score with clear nutrition insights and healthier food recommendations.',
    github: 'https://github.com/khathijarafida/food_label_analyzer',
    available: true,
  },
  {
    icon: Code2,
    title: 'Project Three',
    stack: ['Full Stack', 'SQL'],
    description:
      'An upcoming full-stack application currently under development.',
    available: false,
  },
];

// CERTIFICATIONS
export const certifications = [
  // Add your actual certifications here.
];

// ACHIEVEMENTS
export const achievements = [
  // Add your actual achievements here.
];

// LANGUAGES
export const languages = [
  // Add the languages you speak here.
];