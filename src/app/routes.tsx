import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router-dom'
import { PageTransition } from '@/components/layout/PageTransition'
import { getRouteOrder } from '@/data/navigation'
import type { TransitionDirection } from '@/types/portfolio'
import { AboutPage } from '@/pages/AboutPage'
import { ContactPage } from '@/pages/ContactPage'
import { ExperiencePage } from '@/pages/ExperiencePage'
import { HomePage } from '@/pages/HomePage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { ProjectDetailPage } from '@/pages/ProjectDetailPage'
import { ProjectsPage } from '@/pages/ProjectsPage'

export function AppRoutes() {
  const location = useLocation()
  const currentOrder = getRouteOrder(location.pathname)

  const [navState, setNavState] = useState<{
    order: number
    direction: TransitionDirection
  }>(() => ({ order: currentOrder, direction: 1 }))

  if (currentOrder !== navState.order) {
    setNavState({
      order: currentOrder,
      direction: currentOrder > navState.order ? 1 : -1,
    })
  }

  const direction = navState.direction

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [location.pathname])

  return (
    <div className="relative w-full overflow-x-clip">
      <AnimatePresence mode="wait" custom={direction} initial={false}>
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <PageTransition direction={direction}>
                <HomePage />
              </PageTransition>
            }
          />
          <Route
            path="/about"
            element={
              <PageTransition direction={direction}>
                <AboutPage />
              </PageTransition>
            }
          />
          <Route
            path="/projects"
            element={
              <PageTransition direction={direction}>
                <ProjectsPage />
              </PageTransition>
            }
          />
          <Route
            path="/projects/:slug"
            element={
              <PageTransition direction={direction}>
                <ProjectDetailPage />
              </PageTransition>
            }
          />
          <Route
            path="/experience"
            element={
              <PageTransition direction={direction}>
                <ExperiencePage />
              </PageTransition>
            }
          />
          <Route
            path="/contact"
            element={
              <PageTransition direction={direction}>
                <ContactPage />
              </PageTransition>
            }
          />
          <Route
            path="*"
            element={
              <PageTransition direction={direction}>
                <NotFoundPage />
              </PageTransition>
            }
          />
        </Routes>
      </AnimatePresence>
    </div>
  )
}
