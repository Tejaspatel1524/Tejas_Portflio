import { motion } from 'framer-motion'
import { Camera, GraduationCap, Trophy } from 'lucide-react'
import { Card, Container, SectionHeading } from '@/components/ui'
import { highlights } from '@/data/highlights'
import { subtleRevealVariants } from '@/lib/motion'

const iconMap = {
  graduation: GraduationCap,
  trophy: Trophy,
  camera: Camera,
} as const

export function HighlightsSection() {
  return (
    <section aria-labelledby="highlights-heading" className="bg-surface-subtle py-14 sm:py-16 lg:py-20">
      <Container>
        <SectionHeading
          id="highlights-heading"
          eyebrow="Background"
          title="Professional Highlights"
          description="Academic grounding, collaborative building, and creative perspective."
        />

        <motion.div
          variants={subtleRevealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
        >
          {highlights.map((item) => {
            const Icon = iconMap[item.icon]

            return (
              <Card
                key={item.id}
                as="article"
                variant="default"
                padding="lg"
                className="flex h-full flex-col gap-5"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-(--radius-control) border border-brand-200 bg-brand-50 text-brand-700">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs font-semibold tracking-[0.14em] text-ink-subtle">
                    {item.index}
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-brand-700 uppercase">
                    {item.eyebrow}
                  </span>
                  <h3 className="font-display text-xl font-bold tracking-tight text-ink-primary">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </div>

                {item.details && item.details.length > 0 && (
                  <ul className="mt-auto flex flex-col gap-3 border-t border-border pt-4">
                    {item.details.map((detail) => (
                      <li key={detail.label} className="flex flex-col gap-0.5">
                        <span className="text-xs font-semibold text-ink-primary">
                          {detail.label}
                        </span>
                        <span className="text-xs leading-relaxed text-ink-muted">
                          {detail.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
            )
          })}
        </motion.div>
      </Container>
    </section>
  )
}
