import { useParams } from 'react-router-dom'

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>()

  return (
    <section aria-label="Project Detail">
      <h1 className="font-display text-2xl font-semibold text-ink-primary">
        Project: {slug ?? 'Unknown'}
      </h1>
    </section>
  )
}
