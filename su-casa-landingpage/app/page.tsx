import Navigation from "@/components/Navigation"
import Hero from "@/components/sections/Hero"
import CTABanner from "@/components/sections/CTABanner"
import Services from "@/components/sections/Services"
import Solutions from "@/components/sections/Solutions"
import About from "@/components/sections/About"
import Testimonials from "@/components/sections/Testimonials"
import Contact from "@/components/sections/Contact"
import FAQ from "@/components/sections/FAQ"
import Footer from "@/components/sections/Footer"

/**
 * Main landing page component for SU-CASA Therapy
 * Combines all sections in the specified order for optimal user flow
 */
export default function HomePage() {
  return (
    <>
      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <main id="main-content" className="flex-1">
        {/* Hero Section - Problem + CTA */}
        <Hero />

        {/* CTA Banner */}
        <CTABanner />

        {/* Services Section - Cards */}
        <Services />

        {/* Solutions/Process Section - Steps */}
        <Solutions />

        {/* Another CTA Banner for mid-page conversion */}
        <CTABanner />

        {/* About Section */}
        <About />

        {/* Testimonials Section */}
        <Testimonials />

        {/* Contact Section - Embedded with form */}
        <Contact />

        {/* FAQ Section - Accordion */}
        <FAQ />
      </main>

      {/* Footer */}
      <Footer />
    </>
  )
}