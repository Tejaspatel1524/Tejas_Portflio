import { Briefcase, Camera } from 'lucide-react'
import { Badge, Card } from '@/components/ui'
import type { ExperienceEntry } from '@/types/portfolio'

interface ExperienceCardProps {
  entry: ExperienceEntry
}

const iconMap = {
  briefcase: Briefcase,
  camera: Camera,
} as const

export function ExperienceCard({ entry }: ExperienceCardProps) {
  const Icon = iconMap[entry.icon]

  return (
    <Card
      as="article"
      variant="elevated"
      padding="none"
      className="flex w-full min-w-0 flex-col gap-4 border-border p-4 transition-colors duration-(--duration-fast) hover:border-brand-300 sm:gap-5 sm:p-6 lg:p-8"
    >
      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
        <div className="flex min-w-0 items-start gap-3 sm:gap-4">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-(--radius-control) border border-brand-200 bg-brand-50 text-brand-700 sm:h-11 sm:w-11">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>

          <div className="flex min-w-0 flex-col gap-1">
            <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-brand-700 uppercase">
              {entry.index} · {entry.category}
            </span>
            <h3 className="font-display text-lg font-bold tracking-tight break-words text-ink-primary sm:text-2xl">
              {entry.organization}
            </h3>
          </div>
        </div>

        <Badge variant="brand" size="sm" mono className="shrink-0">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-600" aria-hidden="true" />
          {entry.status}
        </Badge>
      </div>

      <p className="max-w-2xl text-sm leading-relaxed break-words text-ink-secondary sm:text-base">
        {entry.description}
      </p>
    </Card>
  )
}
