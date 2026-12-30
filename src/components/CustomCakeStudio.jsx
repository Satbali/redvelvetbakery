import React, { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, CheckCircle2, Leaf, MessageCircle, ShoppingBag, Sparkles } from 'lucide-react'
import { CUSTOM_CAKE_OPTIONS } from '../data/bakeryData'
import { buildCustomCakeWhatsAppUrl, submitCustomCakeInquiry } from '../services/orderService'
import { useCart } from '../context/CartContext'

export default function CustomCakeStudio() {
  const { addItem, showToast } = useCart()
  const [occasion, setOccasion] = useState(CUSTOM_CAKE_OPTIONS.occasions[0])
  const [flavor, setFlavor] = useState(CUSTOM_CAKE_OPTIONS.flavors[0])
  const [weight, setWeight] = useState(CUSTOM_CAKE_OPTIONS.weights[1])
  const [style, setStyle] = useState(CUSTOM_CAKE_OPTIONS.styles[1])
  const [eggless, setEggless] = useState(true)
  const [eventDate, setEventDate] = useState('')
  const [messageOnCake, setMessageOnCake] = useState('')
  const [notes, setNotes] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [inquiryDone, setInquiryDone] = useState(null)

  const estimatedPrice = useMemo(() => {
    return Math.max(400, weight.basePrice + flavor.addPrice + style.addPrice)
  }, [weight, flavor, style])

  const whatsappUrl = buildCustomCakeWhatsAppUrl(
    {
      occasion,
      flavorLabel: flavor.label,
      weightLabel: weight.label,
      styleLabel: style.label,
      eggless,
      eventDate,
      messageOnCake,
      notes,
    },
    estimatedPrice
  )

  const handleAddToBag = () => {
    addItem({
      id: `custom-${flavor.id}-${style.id}`,
      name: `Custom ${occasion} Cake (${style.label})`,
      image: '/images/custom-celebration.jpg',
      unitPrice: estimatedPrice,
      weightId: weight.id,
      weightLabel: `${weight.label} · ${flavor.label}`,
      eggless,
      cakeMessage: messageOnCake.trim(),
      quantity: 1,
    })
  }

  const handleSaveInquiry = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    const res = await submitCustomCakeInquiry({
      occasion,
      flavor: flavor.label,
      weight: weight.label,
      style: style.label,
      eggless,
      eventDate,
      messageOnCake,
      notes,
      estimatedPrice,
    })
    setInquiryDone(res)
    setSubmitting(false)
    showToast(`Saved custom inquiry ${res.inquiryId}`)
  }

  return (
    <section
      id="custom-cakes"
      className="py-16 sm:py-24 bg-velvet-950 text-cream-100 relative overflow-hidden"
    >
      {/* Subtle glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-velvet-700/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-champagne-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Showcase */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-semibold text-champagne-300">
                <Sparkles className="w-3.5 h-3.5" />
                Bespoke Patisserie Studio
              </span>
              <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-cream-50 mt-2 leading-tight">
                Design Your <span className="italic text-champagne-300">Dream</span> Celebration Cake
              </h2>
              <p className="text-sm sm:text-base text-cream-200/85 mt-3 leading-relaxed">
                Birthdays, anniversaries, bridal showers, or kids cartoon themes — configure your
                cake below to get an instant estimate and send directly to our Patna kitchen on WhatsApp.
              </p>
            </div>

            <div className="rounded-3xl overflow-hidden border border-cream-100/15 bg-velvet-900/50 shadow-2xl">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="/images/custom-celebration.jpg"
                  alt="Custom minimalist celebration cake"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 sm:p-6 flex items-center justify-between gap-4">
                <div>
                  <div className="text-[11px] uppercase tracking-[0.2em] text-champagne-300 font-semibold">
                    Estimated Price
                  </div>
                  <div className="font-editorial text-3xl sm:text-4xl font-semibold text-cream-50 mt-0.5">
                    ₹{estimatedPrice}
                  </div>
                  <div className="text-xs text-cream-200/70 mt-1">
                    {weight.label} · {flavor.label}
                  </div>
                </div>
                <span className="px-3 py-1.5 rounded-full bg-cream-100/10 border border-cream-100/15 text-[11px] font-medium text-champagne-300">
                  {eggless ? '100% Eggless' : 'Classic'}
                </span>
              </div>
            </div>
          </div>

          {/* Right Interactive Builder Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSaveInquiry}
            className="lg:col-span-7 rounded-3xl bg-cream-50 text-cocoa-900 p-6 sm:p-8 shadow-2xl border border-cream-300 space-y-6"
          >
            {/* Occasion */}
            <div>
              <label className="text-xs uppercase tracking-wider font-bold text-cocoa-800 block mb-2.5">
                1. Occasion
              </label>
              <div className="flex flex-wrap gap-2">
                {CUSTOM_CAKE_OPTIONS.occasions.map((occ) => (
                  <button
                    key={occ}
                    type="button"
                    onClick={() => setOccasion(occ)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all ${
                      occasion === occ
                        ? 'bg-velvet-800 text-cream-50 border-velvet-800'
                        : 'bg-cream-100 text-cocoa-800 border-cream-300 hover:border-velvet-400'
                    }`}
                  >
                    {occ}
                  </button>
                ))}
              </div>
            </div>

            {/* Flavor */}
            <div>
              <label className="text-xs uppercase tracking-wider font-bold text-cocoa-800 block mb-2.5">
                2. Sponge &amp; Flavor
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {CUSTOM_CAKE_OPTIONS.flavors.map((fl) => (
                  <button
                    key={fl.id}
                    type="button"
                    onClick={() => setFlavor(fl)}
                    className={`px-4 py-2.5 rounded-2xl border text-left text-xs sm:text-sm font-medium flex items-center justify-between transition-all ${
                      flavor.id === fl.id
                        ? 'bg-velvet-50 border-velvet-700 text-velvet-900 font-semibold'
                        : 'bg-cream-100 border-cream-300 text-cocoa-800 hover:border-velvet-400'
                    }`}
                  >
                    <span>{fl.label}</span>
                    <span className="text-[11px] text-cocoa-700">
                      {fl.addPrice > 0 ? `+₹${fl.addPrice}` : fl.addPrice < 0 ? `−₹${Math.abs(fl.addPrice)}` : 'Base'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Weight & Style */}
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="text-xs uppercase tracking-wider font-bold text-cocoa-800 block mb-2.5">
                  3. Weight
                </label>
                <div className="space-y-2">
                  {CUSTOM_CAKE_OPTIONS.weights.map((w) => (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => setWeight(w)}
                      className={`w-full px-4 py-2.5 rounded-2xl border text-left text-xs sm:text-sm flex items-center justify-between transition-all ${
                        weight.id === w.id
                          ? 'bg-velvet-800 text-cream-50 border-velvet-800 font-semibold'
                          : 'bg-cream-100 text-cocoa-800 border-cream-300 hover:border-velvet-400'
                      }`}
                    >
                      <span>{w.label}</span>
                      <span>₹{w.basePrice}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs uppercase tracking-wider font-bold text-cocoa-800 block mb-2.5">
                  4. Design Style
                </label>
                <div className="space-y-2">
                  {CUSTOM_CAKE_OPTIONS.styles.map((st) => (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setStyle(st)}
                      className={`w-full px-4 py-2.5 rounded-2xl border text-left text-xs sm:text-sm flex items-center justify-between transition-all ${
                        style.id === st.id
                          ? 'bg-velvet-50 border-velvet-700 text-velvet-900 font-semibold'
                          : 'bg-cream-100 text-cocoa-800 border-cream-300 hover:border-velvet-400'
                      }`}
                    >
                      <span>{st.label}</span>
                      <span className="text-[11px]">+₹{st.addPrice}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Extra fields */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs uppercase tracking-wider font-bold text-cocoa-800 block mb-2">
                  Event Date
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-cocoa-700/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-cream-100 border border-cream-300 text-sm focus:outline-none focus:border-velvet-600"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider font-bold text-cocoa-800 block mb-2">
                  Message on Cake
                </label>
                <input
                  type="text"
                  maxLength={45}
                  value={messageOnCake}
                  onChange={(e) => setMessageOnCake(e.target.value)}
                  placeholder='e.g. "Happy 25th Anniversary!"'
                  className="w-full px-4 py-2.5 rounded-2xl bg-cream-100 border border-cream-300 text-sm focus:outline-none focus:border-velvet-600"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex-1">
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Color theme, photo cake note, or extra details..."
                  className="w-full px-4 py-2.5 rounded-2xl bg-cream-100 border border-cream-300 text-sm focus:outline-none focus:border-velvet-600"
                />
              </div>
              <button
                type="button"
                onClick={() => setEggless((v) => !v)}
                className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold border whitespace-nowrap transition-all ${
                  eggless
                    ? 'bg-emerald-50 border-emerald-600 text-emerald-800'
                    : 'bg-cream-100 border-cream-300 text-cocoa-800'
                }`}
              >
                <Leaf className="w-3.5 h-3.5" />
                <span>{eggless ? '100% Eggless' : 'With Egg'}</span>
              </button>
            </div>

            {inquiryDone && (
              <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-2.5 text-emerald-900 text-xs sm:text-sm">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>
                  Draft request <strong>{inquiryDone.inquiryId}</strong> saved locally (ready to sync once backend is wired). You can also send it directly on WhatsApp below!
                </span>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-velvet-800 hover:bg-velvet-700 text-cream-50 font-semibold text-sm shadow-velvet transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send Quote on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={handleAddToBag}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full border border-velvet-800 text-velvet-900 hover:bg-velvet-50 font-semibold text-sm transition-all"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Bag</span>
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-cream-200 hover:bg-cream-300 text-cocoa-900 font-semibold text-sm transition-all disabled:opacity-60"
              >
                {submitting ? 'Saving...' : 'Save Draft'}
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
