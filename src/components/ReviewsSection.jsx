import React from 'react'
import { motion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'
import { BAKERY_INFO, CUSTOMER_REVIEWS } from '../data/bakeryData'

export default function ReviewsSection() {
  return (
    <section id="reviews" className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <span className="text-xs uppercase tracking-[0.22em] font-semibold text-velvet-700">
            Customer Love
          </span>
          <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-cocoa-950 mt-2">
            Rated <span className="italic text-velvet-700">{BAKERY_INFO.rating}★</span> in Gardanibagh
          </h2>
        </div>

        <div className="inline-flex items-center gap-4 px-5 py-3.5 rounded-2xl bg-cream-50 border border-cream-300 shadow-card">
          <div>
            <div className="font-editorial text-3xl font-bold text-velvet-900 leading-none">
              {BAKERY_INFO.rating}
            </div>
            <div className="flex items-center gap-0.5 mt-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-champagne-500 text-champagne-500" />
              ))}
            </div>
          </div>
          <div className="h-9 w-px bg-cream-300" />
          <div className="text-xs leading-snug">
            <div className="font-bold text-cocoa-900">{BAKERY_INFO.reviewCount} Reviews</div>
            <div className="text-cocoa-700">Google Verified Listing</div>
          </div>
        </div>
      </div>

      {/* Review Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
        {CUSTOMER_REVIEWS.map((rev, idx) => (
          <motion.div
            key={rev.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: idx * 0.06 }}
            className="rounded-3xl bg-cream-50 border border-cream-300/80 p-6 shadow-card flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-0.5">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-champagne-500 text-champagne-500" />
                  ))}
                </div>
                <Quote className="w-5 h-5 text-velvet-200" />
              </div>

              <p className="text-sm text-cocoa-800 leading-relaxed">
                “{rev.text}”
              </p>
            </div>

            <div className="pt-5 mt-5 border-t border-cream-200 flex items-center justify-between">
              <div>
                <div className="text-sm font-bold text-cocoa-950">{rev.name}</div>
                <div className="text-[11px] text-cocoa-700">{rev.occasion}</div>
              </div>
              <span className="text-[11px] text-cocoa-700/70">{rev.date}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
