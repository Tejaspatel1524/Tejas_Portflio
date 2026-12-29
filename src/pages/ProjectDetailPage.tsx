import { useParams } from 'react-router-dom'
import { Container } from '@/components/ui'

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>()

  return (
    <Container as="section" aria-label="Project Detail" className="py-16">
      <h1 className="font-display text-2xl font-semibold text-ink-primary">
        Project: {slug ?? 'Unknown'}
      </h1>
    </Container>
  )
}
