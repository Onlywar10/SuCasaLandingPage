'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Search, ClipboardList, Home, Heart } from "lucide-react"

/**
 * Services section showcasing therapy offerings with interactive cards
 * Each service card includes icon, description, and key benefits
 */
const Services = () => {
  const services = [
    {
      icon: <Search className="w-8 h-8 text-amber-600" />,
      title: "Initial Screening",
      description: "A complimentary consultation to discuss your child's developmental concerns and determine next steps",
      benefits: [
        "Sensory processing challenges",
        "Emotional regulation difficulties",
        "Self-care skill delays",
        "Fine motor coordination concerns"
      ],
      highlight: "Always Free",
      duration: "15-30 minutes"
    },
    {
      icon: <ClipboardList className="w-8 h-8 text-amber-600" />,
      title: "Comprehensive Evaluation",
      description: "Thorough assessment using standardized tools and clinical observation to develop an individualized treatment plan",
      benefits: [
        "Standardized developmental assessments",
        "Clinical observations during play",
        "Detailed plan of care development",
        "Specific, measurable therapeutic goals"
      ],
      duration: "2-3 hours"
    },
    {
      icon: <Home className="w-8 h-8 text-amber-600" />,
      title: "In-Home Treatment & Parent Education",
      description: "Evidence-based occupational therapy sessions conducted in your home environment with parent training",
      benefits: [
        "Play-based therapeutic interventions",
        "Functional skill development focus",
        "Parent education and coaching",
        "Customized home exercise programs"
      ],
      highlight: "Most Popular",
      duration: "45-60 minutes"
    }
  ]

  const handleLearnMore = (serviceName: string) => {
    const contactSection = document.querySelector('#contact')
    contactSection?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-amber-50 to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full text-amber-800 text-sm font-medium mb-6">
            <Heart className="w-4 h-4" />
            Our Services
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-6">
            Comprehensive Occupational
            <span className="text-amber-600 block">Therapy Services</span>
          </h2>
          <p className="text-xl text-amber-700 max-w-3xl mx-auto leading-relaxed">
            I offer a systematic approach to pediatric occupational therapy, from initial screening through
            comprehensive treatment. Each service is designed to support your child's development while
            empowering your family with practical strategies for daily success.
          </p>
        </div>

        {/* Services Flex Grid */}
        <div className="flex flex-wrap justify-center gap-8 mb-12">
          {services.map((service, index) => (
            <Card
              key={index}
              className="therapy-card relative group hover:shadow-2xl transition-all duration-300 flex flex-col w-full max-w-sm"
            >
              {service.highlight && (
                <div className="absolute -top-3 left-6 bg-amber-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                  {service.highlight}
                </div>
              )}

              <CardHeader className="pb-4">
                <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <CardTitle className="text-xl text-amber-900 group-hover:text-amber-700 transition-colors">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-amber-600">
                  {service.description}
                </CardDescription>
                {service.duration && (
                  <div className="mt-3 inline-flex items-center gap-1 bg-amber-50 px-3 py-1 rounded-full text-amber-700 text-sm">
                    <span>⏱️ {service.duration}</span>
                  </div>
                )}
              </CardHeader>

              <CardContent className="pt-0 flex-1 flex flex-col">
                <div className="space-y-3 mb-6 flex-1">
                  <h4 className="font-semibold text-amber-800 text-sm uppercase tracking-wide">
                    What We'll Focus On:
                  </h4>
                  <ul className="space-y-2">
                    {service.benefits.map((benefit, benefitIndex) => (
                      <li key={benefitIndex} className="flex items-start gap-2 text-amber-700">
                        <div className="w-1.5 h-1.5 bg-amber-400 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  variant="outline"
                  onClick={() => handleLearnMore(service.title)}
                  className="w-full border-amber-300 text-amber-700 hover:bg-amber-50 hover:border-amber-400 transition-all duration-200 mt-auto"
                >
                  Start Here
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <div className="bg-white/80 backdrop-blur-sm border border-amber-200 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-amber-900 mb-4">
              Ready to Support Your Child's Development?
            </h3>
            <p className="text-amber-700 mb-6">
              Every child has unique needs and strengths. I'm here to help you understand
              how occupational therapy can support your family's goals through personalized, evidence-based care.
            </p>
            <Button
              size="lg"
              variant="warm"
              onClick={() => handleLearnMore("consultation")}
              className="px-8"
            >
              Schedule Free Screening
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services