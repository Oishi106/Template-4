import {
  SiC, SiCplusplus, SiOpenjdk, SiPython, SiJavascript,
  SiHtml5, SiCss, SiTailwindcss, SiReact,
  SiNodedotjs, SiExpress,
  SiMysql, SiMongodb,
  SiGit, SiGithub, SiPostman, SiFigma,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import type { IconType } from 'react-icons';

export interface Skill {
  name: string;
  icon: IconType;
  level: number;
  color: string;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Programming',
    skills: [
      { name: 'C', icon: SiC, level: 85, color: '#A8B9CC' },
      { name: 'C++', icon: SiCplusplus, level: 82, color: '#00599C' },
      { name: 'Java', icon: SiOpenjdk, level: 80, color: '#E76F00' },
      { name: 'Python', icon: SiPython, level: 88, color: '#3776AB' },
      { name: 'JavaScript', icon: SiJavascript, level: 90, color: '#F7DF1E' },
    ],
  },
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', icon: SiHtml5, level: 95, color: '#E34F26' },
      { name: 'CSS', icon: SiCss, level: 90, color: '#1572B6' },
      { name: 'Tailwind', icon: SiTailwindcss, level: 92, color: '#06B6D4' },
      { name: 'React', icon: SiReact, level: 88, color: '#61DAFB' },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs, level: 82, color: '#339933' },
      { name: 'Express', icon: SiExpress, level: 78, color: '#FFFFFF' },
    ],
  },
  {
    title: 'Database',
    skills: [
      { name: 'MySQL', icon: SiMysql, level: 80, color: '#4479A1' },
      { name: 'MongoDB', icon: SiMongodb, level: 85, color: '#47A248' },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', icon: SiGit, level: 85, color: '#F05032' },
      { name: 'GitHub', icon: SiGithub, level: 88, color: '#FFFFFF' },
      { name: 'VS Code', icon: VscVscode, level: 92, color: '#007ACC' },
      { name: 'Postman', icon: SiPostman, level: 80, color: '#FF6C37' },
      { name: 'Figma', icon: SiFigma, level: 75, color: '#F24E1E' },
    ],
  },
];

export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  techStack: string[];
  github: string;
  liveDemo: string;
  category: 'Frontend' | 'Backend' | 'Full Stack';
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'AI-Powered Task Manager',
    description: 'A full-stack productivity app with AI-driven task prioritization, real-time updates, and collaborative workspaces.',
    image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800',
    techStack: ['React', 'Node.js', 'MongoDB', 'OpenAI'],
    github: '#',
    liveDemo: '#',
    category: 'Full Stack',
  },
  {
    id: 2,
    title: 'E-Commerce Platform',
    description: 'A modern e-commerce solution with Stripe payments, product search, cart management, and an admin dashboard.',
    image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
    techStack: ['React', 'Express', 'MySQL', 'Stripe'],
    github: '#',
    liveDemo: '#',
    category: 'Full Stack',
  },
  {
    id: 3,
    title: 'Real-Time Chat Application',
    description: 'WebSocket-based chat app with rooms, typing indicators, file sharing, and end-to-end message encryption.',
    image: 'https://images.pexels.com/photos/4144923/pexels-photo-4144923.jpeg?auto=compress&cs=tinysrgb&w=800',
    techStack: ['React', 'Socket.io', 'Node.js'],
    github: '#',
    liveDemo: '#',
    category: 'Full Stack',
  },
  {
    id: 4,
    title: 'Interactive Portfolio Website',
    description: 'An award-worthy portfolio with 3D animations, smooth scrolling, and a custom interactive cursor experience.',
    image: 'https://images.pexels.com/photos/196645/pexels-photo-196645.jpeg?auto=compress&cs=tinysrgb&w=800',
    techStack: ['React', 'Framer Motion', 'GSAP', 'Tailwind'],
    github: '#',
    liveDemo: '#',
    category: 'Frontend',
  },
  {
    id: 5,
    title: 'Weather Dashboard',
    description: 'A responsive weather app with location search, 7-day forecasts, animated charts, and severe weather alerts.',
    image: 'https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=800',
    techStack: ['React', 'OpenWeather API', 'Chart.js'],
    github: '#',
    liveDemo: '#',
    category: 'Frontend',
  },
  {
    id: 6,
    title: 'REST API Authentication Service',
    description: 'A production-ready auth microservice with JWT, OAuth2, rate limiting, and refresh token rotation.',
    image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=800',
    techStack: ['Node.js', 'Express', 'JWT', 'Redis'],
    github: '#',
    liveDemo: '#',
    category: 'Backend',
  },
];

export interface EducationItem {
  id: number;
  institution: string;
  degree: string;
  field: string;
  cgpa: string;
  period: string;
  status: string;
}

export const education: EducationItem[] = [
  {
    id: 1,
    institution: 'Stanford University',
    degree: 'B.S. in Computer Science & Engineering',
    field: 'Computer Science',
    cgpa: '3.85/4.0',
    period: '2022 — 2026',
    status: 'Expected Graduation: June 2026',
  },
  {
    id: 2,
    institution: 'Lincoln High School',
    degree: 'High School Diploma',
    field: 'Science & Mathematics',
    cgpa: '4.2/4.0',
    period: '2018 — 2022',
    status: 'Graduated with Honors',
  },
];

export interface Certification {
  id: number;
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  image?: string;
}

export const certifications: Certification[] = [
  {
    id: 1,
    title: 'Meta Front-End Developer',
    issuer: 'Meta (Coursera)',
    date: '2024',
    credentialId: 'META-FED-2024-0891',
    image: '/certs/meta-frontend.jpg',
  },
  {
    id: 2,
    title: 'AWS Cloud Practitioner',
    issuer: 'Amazon Web Services',
    date: '2024',
    credentialId: 'AWS-CP-2024-4523',
    image: '/certs/aws-cloud-practitioner.jpg',
  },
  {
    id: 3,
    title: 'JavaScript Algorithms & Data Structures',
    issuer: 'freeCodeCamp',
    date: '2023',
    credentialId: 'FCC-JADS-7721',
    image: '/certs/js-algorithms-ds.jpg',
  },
  {
    id: 4,
    title: 'React Developer Certification',
    issuer: 'Meta',
    date: '2023',
    credentialId: 'META-RD-2023-3308',
    image: '/certs/react-developer.jpg',
  },
  {
    id: 5,
    title: 'Python for Everybody Specialization',
    issuer: 'University of Michigan',
    date: '2023',
    credentialId: 'PY4E-SP-2023-9912',
    image: '/certs/python-for-everybody.jpg',
  },
  {
    id: 6,
    title: 'MongoDB Developer',
    issuer: 'MongoDB University',
    date: '2024',
    credentialId: 'MDB-D-2024-5567',
    image: '/certs/mongodb-developer.jpg',
  },
];

export interface Achievement {
  id: number;
  title: string;
  description: string;
  icon: string;
  metric: string;
}

export const achievements: Achievement[] = [
  { id: 1, title: 'Hackathon Winner', description: '1st Place at Stanford TreeHacks 2024 — built an AI-powered accessibility tool in 36 hours.', icon: 'trophy', metric: '1st Place' },
  { id: 2, title: 'Programming Contest', description: 'Top 5% globally in Google Code Jam 2024 Qualification Round.', icon: 'code', metric: 'Top 5%' },
  { id: 3, title: 'Problem Solving', description: 'Solved 500+ problems on LeetCode with a peak rating of 1,842.', icon: 'puzzle', metric: '500+ Solved' },
  { id: 4, title: 'Academic Excellence', description: 'Dean\'s List for 4 consecutive semesters — top 10% of the class.', icon: 'award', metric: 'Dean\'s List' },
];

export const profile = {
  name: 'Alex Rivera',
  greeting: 'Hello, I\'m',
  roles: ['Full Stack Developer', 'React Developer', 'Problem Solver', 'Software Engineer'],
  email: 'alex.rivera@example.com',
  phone: '+1 (555) 234-5678',
  location: 'Stanford, California, USA',
  linkedin: 'https://linkedin.com/in/alexrivera',
  github: 'https://github.com/alexrivera',
  facebook: 'https://facebook.com/alexrivera',
  resume: '/resume.pdf',
  about: `I'm a Computer Science & Engineering student at Stanford University passionate about building elegant, performant software that solves real problems. My journey spans from low-level systems programming to modern full-stack web development, and I thrive at the intersection of clean architecture and delightful user experience.`,
  objective: `To leverage my skills in full-stack development and problem solving to build impactful software at a world-class engineering team, while continuously learning and growing as a developer.`,
  qualities: [
    'Detail-oriented engineer with a passion for clean, maintainable code',
    'Strong problem solver with competitive programming background',
    'Collaborative team player experienced in Agile workflows',
    'Self-driven learner who picks up new technologies quickly',
    'Effective communicator bridging technical and non-technical stakeholders',
  ],
  stats: [
    { label: 'Projects Completed', value: 24, suffix: '+' },
    { label: 'Technologies Learned', value: 18, suffix: '+' },
    { label: 'Problems Solved', value: 500, suffix: '+' },
    { label: 'Years Learning', value: 4, suffix: '' },
  ],
};

export const navSections = ['home', 'about', 'skills', 'projects', 'education', 'experience', 'certifications', 'achievements', 'contact'];

export const motionEase = [0.22, 1, 0.36, 1] as const;
