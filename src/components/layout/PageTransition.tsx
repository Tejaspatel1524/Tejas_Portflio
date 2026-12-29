import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import type { TransitionDirection } from '@/types/portfolio'

interface PageTransitionProps {
  direction: TransitionDirection
  children: ReactNode
}

const SLIDE_DISTANCE_PX = 36

const pageVariants = {
  enter: (direction: TransitionDirection) => ({
    x: direction > 0 ? SLIDE_DISTANCE_PX : -SLIDE_DISTANCE_PX,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: TransitionDirection) => ({
    x: direction > 0 ? -SLIDE_DISTANCE_PX : SLIDE_DISTANCE_PX,
    opacity: 0,
  }),
}

const pageTransition = {
  type: 'tween' as const,
  duration: 0.32,
  ease: [0.22, 1, 0.36, 1] as const,
}

export function PageTransition({ direction, children }: PageTransitionProps) {
  return (
    <motion.div
      custom={direction}
      variants={pageVariants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={pageTransition}
      className="w-full"
    >
      {children}
    </motion.div>
  )
}
