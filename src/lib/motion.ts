import type { Transition, Variants } from 'framer-motion'
import type { TransitionDirection } from '@/types/portfolio'

/**
 * Shared motion design constants for the portfolio.
 * All animations restrict themselves to GPU-composited properties (transform, opacity).
 */
export const MOTION_EASE = [0.22, 1, 0.36, 1] as const

export const MOTION_DURATION = {
  fast: 0.16,
  base: 0.24,
  page: 0.32,
} as const

export const PAGE_SLIDE_DISTANCE_PX = 36

export const pageTransition: Transition = {
  type: 'tween',
  duration: MOTION_DURATION.page,
  ease: MOTION_EASE,
}

export const pageVariants: Variants = {
  enter: (direction: TransitionDirection) => ({
    x: direction > 0 ? PAGE_SLIDE_DISTANCE_PX : -PAGE_SLIDE_DISTANCE_PX,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: TransitionDirection) => ({
    x: direction > 0 ? -PAGE_SLIDE_DISTANCE_PX : PAGE_SLIDE_DISTANCE_PX,
    opacity: 0,
  }),
}

export const indicatorSpring: Transition = {
  type: 'spring',
  stiffness: 420,
  damping: 36,
  mass: 0.8,
}

export const subtleRevealVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_DURATION.base,
      ease: MOTION_EASE,
    },
  },
}
