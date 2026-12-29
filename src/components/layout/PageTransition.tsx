import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { pageTransition, pageVariants } from '@/lib/motion'
import type { TransitionDirection } from '@/types/portfolio'

interface PageTransitionProps {
  direction: TransitionDirection
  children: ReactNode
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
