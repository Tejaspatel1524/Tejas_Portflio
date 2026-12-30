export type TransitionDirection = 1 | -1

export interface NavItem {
  label: string
  path: string
  order: number
}

export interface SocialLink {
  label: string
  href: string
  icon: 'github' | 'linkedin' | 'mail' | 'globe'
}

export type ProjectStatus = 'Developing' | 'Deployed' | 'Prototype'

export type ScopeStage = 'Implemented' | 'Experimental' | 'Proposed'

export interface ProjectScopeItem {
  label: string
  detail: string
  stage: ScopeStage
}

export interface ProjectCaseStudy {
  overview: string
  problemAndPurpose: string
  architecture: ProjectScopeItem[]
  engineeringDecisions: string[]
  challengesAndLimitations: string[]
}

export interface Project {
  slug: string
  index: string
  title: string
  subtitle?: string
  status: ProjectStatus
  summary?: string
  description?: string
  technologies?: string[]
  liveUrl?: string
  repoUrl?: string
  image?: string
  imageAlt?: string
  imageCaption?: string
  imageNote?: string
  focusLabel?: string
  focusAreas?: string[]
  caseStudy?: ProjectCaseStudy
  featured?: boolean
  year?: string
}

export interface SkillCategory {
  id: string
  index: string
  title: string
  description?: string
  items: string[]
}

export interface HighlightDetail {
  label: string
  text: string
}

export interface HighlightItem {
  id: string
  index: string
  eyebrow: string
  title: string
  description: string
  details?: HighlightDetail[]
  icon: 'graduation' | 'trophy' | 'camera'
}

export interface EducationInfo {
  degree: string
  institute: string
  expectedGraduation: string
}

export type ExperienceStatus = 'Ongoing'

export interface ExperienceEntry {
  id: string
  index: string
  organization: string
  category: 'Internship' | 'Part-Time'
  status: ExperienceStatus
  description: string
  icon: 'briefcase' | 'camera'
}

export interface HackathonEntry {
  id: string
  index: string
  event: string
  location: string
  projectTitle: string
  description: string
}

export interface Profile {
  name: string
  initials: string
  role: string
  headline: string
  intro: string
  education: EducationInfo
  location?: string
  email?: string
  photoUrl?: string
  photoAlt: string
  resumeUrl?: string
  socials: SocialLink[]
}
