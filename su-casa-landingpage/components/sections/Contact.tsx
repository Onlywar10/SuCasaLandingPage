'use client'

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  Heart,
  CheckCircle,
  AlertCircle
} from "lucide-react"

/**
 * Contact section with form and contact information
 * Includes form validation, consent checkbox, and toast notifications
 */
const Contact = () => {
  const [formData, setFormData] = useState({
    childFirstName: '',
    childLastName: '',
    childDateOfBirth: '',
    parentFullName: '',
    email: '',
    phone: '',
    address: '',
    primaryConcerns: '',
    consent: false
  })

  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})


  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.childFirstName.trim()) {
      newErrors.childFirstName = "Child's first name is required"
    }

    if (!formData.childLastName.trim()) {
      newErrors.childLastName = "Child's last name is required"
    }

    if (!formData.childDateOfBirth.trim()) {
      newErrors.childDateOfBirth = "Child's date of birth is required"
    }

    if (!formData.parentFullName.trim()) {
      newErrors.parentFullName = "Parent/Guardian full name is required"
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address"
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required"
    } else if (!/^\(?[\d\s\-\(\)]{10,}$/.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = "Please enter a valid phone number"
    }

    if (!formData.address.trim()) {
      newErrors.address = "Address is required"
    }

    if (!formData.primaryConcerns.trim()) {
      newErrors.primaryConcerns = "Please explain your primary concerns"
    }

    if (!formData.consent) {
      newErrors.consent = "Please provide consent to contact you"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      setFormState('error')
      return
    }

    setFormState('submitting')

    // Simulate form submission
    try {
      await new Promise(resolve => setTimeout(resolve, 2000))
      setFormState('success')

      // Reset form after success
      setTimeout(() => {
        setFormData({
          childFirstName: '',
          childLastName: '',
          childDateOfBirth: '',
          parentFullName: '',
          email: '',
          phone: '',
          address: '',
          primaryConcerns: '',
          consent: false
        })
        setFormState('idle')
      }, 3000)
    } catch (error) {
      setFormState('error')
    }
  }

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-amber-50 to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full text-amber-800 text-sm font-medium mb-6">
            <Heart className="w-4 h-4" />
            Get In Touch
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-6">
            Ready to Start Your
            <span className="text-amber-600 block">Child's Journey?</span>
          </h2>
          <p className="text-xl text-amber-700 max-w-3xl mx-auto leading-relaxed">
            Take the first step today. Our caring team is here to listen, answer your questions,
            and help you find the right support for your family.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <Card className="therapy-card hover:shadow-lg transition-all duration-300">
            <CardHeader>
              <CardTitle className="text-2xl text-amber-900">
                Schedule Your Free Consultation
              </CardTitle>
              <CardDescription className="text-amber-700">
                Tell us about your child and we'll reach out within 24 hours to schedule
                a complimentary consultation.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form
                onSubmit={handleSubmit}
                className="space-y-6 hover:bg-amber-50/30 transition-all duration-300 rounded-lg p-4 -m-4"
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.01)';
                  e.currentTarget.style.transition = 'all 0.3s ease';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.transition = 'all 0.3s ease';
                }}
              >
                {/* Child Information */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-amber-800 mb-2">
                      Child's First Name *
                    </label>
                    <Input
                      value={formData.childFirstName}
                      onChange={(e) => handleInputChange('childFirstName', e.target.value)}
                      placeholder="First Name"
                      className={`transition-all duration-200 hover:border-amber-400 focus:border-amber-600 ${errors.childFirstName ? 'border-red-500' : ''}`}
                      disabled={formState === 'submitting'}
                    />
                    {errors.childFirstName && (
                      <p className="text-red-600 text-xs mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.childFirstName}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-amber-800 mb-2">
                      Child's Last Name *
                    </label>
                    <Input
                      value={formData.childLastName}
                      onChange={(e) => handleInputChange('childLastName', e.target.value)}
                      placeholder="Last Name"
                      className={errors.childLastName ? 'border-red-500' : ''}
                      disabled={formState === 'submitting'}
                    />
                    {errors.childLastName && (
                      <p className="text-red-600 text-xs mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.childLastName}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-amber-800 mb-2">
                    Child's Date of Birth *
                  </label>
                  <Input
                    type="date"
                    value={formData.childDateOfBirth}
                    onChange={(e) => handleInputChange('childDateOfBirth', e.target.value)}
                    className={errors.childDateOfBirth ? 'border-red-500' : ''}
                    disabled={formState === 'submitting'}
                  />
                  {errors.childDateOfBirth && (
                    <p className="text-red-600 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.childDateOfBirth}
                    </p>
                  )}
                </div>

                {/* Parent Information */}
                <div>
                  <label className="block text-sm font-medium text-amber-800 mb-2">
                    Parent/Guardian Full Name *
                  </label>
                  <Input
                    value={formData.parentFullName}
                    onChange={(e) => handleInputChange('parentFullName', e.target.value)}
                    placeholder="Full Name"
                    className={errors.parentFullName ? 'border-red-500' : ''}
                    disabled={formState === 'submitting'}
                  />
                  {errors.parentFullName && (
                    <p className="text-red-600 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.parentFullName}
                    </p>
                  )}
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-amber-800 mb-2">
                      Email *
                    </label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="Email"
                      className={errors.email ? 'border-red-500' : ''}
                      disabled={formState === 'submitting'}
                    />
                    {errors.email && (
                      <p className="text-red-600 text-xs mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.email}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-amber-800 mb-2">
                      Phone *
                    </label>
                    <Input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      placeholder="Phone"
                      className={errors.phone ? 'border-red-500' : ''}
                      disabled={formState === 'submitting'}
                    />
                    {errors.phone && (
                      <p className="text-red-600 text-xs mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-amber-800 mb-2">
                    Address *
                  </label>
                  <Input
                    value={formData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    placeholder="Address"
                    className={errors.address ? 'border-red-500' : ''}
                    disabled={formState === 'submitting'}
                  />
                  {errors.address && (
                    <p className="text-red-600 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.address}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-amber-800 mb-2">
                    Primary Concerns *
                  </label>
                  <Textarea
                    value={formData.primaryConcerns}
                    onChange={(e) => handleInputChange('primaryConcerns', e.target.value)}
                    placeholder="Explain"
                    rows={4}
                    className={errors.primaryConcerns ? 'border-red-500' : ''}
                    disabled={formState === 'submitting'}
                  />
                  {errors.primaryConcerns && (
                    <p className="text-red-600 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.primaryConcerns}
                    </p>
                  )}
                </div>

                {/* Consent */}
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="consent"
                    checked={formData.consent}
                    onChange={(e) => handleInputChange('consent', e.target.checked)}
                    className="mt-1 rounded border-amber-300 text-amber-600 focus:ring-amber-500"
                    disabled={formState === 'submitting'}
                  />
                  <label htmlFor="consent" className="text-sm text-amber-700 leading-relaxed">
                    I consent to SU-CASA Therapy contacting me via phone, email, or text to
                    schedule appointments and provide information about services. I understand
                    that message and data rates may apply. *
                  </label>
                </div>
                {errors.consent && (
                  <p className="text-red-600 text-xs flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.consent}
                  </p>
                )}

                {/* Submit Button */}
                <Button
                  type="submit"
                  size="lg"
                  variant="warm"
                  disabled={formState === 'submitting'}
                  className="w-full text-lg py-6"
                >
                  {formState === 'submitting' ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-amber-900 mr-2"></div>
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Send Message & Schedule Consultation
                    </>
                  )}
                </Button>

                {/* Success/Error Messages */}
                {formState === 'success' && (
                  <div className="bg-green-50 border border-green-200 rounded-2xl p-4 flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <div>
                      <p className="text-green-800 font-semibold">Message sent successfully!</p>
                      <p className="text-green-700 text-sm">
                        Thank you for reaching out. We'll contact you within 24 hours to schedule
                        your free consultation.
                      </p>
                    </div>
                  </div>
                )}

                {formState === 'error' && Object.keys(errors).length > 0 && (
                  <div className="bg-red-50 border border-red-200 rounded-2xl p-4 flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                    <div>
                      <p className="text-red-800 font-semibold">Please fix the errors above</p>
                      <p className="text-red-700 text-sm">
                        All required fields must be completed before submitting.
                      </p>
                    </div>
                  </div>
                )}
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Details */}
            <Card className="therapy-card">
              <CardHeader>
                <CardTitle className="text-xl text-amber-900">
                  Other Ways to Reach Us
                </CardTitle>
                <CardDescription>
                  Prefer to call or visit? We're here to help however works best for you.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-amber-900 mb-1">Phone</h4>
                    <p className="text-amber-800 font-medium text-lg">707-359-7385</p>
                    <p className="text-amber-600 text-sm">
                      Call or text for fastest response
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-amber-900 mb-1">Email</h4>
                    <p className="text-amber-800 font-medium">admin@sucasatherapy.com</p>
                    <p className="text-amber-600 text-sm">
                      We respond within 24 hours
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-amber-900 mb-1">Service Area</h4>
                    <p className="text-amber-800 font-medium">
                      Roseville and surrounding areas
                    </p>
                    <p className="text-amber-600 text-sm">
                      In-home services available
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-amber-900 mb-1">Assistance Hours</h4>
                    <div className="text-amber-800 font-medium space-y-1">
                      <p>Mon – Fri: 9:00am – 5:00pm</p>
                      <p>Saturday and Sunday: CLOSED</p>
                    </div>
                    <p className="text-amber-600 text-sm mt-2">
                      Evening appointments may be available
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-amber-600 font-bold text-lg">@</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-amber-900 mb-1">Instagram</h4>
                    <p className="text-amber-800 font-medium">@sucasatherapy</p>
                    <p className="text-amber-600 text-sm">
                      Follow us for tips and updates
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Emergency Contact */}
            <Card className="therapy-card border-amber-300">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center">
                    <AlertCircle className="w-4 h-4 text-white" />
                  </div>
                  <h4 className="font-semibold text-amber-900">Urgent Concerns?</h4>
                </div>
                <p className="text-amber-700 text-sm mb-3">
                  If you have immediate safety concerns about your child's development,
                  please contact your pediatrician or call:
                </p>
                <div className="space-y-2 text-sm">
                  <p className="text-amber-800 font-medium">
                    📞 Emergency: 911
                  </p>
                  <p className="text-amber-800 font-medium">
                    📞 Crisis Line: 1-800-123-4567
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact