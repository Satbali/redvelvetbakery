import React, { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Clock, Leaf, Plus, Search, Star } from 'lucide-react'
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/bakeryData'
import { useCart } from '../context/CartContext'

export default function MenuSection({ onSelectProduct }) {
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [egglessOnly, setEgglessOnly] = useState(false)
  const { addItem } = useCart()

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCat = activeCategory === 'all' || item.category === activeCategory
      const matchesEggless = !egglessOnly || item.egglessAvailable
      const q = searchQuery.trim().toLowerCase()
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.shortDesc.toLowerCase().includes(q) ||
        item.flavors.some((f) => f.toLowerCase().includes(q))
      return matchesCat && matchesEggless && matchesSearch
    })
  }, [activeCategory, searchQuery, egglessOnly])

  const handleQuickAdd = (e, item) => {
    e.stopPropagation()
    addItem({
      id: item.id,
      name: item.name,
      image: item.image,
      unitPrice: item.basePrice,
      weightId: item.weightSelectable ? '0.5kg' : 'box',
      weightLabel: item.weightSelectable ? '0.5 kg' : 'Assorted Box',
      eggless: item.defaultEggless,
      cakeMessage: '',
      quantity: 1,
    })
  }

  return (
    <section id="menu" className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <span className="text-xs uppercase tracking-[0.22em] font-semibold text-velvet-700">
            Fresh From The Oven
          </span>
          <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-cocoa-950 mt-2">
            Our Signature <span className="italic text-velvet-700">Menu</span>
          </h2>
          <p className="text-sm sm:text-base text-cocoa-700 mt-3 max-w-xl">
            Every cake is baked to order in Gardanibagh with soft, moist sponges and light whipped creams.
            Click any cake to choose weight, eggless preference, and custom message.
          </p>
        </div>

        {/* Search & Eggless Toggle */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-cocoa-700/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search flavors..."
              className="w-full sm:w-56 pl-10 pr-4 py-2.5 rounded-full bg-cream-50 border border-cream-300 text-sm text-cocoa-900 placeholder:text-cocoa-700/50 focus:outline-none focus:ring-2 focus:ring-velvet-600/30 focus:border-velvet-600"
            />
          </div>
          <button
            onClick={() => setEgglessOnly((v) => !v)}
            className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold border transition-all ${
              egglessOnly
                ? 'bg-emerald-700 text-white border-emerald-700 shadow-sm'
                : 'bg-cream-50 text-cocoa-800 border-cream-300 hover:border-emerald-600'
            }`}
          >
            <Leaf className="w-3.5 h-3.5" />
            <span>100% Eggless</span>
          </button>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 no-scrollbar">
        {MENU_CATEGORIES.map((cat) => {
          const active = activeCategory === cat.id
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all border ${
                active
                  ? 'bg-velvet-800 text-cream-50 border-velvet-800 shadow-sm'
                  : 'bg-cream-50 text-cocoa-800 border-cream-300 hover:border-velvet-400 hover:text-velvet-800'
              }`}
            >
              {cat.label}
            </button>
          )
        })}
      </div>

      {/* Product Grid */}
      {filteredItems.length === 0 ? (
        <div className="text-center py-16 rounded-3xl bg-cream-50 border border-cream-300/80">
          <p className="font-editorial text-2xl text-cocoa-900">No cakes match your search</p>
          <p className="text-sm text-cocoa-700 mt-2">
            Try clearing filters or message us for a custom bake!
          </p>
          <button
            onClick={() => {
              setActiveCategory('all')
              setSearchQuery('')
              setEgglessOnly(false)
            }}
            className="mt-5 px-5 py-2.5 rounded-full bg-velvet-800 text-cream-50 text-sm font-semibold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {filteredItems.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.25) }}
              onClick={() => onSelectProduct(item)}
              className="group cursor-pointer bg-cream-50 rounded-3xl border border-cream-300/80 overflow-hidden shadow-card hover:shadow-velvet hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              {/* Image Container */}
              <div className="relative aspect-square bg-cream-200 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                  {item.badge && (
                    <span className="px-3 py-1 rounded-full bg-velvet-800/95 text-cream-50 text-[11px] font-semibold tracking-wide backdrop-blur-sm">
                      {item.badge}
                    </span>
                  )}
                </div>
                <div className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-full bg-cream-50/95 border border-cream-300/80 flex items-center gap-1 text-xs font-bold text-cocoa-900 backdrop-blur-sm">
                  <Star className="w-3 h-3 fill-champagne-500 text-champagne-500" />
                  <span>{item.rating}</span>
                </div>
                {item.egglessAvailable && (
                  <div className="absolute bottom-3 left-3.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-cream-50/92 text-emerald-800 text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm">
                    <span className="w-2 h-2 rounded-sm border border-emerald-700 flex items-center justify-center">
                      <span className="w-1 h-1 rounded-full bg-emerald-700" />
                    </span>
                    Eggless
                  </div>
                )}
              </div>

              {/* Card Content */}
              <div className="p-5 sm:p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-[11px] text-cocoa-700/80 mb-2">
                  <Clock className="w-3.5 h-3.5 text-velvet-600" />
                  <span>{item.prepTime}</span>
                </div>

                <h3 className="font-editorial text-xl font-semibold text-cocoa-950 group-hover:text-velvet-800 transition-colors">
                  {item.name}
                </h3>
                <p className="text-sm text-cocoa-700 mt-1.5 line-clamp-2 leading-relaxed">
                  {item.shortDesc}
                </p>

                <div className="mt-auto pt-5 flex items-center justify-between gap-3 border-t border-cream-200/90">
                  <div>
                    <div className="text-[11px] text-cocoa-700/75 uppercase tracking-wider">
                      {item.weightSelectable ? 'From · 0.5 kg' : 'Complete Box'}
                    </div>
                    <div className="font-editorial text-2xl font-semibold text-velvet-900">
                      ₹{item.basePrice}
                    </div>
                  </div>
                  <button
                    onClick={(e) => handleQuickAdd(e, item)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-velvet-800 hover:bg-velvet-700 text-cream-50 text-xs font-semibold transition-all active:scale-95"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add</span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}

      <p className="text-xs text-cocoa-700/70 text-center mt-8">
        * Base prices shown are indicative starting rates inspired by local menu listings; final pricing updates seamlessly once backend inventory is connected.
      </p>
    </section>
  )
}
