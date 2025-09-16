'use client'

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Phone, Calendar, Users, Play, Target, Home, CheckCircle } from "lucide-react"

/**
 * Solutions/Process section explaining the therapy journey step-by-step
 * Visual process flow with clear steps and reassuring messaging
 */
const Solutions = () => {
  const processSteps = [
    {
      number: "01",
      icon: <Phone className="w-6 h-6 text-amber-600" />,
      title: "Initial Contact",
      description: "Reach out through our easy contact form or give us a call",
      details: [
        "Free 15-minute phone consultation",
        "Discuss your concerns and goals",
        "Answer questions about our services",
        "Schedule initial assessment"
      ]
    },
    {
      number: "02",
      icon: <Calendar className="w-6 h-6 text-amber-600" />,
      title: "Comprehensive Assessment",
      description: "We evaluate your child's unique strengths and areas for growth",
      details: [
        "Thorough developmental screening",
        "Family interview and history",
        "Play-based observation",
        "Collaborative goal setting"
      ]
    },
    {
      number: "03",
      icon: <Target className="w-6 h-6 text-amber-600" />,
      title: "Personalized Plan",
      description: "We create a tailored therapy plan designed just for your family",
      details: [
        "Individualized treatment goals",
        "Service recommendations",
        "Session frequency planning",
        "Family involvement strategies"
      ]
    },
    {
      number: "04",
      icon: <Play className="w-6 h-6 text-amber-600" />,
      title: "Engaging Therapy",
      description: "Fun, evidence-based sessions that feel like play for your child",
      details: [
        "Play-based learning activities",
        "Child-led exploration",
        "Skill-building through fun",
        "Regular progress updates"
      ]
    },
    {
      number: "05",
      icon: <Home className="w-6 h-6 text-amber-600" />,
      title: "Home Integration",
      description: "We help you carry progress into daily routines and activities",
      details: [
        "Home activity suggestions",
        "Parent coaching sessions",
        "Routine modification tips",
        "Ongoing family support"
      ]
    },
    {
      number: "06",
      icon: <CheckCircle className="w-6 h-6 text-amber-600" />,
      title: "Celebrate Progress",
      description: "Together, we monitor growth and celebrate every milestone",
      details: [
        "Regular progress reviews",
        "Goal adjustments as needed",
        "Transition planning",
        "Ongoing resource support"
      ]
    }
  ]

  const handleGetStarted = () => {
    const contactSection = document.querySelector('#contact')
    contactSection?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="solutions" className="py-20 warm-gradient">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full text-amber-800 text-sm font-medium mb-6">
            <Users className="w-4 h-4" />
            Our Process
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-6">
            Your Journey to
            <span className="text-amber-600 block">Better Development</span>
          </h2>
          <p className="text-xl text-amber-700 max-w-3xl mx-auto leading-relaxed">
            We believe every family deserves a clear path forward. Our gentle,
            step-by-step process ensures you feel supported and confident throughout
            your child's therapy journey.
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {processSteps.map((step, index) => (
            <Card
              key={index}
              className="therapy-card group hover:shadow-2xl transition-all duration-300"
            >
              <CardContent className="p-8">
                <div className="flex items-start gap-6">
                  {/* Step Number */}
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-amber-500 text-white rounded-2xl flex items-center justify-center font-bold text-lg group-hover:scale-110 transition-transform duration-300">
                      {step.number}
                    </div>
                  </div>

                  {/* Step Content */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
                        {step.icon}
                      </div>
                      <h3 className="text-xl font-bold text-amber-900 group-hover:text-amber-700 transition-colors">
                        {step.title}
                      </h3>
                    </div>

                    <p className="text-amber-700 mb-4 leading-relaxed">
                      {step.description}
                    </p>

                    <div className="space-y-2">
                      {step.details.map((detail, detailIndex) => (
                        <div key={detailIndex} className="flex items-center gap-2 text-amber-600">
                          <div className="w-1.5 h-1.5 bg-amber-400 rounded-full flex-shrink-0"></div>
                          <span className="text-sm">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Process Flow Visual */}
        <div className="hidden md:block mb-16">
          <div className="relative">
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-amber-300 -translate-y-1/2 rounded-full"></div>
            <div className="flex justify-between items-center relative z-10">
              {processSteps.map((step, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-amber-500 text-white rounded-full flex items-center justify-center font-bold text-sm mb-2">
                    {step.number}
                  </div>
                  <div className="text-center max-w-20">
                    <p className="text-xs font-medium text-amber-900 leading-tight">
                      {step.title}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <div className="bg-white/80 backdrop-blur-sm border border-amber-200 rounded-2xl p-8 max-w-3xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-amber-900 mb-4">
              Ready to Start Your Child's Journey?
            </h3>
            <p className="text-amber-700 mb-6 text-lg">
              Take the first step today with a free consultation. No pressure,
              just caring professionals ready to listen and help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                variant="warm"
                onClick={handleGetStarted}
                className="px-8"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Schedule Free Consultation
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => window.open('tel:+1234567890', '_self')}
                className="px-8 border-amber-300 text-amber-700 hover:bg-amber-50"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call (123) 456-7890
              </Button>
            </div>
            <p className="text-amber-600 text-sm mt-4">
              Most insurance plans accepted • Evening and weekend appointments available
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Solutions