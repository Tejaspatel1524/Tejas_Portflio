import { motion } from 'framer-motion'
import { Badge, Card, Container, SectionHeading } from '@/components/ui'
import { skillCategories } from '@/data/skills'
import { subtleRevealVariants } from '@/lib/motion'

export function SkillsSection() {
  return (
    <section
      aria-labelledby="skills-heading"
      className="border-b border-border/70 bg-surface py-14 sm:py-16 lg:py-20"
    >
      <Container>
        <SectionHeading
          id="skills-heading"
          eyebrow="Capabilities"
          title="Technical Skills"
          description="Languages, frameworks, databases, and tools across software and AI engineering."
        />

        <motion.div
          variants={subtleRevealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5"
        >
          {skillCategories.map((category) => (
            <Card
              key={category.id}
              as="article"
              variant="subtle"
              padding="md"
              className="flex h-full flex-col gap-4 border-border transition-colors duration-(--duration-fast) hover:border-brand-300"
            >
              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-xs font-semibold tracking-[0.14em] text-brand-700">
                  {category.index}
                </span>
                <h3 className="font-display text-base font-bold tracking-tight text-ink-primary">
                  {category.title}
                </h3>
              </div>

              {category.items.length > 0 ? (
                <ul className="mt-auto flex flex-wrap gap-1.5">
                  {category.items.map((item) => (
                    <li key={item}>
                      <Badge variant="neutral" size="sm" mono className="bg-surface">
                        {item}
                      </Badge>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-auto rounded-(--radius-control) border border-dashed border-border-strong bg-surface/60 px-3 py-2.5">
                  <span className="font-mono text-[11px] tracking-tight text-ink-subtle">
                    Pending resume list
                  </span>
                </div>
              )}
            </Card>
          ))}
        </motion.div>
      </Container>
    </section>
  )
}
