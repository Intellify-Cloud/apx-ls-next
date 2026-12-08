'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'
import { siteContent } from '../lib/data'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const navItems = siteContent.navigation

  return (
    <nav
      className="fixed w-full z-50 border-b"
      style={{
        background: 'rgba(8,31,55,0.55)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
      }}
      aria-label="Main navigation"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f78d1e] rounded">
              <Image
                src="/assets/logo/brand/als-landscape-white-alpenglow-nostrap.png"
                alt="Apex Leadership Specialists"
                width={800}
                height={254}
                priority
                style={{ height: '52px', width: 'auto' }}
                className="object-contain"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item, index) => (
              item.section ? (
                <a
                  key={index}
                  href={`#${item.section}`}
                  className="text-white/70 hover:text-[#f78d1e] font-sans text-[16px] font-medium leading-[18px] transition-colors duration-200 focus-visible:outline-none focus-visible:text-[#f78d1e]"
                >
                  {item.title}
                </a>
              ) : item.cta ? (
                <Link
                  key={index}
                  href={item.url || '/'}
                  className="inline-flex items-center px-7 py-3.5 bg-[#f78d1e] text-[#0c2a49] text-[16px] leading-[24px] font-semibold rounded-lg transition-all duration-200 hover:bg-[#e07b12] hover:shadow-glow-sm active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f78d1e] focus-visible:ring-offset-2 focus-visible:ring-offset-surface relative z-10"
                >
                  {item.title}
                </Link>
              ) : (
                <Link
                  key={index}
                  href={item.url || '/'}
                  className="text-white/70 hover:text-[#f78d1e] font-sans text-[16px] font-medium leading-[18px] transition-colors duration-200 focus-visible:outline-none focus-visible:text-[#f78d1e]"
                >
                  {item.title}
                </Link>
              )
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
              className="text-on-surface-variant hover:text-secondary transition-colors focus:outline-none p-1"
            >
              {isOpen ? (
                <X className="h-6 w-6" strokeWidth={1.5} />
              ) : (
                <Menu className="h-6 w-6" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden border-t border-outline-variant pb-6 pt-4">
            <div className="flex flex-col space-y-1">
              {navItems.map((item, index) => (
                item.section ? (
                  <a
                    key={index}
                    href={`#${item.section}`}
                    className="text-white/70 hover:text-[#f78d1e] font-sans text-[16px] font-medium leading-[18px] transition-colors py-2.5 px-2 rounded-lg hover:bg-surface-bright"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.title}
                  </a>
                ) : item.cta ? (
                  <Link
                    key={index}
                    href={item.url || '/'}
                    className="inline-flex items-center px-7 py-3.5 bg-[#f78d1e] text-[#0c2a49] text-[16px] leading-[24px] font-semibold rounded-lg transition-all duration-200 hover:bg-[#e07b12] hover:shadow-glow-sm active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f78d1e] focus-visible:ring-offset-2 focus-visible:ring-offset-surface relative z-10"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.title}
                  </Link>
                ) : (
                  <Link
                    key={index}
                    href={item.url || '/'}
                    className="text-white/70 hover:text-[#f78d1e] font-sans text-[16px] font-medium leading-[18px] transition-colors py-2.5 px-2 rounded-lg hover:bg-surface-bright"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.title}
                  </Link>
                )
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
