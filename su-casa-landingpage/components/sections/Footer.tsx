'use client'

import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Heart,
  Phone,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Instagram,
  Linkedin,
  ArrowUp
} from "lucide-react"

/**
 * Footer component with contact info, quick links, and social media
 * Includes back-to-top functionality and comprehensive site navigation
 */
const Footer = () => {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href)
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  const quickLinks = [
    { href: "#services", label: "Our Services" },
    { href: "#solutions", label: "Our Process" },
    { href: "#about", label: "About Us" },
    { href: "#testimonials", label: "Testimonials" },
    { href: "#faq", label: "FAQ" },
    { href: "#contact", label: "Contact" }
  ]

  const services = [
    "Early Intervention Therapy",
    "Speech-Language Therapy",
    "Occupational Therapy",
    "Developmental Assessments",
    "Family Coaching",
    "Play-Based Therapy"
  ]

  const contactInfo = [
    {
      icon: <Phone className="w-5 h-5" />,
      label: "Phone",
      value: "(123) 456-7890",
      action: () => window.open('tel:+1234567890', '_self')
    },
    {
      icon: <Mail className="w-5 h-5" />,
      label: "Email",
      value: "hello@sucasatherapy.co",
      action: () => window.open('mailto:hello@sucasatherapy.co', '_self')
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      label: "Address",
      value: "123 Family Street, Suite 100\nHometown, ST 12345",
      action: () => window.open('https://maps.google.com/?q=123+Family+Street+Suite+100+Hometown+ST+12345', '_blank')
    },
    {
      icon: <Clock className="w-5 h-5" />,
      label: "Hours",
      value: "Mon-Fri: 8AM-6PM\nSat: 9AM-3PM\nSun: By appointment",
      action: null
    }
  ]

  const socialLinks = [
    {
      icon: <Facebook className="w-5 h-5" />,
      label: "Facebook",
      href: "https://facebook.com/sucasatherapy"
    },
    {
      icon: <Instagram className="w-5 h-5" />,
      label: "Instagram",
      href: "https://instagram.com/sucasatherapy"
    },
    {
      icon: <Linkedin className="w-5 h-5" />,
      label: "LinkedIn",
      href: "https://linkedin.com/company/sucasatherapy"
    }
  ]

  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-amber-900 text-amber-100 relative">
      {/* Back to Top Button */}
      <Button
        onClick={handleScrollToTop}
        variant="warm"
        size="icon"
        className="absolute -top-6 right-6 w-12 h-12 rounded-full shadow-lg hover:shadow-xl z-10"
        aria-label="Back to top"
      >
        <ArrowUp className="w-5 h-5" />
      </Button>

      <div className="container mx-auto px-4 pt-16 pb-8">
        {/* Main Footer Content */}
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 mb-12">

          {/* Company Information */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-amber-400 rounded-full flex items-center justify-center">
                <span className="text-amber-900 font-bold">SC</span>
              </div>
              <span className="font-bold text-xl text-amber-100">SU-CASA Therapy</span>
            </div>

            <p className="text-amber-200 leading-relaxed">
              Providing warm, evidence-based therapy services for families with
              children ages 0-3. Supporting development, empowering families,
              celebrating every milestone.
            </p>

            <div className="flex items-center gap-2 text-amber-200">
              <Heart className="w-4 h-4 text-amber-400" />
              <span className="text-sm">Licensed • Insured • Compassionate</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-amber-100 mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-amber-200 hover:text-amber-100 transition-colors text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-amber-100 mb-4">Our Services</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-amber-200 text-sm">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="font-semibold text-amber-100 mb-4">Contact Info</h3>
            <div className="space-y-4">
              {contactInfo.map((contact, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="text-amber-400 mt-0.5">
                    {contact.icon}
                  </div>
                  <div>
                    <p className="text-amber-300 text-xs font-medium mb-1">
                      {contact.label}
                    </p>
                    {contact.action ? (
                      <button
                        onClick={contact.action}
                        className="text-amber-200 hover:text-amber-100 transition-colors text-left text-sm"
                      >
                        {contact.value.split('\n').map((line, lineIndex) => (
                          <span key={lineIndex} className="block">
                            {line}
                          </span>
                        ))}
                      </button>
                    ) : (
                      <span className="text-amber-200 text-sm">
                        {contact.value.split('\n').map((line, lineIndex) => (
                          <span key={lineIndex} className="block">
                            {line}
                          </span>
                        ))}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Social Media & CTA */}
        <div className="border-t border-amber-800 pt-8 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">

            {/* Social Media */}
            <div className="flex items-center gap-6">
              <span className="text-amber-200 font-medium">Follow Us:</span>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <Link
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-amber-800 hover:bg-amber-700 rounded-full flex items-center justify-center text-amber-200 hover:text-amber-100 transition-all duration-200 hover:scale-110"
                    aria-label={social.label}
                  >
                    {social.icon}
                  </Link>
                ))}
              </div>
            </div>

            {/* CTA */}
            <Button
              variant="warm"
              onClick={() => handleNavClick('#contact')}
              className="bg-amber-400 text-amber-900 hover:bg-amber-300"
            >
              Schedule Free Consultation
            </Button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-amber-800 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-amber-300">

            {/* Copyright */}
            <div className="flex flex-col md:flex-row gap-2 md:gap-6 text-center md:text-left">
              <p>© {currentYear} SU-CASA Therapy. All rights reserved.</p>
              <div className="flex gap-4 justify-center md:justify-start">
                <Link href="/privacy" className="hover:text-amber-200 transition-colors">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="hover:text-amber-200 transition-colors">
                  Terms of Service
                </Link>
                <Link href="/accessibility" className="hover:text-amber-200 transition-colors">
                  Accessibility
                </Link>
              </div>
            </div>

            {/* Credentials */}
            <div className="flex flex-wrap gap-4 text-xs text-center">
              <span className="bg-amber-800 px-2 py-1 rounded">ASHA Certified</span>
              <span className="bg-amber-800 px-2 py-1 rounded">State Licensed</span>
              <span className="bg-amber-800 px-2 py-1 rounded">HIPAA Compliant</span>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-6 pt-6 border-t border-amber-800">
          <p className="text-xs text-amber-400 text-center leading-relaxed max-w-4xl mx-auto">
            <strong>Important:</strong> The information on this website is for educational purposes only
            and does not constitute medical advice. Always consult with your child's pediatrician
            or healthcare provider before making decisions about therapy services. Early intervention
            services may be covered by insurance or available through state programs.
            Contact us to learn about your options.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer