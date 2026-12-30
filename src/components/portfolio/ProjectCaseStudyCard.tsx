import { useId, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, ChevronDown, Info } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge, Button, Card, getButtonClasses } from '@/components/ui'
import { cn } from '@/lib/cn'
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motion'
import { projectStatusMeta } from '@/lib/projectStatus'
import type { Project } from '@/types/portfolio'

interface ProjectCaseStudyCardProps {
  project: Project
  reversed?: boolean
}

export function ProjectCaseStudyCard({
  project,
  reversed = false,
}: ProjectCaseStudyCardProps) {
  const [expanded, setExpanded] = useState(false)
  const detailsId = useId()
  const status = projectStatusMeta[project.status]
  const hasDetails = Boolean(project.focusAreas && project.focusAreas.length > 0)

  return (
    <Card
      as="article"
      variant="elevated"
      padding="none"
      className="overflow-hidden border-border transition-colors duration-(--duration-fast) hover:border-brand-300"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Visual Preview Column */}
        <div
          className={cn(
            'relative flex flex-col border-b border-border bg-surface-muted lg:col-span-6 lg:border-b-0',
            reversed ? 'lg:order-2 lg:border-l' : 'lg:border-r',
          )}
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-dark">
            {project.image && (
              <img
                src={project.image}
                alt={project.imageAlt ?? `${project.title} preview`}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-(--duration-base) ease-(--ease-out-quint) hover:scale-[1.02]"
              />
            )}

            {/* Index & Status Overlay */}
            <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between gap-2 bg-gradient-to-b from-surface-dark/70 to-transparent p-4">
              <span className="font-mono text-xs font-semibold tracking-[0.14em] text-ink-inverse">
                {project.index}
              </span>
              <Badge variant={status.variant} size="sm" mono>
                <span
                  className={`h-1.5 w-1.5 rounded-full ${status.dotClass}`}
                  aria-hidden="true"
                />
                {project.status}
              </Badge>
            </div>

            {project.imageCaption && (
              <div className="pointer-events-none absolute right-4 bottom-4">
                <Badge
                  variant="dark"
                  size="sm"
                  mono
                  className="border-brand-500/40 bg-surface-dark/90 text-brand-300 backdrop-blur-sm"
                >
                  {project.imageCaption}
                </Badge>
              </div>
            )}
          </div>

          {project.imageNote && (
            <div className="flex items-start gap-2 border-t border-border bg-brand-50/70 px-4 py-2.5 text-xs leading-relaxed text-brand-900">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-700" aria-hidden="true" />
              <span>{project.imageNote}</span>
            </div>
          )}
        </div>

        {/* Technical Details Column */}
        <div
          className={cn(
            'flex flex-col gap-5 p-5 sm:p-6 lg:col-span-6 lg:p-8',
            reversed && 'lg:order-1',
          )}
        >
          <div className="flex flex-col gap-2">
            <span className="font-mono text-xs font-semibold tracking-[0.14em] text-brand-700 uppercase">
              Case Study {project.index}
            </span>
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
              {project.title}
            </h2>
            {project.subtitle && (
              <p className="font-mono text-xs font-medium tracking-tight text-ink-muted sm:text-sm">
                {project.subtitle}
              </p>
            )}
          </div>

          {project.summary && (
            <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
              {project.summary}
            </p>
          )}

          {/* Technology Stack */}
          {project.technologies && project.technologies.length > 0 && (
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-ink-subtle uppercase">
                Technology Stack
              </span>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <Badge key={tech} variant="neutral" size="sm" mono>
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Case Study Link + Expandable Focus / Planned Workflows */}
          <div className="mt-auto border-t border-border pt-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link
                to={`/projects/${project.slug}`}
                className={getButtonClasses('primary', 'sm', false, 'min-h-11 sm:min-h-9')}
              >
                <span>View Case Study</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              {hasDetails && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setExpanded((prev) => !prev)}
                  aria-expanded={expanded}
                  aria-controls={detailsId}
                  className="min-h-11 sm:min-h-9"
                  rightIcon={
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 transition-transform duration-(--duration-fast)',
                        expanded && 'rotate-180',
                      )}
                    />
                  }
                >
                  {expanded
                    ? `Hide ${project.focusLabel ?? 'Details'}`
                    : `View ${project.focusLabel ?? 'Details'}`}
                </Button>
              )}
            </div>

            {hasDetails && (
              <AnimatePresence initial={false}>
                {expanded && (
                  <motion.div
                    id={detailsId}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: MOTION_DURATION.base, ease: MOTION_EASE }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 rounded-(--radius-control) border border-border bg-surface-subtle p-4">
                      <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-brand-700 uppercase">
                        {project.focusLabel ?? 'Technical Focus'}
                      </span>
                      <ul className="mt-3 flex flex-col gap-2">
                        {project.focusAreas?.map((area) => (
                          <li
                            key={area}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                              aria-hidden="true"
                            />
                            <span>{area}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            )}
          </div>
        </div>
      </div>
    </Card>
  )
}
