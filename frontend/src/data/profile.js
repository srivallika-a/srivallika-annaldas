// Update CGPA here to reflect across About and Education sections
export const BTECH_CGPA = '9.46';

export const PROFILE = {
  brandInitials: 'AS',
  firstName: 'Annaldas',
  fullName: 'Annaldas Srivallika',
  role: 'AI & ML Engineer',
  tagline:
    'Passionate about AI, Full Stack Development, Agentic AI Systems, and solving real-world challenges through technology.',
  availability: 'Open to AI/ML Engineering & Full-Stack Roles',
  greeting: 'Hi, I am',
  location: 'Hyderabad, India',
  email: 'annaldassrivallika@example.com',
  phone: '+91 90000 00000',
  resumeUrl: '#contact',
  hero: {
    badge: 'ARTIFICIAL INTELLIGENCE & MACHINE LEARNING',
    headingPrefix: 'Hi, I am',
    highlightName: 'Annaldas Srivallika',
    subtitle: 'I am an AI & ML Engineer',
    description:
      'Passionate about AI, Full Stack Development, Agentic AI Systems, and solving real-world challenges through technology.',
    floatingTechs: [
      { label: 'LLM', position: 'pos-tl', duration: 5.5, delay: 0.1 },
      { label: 'RAG', position: 'pos-tr', duration: 6.2, delay: 0.35 },
      { label: 'NEXT.JS', position: 'pos-ml', duration: 5.8, delay: 0.5 },
      { label: 'PYTORCH', position: 'pos-br', duration: 6.5, delay: 0.2 },
      { label: 'AI AGENT', position: 'pos-bl', duration: 6.0, delay: 0.45 },
    ],
    socialIds: ['github', 'linkedin', 'email'],
  },
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      url: 'https://github.com/annaldassrivallika',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/annaldas-srivallika-50906b2a3/',
    },
    {
      id: 'twitter',
      label: 'X / Twitter',
      url: 'https://x.com/annaldassrivallika',
    },
    {
      id: 'email',
      label: 'Email',
      url: 'mailto:annaldassrivallika@example.com',
    },
  ],
  about: {
    portraitUrl: '/images/profile.jpg',
    cgpa: BTECH_CGPA,
    heading: 'Building intelligent systems that solve real-world problems.',
    paragraphs: [
      'I am a B.Tech student specializing in Artificial Intelligence and Machine Learning at SNIST',
      'I enjoy building scalable systems, AI-powered applications, and leading technical communities. Combining my foundations in academic computer science with practical engineering environments.',
    ],
    stats: [
      {
        id: 'cgpa',
        value: BTECH_CGPA,
        label: 'B.TECH CGPA',
      },
      {
        id: 'coordinator',
        value: 'SNIST',
        label: 'AGENTIQ STUDENT COORDINATOR',
      },
      {
        id: 'salesforce',
        value: 'Salesforce',
        label: 'AGENTFORCE SPECIALIST',
      },
    ],
    coreInterests: [
      {
        id: 'agentic-ai',
        title: 'Agentic AI',
        description: 'Building self-operating pipelines and multi-agent systems.',
      },
      {
        id: 'llms',
        title: 'Large Language Models',
        description: 'Prompt optimization and semantic data processing.',
      },
      {
        id: 'full-stack',
        title: 'Full Stack Development',
        description: 'Creating modern web applications.',
      },
      {
        id: 'cyber-security',
        title: 'Cyber Security',
        description: 'Protecting digital systems and implementing secure protocols.',
      },
      {
        id: 'data-science',
        title: 'Data Science',
        description: 'Data analysis and predictive workflows.',
      },
    ],
  },
  navLinks: [
    { id: 'hero', label: 'Home', icon: 'home' },
    { id: 'about', label: 'About', icon: 'user' },
    { id: 'education', label: 'Education', icon: 'education' },
    { id: 'skills', label: 'Skills', icon: 'skills' },
    { id: 'experience', label: 'Experience', icon: 'experience' },
    { id: 'projects', label: 'Projects', icon: 'projects' },
    { id: 'contact', label: 'Contact', icon: 'contact' },
  ],
};
