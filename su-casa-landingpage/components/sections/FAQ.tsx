'use client'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { HelpCircle, Heart, Phone } from "lucide-react"

/**
 * FAQ section using Accordion component for collapsible Q&A
 * Addresses common parent concerns and therapy process questions
 */
const FAQ = () => {
  const faqs = [
    {
      category: "Your Family's Journey",
      questions: [
        {
          question: "How do I know if my precious little one needs support?",
          answer: "Trust that beautiful parental intuition - it's usually right. If you're wondering whether your child might benefit from some extra support, that wondering itself is worth exploring. Every child blooms at their own pace, but if you notice your little one struggling with emotions, movement, eating, or connecting with others, we're here to help. Our free heart-to-heart consultation will give you clarity and peace of mind, whatever the outcome."
        },
        {
          question: "Will my child actually enjoy coming here?",
          answer: "This melts our hearts every time - watching children light up when they realize therapy is just really, really good playtime! We create magical moments where learning happens naturally through giggles, exploration, and joy. Your child won't even know they're 'working' - they'll just know they feel safe, loved, and excited to discover what they can do. Many of our little ones ask their parents, 'When do I get to go play again?'"
        },
        {
          question: "Can I stay close to my child during sessions?",
          answer: "Absolutely! We cherish family involvement because you are your child's first and most important teacher. You're welcome to snuggle nearby, participate in activities, or simply observe your little one flourish. We'll share gentle strategies you can weave into your daily routines - those precious bedtime stories, bath times, and meal moments become opportunities for growth. Together, we'll create a circle of support around your child."
        },
        {
          question: "What if money is tight for our family?",
          answer: "Every child deserves to thrive, regardless of family finances. We accept most insurance plans and work closely with families to understand coverage. If you're facing financial challenges, please talk with us - we offer sliding scale options because we believe no family should have to choose between their child's development and their budget. Let's find a way to make this work for your beautiful family."
        }
      ]
    }
  ]

  const handleContact = () => {
    const contactSection = document.querySelector('#contact')
    contactSection?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="faq" className="py-20 bg-gradient-to-b from-white to-amber-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full text-amber-800 text-sm font-medium mb-6">
            <HelpCircle className="w-4 h-4" />
            Frequently Asked Questions
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-6">
            Questions from Beautiful Hearts
            <span className="text-amber-600 block">Just Like Yours</span>
          </h2>
          <p className="text-xl text-amber-700 max-w-3xl mx-auto leading-relaxed">
            We see you, mama. We see you, papa. The love, the worry, the hopes, the questions that keep you up at night.
            Here are some gentle answers to ease your heart and light your path forward.
          </p>
        </div>

        {/* FAQ Categories */}
        <div className="max-w-4xl mx-auto space-y-8">
          {faqs.map((category, categoryIndex) => (
            <div key={categoryIndex} className="bg-white/80 backdrop-blur-sm border border-amber-200 rounded-2xl overflow-hidden">
              <div className="bg-amber-100 px-6 py-4 border-b border-amber-200">
                <h3 className="text-lg font-semibold text-amber-900">
                  {category.category}
                </h3>
              </div>

              <div className="p-6">
                <Accordion type="single" collapsible className="space-y-2">
                  {category.questions.map((faq, faqIndex) => (
                    <AccordionItem
                      key={faqIndex}
                      value={`${categoryIndex}-${faqIndex}`}
                      className="border border-amber-100 rounded-xl px-4 hover:bg-amber-50/50 transition-colors"
                    >
                      <AccordionTrigger className="text-left text-amber-900 hover:text-amber-700 py-4">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-amber-700 leading-relaxed pb-4">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="bg-white/80 backdrop-blur-sm border border-amber-200 rounded-2xl p-8 max-w-3xl mx-auto">
            <div className="w-16 h-16 bg-amber-100 rounded-full mx-auto mb-6 flex items-center justify-center">
              <Heart className="w-8 h-8 text-amber-600" />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-amber-900 mb-4">
              Still Have Questions?
            </h3>
            <p className="text-amber-700 mb-6 text-lg">
              Every family's situation is unique. We're here to provide personalized
              answers and help you make the best decision for your child.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                variant="warm"
                onClick={handleContact}
                className="px-8"
              >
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
              No question is too small • We're here to help • Free consultation
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FAQ