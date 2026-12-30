import React from 'react'
import { Instagram, MapPin, MessageCircle, Phone } from 'lucide-react'
import { BAKERY_INFO } from '../data/bakeryData'

export default function Footer() {
  return (
    <footer className="bg-velvet-950 text-cream-200 border-t border-velvet-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-champagne-400 text-cocoa-950 flex items-center justify-center font-editorial italic font-bold text-lg">
                RV
              </div>
              <div>
                <div className="font-editorial text-xl font-semibold text-cream-50">
                  Red Velvet Bakery
                </div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-champagne-300">
                  Patna · Est. Local Favorite
                </div>
              </div>
            </div>
            <p className="text-sm text-cream-200/75 leading-relaxed">
              Fresh artisanal cakes, custom celebration tiers, and 100% eggless bakes crafted daily in Gardanibagh, Patna.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={BAKERY_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-velvet-900 hover:bg-champagne-400 hover:text-cocoa-950 flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={BAKERY_INFO.whatsappDirectUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full bg-velvet-900 hover:bg-emerald-600 hover:text-white flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={BAKERY_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Google Maps"
                className="w-9 h-9 rounded-full bg-velvet-900 hover:bg-champagne-400 hover:text-cocoa-950 flex items-center justify-center transition-colors"
              >
                <MapPin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-champagne-300 mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#menu" className="hover:text-cream-50 transition-colors">
                  Cake Menu
                </a>
              </li>
              <li>
                <a href="#custom-cakes" className="hover:text-cream-50 transition-colors">
                  Custom Cake Studio
                </a>
              </li>
              <li>
                <a href="#instagram" className="hover:text-cream-50 transition-colors">
                  Instagram Feed ({BAKERY_INFO.instagramHandle})
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-cream-50 transition-colors">
                  Reviews ({BAKERY_INFO.rating}★)
                </a>
              </li>
            </ul>
          </div>

          {/* Order Links */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-champagne-300 mb-4">
              Quick Order
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={BAKERY_INFO.orderOnlineUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-cream-50 transition-colors"
                >
                  Order Online (Google)
                </a>
              </li>
              <li>
                <a
                  href={BAKERY_INFO.whatsappDirectUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-cream-50 transition-colors"
                >
                  WhatsApp Direct
                </a>
              </li>
              <li>
                <a
                  href={BAKERY_INFO.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-cream-50 transition-colors"
                >
                  Store Directions
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-champagne-300 mb-4">
              Contact &amp; Hours
            </h4>
            <div className="space-y-3 text-sm text-cream-200/80">
              <p className="leading-relaxed">
                {BAKERY_INFO.address.line1}, {BAKERY_INFO.address.line2}, {BAKERY_INFO.address.cityStatePin}
              </p>
              <a
                href={BAKERY_INFO.phoneHref}
                className="inline-flex items-center gap-2 text-champagne-300 font-semibold hover:text-white"
              >
                <Phone className="w-4 h-4" />
                <span>{BAKERY_INFO.phoneDisplay}</span>
              </a>
              <p className="text-xs text-cream-200/65">{BAKERY_INFO.statusText} · Daily 9 AM – 9 PM</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-velvet-800/90 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream-200/60">
          <span>© {new Date().getFullYear()} {BAKERY_INFO.name}, Patna. All rights reserved.</span>
          <span>Frontend Storefront · Backend Integration Ready</span>
        </div>
      </div>
    </footer>
  )
}
