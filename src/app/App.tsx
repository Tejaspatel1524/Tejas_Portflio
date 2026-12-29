import { MotionConfig } from 'framer-motion'
import { BrowserRouter } from 'react-router-dom'
import { AppRoutes } from '@/app/routes'
import { Container } from '@/components/ui'

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <div className="min-h-svh bg-surface text-ink-primary">
          <Container as="main" className="py-12">
            <AppRoutes />
          </Container>
        </div>
      </BrowserRouter>
    </MotionConfig>
  )
}
