import type { SkillCategory } from '@/types/portfolio'

/**
 * Verified resume technical skills.
 * No proficiency percentages or fabricated experience levels are included.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    index: '01',
    title: 'Programming',
    items: ['Python', 'JavaScript', 'Java (Basic)', 'SQL (Basic)'],
  },
  {
    id: 'frontend',
    index: '02',
    title: 'Frontend',
    items: ['React', 'TypeScript', 'HTML', 'CSS', 'Vite', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    index: '03',
    title: 'Backend',
    items: ['Node.js', 'Express.js', 'FastAPI'],
  },
  {
    id: 'ai-tools',
    index: '04',
    title: 'AI & Tools',
    items: ['Ollama', 'Local LLM Experimentation', 'OCR Integration'],
  },
  {
    id: 'databases',
    index: '05',
    title: 'Databases',
    items: ['Firebase / Firestore', 'PostgreSQL', 'MongoDB (Basic)'],
  },
  {
    id: 'developer-tools',
    index: '06',
    title: 'Developer Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Vercel'],
  },
]
