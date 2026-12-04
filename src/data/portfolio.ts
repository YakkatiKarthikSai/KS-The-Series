/** Central portfolio content sourced from Karthik Sai's public portfolio. */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Karthik Sai Yakkati',
  displayName: 'Karthik Sai',
  firstName: 'KARTHIK',
  seriesTag: 'THE SERIES',
  originalLabel: 'A KARTHIK SAI ORIGINAL',
  role: 'Software Developer & Cybersecurity Enthusiast',
  badge: 'CSE',
  tagline: ['Software Developer', 'Cybersecurity', 'AI / ML'],
  intro:
    'I’m a Computer Science student who enjoys turning ideas into practical applications. My work brings together thoughtful software development, AI, and a growing interest in building safer digital experiences.',
  email: 'yakkatikarthiksai08@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/karthik-sai-yakkati/',
    github: 'https://github.com/YakkatiKarthikSai',
  },
  resumePdf: '/assets/Karthik_Sai_Yakkati_Resume.pdf',
  resumeFilename: 'Karthik_Sai_Yakkati_Resume.pdf',
  portrait: {
    src: '/assets/karthik-portrait-720.webp',
    srcSet:
      '/assets/karthik-portrait-420.webp 420w, /assets/karthik-portrait-720.webp 720w, /assets/karthik-portrait-1100.webp 1100w',
    alt: 'Karthik Sai',
  },
  interests: ['Software Development', 'Cybersecurity', 'Web Security', 'Network Security'],
};

export type Education = {
  school: string;
  place: string;
  degree: string;
  period: string;
  score?: string;
};

export const education: Education[] = [
  {
    school: 'SASTRA Deemed University',
    place: '',
    degree: 'B.Tech — Computer Science & Engineering',
    period: '2024 – 2028',
  },
  {
    school: 'Balaji Junior College',
    place: 'Katheru, Rajahmahendravaram',
    degree: 'Class XII — Intermediate',
    period: '2022 – 2024',
    score: '97%',
  },
  {
    school: 'Tirumala Proactive EM High School',
    place: '',
    degree: 'Class X — SSC',
    period: 'Completed 2022',
    score: '84.17%',
  },
];

export type Experience = {
  company: string;
  role: string;
  place: string;
  period: string;
  points: string[];
};

export const experience: Experience[] = [];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  github?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'threatlens-xdr',
    title: 'ThreatLens XDR',
    year: 'Featured project',
    genre: 'Cybersecurity • Threat Analysis',
    logline:
      'Security monitoring and threat-analysis platform designed to analyze security logs, detect suspicious activity, identify potential attacks, and present security insights through an interactive dashboard.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Recharts'],
    build: [
      'Designed a security monitoring and threat-analysis platform around log analysis, suspicious-activity detection, potential-attack identification, and an interactive dashboard.',
    ],
    features: [
      'Security log analysis',
      'Suspicious-activity detection',
      'Potential-attack identification',
      'Interactive security insights dashboard',
    ],
    metrics: [],
    github: 'https://github.com/YakkatiKarthikSai/threatlens-xdr',
    palette: { from: '#071a20', via: '#0d6258', to: '#070a0d', accent: '#55e6c1' },
    motif: 'shield',
  },
  {
    id: 'ai-resume-analyzer',
    title: 'AI Resume Analyzer',
    year: 'Featured project',
    genre: 'AI / ML • NLP',
    logline:
      'AI-powered resume analysis application that evaluates resume quality, ATS compatibility, job relevance, skills, and potential skill gaps to provide actionable career insights.',
    stack: ['Python', 'FastAPI', 'AI/ML', 'NLP'],
    build: [
      'Built an AI-powered application to assess resumes and provide career insights about quality, ATS compatibility, job relevance, skills, and skill gaps.',
    ],
    features: [
      'Resume quality analysis',
      'ATS compatibility evaluation',
      'Job relevance analysis',
      'Skills and skill-gap insights',
    ],
    metrics: [],
    palette: { from: '#16102b', via: '#50349a', to: '#08070d', accent: '#b59aff' },
    motif: 'flow',
  },
  {
    id: 'web-vulnerability-scanner',
    title: 'Web Vulnerability Scanner',
    year: 'Featured project',
    genre: 'Cybersecurity • Web Security',
    logline:
      'Web security assessment tool designed to identify common web vulnerabilities such as XSS, SQL injection, CSRF, and other potential security weaknesses.',
    stack: ['Python', 'Web Security', 'XSS', 'SQL Injection'],
    build: [
      'Developed a web security assessment tool focused on identifying common vulnerability classes and surfacing potential security weaknesses.',
    ],
    features: [
      'Web security assessment',
      'XSS vulnerability checks',
      'SQL injection vulnerability checks',
      'CSRF vulnerability checks',
    ],
    metrics: [],
    github: 'https://github.com/YakkatiKarthikSai/Web-Vulnerability-Scanner',
    palette: { from: '#24110a', via: '#9a4921', to: '#0a0807', accent: '#ff9d67' },
    motif: 'shield',
  },
  {
    id: 'sai-assistant',
    title: 'Sai Assistant',
    year: 'Featured project',
    genre: 'AI • Full Stack',
    logline:
      'AI assistant application combining a modern web interface with a FastAPI backend, conversational capabilities, document understanding, and persistent user interactions.',
    stack: ['Next.js', 'TypeScript', 'FastAPI', 'LLM'],
    build: [
      'Built an AI assistant with a modern web interface, FastAPI backend, conversational capabilities, document understanding, and persistent user interactions.',
    ],
    features: [
      'Conversational assistant',
      'Document understanding',
      'Persistent user interactions',
      'Next.js interface with FastAPI backend',
    ],
    metrics: [],
    github: 'https://github.com/YakkatiKarthikSai',
    palette: { from: '#071323', via: '#195b82', to: '#07090d', accent: '#6ccaff' },
    motif: 'tenants',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'jee-main',
    title: '96.69 Percentile',
    org: 'JEE Main 2024',
    detail:
      'Achieved a 96.69 percentile in JEE Main 2024, demonstrating strong quantitative aptitude, analytical thinking, and problem-solving ability.',
    laurel: 'Academic Achievement',
  },
];

export type Certification = { issuer: string; name: string; link?: string };

export const certifications: Certification[] = [
  { issuer: 'Google', name: 'Cybersecurity Specialization' },
  { issuer: 'Google', name: 'Network Security' },
  { issuer: 'Course', name: 'Certified Ethical Hacking Specialization' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Interfaces and visualization',
    skills: [
      { name: 'Next.js', mono: 'Nx' },
      { name: 'TypeScript', mono: 'Ts' },
      { name: 'Tailwind CSS', mono: 'Tw' },
      { name: 'Recharts', mono: 'Rc' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'APIs and application services',
    skills: [
      { name: 'Python', mono: 'Py' },
      { name: 'FastAPI', mono: 'Fa' },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI & Language Models',
    subtitle: 'Analysis and document understanding',
    skills: [
      { name: 'AI / ML', mono: 'AI' },
      { name: 'NLP', mono: 'Nl' },
      { name: 'LLM', mono: 'Lm' },
    ],
  },
  {
    id: 'security',
    title: 'Cybersecurity',
    subtitle: 'Threat analysis and web security',
    skills: [
      { name: 'Cybersecurity', mono: 'Cy' },
      { name: 'Web Security', mono: 'Ws' },
      { name: 'XSS', mono: 'Xs' },
      { name: 'SQL Injection', mono: 'Sql' },
      { name: 'CSRF', mono: 'Cs' },
    ],
  },
];

export const skillEvidence: Record<string, string[]> = {
  'Next.js': ['ThreatLens XDR', 'Sai Assistant'],
  TypeScript: ['ThreatLens XDR', 'Sai Assistant'],
  'Tailwind CSS': ['ThreatLens XDR'],
  Recharts: ['ThreatLens XDR'],
  Python: ['AI Resume Analyzer', 'Web Vulnerability Scanner'],
  FastAPI: ['AI Resume Analyzer', 'Sai Assistant'],
  'AI / ML': ['AI Resume Analyzer'],
  NLP: ['AI Resume Analyzer'],
  LLM: ['Sai Assistant'],
  Cybersecurity: ['ThreatLens XDR', 'Web Vulnerability Scanner'],
  'Web Security': ['Web Vulnerability Scanner'],
  XSS: ['Web Vulnerability Scanner'],
  'SQL Injection': ['Web Vulnerability Scanner'],
  CSRF: ['Web Vulnerability Scanner'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Foundation',
    period: '2022 – 2024',
    synopsis: 'Intermediate education at Balaji Junior College, followed by the start of a Computer Science degree.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'Class XII',
        description: 'Completed Intermediate education at Balaji Junior College with a 97% academic performance.',
        tags: ['Class XII', '97%'],
        runtime: '2022 – 2024',
        palette: amber,
      },
    ],
  },
  {
    number: 2,
    title: 'Computer Science',
    period: '2024 – 2028',
    synopsis: 'Pursuing a B.Tech in Computer Science & Engineering at SASTRA Deemed University.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'The Student',
        description: 'B.Tech in Computer Science & Engineering at SASTRA Deemed University.',
        tags: ['B.Tech', 'Computer Science & Engineering'],
        runtime: '2024 – 2028',
        palette: violet,
      },
      {
        code: 'S02 E02',
        title: 'JEE Main',
        description: 'Achieved a 96.69 percentile in JEE Main 2024.',
        tags: ['96.69 Percentile', 'JEE Main 2024'],
        runtime: '2024',
        palette: jade,
      },
    ],
  },
  {
    number: 3,
    title: 'Selected Projects',
    period: 'Featured work',
    synopsis: 'A selection of projects across cybersecurity, AI-powered applications, and developer tools.',
    episodes: projects.map((project, index) => ({
      code: `S03 E${String(index + 1).padStart(2, '0')}`,
      title: project.title,
      description: project.logline,
      tags: project.stack.slice(0, 3),
      runtime: project.genre,
      palette: project.palette,
    })),
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Focus', title: 'Software & Security', detail: 'Building useful software with security in mind', palette: jade },
  { label: 'Project', title: 'ThreatLens XDR', detail: 'Security monitoring and threat analysis', palette: ocean },
  { label: 'Project', title: 'AI Resume Analyzer', detail: 'AI / ML · NLP · FastAPI', palette: violet },
  { label: 'Achievement', title: '96.69 Percentile', detail: 'JEE Main 2024', palette: amber },
  { label: 'Project', title: 'Web Vulnerability Scanner', detail: 'Web security assessment', palette: crimson },
  { label: 'Project', title: 'Sai Assistant', detail: 'Conversational AI and document understanding', palette: ocean },
  { label: 'Education', title: 'Computer Science', detail: 'B.Tech · SASTRA Deemed University', palette: jade },
  { label: 'Interests', title: 'Cybersecurity', detail: 'Web security · Network security', palette: violet },
];

export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Education',
    title: 'B.Tech · CSE',
    lines: ['SASTRA Deemed University', '2024 – 2028'],
    chips: ['Computer Science & Engineering'],
  },
  {
    kicker: 'Focus',
    title: 'Software with security in mind.',
    lines: ['Software development · AI / ML', 'Cybersecurity · Web security'],
    chips: ['Next.js', 'TypeScript', 'Python', 'FastAPI'],
  },
  {
    kicker: 'Projects',
    title: 'Selected work',
    lines: projects.map((project) => project.title),
  },
  {
    kicker: 'Achievement',
    title: 'JEE Main 2024',
    lines: ['96.69 percentile'],
  },
  {
    kicker: 'Certifications',
    title: 'Cybersecurity',
    lines: certifications.map((certification) => `${certification.issuer} — ${certification.name}`),
  },
  {
    kicker: 'Current interests',
    title: 'Building safer digital experiences',
    lines: profile.interests,
  },
];

export type ProfileId = 'karthik' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';
export type HeroAction =
  | { label: string; icon: string; kind: 'intro' | 'resume' }
  | { label: string; icon: string; kind: 'section'; section: SectionId };

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
  edition: string;
  tagline: string[];
  intro: string;
  meta: string[];
  highlights: { text: string; sub: string }[];
  primaryAction: HeroAction;
  secondaryAction: HeroAction;
}[] = [
  {
    id: 'karthik',
    name: 'Karthik',
    blurb: 'The complete portfolio, in its original order.',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
    edition: 'THE SERIES',
    tagline: profile.tagline,
    intro: profile.intro,
    meta: ['B.Tech · CSE · 2024–2028', `${projects.length} Projects`, `${certifications.length} Certifications`],
    highlights: [
      { text: 'SASTRA University', sub: 'B.Tech · CSE' },
      { text: achievements[0].title, sub: achievements[0].org },
      { text: 'Software · Security', sub: 'Areas of focus' },
    ],
    primaryAction: { label: 'Play Intro', icon: '▶', kind: 'intro' },
    secondaryAction: { label: 'My Work', icon: '＋', kind: 'section', section: 'originals' },
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Education, achievement, skills, and résumé first.',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
    edition: 'RECRUITER CUT',
    tagline: ['Computer Science & Engineering', 'SASTRA University', 'Cybersecurity · AI / ML'],
    intro:
      'A Computer Science student at SASTRA University, with projects across security, AI-powered applications, and software development.',
    meta: ['B.Tech · 2024–2028', 'JEE Main · 96.69 percentile', `${certifications.length} Certifications`],
    highlights: [
      { text: achievements[0].title, sub: achievements[0].org },
      { text: `${certifications.length} Certifications`, sub: 'Credentials' },
      { text: 'B.Tech · CSE', sub: 'SASTRA University' },
    ],
    primaryAction: { label: 'View Resume', icon: '⤓', kind: 'resume' },
    secondaryAction: { label: 'Explore Projects', icon: '↗', kind: 'section', section: 'originals' },
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, technologies, and GitHub first.',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
    edition: 'BUILDERS CUT',
    tagline: ['Next.js · TypeScript', 'Python · FastAPI', 'AI / ML · Web Security'],
    intro:
      'Explore projects across threat analysis, AI-powered resume feedback, web-security assessments, and an AI assistant.',
    meta: [`${projects.length} Featured Projects`, 'Next.js · TypeScript', 'Python · FastAPI'],
    highlights: [
      { text: `${projects.length} Projects`, sub: 'Featured builds' },
      { text: 'Next.js · TypeScript', sub: 'Frontend' },
      { text: 'Python · FastAPI', sub: 'Backend' },
    ],
    primaryAction: { label: 'Explore Projects', icon: '↗', kind: 'section', section: 'originals' },
    secondaryAction: { label: 'View Skills', icon: '⌘', kind: 'section', section: 'skills' },
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The journey, project stories, and highlights first.',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
    edition: 'STORY CUT',
    tagline: ['Ideas into practical applications', 'Software · AI · Security'],
    intro:
      'A story of learning Computer Science, building useful applications, and exploring safer digital experiences.',
    meta: [`${seasons.length} Seasons`, `${topPicks.length} Highlights`, `${projects.length} Project Stories`],
    highlights: [
      { text: `${seasons.length} Seasons`, sub: 'The journey' },
      { text: `${topPicks.length} Highlights`, sub: 'Curated moments' },
      { text: `${projects.length} Projects`, sub: 'Selected work' },
    ],
    primaryAction: { label: 'Start the Journey', icon: '▶', kind: 'section', section: 'journey' },
    secondaryAction: { label: 'See Highlights', icon: '✦', kind: 'section', section: 'picks' },
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Education & interests', palette: violet },
  journey: {
    nav: 'Journey',
    card: 'My Journey',
    meta: `${seasons.length} Seasons • ${seasons.reduce((count, season) => count + season.episodes.length, 0)} Episodes`,
    palette: amber,
  },
  originals: { nav: 'Projects', card: 'Selected Projects', meta: `${projects.length} Featured Projects`, palette: crimson },
  picks: { nav: 'Highlights', card: 'Highlights', meta: `${topPicks.length} Selected Highlights`, palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: {
    nav: 'Achievements',
    card: 'Achievements & Certifications',
    meta: `${achievements.length} Achievement • ${certifications.length} Certifications`,
    palette: crimson,
  },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};
