import { Suspense, lazy, useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router-dom'
import { PageTransition } from '@/components/layout/PageTransition'
import { Container } from '@/components/ui'
import { getRouteOrder } from '@/data/navigation'
import type { TransitionDirection } from '@/types/portfolio'

const HomePage = lazy(() =>
  import('@/pages/HomePage').then((m) => ({ default: m.HomePage })),
)
const AboutPage = lazy(() =>
  import('@/pages/AboutPage').then((m) => ({ default: m.AboutPage })),
)
const ProjectsPage = lazy(() =>
  import('@/pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage })),
)
const ProjectDetailPage = lazy(() =>
  import('@/pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage })),
)
const ExperiencePage = lazy(() =>
  import('@/pages/ExperiencePage').then((m) => ({ default: m.ExperiencePage })),
)
const ContactPage = lazy(() =>
  import('@/pages/ContactPage').then((m) => ({ default: m.ContactPage })),
)
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
)

function RouteFallback() {
  return (
    <Container
      as="section"
      aria-label="Loading page"
      aria-busy="true"
      className="py-20"
    >
      <div className="flex items-center gap-3 font-mono text-xs tracking-[0.12em] text-ink-subtle uppercase">
        <span
          className="h-2 w-2 animate-pulse rounded-full bg-brand-600"
          aria-hidden="true"
        />
        <span>Loading</span>
      </div>
    </Container>
  )
}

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
      <Suspense fallback={<RouteFallback />}>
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
      </Suspense>
    </div>
  )
}
