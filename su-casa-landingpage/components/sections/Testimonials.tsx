'use client'

import { Card, CardContent } from "@/components/ui/card"
import { Quote, Star, Heart } from "lucide-react"

/**
 * Testimonials section showcasing client success stories
 * Features rotating testimonials with star ratings and personal stories
 */
const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah & Michael",
      childAge: "2 years old",
      service: "Emotional Regulation",
      rating: 5,
      quote: "Watching our little Emma learn to navigate her big emotions has been absolutely magical. She went from daily meltdowns that broke our hearts to using her words and little coping strategies. Now she comes to us for 'snuggle time' when she's overwhelmed instead of throwing toys. Our home feels peaceful and full of love again.",
      highlight: "Our home feels peaceful and full of love again",
      image: "/media/images/happy-family-1.jpg"
    },
    {
      name: "Amanda & David",
      childAge: "18 months old",
      service: "Sensory Integration",
      rating: 5,
      quote: "Our sweet boy used to cry through every bath time and meal - the textures, sounds, everything was just too much for his little system. Now he splashes happily in the tub and even helps me make his favorite finger foods. Seeing him discover joy in these simple moments brings tears to my eyes every single day.",
      highlight: "Seeing him discover joy brings tears to my eyes",
      image: "/media/images/happy-family-2.jpg"
    },
    {
      name: "Jennifer (Single Mom)",
      childAge: "3 years old",
      service: "Fine Motor Skills",
      rating: 5,
      quote: "As a single mom, I was terrified I wasn't doing enough for Lily's development. She struggled so much with getting dressed and feeding herself. Now she proudly shows me how she can button her little sweater and use her fork like a 'big girl.' The confidence in her eyes is everything. I'm not just watching her grow - I'm watching her believe in herself.",
      highlight: "I'm watching her believe in herself",
      image: "/media/images/happy-family-3.jpg"
    }
  ]

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${
          index < rating ? 'text-amber-400 fill-amber-400' : 'text-gray-300'
        }`}
      />
    ))
  }

  return (
    <section id="testimonials" className="py-20 warm-gradient">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full text-amber-800 text-sm font-medium mb-6">
            <Heart className="w-4 h-4" />
            Testimonials
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-6">
            Love Letters from Families
            <span className="text-amber-600 block">Who Found Their Way</span>
          </h2>
          <p className="text-xl text-amber-700 max-w-3xl mx-auto leading-relaxed">
            These aren't just success stories - they're love letters from parents whose hearts are full,
            whose children are thriving, and whose families have found their rhythm again.
          </p>
        </div>

        {/* Testimonials Flex Layout */}
        <div className="flex flex-col lg:flex-row gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="therapy-card group hover:shadow-2xl transition-all duration-300 relative flex-1"
            >
              <CardContent className="p-8">
                {/* Quote Icon */}
                <div className="absolute -top-4 left-6 w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center">
                  <Quote className="w-4 h-4 text-white" />
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-4 mt-2">
                  {renderStars(testimonial.rating)}
                </div>

                {/* Testimonial Quote */}
                <blockquote className="text-amber-700 mb-6 leading-relaxed italic">
                  "{testimonial.quote}"
                </blockquote>

                {/* Highlight */}
                <div className="bg-amber-100 rounded-xl p-3 mb-4">
                  <p className="text-amber-800 font-semibold text-sm text-center">
                    ✨ {testimonial.highlight}
                  </p>
                </div>

                {/* Attribution */}
                <div className="border-t border-amber-200 pt-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold text-amber-900">{testimonial.name}</p>
                      <p className="text-amber-600 text-sm">Parent of {testimonial.childAge}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-amber-700 text-xs font-medium bg-amber-50 px-2 py-1 rounded-full">
                        {testimonial.service}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="text-center">
          <div className="bg-white/80 backdrop-blur-sm border border-amber-200 rounded-2xl p-8 max-w-3xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-amber-900 mb-2">98%</div>
                <div className="text-amber-700 text-sm">Family Satisfaction</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-amber-900 mb-2">4.9★</div>
                <div className="text-amber-700 text-sm">Average Rating</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-amber-900 mb-2">500+</div>
                <div className="text-amber-700 text-sm">Happy Families</div>
              </div>
            </div>
            <p className="text-amber-600 text-sm">
              Based on anonymous family surveys conducted over the past 2 years
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials