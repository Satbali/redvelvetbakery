import React from 'react'
import { motion } from 'framer-motion'
import { Clock, HeartHandshake, Leaf, Sparkles } from 'lucide-react'
import { BAKERY_INFO } from '../data/bakeryData'

const PILLARS = [
  {
    icon: Leaf,
    title: '100% Eggless Craft',
    desc: 'Light, cloud-soft vegetarian sponges baked with premium cocoa, cream cheese, and real dairy cream.',
    tone: 'bg-emerald-50 text-emerald-800',
  },
  {
    icon: Sparkles,
    title: 'Bespoke Celebration Art',
    desc: 'From vintage heart cakes to kids cartoon themes and minimalist florals — crafted to match your vision.',
    tone: 'bg-velvet-50 text-velvet-800',
  },
  {
    icon: Clock,
    title: 'Baked Fresh, Open Till 9 PM',
    desc: 'Daily oven batches in Gardanibagh with fast counter pickup and same-day WhatsApp ordering.',
    tone: 'bg-amber-50 text-amber-800',
  },
  {
    icon: HeartHandshake,
    title: 'Loved Across Patna',
    desc: `Rated ${BAKERY_INFO.rating}★ across ${BAKERY_INFO.reviewCount} Google reviews for freshness, taste, and warm service.`,
    tone: 'bg-rose-50 text-rose-800',
  },
]

export default function FeaturesBento() {
  return (
    <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs uppercase tracking-[0.22em] font-semibold text-velvet-700">
          The Red Velvet Promise
        </span>
        <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-cocoa-950 mt-2">
          Why Patna Celebrates <span className="italic text-velvet-700">With Us</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
        {PILLARS.map((item, i) => {
          const Icon = item.icon
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              className="rounded-3xl bg-cream-50 border border-cream-300/80 p-6 sm:p-7 shadow-card hover:shadow-soft transition-shadow"
            >
              <div className={`w-11 h-11 rounded-2xl flex items-center justify-center mb-5 ${item.tone}`}>
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="font-editorial text-xl font-semibold text-cocoa-950">
                {item.title}
              </h3>
              <p className="text-sm text-cocoa-700 leading-relaxed mt-2">
                {item.desc}
              </p>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
