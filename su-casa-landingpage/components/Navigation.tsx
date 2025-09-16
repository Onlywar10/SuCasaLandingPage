'use client'

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

/**
 * Navigation component with sticky positioning and mobile-responsive menu
 * Features smooth scrolling to page sections and warm amber styling
 */
const Navigation = () => {
  const [isOpen, setIsOpen] = React.useState(false)

  // Navigation items with anchor links to page sections
  const navItems = [
    { href: "#services", label: "Services" },
    { href: "#solutions", label: "Our Process" },
    { href: "#about", label: "About Me" },
    { href: "#testimonials", label: "Testimonials" },
    { href: "#contact", label: "Contact" },
    { href: "#faq", label: "FAQ" },
  ]

  const handleNavClick = (href: string) => {
    setIsOpen(false)
    // Smooth scroll to section
    const element = document.querySelector(href)
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <Image
              src="/logos/su-casa-logo.webp"
              alt="Su Casa Therapy Logo"
              width={40}
              height={40}
              className="object-contain"
            />
            <span className="font-bold text-lg text-white drop-shadow-lg">Su Casa Therapy</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => handleNavClick(item.href)}
                className="text-white hover:text-blue-200 transition-colors font-medium drop-shadow-md"
              >
                {item.label}
              </button>
            ))}
            <Button
              onClick={() => handleNavClick('#contact')}
              className="ml-4 bg-white/90 backdrop-blur-sm text-blue-900 hover:bg-white font-medium"
            >
              Get Started
            </Button>
          </div>

          {/* Mobile Navigation */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className="text-white">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] sm:w-[400px]">
              <SheetHeader>
                <SheetTitle className="text-left text-amber-900">
                  SU-CASA Therapy
                </SheetTitle>
                <SheetDescription className="text-left text-amber-700">
                  Supporting families with children ages 0-3
                </SheetDescription>
              </SheetHeader>
              <div className="mt-6 flex flex-col space-y-4">
                {navItems.map((item) => (
                  <button
                    key={item.href}
                    onClick={() => handleNavClick(item.href)}
                    className="text-left text-amber-900 hover:text-amber-700 transition-colors font-medium py-2"
                  >
                    {item.label}
                  </button>
                ))}
                <Button
                  variant="warm"
                  onClick={() => handleNavClick('#contact')}
                  className="mt-4 w-full"
                >
                  Get Started
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  )
}

export default Navigation