import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Store,
  Trash2,
  Truck,
  X,
} from 'lucide-react'
import { useCart } from '../context/CartContext'
import { buildWhatsAppOrderUrl, submitOrder } from '../services/orderService'

export default function CartDrawer() {
  const {
    items,
    subtotal,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart()

  const [fulfillment, setFulfillment] = useState('pickup')
  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [customerAddress, setCustomerAddress] = useState('')
  const [slot, setSlot] = useState('Today · 6:00 PM – 8:00 PM')
  const [note, setNote] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [orderConfirmation, setOrderConfirmation] = useState(null)

  const deliveryFee = fulfillment === 'delivery' && items.length > 0 ? 50 : 0
  const total = subtotal + deliveryFee

  const whatsappUrl = buildWhatsAppOrderUrl({
    items,
    customer: {
      name: customerName.trim(),
      phone: customerPhone.trim(),
      address: customerAddress.trim(),
      slot,
    },
    fulfillment,
    deliveryFee,
    total,
    note: note.trim(),
  })

  const handlePlaceDemoOrder = async (e) => {
    e.preventDefault()
    if (items.length === 0) return
    setSubmitting(true)
    const saved = await submitOrder({
      items,
      fulfillment,
      deliveryFee,
      subtotal,
      total,
      customer: {
        name: customerName.trim() || 'Guest Customer',
        phone: customerPhone.trim(),
        address: customerAddress.trim(),
        slot,
      },
      note: note.trim(),
    })
    setSubmitting(false)
    setOrderConfirmation(saved)
    clearCart()
  }

  const handleClose = () => {
    setIsCartOpen(false)
    if (orderConfirmation) {
      setTimeout(() => setOrderConfirmation(null), 300)
    }
  }

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-cocoa-950/55 backdrop-blur-sm"
          />

          {/* Slide-over Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="relative z-10 w-full max-w-md bg-cream-50 h-full shadow-2xl border-l border-cream-300 flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-cream-200 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-velvet-800" />
                <h3 className="font-editorial text-2xl font-semibold text-cocoa-950">
                  Your Bag
                </h3>
              </div>
              <button
                onClick={handleClose}
                aria-label="Close bag"
                className="w-9 h-9 rounded-full border border-cream-300 flex items-center justify-center text-cocoa-900 hover:bg-velvet-800 hover:text-cream-50 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {orderConfirmation ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="font-editorial text-2xl font-semibold text-cocoa-950">
                    Order Request Saved!
                  </h4>
                  <p className="text-sm text-cocoa-700 leading-relaxed max-w-xs mx-auto">
                    Reference <strong className="text-velvet-800">{orderConfirmation.orderId}</strong> is saved locally.
                    Backend API checkout can be connected right into <code className="bg-cream-200 px-1 rounded">orderService.js</code>.
                  </p>
                  <div className="p-4 rounded-2xl bg-cream-100 border border-cream-300 text-xs text-cocoa-800">
                    Estimated Total: <strong>₹{orderConfirmation.total}</strong> ·{' '}
                    {orderConfirmation.fulfillment === 'delivery' ? 'Local Delivery' : 'Store Pickup'}
                  </div>
                  <button
                    onClick={handleClose}
                    className="px-6 py-3 rounded-full bg-velvet-800 text-cream-50 text-sm font-semibold"
                  >
                    Continue Browsing
                  </button>
                </div>
              ) : items.length === 0 ? (
                <div className="text-center py-16 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-cream-200 text-velvet-700 flex items-center justify-center mx-auto">
                    <ShoppingBag className="w-7 h-7" />
                  </div>
                  <p className="font-editorial text-2xl text-cocoa-900">Your bag is empty</p>
                  <p className="text-sm text-cocoa-700 max-w-xs mx-auto">
                    Explore our fresh red velvet, Belgian truffle, and custom celebration cakes.
                  </p>
                  <a
                    href="#menu"
                    onClick={handleClose}
                    className="inline-block px-6 py-3 rounded-full bg-velvet-800 text-cream-50 text-sm font-semibold"
                  >
                    Browse Cakes
                  </a>
                </div>
              ) : (
                <>
                  {/* Items List */}
                  <div className="space-y-3.5">
                    {items.map((item) => (
                      <div
                        key={item.key}
                        className="flex gap-3.5 p-3 rounded-2xl bg-cream-100 border border-cream-300/80"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-20 h-20 rounded-xl object-cover bg-cream-200 shrink-0"
                        />
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="text-sm font-bold text-cocoa-950 truncate">
                                {item.name}
                              </h4>
                              <button
                                onClick={() => removeItem(item.key)}
                                aria-label="Remove item"
                                className="text-cocoa-700/60 hover:text-velvet-700 shrink-0"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <div className="text-[11px] text-cocoa-700 mt-0.5">
                              {item.weightLabel} · {item.eggless ? '100% Eggless' : 'Classic'}
                            </div>
                            {item.cakeMessage && (
                              <div className="text-[11px] text-velvet-700 italic mt-0.5 truncate">
                                “{item.cakeMessage}”
                              </div>
                            )}
                          </div>

                          <div className="flex items-center justify-between mt-2">
                            <span className="font-semibold text-sm text-velvet-900">
                              ₹{item.unitPrice * item.quantity}
                            </span>
                            <div className="inline-flex items-center rounded-full bg-cream-50 border border-cream-300">
                              <button
                                onClick={() => updateQuantity(item.key, -1)}
                                className="px-2 py-1 text-cocoa-800 hover:text-velvet-700"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-6 text-center text-xs font-bold">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.key, 1)}
                                className="px-2 py-1 text-cocoa-800 hover:text-velvet-700"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Fulfillment Toggle */}
                  <div className="pt-2">
                    <div className="text-xs uppercase tracking-wider font-bold text-cocoa-800 mb-2">
                      Fulfillment
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setFulfillment('pickup')}
                        className={`flex items-center justify-center gap-2 py-2.5 rounded-2xl border text-xs font-semibold transition-all ${
                          fulfillment === 'pickup'
                            ? 'bg-velvet-800 text-cream-50 border-velvet-800'
                            : 'bg-cream-100 text-cocoa-800 border-cream-300'
                        }`}
                      >
                        <Store className="w-3.5 h-3.5" />
                        <span>Store Pickup (Free)</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setFulfillment('delivery')}
                        className={`flex items-center justify-center gap-2 py-2.5 rounded-2xl border text-xs font-semibold transition-all ${
                          fulfillment === 'delivery'
                            ? 'bg-velvet-800 text-cream-50 border-velvet-800'
                            : 'bg-cream-100 text-cocoa-800 border-cream-300'
                        }`}
                      >
                        <Truck className="w-3.5 h-3.5" />
                        <span>Delivery (+₹50)</span>
                      </button>
                    </div>
                  </div>

                  {/* Customer Checkout Details */}
                  <form id="rvb-checkout-form" onSubmit={handlePlaceDemoOrder} className="space-y-3">
                    <div className="grid grid-cols-2 gap-2.5">
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Your Name *"
                        className="px-3.5 py-2.5 rounded-xl bg-cream-100 border border-cream-300 text-xs focus:outline-none focus:border-velvet-600"
                      />
                      <input
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="Phone Number *"
                        className="px-3.5 py-2.5 rounded-xl bg-cream-100 border border-cream-300 text-xs focus:outline-none focus:border-velvet-600"
                      />
                    </div>
                    {fulfillment === 'delivery' && (
                      <input
                        type="text"
                        required
                        value={customerAddress}
                        onChange={(e) => setCustomerAddress(e.target.value)}
                        placeholder="Delivery Address in Patna *"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-cream-100 border border-cream-300 text-xs focus:outline-none focus:border-velvet-600"
                      />
                    )}
                    <select
                      value={slot}
                      onChange={(e) => setSlot(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-cream-100 border border-cream-300 text-xs focus:outline-none focus:border-velvet-600"
                    >
                      <option>Today · ASAP (60–90 mins)</option>
                      <option>Today · 6:00 PM – 8:00 PM</option>
                      <option>Today · Before 9:00 PM</option>
                      <option>Tomorrow · Morning (10 AM – 1 PM)</option>
                      <option>Tomorrow · Evening (4 PM – 8 PM)</option>
                    </select>
                    <input
                      type="text"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Special instructions (knife, candles, flavor tweak...)"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-cream-100 border border-cream-300 text-xs focus:outline-none focus:border-velvet-600"
                    />
                  </form>
                </>
              )}
            </div>

            {/* Footer Totals & Actions */}
            {items.length > 0 && !orderConfirmation && (
              <div className="px-6 py-5 border-t border-cream-200 bg-cream-100/80 space-y-3">
                <div className="space-y-1 text-xs text-cocoa-700">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-semibold text-cocoa-900">₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{fulfillment === 'delivery' ? 'Local Delivery' : 'Store Pickup'}</span>
                    <span className="font-semibold text-cocoa-900">
                      {deliveryFee > 0 ? `₹${deliveryFee}` : 'Free'}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-velvet-900 pt-2 border-t border-cream-300">
                    <span>Total</span>
                    <span className="font-editorial text-xl">₹{total}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send Order on WhatsApp</span>
                  </a>
                  <button
                    type="submit"
                    form="rvb-checkout-form"
                    disabled={submitting}
                    className="w-full py-3 rounded-full bg-velvet-800 hover:bg-velvet-700 text-cream-50 text-sm font-semibold transition-colors disabled:opacity-60"
                  >
                    {submitting ? 'Saving Order...' : 'Save Order (Backend Ready)'}
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
