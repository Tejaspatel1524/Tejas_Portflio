import { MotionConfig } from 'framer-motion'
import { BrowserRouter } from 'react-router-dom'
import { AppRoutes } from '@/app/routes'

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <div className="min-h-svh bg-surface text-ink-primary">
          <main className="mx-auto w-full max-w-(--container-max) px-6 py-12">
            <AppRoutes />
          </main>
        </div>
      </BrowserRouter>
    </MotionConfig>
  )
}
