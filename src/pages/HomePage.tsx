import { HeroSection } from '../sections/HeroSection'
import { ServicesSection } from '../sections/ServicesSection'
import { FeaturedProjectsSection } from '../sections/FeaturedProjectsSection'
import { InterviewPrepSection } from '../sections/InterviewPrepSection'
import { PlacementAssistanceSection } from '../sections/PlacementAssistanceSection'
import { TestimonialsSection } from '../sections/TestimonialsSection'
import { AboutSection } from '../sections/AboutSection'
import { FaqSection } from '../sections/FaqSection'
import { NewsletterSection } from '../sections/NewsletterSection'
import { ContactSection } from '../sections/ContactSection'

export function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <FeaturedProjectsSection />
      <InterviewPrepSection />
      <PlacementAssistanceSection />
      <TestimonialsSection />
      <AboutSection />
      <FaqSection />
      <NewsletterSection />
      <ContactSection />
    </>
  )
}

