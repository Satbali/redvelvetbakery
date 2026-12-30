import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Clock, Leaf, ShoppingBag, Star, X } from 'lucide-react'
import { WEIGHT_OPTIONS } from '../data/bakeryData'
import { useCart } from '../context/CartContext'

export default function ProductModal({ product, onClose }) {
  const { addItem, setIsCartOpen } = useCart()
  const [selectedWeight, setSelectedWeight] = useState(WEIGHT_OPTIONS[0])
  const [eggless, setEggless] = useState(true)
  const [cakeMessage, setCakeMessage] = useState('')
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    if (product) {
      setSelectedWeight(WEIGHT_OPTIONS[0])
      setEggless(product.defaultEggless ?? true)
      setCakeMessage('')
      setQuantity(1)
    }
  }, [product])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    if (product) {
      window.addEventListener('keydown', onKey)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [product, onClose])

  if (!product) return null

  const unitPrice = product.weightSelectable
    ? Math.round((product.basePrice * selectedWeight.multiplier) / 10) * 10
    : product.basePrice

  const handleAdd = (openDrawer = false) => {
    addItem({
      id: product.id,
      name: product.name,
      image: product.image,
      unitPrice,
      weightId: product.weightSelectable ? selectedWeight.id : 'box',
      weightLabel: product.weightSelectable ? selectedWeight.label : 'Assorted Box',
      eggless,
      cakeMessage: cakeMessage.trim(),
      quantity,
    })
    onClose()
    if (openDrawer) setIsCartOpen(true)
  }

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-cocoa-950/60 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-cream-50 rounded-3xl shadow-2xl border border-cream-300 grid md:grid-cols-2"
        >
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-cream-50/90 border border-cream-300 flex items-center justify-center text-cocoa-900 hover:bg-velvet-800 hover:text-cream-50 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Image Half */}
          <div className="relative aspect-square md:aspect-auto bg-cream-200 min-h-[260px]">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {product.badge && (
              <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-velvet-800 text-cream-50 text-xs font-semibold">
                {product.badge}
              </span>
            )}
          </div>

          {/* Details Half */}
          <div className="p-6 sm:p-8 flex flex-col gap-5">
            <div>
              <div className="flex items-center gap-3 text-xs text-cocoa-700 mb-2">
                <span className="inline-flex items-center gap-1 font-bold text-cocoa-900">
                  <Star className="w-3.5 h-3.5 fill-champagne-500 text-champagne-500" />
                  {product.rating} ({product.reviews})
                </span>
                <span>•</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-velvet-600" />
                  {product.prepTime}
                </span>
              </div>

              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-cocoa-950">
                {product.name}
              </h3>
              <p className="text-sm text-cocoa-700 leading-relaxed mt-2">
                {product.description}
              </p>

              {/* Flavor notes */}
              <div className="flex flex-wrap gap-1.5 mt-3">
                {product.flavors.map((fl) => (
                  <span
                    key={fl}
                    className="px-2.5 py-1 rounded-full bg-cream-200/80 text-cocoa-800 text-[11px] font-medium"
                  >
                    {fl}
                  </span>
                ))}
              </div>
            </div>

            {/* Weight Selector */}
            {product.weightSelectable && (
              <div>
                <label className="text-xs uppercase tracking-wider font-bold text-cocoa-800 block mb-2.5">
                  Select Weight
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {WEIGHT_OPTIONS.map((w) => {
                    const active = selectedWeight.id === w.id
                    return (
                      <button
                        key={w.id}
                        type="button"
                        onClick={() => setSelectedWeight(w)}
                        className={`p-2.5 rounded-2xl border text-center transition-all ${
                          active
                            ? 'bg-velvet-800 text-cream-50 border-velvet-800 shadow-sm'
                            : 'bg-cream-100 text-cocoa-900 border-cream-300 hover:border-velvet-500'
                        }`}
                      >
                        <div className="text-sm font-bold">{w.label}</div>
                        <div className={`text-[10px] ${active ? 'text-cream-200' : 'text-cocoa-700'}`}>
                          {w.serves}
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Eggless Preference */}
            <div>
              <label className="text-xs uppercase tracking-wider font-bold text-cocoa-800 block mb-2.5">
                Preference
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setEggless(true)}
                  className={`flex items-center justify-center gap-2 py-2.5 rounded-2xl border text-xs font-semibold transition-all ${
                    eggless
                      ? 'bg-emerald-50 border-emerald-600 text-emerald-800'
                      : 'bg-cream-100 border-cream-300 text-cocoa-700'
                  }`}
                >
                  <Leaf className="w-3.5 h-3.5" />
                  <span>100% Eggless</span>
                  {eggless && <Check className="w-3.5 h-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => setEggless(false)}
                  className={`flex items-center justify-center gap-2 py-2.5 rounded-2xl border text-xs font-semibold transition-all ${
                    !eggless
                      ? 'bg-velvet-50 border-velvet-600 text-velvet-800'
                      : 'bg-cream-100 border-cream-300 text-cocoa-700'
                  }`}
                >
                  <span>Classic (With Egg)</span>
                  {!eggless && <Check className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* Cake Message */}
            {product.weightSelectable && (
              <div>
                <label className="text-xs uppercase tracking-wider font-bold text-cocoa-800 block mb-2">
                  Message on Cake (Optional)
                </label>
                <input
                  type="text"
                  maxLength={40}
                  value={cakeMessage}
                  onChange={(e) => setCakeMessage(e.target.value)}
                  placeholder='e.g. "Happy Birthday Priya!"'
                  className="w-full px-4 py-2.5 rounded-2xl bg-cream-100 border border-cream-300 text-sm text-cocoa-900 placeholder:text-cocoa-700/45 focus:outline-none focus:ring-2 focus:ring-velvet-600/30 focus:border-velvet-600"
                />
              </div>
            )}

            {/* Price & Add CTA */}
            <div className="pt-4 mt-auto border-t border-cream-200 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-[11px] uppercase tracking-wider text-cocoa-700">Total</div>
                <div className="font-editorial text-3xl font-semibold text-velvet-900">
                  ₹{unitPrice * quantity}
                </div>
              </div>

              <div className="flex items-center gap-2.5 flex-1 sm:flex-initial">
                <div className="inline-flex items-center rounded-full border border-cream-300 bg-cream-100">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-3 py-2 text-base font-semibold text-cocoa-900 hover:text-velvet-700"
                  >
                    −
                  </button>
                  <span className="w-6 text-center text-sm font-bold">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="px-3 py-2 text-base font-semibold text-cocoa-900 hover:text-velvet-700"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => handleAdd(true)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-velvet-800 hover:bg-velvet-700 text-cream-50 text-sm font-semibold shadow-velvet transition-all"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Bag</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
