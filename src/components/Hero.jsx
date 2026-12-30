import React from 'react'
import { motion } from 'framer-motion'
import { ArrowDownRight, Leaf, MapPin, MessageCircle, Sparkles, Star } from 'lucide-react'
import { BAKERY_INFO } from '../data/bakeryData'

const MARQUEE_ITEMS = [
  'Signature Red Velvet',
  'Belgian Chocolate Truffle',
  '100% Eggless Options',
  'Vintage Heart Cakes',
  'Golden Butterscotch Crunch',
  'Custom Designer Tiers',
  'Baked Fresh Daily in Patna',
  'Same-Day Pickup & Delivery',
]

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Subtle decorative warm glow */}
      <div className="absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full bg-velvet-200/35 blur-3xl pointer-events-none" />
      <div className="absolute bottom-24 -left-24 w-[380px] h-[380px] rounded-full bg-champagne-300/25 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6 sm:space-y-7"
          >
            {/* Rating & Location Badge */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cream-50 border border-cream-300 shadow-card">
                <Star className="w-3.5 h-3.5 fill-champagne-500 text-champagne-500" />
                <span className="text-xs font-bold text-cocoa-900">{BAKERY_INFO.rating}</span>
                <span className="text-xs text-cocoa-700">({BAKERY_INFO.reviewCount} Google Reviews)</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-velvet-50 border border-velvet-200/80 text-velvet-800 text-xs font-medium">
                <MapPin className="w-3.5 h-3.5" />
                <span>Alkapuri More, Gardanibagh</span>
              </div>
            </div>

            {/* Display Headline */}
            <h1 className="font-editorial text-4xl sm:text-6xl xl:text-[68px] leading-[1.06] tracking-tight text-cocoa-950 font-semibold">
              Velvet moments,{' '}
              <span className="italic font-medium text-velvet-700">handcrafted</span>{' '}
              fresh in Patna.
            </h1>

            <p className="text-base sm:text-lg text-cocoa-700 max-w-xl leading-relaxed">
              From signature crimson red velvet and glossy Belgian chocolate truffle to bespoke
              birthday &amp; anniversary cakes — baked fresh every morning with 100% eggless options.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#menu"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-velvet-800 hover:bg-velvet-700 text-cream-50 font-semibold text-sm sm:text-base shadow-velvet transition-all hover:-translate-y-0.5"
              >
                <span>Explore Cake Menu</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>
              <a
                href={BAKERY_INFO.whatsappDirectUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-cream-50 hover:bg-cream-200 border border-cream-400 text-cocoa-900 font-semibold text-sm sm:text-base transition-all"
              >
                <MessageCircle className="w-4 h-4 text-velvet-700" />
                <span>Order on WhatsApp</span>
              </a>
              <a
                href={BAKERY_INFO.orderOnlineUrl}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-semibold text-velvet-800 underline underline-offset-4 decoration-velvet-300 hover:decoration-velvet-700 transition-colors px-2"
              >
                Google Order Link
              </a>
            </div>

            {/* Trust Stats Row */}
            <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-6 border-t border-cream-300/90 max-w-lg">
              <div>
                <div className="font-editorial text-2xl sm:text-3xl font-semibold text-velvet-900">
                  4.8★
                </div>
                <div className="text-xs text-cocoa-700 mt-0.5">94 Verified Ratings</div>
              </div>
              <div>
                <div className="font-editorial text-2xl sm:text-3xl font-semibold text-velvet-900">
                  100%
                </div>
                <div className="text-xs text-cocoa-700 mt-0.5">Eggless Available</div>
              </div>
              <div>
                <div className="font-editorial text-2xl sm:text-3xl font-semibold text-velvet-900">
                  9 PM
                </div>
                <div className="text-xs text-cocoa-700 mt-0.5">Open Daily</div>
              </div>
            </div>
          </motion.div>

          {/* Right Arched Photography Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative mx-auto w-full max-w-md lg:max-w-none"
          >
            {/* Outer subtle frame */}
            <div className="relative arch-frame p-3 bg-cream-50/90 border border-cream-300 shadow-velvet">
              <div className="arch-frame overflow-hidden aspect-[4/5] bg-cream-200 relative group">
                <img
                  src="/images/hero-red-velvet.jpg"
                  alt="Signature Red Velvet Layer Cake"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-cocoa-950/75 via-cocoa-950/20 to-transparent p-6 pt-16 text-cream-50">
                  <div className="text-[11px] uppercase tracking-[0.2em] text-champagne-300 font-semibold">
                    House Signature
                  </div>
                  <div className="font-editorial text-xl sm:text-2xl font-medium mt-0.5">
                    Classic Red Velvet Cream Cheese
                  </div>
                  <div className="text-xs text-cream-200 mt-1">Starting at ₹649 · 0.5 kg</div>
                </div>
              </div>
            </div>

            {/* Floating Pill — Eggless */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="hidden sm:flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-cream-50 border border-cream-300 shadow-soft absolute top-14 -left-8"
            >
              <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <Leaf className="w-4 h-4" />
              </div>
              <div className="leading-tight">
                <div className="text-xs font-bold text-cocoa-900">100% Eggless</div>
                <div className="text-[11px] text-cocoa-700">Fresh daily sponge</div>
              </div>
            </motion.div>

            {/* Floating Pill — Custom Orders */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="hidden sm:flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-velvet-800 text-cream-50 shadow-velvet absolute bottom-16 -right-6"
            >
              <div className="w-8 h-8 rounded-full bg-velvet-700 text-champagne-300 flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="leading-tight">
                <div className="text-xs font-bold">Custom Designs</div>
                <div className="text-[11px] text-cream-200">{BAKERY_INFO.instagramHandle}</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Infinite Marquee Banner */}
      <div className="border-y border-cream-300 bg-velvet-900 text-cream-100 py-3.5 overflow-hidden">
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-6 px-6 text-xs uppercase tracking-[0.22em] font-medium whitespace-nowrap"
            >
              <span>{item}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-champagne-400" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
