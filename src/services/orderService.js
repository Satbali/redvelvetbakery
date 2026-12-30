/**
 * Backend-Ready API Service Layer (Stubbed for Frontend Build)
 *
 * Replace the simulated delays below with real HTTP calls (fetch / axios)
 * when your Node/Express, Django, Firebase, or Supabase backend is ready.
 */

import { BAKERY_INFO, INSTAGRAM_POSTS, MENU_ITEMS } from '../data/bakeryData'

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

/**
 * TODO: Replace with GET /api/menu
 */
export async function fetchMenuCatalog() {
  await delay(120)
  return MENU_ITEMS
}

/**
 * TODO: Replace with GET /api/instagram-feed (Instagram Graph API proxy)
 */
export async function fetchInstagramFeed() {
  await delay(120)
  return INSTAGRAM_POSTS
}

/**
 * TODO: Replace with POST /api/orders
 */
export async function submitOrder(orderPayload) {
  await delay(700)
  const orderId = `RVB-${Math.floor(100000 + Math.random() * 900000)}`
  const savedOrder = {
    orderId,
    status: 'PENDING_CONFIRMATION',
    createdAt: new Date().toISOString(),
    ...orderPayload,
  }

  // Persist locally in browser so user can inspect recent demo orders
  try {
    const existing = JSON.parse(localStorage.getItem('rvb_demo_orders') || '[]')
    localStorage.setItem('rvb_demo_orders', JSON.stringify([savedOrder, ...existing].slice(0, 10)))
  } catch {
    // ignore storage quota errors
  }

  return savedOrder
}

/**
 * TODO: Replace with POST /api/custom-inquiries
 */
export async function submitCustomCakeInquiry(inquiryPayload) {
  await delay(600)
  return {
    inquiryId: `CST-${Math.floor(10000 + Math.random() * 90000)}`,
    status: 'RECEIVED_LOCALLY',
    createdAt: new Date().toISOString(),
    ...inquiryPayload,
  }
}

/**
 * Helper to generate a clean pre-filled WhatsApp order link for immediate use
 */
export function buildWhatsAppOrderUrl({ items, customer, fulfillment, deliveryFee, total, note }) {
  const lines = [
    `Hello *${BAKERY_INFO.name}*! 🎂`,
    `I'd like to place an order:`,
    '',
    ...items.map(
      (item, idx) =>
        `${idx + 1}. *${item.name}* (${item.weightLabel}, ${item.eggless ? '100% Eggless' : 'Classic'}) × ${item.quantity} — ₹${item.unitPrice * item.quantity}${
          item.cakeMessage ? `\n   Message: "${item.cakeMessage}"` : ''
        }`
    ),
    '',
    `Fulfillment: ${fulfillment === 'delivery' ? 'Local Delivery' : 'Store Pickup (Alkapuri More, Gardanibagh)'}`,
    ...(deliveryFee > 0 ? [`Delivery Fee: ₹${deliveryFee}`] : []),
    `*Estimated Total: ₹${total}*`,
  ]

  if (customer?.name) {
    lines.push('', `Name: ${customer.name}`)
  }
  if (customer?.phone) {
    lines.push(`Phone: ${customer.phone}`)
  }
  if (fulfillment === 'delivery' && customer?.address) {
    lines.push(`Address: ${customer.address}`)
  }
  if (customer?.slot) {
    lines.push(`Preferred Time: ${customer.slot}`)
  }
  if (note) {
    lines.push(`Notes: ${note}`)
  }

  return `https://wa.me/${BAKERY_INFO.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`
}

export function buildCustomCakeWhatsAppUrl(config, estimatedPrice) {
  const lines = [
    `Hello *${BAKERY_INFO.name}*! ✨`,
    `I'd like to inquire about a *Custom Celebration Cake*:`,
    '',
    `• Occasion: ${config.occasion}`,
    `• Flavor: ${config.flavorLabel}`,
    `• Weight: ${config.weightLabel}`,
    `• Design Style: ${config.styleLabel}`,
    `• Preference: ${config.eggless ? '100% Eggless' : 'Classic (with egg)'}`,
    ...(config.eventDate ? [`• Needed On: ${config.eventDate}`] : []),
    ...(config.messageOnCake ? [`• Message on Cake: "${config.messageOnCake}"`] : []),
    ...(config.notes ? [`• Design Notes: ${config.notes}`] : []),
    '',
    `*Approx. Estimate: ₹${estimatedPrice}*`,
    `Please confirm availability & final quote!`,
  ]

  return `https://wa.me/${BAKERY_INFO.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`
}
