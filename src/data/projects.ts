import type { Project } from '@/types/portfolio'

/**
 * Verified project catalog shared across Home and Projects pages.
 * Repository and deployment URLs are intentionally omitted until provided.
 */
export const projects: Project[] = [
  {
    slug: 'ghost',
    index: '01',
    title: 'GHOST',
    subtitle: 'AI-Assisted Development Tool',
    status: 'Developing',
    summary:
      'A browser-based AI-assisted development tool using a model-provider adapter architecture supporting deterministic, hosted and local AI workflows.',
    technologies: ['Python', 'FastAPI', 'React', 'TypeScript', 'Ollama'],
    focusLabel: 'Technical Focus',
    focusAreas: [
      'Model-provider abstraction.',
      'Local and hosted AI integration.',
      'Structured AI planning.',
      'Development workflow automation.',
    ],
    image: '/images/ghost-workspace.webp',
    imageAlt: 'GHOST browser-based AI-assisted development workspace screenshot',
    featured: true,
  },
  {
    slug: 'farm-copilot',
    index: '02',
    title: 'Farm-Copilot',
    subtitle: 'Corporate Website',
    status: 'Deployed',
    summary:
      'A corporate agriculture-focused website developed using React and TypeScript, with reusable components, responsive layouts and deployment preparation.',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    focusLabel: 'Engineering Focus',
    focusAreas: [
      'Reusable component architecture in React and TypeScript.',
      'Responsive layouts across desktop and mobile viewports.',
      'Production build and deployment preparation with Vite and Tailwind CSS.',
    ],
    image: '/images/farm-copilot.webp',
    imageAlt: 'Farm-Copilot corporate agriculture website screenshot',
    featured: true,
  },
  {
    slug: 'sentinelai',
    index: '03',
    title: 'SentinelAI / CrimeGPT',
    subtitle: 'Cybercrime Investigation Prototype',
    status: 'Prototype',
    summary:
      'An AI-assisted cybercrime investigation prototype with a React/TypeScript frontend and Python/FastAPI backend structure. Planned workflows include evidence ingestion, OCR-supported processing, case management and entity relationships.',
    technologies: ['React', 'TypeScript', 'Python', 'FastAPI', 'OCR'],
    focusLabel: 'Planned Workflows',
    focusAreas: [
      'Evidence ingestion.',
      'OCR-supported processing.',
      'Case management.',
      'Entity relationships.',
    ],
    image: '/images/sentinelai-concept.webp',
    imageAlt: 'SentinelAI / CrimeGPT concept visual illustrating planned investigation workflow',
    imageCaption: 'Concept visual',
    imageNote:
      'Concept visual illustrating planned workflows — not a verified live application screenshot.',
    featured: true,
  },
]

export const featuredProjects: Project[] = projects.filter((project) => project.featured)
