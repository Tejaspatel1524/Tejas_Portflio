import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge, Container, getButtonClasses } from '@/components/ui'
import { usePageMeta } from '@/lib/usePageMeta'

export function NotFoundPage() {
  usePageMeta({
    title: 'Page Not Found — Tejas Patel',
    description: 'The requested page could not be found on the Tejas Patel portfolio.',
    robots: 'noindex',
  })

  return (
    <Container as="section" aria-label="Page Not Found" size="narrow" className="py-20">
      <div className="flex flex-col items-start gap-5">
        <Badge variant="outline" size="md" mono>
          404
        </Badge>
        <h1 className="font-display text-(--text-display-lg) leading-[1.1] font-extrabold tracking-tight text-ink-primary">
          Page not found<span className="text-brand-600">.</span>
        </h1>
        <p className="max-w-lg text-base leading-relaxed text-ink-muted">
          The page you are looking for does not exist or may have been moved.
        </p>
        <Link to="/" className={getButtonClasses('primary', 'md')}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
      </div>
    </Container>
  )
}
