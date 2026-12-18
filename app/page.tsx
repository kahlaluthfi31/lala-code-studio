import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import WorkflowSection from "@/components/workflow-section"
import FeaturesSection from "@/components/features-section"
import ProjectsSection from "@/components/projects-section"
import PricingSection from "@/components/pricing-section"
import AboutSection from "@/components/about-section"
import CTASection from "@/components/cta-section"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <FeaturesSection />
      <ProjectsSection />
      <WorkflowSection />
      <AboutSection />
      <PricingSection />
      <CTASection />
      <Footer />
    </main>
  )
}
