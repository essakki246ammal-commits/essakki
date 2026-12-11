export interface SkillItem {
  id: string;
  name: string;
  stage: 'Core Foundation' | 'Design & Workflow' | 'Learning';
  category: 'Web & Design' | 'Currently Learning' | 'Workflow';
  description: string;
  accent: 'blue' | 'purple' | 'indigo';
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  technologies: string[];
  image?: string;
  imageAlt?: string;
  liveUrl: string;
  githubUrl: string;
  isFeatured?: boolean;
  isCustom?: boolean;
}

export interface EducationItem {
  institution: string;
  degree: string;
  department: string;
  joiningYear: string;
  focus: string;
}

export const PROFILE = {
  fullName: 'M. Essakkiammal',
  shortName: 'Essakkiammal',
  role: 'Aspiring Web Developer',
  headline: "Hi, I'm Essakkiammal",
  subtitle: 'Aspiring Web Developer | CSE Student',
  intro:
    'A Computer Science and Engineering undergraduate at Dr. G.U. Pope College of Engineering, dedicated to crafting clean, responsive, and user-centered interfaces on the modern web.',
  careerGoal: 'To become a skilled Web Developer.',
  email: 'essakki246ammal@gmail.com',
  phone: '8015889465',
  linkedinLabel: 'Essakkiammal',
  // Replace with your exact LinkedIn profile URL when ready
  linkedinUrl: 'https://www.linkedin.com/search/results/all/?keywords=Essakkiammal',
  // Add your GitHub profile URL here when ready (e.g. 'https://github.com/your-username')
  githubUrl: '',
  portraitImage: '/src/assets/images/hero_developer_portrait_1797000710785.jpg',
};

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Dr. G.U. Pope College of Engineering',
    degree: 'B.E. Computer Science and Engineering',
    department: 'Computer Science and Engineering (CSE)',
    joiningYear: '2025',
    focus:
      'Building a strong foundation in programming logic, modern web technologies, and structured UI/UX thinking.',
  },
];

export const SKILLS: SkillItem[] = [
  {
    id: 'html',
    name: 'HTML',
    stage: 'Core Foundation',
    category: 'Web & Design',
    description: 'Semantic document structure, accessible landmarks, and SEO-friendly markup.',
    accent: 'blue',
  },
  {
    id: 'css',
    name: 'CSS',
    stage: 'Core Foundation',
    category: 'Web & Design',
    description: 'Responsive layouts with Flexbox and Grid, visual hierarchy, and smooth transitions.',
    accent: 'purple',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    stage: 'Core Foundation',
    category: 'Web & Design',
    description: 'Interactive DOM behavior, form validation, and clean client-side application logic.',
    accent: 'indigo',
  },
  {
    id: 'ui-ux',
    name: 'UI/UX Design',
    stage: 'Design & Workflow',
    category: 'Web & Design',
    description: 'User-centered interface composition, spacing discipline, and readable typography.',
    accent: 'purple',
  },
  {
    id: 'git-github',
    name: 'Git and GitHub',
    stage: 'Design & Workflow',
    category: 'Workflow',
    description: 'Version control fundamentals, commit hygiene, and collaborative repository hosting.',
    accent: 'blue',
  },
  {
    id: 'python',
    name: 'Python (Learning)',
    stage: 'Learning',
    category: 'Currently Learning',
    description: 'Developing core problem-solving fluency and algorithmic fundamentals.',
    accent: 'indigo',
  },
  {
    id: 'java',
    name: 'Java (Learning)',
    stage: 'Learning',
    category: 'Currently Learning',
    description: 'Exploring object-oriented programming concepts and structured software design.',
    accent: 'blue',
  },
];

// Add new projects directly to this array or use the "+ Add Project" button in the UI.
export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'tastehub-restaurant',
    title: 'TasteHub Restaurant Website',
    subtitle: 'Hospitality & Dining Web Experience',
    description:
      'A responsive restaurant website designed to present curated menus, signature dishes, dining atmosphere, and an intuitive reservation inquiry flow with clean visual hierarchy.',
    highlights: [
      'Responsive multi-section layout crafted for mobile, tablet, and desktop viewports',
      'Structured menu presentation with clear dish descriptions and category navigation',
      'Clean UI/UX focused on inviting culinary imagery and effortless readability',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'UI/UX Design'],
    image: '/src/assets/images/tastehub_restaurant_showcase_1797000712550.jpg',
    imageAlt: 'Plated artisan dish featured in the TasteHub Restaurant Website project',
    // Paste your deployed project URL and GitHub repository URL when hosted
    liveUrl: '',
    githubUrl: '',
    isFeatured: true,
  },
];
