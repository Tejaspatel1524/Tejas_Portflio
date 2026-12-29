import type { Profile } from '@/types/portfolio'

/**
 * Verified profile configuration.
 * Add your real `photoUrl` (e.g. '/images/profile.jpg') and `resumeUrl`
 * (e.g. '/resume/tejas-patel-resume.pdf') once placed in public/.
 */
export const profile: Profile = {
  name: 'Tejas Jigarkumar Patel',
  initials: 'TP',
  role: 'Computer Engineering Student | AI & Software Engineering',
  headline: 'Building thoughtful software and applied AI systems.',
  intro:
    'I am a B.Tech Computer Engineering student focused on full-stack software engineering, local and hosted AI workflows, and clean system design — turning real-world problems into dependable, well-crafted applications.',
  education: {
    degree: 'B.Tech Computer Engineering',
    institute: 'Madhuben and Bhanubhai Patel Institute of Technology (MBIT), CVM University',
    expectedGraduation: '2028',
  },
  photoUrl: '/images/profile.webp',
  photoAlt: 'Portrait of Tejas Jigarkumar Patel',
  resumeUrl: '/resume/Tejas_Patel_Resume.pdf',
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/Tejaspatel1524',
      icon: 'github',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/tejas-patel-16b9a0379/',
      icon: 'linkedin',
    },
  ],
}
