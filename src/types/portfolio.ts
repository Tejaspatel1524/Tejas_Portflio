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

export interface Project {
  slug: string
  title: string
  summary: string
  description?: string
  technologies: string[]
  liveUrl?: string
  repoUrl?: string
  image?: string
  featured?: boolean
  year?: string
}

export interface Profile {
  name: string
  role: string
  headline: string
  bio: string
  location?: string
  email?: string
  photoUrl?: string
  resumeUrl?: string
  socials: SocialLink[]
}
