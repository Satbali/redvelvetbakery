import React, { useEffect, useState } from 'react'
import { Instagram, Menu, MessageCircle, ShoppingBag, X } from 'lucide-react'
import { BAKERY_INFO } from '../data/bakeryData'
import { useCart } from '../context/CartContext'

const NAV_LINKS = [
  { label: 'Menu', href: '#menu' },
  { label: 'Custom Cakes', href: '#custom-cakes' },
  { label: 'Instagram', href: '#instagram' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Visit Us', href: '#visit' },
]

export default function Navbar() {
  const { itemCount, setIsCartOpen } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Announcement Strip */}
      <div className="bg-velvet-800 text-cream-100 text-[11px] sm:text-xs tracking-wide py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-center sm:justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-medium">{BAKERY_INFO.statusText}</span>
            <span className="hidden sm:inline text-velvet-200">•</span>
            <span className="hidden sm:inline text-cream-200">100% Eggless Options · Baked Fresh Daily in Patna</span>
          </div>
          <a
            href={BAKERY_INFO.phoneHref}
            className="hidden md:inline-flex items-center gap-1.5 text-champagne-300 hover:text-white transition-colors font-medium"
          >
            Call {BAKERY_INFO.phoneDisplay}
          </a>
        </div>
      </div>

      {/* Main Nav Bar */}
      <nav
        className={`transition-all duration-300 border-b ${
          scrolled
            ? 'bg-cream-100/92 backdrop-blur-md border-cream-300/80 shadow-sm'
            : 'bg-cream-100/80 backdrop-blur-sm border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <a href="#top" className="flex items-center gap-3 group shrink-0">
            <div className="w-10 h-10 rounded-full bg-velvet-800 text-cream-100 flex items-center justify-center font-editorial italic font-semibold text-lg shadow-sm group-hover:scale-105 transition-transform">
              RV
            </div>
            <div className="leading-tight">
              <div className="font-editorial text-lg sm:text-xl font-semibold text-velvet-900 tracking-tight">
                Red Velvet
              </div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-cocoa-700/80 font-medium">
                Bakery · Patna
              </div>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-cocoa-800 hover:text-velvet-700 transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-velvet-700 after:transition-all hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={BAKERY_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full border border-cream-300 bg-cream-50 text-cocoa-800 hover:border-velvet-600 hover:text-velvet-700 transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>

            <a
              href={BAKERY_INFO.whatsappDirectUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full border border-velvet-700/20 bg-velvet-50 text-velvet-800 hover:bg-velvet-800 hover:text-cream-50 transition-all text-xs font-semibold"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>

            <button
              onClick={() => setIsCartOpen(true)}
              className="relative inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-velvet-800 hover:bg-velvet-700 text-cream-50 transition-all text-xs sm:text-sm font-semibold shadow-sm"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden xs:inline">Bag</span>
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-champagne-400 text-cocoa-950 text-[11px] font-bold">
                {itemCount}
              </span>
            </button>

            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-cream-300 bg-cream-50 text-cocoa-900"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-cream-50 border-t border-cream-300/80 px-4 py-5 space-y-3 shadow-lg">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2 text-base font-medium text-cocoa-900 hover:text-velvet-700 border-b border-cream-200/80 last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 flex items-center gap-2">
              <a
                href={BAKERY_INFO.whatsappDirectUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-velvet-800 text-cream-50 text-sm font-semibold"
              >
                <MessageCircle className="w-4 h-4" />
                Order on WhatsApp
              </a>
              <a
                href={BAKERY_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-cream-300 text-cocoa-900"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
