import { Container } from '@/components/ui'

export function NotFoundPage() {
  return (
    <Container as="section" aria-label="Page Not Found" className="py-16">
      <h1 className="font-display text-2xl font-semibold text-ink-primary">Page not found</h1>
    </Container>
  )
}
