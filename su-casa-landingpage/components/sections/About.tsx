'use client'

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Award, Users, BookOpen, Star } from "lucide-react"

/**
 * About section showcasing team expertise and credentials
 * Builds trust through professional qualifications and personal approach
 */
const About = () => {
  const teamMembers = [
    {
      name: "Dr. Sarah Martinez",
      role: "Lead Speech-Language Pathologist",
      credentials: "MA, CCC-SLP",
      experience: "12+ years",
      specialties: ["Early Language Development", "Autism Spectrum Support", "Feeding Therapy"],
      image: "👩‍⚕️", // Placeholder emoji
      description: "Passionate about helping children find their voice and connect with the world around them."
    },
    {
      name: "Emily Chen",
      role: "Occupational Therapist",
      credentials: "MOT, OTR/L",
      experience: "8+ years",
      specialties: ["Sensory Integration", "Motor Skills", "Daily Living Skills"],
      image: "👩‍🔬", // Placeholder emoji
      description: "Believes every child has unique strengths that can be unlocked through the right support."
    },
    {
      name: "Michael Rodriguez",
      role: "Developmental Specialist",
      credentials: "MS, BCBA",
      experience: "10+ years",
      specialties: ["Behavioral Support", "Social Skills", "Family Coaching"],
      image: "👨‍🏫", // Placeholder emoji
      description: "Dedicated to creating joyful learning experiences that families can continue at home."
    }
  ]

  const stats = [
    { number: "5+", label: "Years Experience", icon: <Award className="w-5 h-5" /> },
    { number: "2", label: "Languages Spoken", icon: <Heart className="w-5 h-5" /> },
    { number: "100%", label: "In-Home Services", icon: <Users className="w-5 h-5" /> },
    { number: "OTR/L", label: "Licensed Therapist", icon: <Star className="w-5 h-5" /> }
  ]

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-white to-amber-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full text-amber-800 text-sm font-medium mb-6">
            <Heart className="w-4 h-4" />
            About Me
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-6">
            Meet Carol Gavilan,
            <span className="text-amber-600 block">Your Occupational Therapist</span>
          </h2>
          <p className="text-xl text-amber-700 max-w-3xl mx-auto leading-relaxed">
            As a licensed occupational therapist and mother, I understand both the clinical and
            personal aspects of child development. I'm committed to providing families with
            evidence-based therapy that respects each child's individual needs and family dynamics.
          </p>
        </div>

        {/* Carol's Story */}
        <div className="mb-16">
          <Card className="therapy-card max-w-4xl mx-auto">
            <CardContent className="p-8">
              <div className="flex flex-col lg:flex-row gap-8 items-center">
                <div className="w-32 h-32 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <div className="hidden text-6xl">👩‍⚕️</div>
                </div>
                <div className="flex-1 text-center lg:text-left">
                  <h3 className="text-2xl font-bold text-amber-900 mb-2">Carol Gavilan, OTR/L</h3>
                  <p className="text-amber-600 font-medium mb-4">Owner & Occupational Therapist</p>
                  <p className="text-lg text-amber-700 leading-relaxed">
                    "Hola, beautiful families! I'm Carol, and my heart beats for helping little ones flourish
                    right in the comfort of your own home. As a mama to my precious 1-year-old daughter and someone
                    who understands the journey from both sides, I bring not just my clinical expertise from the Bay Area
                    and my Masters in Occupational Therapy, but also the deep empathy that comes from walking this
                    path as a parent myself."
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="therapy-card text-center group hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-amber-100 rounded-xl mx-auto mb-4 flex items-center justify-center text-amber-600 group-hover:scale-110 transition-transform duration-300">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-amber-900 mb-2">{stat.number}</div>
                <div className="text-amber-700 font-medium text-sm">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Carol's Background */}
        <div className="mb-16">
          <Card className="therapy-card max-w-4xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-amber-900 mb-6 text-center">My Journey to You</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-semibold text-amber-800 mb-3 flex items-center gap-2">
                    🎓 Education & Training
                  </h4>
                  <ul className="text-amber-700 space-y-2 text-sm">
                    <li>• Masters in Occupational Therapy, Arizona</li>
                    <li>• Human Biology, UC Merced</li>
                    <li>• Specialized training in pediatric OT</li>
                    <li>• Experience with complex neurological cases</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-amber-800 mb-3 flex items-center gap-2">
                    💝 Specialties & Passions
                  </h4>
                  <ul className="text-amber-700 space-y-2 text-sm">
                    <li>• Sensory processing needs</li>
                    <li>• Feeding therapy & mealtime success</li>
                    <li>• Self-care independence</li>
                    <li>• Bilingual services (English & Spanish)</li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 p-4 bg-amber-50 rounded-xl">
                <p className="text-amber-700 italic text-center">
                  "From the Central Valley to Arizona to the Bay Area, and now here in beautiful Roseville
                  with my husband and little daughter - every step of my journey has prepared me to serve your family
                  with both professional expertise and a mama's heart. ¡Estoy aquí para ayudar!"
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Values */}
        <div className="bg-white/80 backdrop-blur-sm border border-amber-200 rounded-2xl p-8 max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-amber-900 mb-6 text-center">
            What Sets Us Apart
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Heart className="w-6 h-6 text-amber-600" />
              </div>
              <div>
                <h4 className="font-semibold text-amber-900 mb-2">Family-Centered Care</h4>
                <p className="text-amber-700 text-sm">
                  We believe families are the experts on their children. Our approach
                  honors your insights and builds on your family's strengths.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Award className="w-6 h-6 text-amber-600" />
              </div>
              <div>
                <h4 className="font-semibold text-amber-900 mb-2">Evidence-Based Practice</h4>
                <p className="text-amber-700 text-sm">
                  All our interventions are grounded in current research while
                  remaining flexible to meet each child's individual needs.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Users className="w-6 h-6 text-amber-600" />
              </div>
              <div>
                <h4 className="font-semibold text-amber-900 mb-2">Collaborative Approach</h4>
                <p className="text-amber-700 text-sm">
                  We work closely with pediatricians, teachers, and other
                  professionals to ensure comprehensive support.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Star className="w-6 h-6 text-amber-600" />
              </div>
              <div>
                <h4 className="font-semibold text-amber-900 mb-2">Warm Environment</h4>
                <p className="text-amber-700 text-sm">
                  Our welcoming, play-based environment helps children feel
                  safe to explore, learn, and grow at their own pace.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About