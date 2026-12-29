import type { HighlightItem } from '@/types/portfolio'

/**
 * Verified professional highlights.
 * No rankings, awards, or unconfirmed achievements are included.
 */
export const highlights: HighlightItem[] = [
  {
    id: 'education',
    index: '01',
    eyebrow: 'Academic Foundation',
    title: 'Education',
    description:
      'B.Tech Computer Engineering at Madhuben and Bhanubhai Patel Institute of Technology (MBIT), CVM University.',
    details: [
      {
        label: 'Expected Graduation',
        text: '2028',
      },
    ],
    icon: 'graduation',
  },
  {
    id: 'hackathons',
    index: '02',
    eyebrow: 'Rapid Prototyping',
    title: 'Hackathons',
    description:
      'Collaborative problem-solving and concept development under hackathon constraints.',
    details: [
      {
        label: 'National-Level Hackathon — VIT Chennai',
        text: 'AI-powered early-warning system concept for predicting and preventing MSME business failure.',
      },
      {
        label: 'Devfolio Hackathon — JIET Jodhpur',
        text: 'Gesture-control solution concept designed to improve accessibility for people with disabilities.',
      },
    ],
    icon: 'trophy',
  },
  {
    id: 'photography',
    index: '03',
    eyebrow: 'Visual Craft',
    title: 'Part-Time Photography',
    description:
      'Part-time photography experience that sharpens composition, lighting, and attention to detail.',
    icon: 'camera',
  },
]
