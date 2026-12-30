import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Heart, Instagram, Play, X } from 'lucide-react'
import { BAKERY_INFO, INSTAGRAM_POSTS } from '../data/bakeryData'

export default function InstagramSection() {
  const [selectedPost, setSelectedPost] = useState(null)

  return (
    <section id="instagram" className="py-16 sm:py-24 bg-cream-200/55 border-y border-cream-300/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-semibold text-velvet-700">
              <Instagram className="w-3.5 h-3.5" />
              <span>{BAKERY_INFO.instagramHandle}</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-cocoa-950 mt-2">
              Straight From Our <span className="italic text-velvet-700">Feed</span>
            </h2>
            <p className="text-sm sm:text-base text-cocoa-700 mt-3 max-w-xl">
              Fresh cake drops, glossy ganache pours, and custom celebration reels from our Patna
              kitchen. Tap any highlight to preview.
            </p>
          </div>

          <a
            href={BAKERY_INFO.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-velvet-800 hover:bg-velvet-700 text-cream-50 text-sm font-semibold shadow-sm transition-all shrink-0"
          >
            <Instagram className="w-4 h-4" />
            <span>Follow {BAKERY_INFO.instagramHandle}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* 6-Tile Editorial Feed Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5">
          {INSTAGRAM_POSTS.map((post, idx) => (
            <motion.button
              key={post.id}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              onClick={() => setSelectedPost(post)}
              className="group relative aspect-square rounded-2xl sm:rounded-3xl overflow-hidden bg-cream-300 border border-cream-300 text-left shadow-card"
            >
              {post.videoSrc ? (
                <video
                  src={post.videoSrc}
                  poster={post.image}
                  className="w-full h-full object-cover"
                  muted
                  loop
                  playsInline
                  onMouseEnter={(e) => e.currentTarget.play()}
                  onMouseLeave={(e) => e.currentTarget.pause()}
                />
              ) : (
                <img
                  src={post.image}
                  alt={post.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
              )}

              {/* Reel Badge */}
              {post.type === 'reel' && (
                <div className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cocoa-950/75 text-cream-50 text-[11px] font-semibold backdrop-blur-sm">
                  <Play className="w-3 h-3 fill-cream-50" />
                  <span>{post.duration}</span>
                </div>
              )}

              {/* Hover Caption Overlay */}
              <div className="absolute inset-0 bg-cocoa-950/65 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 sm:p-6 flex flex-col justify-end text-cream-50">
                <div className="text-[10px] uppercase tracking-[0.2em] text-champagne-300 font-semibold mb-1.5">
                  {post.tag}
                </div>
                <p className="text-xs sm:text-sm line-clamp-3 leading-relaxed">
                  {post.caption}
                </p>
                <div className="flex items-center gap-1.5 text-xs font-semibold mt-3 text-cream-200">
                  <Heart className="w-3.5 h-3.5 fill-velvet-400 text-velvet-400" />
                  <span>{post.likes}</span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPost && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPost(null)}
              className="absolute inset-0 bg-cocoa-950/75 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="relative z-10 w-full max-w-2xl bg-cream-50 rounded-3xl overflow-hidden shadow-2xl border border-cream-300 grid sm:grid-cols-2"
            >
              <button
                onClick={() => setSelectedPost(null)}
                aria-label="Close post preview"
                className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-cream-50/90 flex items-center justify-center text-cocoa-900 hover:bg-velvet-800 hover:text-cream-50"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="aspect-square bg-cream-200 relative">
                {selectedPost.videoSrc ? (
                  <video
                    src={selectedPost.videoSrc}
                    poster={selectedPost.image}
                    className="w-full h-full object-cover"
                    controls
                    autoPlay
                    playsInline
                  />
                ) : (
                  <img
                    src={selectedPost.image}
                    alt={selectedPost.caption}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
              <div className="p-6 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2.5 pb-3 border-b border-cream-200">
                    <div className="w-8 h-8 rounded-full bg-velvet-800 text-cream-50 flex items-center justify-center font-editorial italic text-xs font-semibold">
                      RV
                    </div>
                    <div className="text-sm font-bold text-cocoa-950">
                      {BAKERY_INFO.instagramHandle}
                    </div>
                  </div>
                  <p className="text-sm text-cocoa-800 leading-relaxed mt-4">
                    {selectedPost.caption}
                  </p>
                </div>

                <div className="space-y-3 pt-4 border-t border-cream-200">
                  <div className="flex items-center justify-between text-xs text-cocoa-700">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-cocoa-900">
                      <Heart className="w-4 h-4 fill-velvet-600 text-velvet-600" />
                      {selectedPost.likes} likes
                    </span>
                    <span>{selectedPost.tag}</span>
                  </div>
                  <a
                    href={BAKERY_INFO.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-velvet-800 text-cream-50 text-xs font-semibold hover:bg-velvet-700 transition-colors"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    View on Instagram
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}
