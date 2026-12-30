import type { ExperienceEntry, HackathonEntry } from '@/types/portfolio'

/**
 * Verified experience and hackathon entries.
 * Job titles, dates, responsibilities, rankings, and unconfirmed details
 * are intentionally omitted.
 */
export const experiences: ExperienceEntry[] = [
  {
    id: 'yugayatra-retail',
    index: '01',
    organization: 'YugaYatra Retail',
    category: 'Internship',
    status: 'Ongoing',
    description:
      'Currently participating in an ongoing internship with YugaYatra Retail.',
    icon: 'briefcase',
  },
  {
    id: 'part-time-photography',
    index: '02',
    organization: 'Part-Time Photography',
    category: 'Part-Time',
    status: 'Ongoing',
    description:
      'Experience in visual storytelling, composition and creative work.',
    icon: 'camera',
  },
]

export const hackathons: HackathonEntry[] = [
  {
    id: 'vit-chennai',
    index: '01',
    event: 'National-Level Hackathon',
    location: 'VIT Chennai',
    projectTitle:
      'AI-Powered Early Warning System for Predicting and Preventing MSME Business Failure',
    description:
      'A solution concept focused on identifying early indicators of business distress and supporting preventive action.',
  },
  {
    id: 'jiet-jodhpur',
    index: '02',
    event: 'Devfolio Hackathon',
    location: 'JIET Jodhpur',
    projectTitle: 'Gesture Control for People with Disabilities',
    description:
      'Explored gesture-based interaction to improve accessibility when controlling devices or digital interfaces.',
  },
]
