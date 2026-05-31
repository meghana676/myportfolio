export const personalInfo = {
  name: 'Meghana Paindla',
  firstName: 'Meghana',
  title: 'Full-Stack Developer & AI Enthusiast',
  tagline: 'Crafting intelligent apps, one block at a time.',
  email: 'meghanapaindla35@gmail.com',
  phone: '+91-8121942992',
  linkedin: 'https://linkedin.com/in/meghana-paindla-b53087276',
  github: 'https://github.com/meghana676',
  githubUsername: 'meghana676',
  location: 'Hyderabad, India',
  summary:
    'Final-year B.Tech IT student with hands-on experience in full-stack development using React, Flask, and Python. Passionate about building AI-powered applications — including an NLP-based journaling system achieving 91.6% accuracy.',
  highlights: [
    { label: 'ML Accuracy', value: '91.6%', icon: '💎' },
    { label: 'CGPA', value: '8.03', icon: '📖' },
    { label: 'Projects', value: '2+', icon: '📦' },
    { label: 'Quests Done', value: '1', icon: '⚔' },
  ],
}

export const education = [
  {
    degree: 'B.Tech in Information Technology',
    institution: 'MLR Institute Of Technology, Hyderabad',
    period: '2022 – 2026',
    score: 'CGPA: 8.03/10',
    highlight: true,
  },
  {
    degree: 'Intermediate (TSBIE)',
    institution: 'Telangana State Board',
    period: '2019 – 2021',
    score: 'GPA: 91%',
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    institution: 'Telangana State Board',
    period: '2019',
    score: 'GPA: 97%',
  },
]

export const experience = [
  {
    role: 'Software Engineer Intern',
    company: 'VividMinds Technologies Pvt Ltd',
    period: 'Apr 2025 – Aug 2025',
    type: 'Side Quest',
    highlights: [
      'Assisted with data validation and fine-tuning of AI models',
      'Contributed research to enhance the AGENTIC HR project',
      'Built responsive front-end interfaces using AI-powered workflows',
      'Gained exposure to issue tracking, root cause analysis, and system behavior',
    ],
    tech: ['AI/ML', 'React', 'Fine-tuning', 'AGENTIC HR'],
  },
]

export const projects = [
  {
    id: 'mindmirror',
    title: 'MindMirror',
    subtitle: 'AI-Powered Smart Journaling',
    description:
      'An intelligent journaling system that detects emotions using NLP, Machine Learning (SVM, Random Forest), and LLMs. Achieves 91.6% accuracy with real-time mood analysis and personalized recommendations.',
    tech: ['Flask', 'Python', 'MySQL', 'JWT', 'AES', 'OpenAI', 'NLP'],
    metrics: ['91.6% accuracy', 'Real-time analysis', 'Mood trends'],
    block: 'diamond' as const,
    icon: '🧠',
    featured: true,
  },
  {
    id: 'traveladvisor',
    title: 'TravelAdvisor',
    subtitle: 'Interactive Travel Discovery',
    description:
      'A travel recommendation web app with an interactive map-based UI. Integrates Google Maps API and Axios for real-time location data and dynamic nearby place suggestions.',
    tech: ['React', 'TailwindCSS', 'JavaScript', 'Google Maps', 'Axios'],
    metrics: ['Map-based UI', 'Real-time data', 'Dynamic suggestions'],
    block: 'emerald' as const,
    icon: '🗺️',
    featured: true,
  },
]

export const skills = {
  frontend: ['React', 'HTML', 'CSS', 'JavaScript', 'TailwindCSS'],
  backend: ['Python', 'Flask', 'Java'],
  databases: ['MySQL'],
  mlai: ['Prompting', 'Fine-tuning', 'AI Tools', 'NLP', 'OpenAI'],
  tools: ['Git', 'GitHub', 'Postman'],
  fundamentals: ['DSA', 'OOPs', 'DBMS'],
}

export const certifications = [
  { name: 'Cloud Computing Foundations', issuer: 'NPTEL', date: 'Nov 2024' },
  { name: 'Java Training — Complete Course for Java Beginners', issuer: 'Udemy', date: 'Nov 2025' },
  { name: 'Prompt Engineering', issuer: 'Infosys Springboard', date: 'June 2025' },
]

export const activities = [
  {
    title: 'Club AKRITI',
    description: 'Active member; anchored 5+ college-level events for 200+ attendees.',
    icon: '🎤',
  },
  {
    title: 'NSS Volunteer',
    description: 'Conducted drug awareness sessions for 150+ students at 3 government schools.',
    icon: '🤝',
  },
]

export type SectionId =
  | 'hero'
  | 'projects'
  | 'skills'
  | 'experience'
  | 'github'
  | 'contact'
  | 'education'

export const navItems: { id: SectionId; label: string; icon: string }[] = [
  { id: 'hero', label: 'Spawn', icon: '🏠' },
  { id: 'projects', label: 'Chest', icon: '📦' },
  { id: 'skills', label: 'Craft', icon: '⚒' },
  { id: 'experience', label: 'Quests', icon: '📜' },
  { id: 'github', label: 'Repo', icon: '💎' },
  { id: 'contact', label: 'Sign', icon: '📫' },
]
