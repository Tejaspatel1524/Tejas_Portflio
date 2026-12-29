import { ContactCtaSection } from '@/components/portfolio/ContactCtaSection'
import { FeaturedProjectsSection } from '@/components/portfolio/FeaturedProjectsSection'
import { HeroSection } from '@/components/portfolio/HeroSection'
import { HighlightsSection } from '@/components/portfolio/HighlightsSection'
import { SkillsSection } from '@/components/portfolio/SkillsSection'

export function HomePage() {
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
