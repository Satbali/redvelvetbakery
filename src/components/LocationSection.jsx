import React from 'react'
import {
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  ShoppingBag,
} from 'lucide-react'
import { BAKERY_INFO } from '../data/bakeryData'

export default function LocationSection() {
  return (
    <section
      id="visit"
      className="py-16 sm:py-24 bg-cream-200/50 border-t border-cream-300/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Store Details Card */}
          <div className="lg:col-span-6 rounded-3xl bg-cream-50 border border-cream-300 p-7 sm:p-10 shadow-soft flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div>
                <span className="text-xs uppercase tracking-[0.22em] font-semibold text-velvet-700">
                  Visit Our Counter
                </span>
                <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-cocoa-950 mt-2">
                  Find Us in <span className="italic text-velvet-700">Gardanibagh</span>
                </h2>
              </div>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-velvet-50 text-velvet-800 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider font-bold text-cocoa-700">
                      Bakery Address
                    </div>
                    <p className="text-sm sm:text-base font-medium text-cocoa-950 mt-0.5 leading-relaxed">
                      {BAKERY_INFO.address.line1}
                      <br />
                      {BAKERY_INFO.address.line2}
                      <br />
                      {BAKERY_INFO.address.cityStatePin}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider font-bold text-cocoa-700">
                      Opening Hours
                    </div>
                    <div className="text-sm sm:text-base font-medium text-cocoa-950 mt-0.5">
                      {BAKERY_INFO.statusText}
                    </div>
                    <div className="text-xs text-cocoa-700 mt-0.5">
                      Monday – Sunday · 9:00 AM – 9:00 PM
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-800 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider font-bold text-cocoa-700">
                      Call / WhatsApp
                    </div>
                    <a
                      href={BAKERY_INFO.phoneHref}
                      className="text-base sm:text-lg font-bold text-velvet-800 hover:underline mt-0.5 block"
                    >
                      {BAKERY_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              {/* Delivery Zones */}
              <div className="pt-2">
                <div className="text-[11px] uppercase tracking-wider font-bold text-cocoa-700 mb-2.5">
                  Nearby Pickup &amp; Delivery Areas
                </div>
                <div className="flex flex-wrap gap-2">
                  {BAKERY_INFO.deliveryZones.map((zone) => (
                    <span
                      key={zone}
                      className="px-3 py-1 rounded-full bg-cream-200/80 text-cocoa-800 text-xs font-medium"
                    >
                      {zone}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Grid */}
            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-cream-200">
              <a
                href={BAKERY_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-velvet-800 hover:bg-velvet-700 text-cream-50 text-xs sm:text-sm font-semibold transition-colors"
              >
                <Navigation className="w-4 h-4" />
                <span>Directions</span>
              </a>
              <a
                href={BAKERY_INFO.whatsappDirectUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
              <a
                href={BAKERY_INFO.orderOnlineUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full border border-cream-400 bg-cream-100 hover:bg-cream-200 text-cocoa-900 text-xs sm:text-sm font-semibold transition-colors"
              >
                <ShoppingBag className="w-4 h-4 text-velvet-700" />
                <span>Order Online</span>
              </a>
              <a
                href={BAKERY_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full border border-cream-400 bg-cream-100 hover:bg-cream-200 text-cocoa-900 text-xs sm:text-sm font-semibold transition-colors"
              >
                <Instagram className="w-4 h-4 text-velvet-700" />
                <span>Instagram</span>
              </a>
            </div>
          </div>

          {/* Right Styled Interactive Location Card */}
          <div className="lg:col-span-6 rounded-3xl overflow-hidden border border-cream-300 shadow-soft bg-velvet-950 relative min-h-[380px] flex flex-col justify-between p-7 sm:p-10 text-cream-50">
            {/* Subtle decorative grid/pin pattern */}
            <div
              className="absolute inset-0 opacity-15 pointer-events-none"
              style={{
                backgroundImage:
                  'linear-gradient(to right, #E6CFA8 1px, transparent 1px), linear-gradient(to bottom, #E6CFA8 1px, transparent 1px)',
                backgroundSize: '42px 42px',
              }}
            />
            <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-velvet-700/50 blur-3xl pointer-events-none" />

            <div className="relative z-10 flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cream-50/10 border border-cream-100/20 text-xs font-semibold text-champagne-300 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Patna · 800001
              </span>
              <span className="text-xs text-cream-200/80">Landmark: PNB ATM Building</span>
            </div>

            {/* Stylized Center Pin */}
            <div className="relative z-10 my-10 flex flex-col items-center text-center">
              <div className="relative">
                <span className="absolute inset-0 rounded-full bg-velvet-500/40 animate-ping" />
                <div className="relative w-16 h-16 rounded-full bg-champagne-400 text-cocoa-950 flex items-center justify-center shadow-2xl">
                  <MapPin className="w-7 h-7" />
                </div>
              </div>
              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold mt-5">
                Evergreen Complex, Alkapuri More
              </h3>
              <p className="text-sm text-cream-200/85 mt-2 max-w-sm">
                Drop by for fresh counter pastries, layered cake jars, or quick pickup of your pre-ordered celebration cake.
              </p>
            </div>

            <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4 pt-5 border-t border-cream-100/15">
              <div className="text-xs text-cream-200/80">
                Google Rating <strong className="text-champagne-300">{BAKERY_INFO.rating}★</strong> ({BAKERY_INFO.reviewCount} Reviews)
              </div>
              <a
                href={BAKERY_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-champagne-400 hover:bg-champagne-300 text-cocoa-950 text-xs sm:text-sm font-bold transition-colors"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
