'use client'

import { Button } from "@/components/ui/button"
import { Phone, Calendar } from "lucide-react"

/**
 * CTA Banner component for mid-page conversion opportunities
 * Bright, attention-grabbing design with dual call-to-action options
 */
const CTABanner = () => {
  const handleSchedule = () => {
    const contactSection = document.querySelector('#contact')
    contactSection?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleCall = () => {
    window.open('tel:7073597385', '_self')
  }

  return (
    <section className="py-16 bg-gradient-to-r from-amber-400 via-amber-500 to-orange-400">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Give Your Child the Support They Deserve?
          </h2>
          <p className="text-xl text-amber-100 mb-8 max-w-2xl mx-auto">
            Join hundreds of families who have found peace of mind and
            progress through our caring, professional therapy services.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={handleSchedule}
              className="bg-white text-amber-600 hover:bg-amber-50 text-lg px-8 py-6 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              <Calendar className="w-5 h-5 mr-2" />
              Schedule Free Consultation
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={handleCall}
              className="border-white bg-white/20 backdrop-blur-sm text-white hover:bg-white hover:text-amber-600 text-lg px-8 py-6 font-bold"
            >
              <Phone className="w-5 h-5 mr-2" />
              Call Now: 707-359-7385
            </Button>
          </div>

          <p className="text-amber-100 text-sm mt-6">
            Free consultation • No obligation • Same-day response
          </p>
        </div>
      </div>
    </section>
  )
}

export default CTABanner