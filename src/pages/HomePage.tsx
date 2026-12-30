import { ContactCtaSection } from '@/components/portfolio/ContactCtaSection'
import { FeaturedProjectsSection } from '@/components/portfolio/FeaturedProjectsSection'
import { HeroSection } from '@/components/portfolio/HeroSection'
import { HighlightsSection } from '@/components/portfolio/HighlightsSection'
import { SkillsSection } from '@/components/portfolio/SkillsSection'
import { usePageMeta } from '@/lib/usePageMeta'

export function HomePage() {
  usePageMeta({
    title: 'Tejas Patel — AI & Software Engineering Portfolio',
    description:
      'Portfolio of Tejas Jigarkumar Patel — Computer Engineering student focused on AI engineering, full-stack software development, and practical system design.',
  })

  return (
    <>
      <HeroSection />
      <FeaturedProjectsSection />
      <SkillsSection />
      <HighlightsSection />
      <ContactCtaSection />
    </>
  )
}
