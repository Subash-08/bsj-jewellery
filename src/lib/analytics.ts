declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    fbq?: (...args: unknown[]) => void
  }
}

export function trackAddToCart(product: { name: string; price: string; sku: string; quantity?: number; currency?: string }) {
  if (typeof window === 'undefined') return
  window.gtag?.('event', 'add_to_cart', {
    currency: product.currency || 'INR',
    value: parseFloat(product.price) * (product.quantity || 1),
    items: [
      { item_id: product.sku, item_name: product.name, price: parseFloat(product.price), quantity: product.quantity || 1 },
    ],
  })
  window.fbq?.('track', 'AddToCart', {
    value: parseFloat(product.price) * (product.quantity || 1),
    currency: product.currency || 'INR',
    content_name: product.name,
  })
}

export function trackViewItem(product: {
  name: string
  price: string
  sku: string
  category: string
  currency?: string
}) {
  if (typeof window === 'undefined') return
  window.gtag?.('event', 'view_item', {
    currency: product.currency || 'INR',
    value: parseFloat(product.price),
    items: [
      {
        item_id: product.sku,
        item_name: product.name,
        item_category: product.category,
        price: parseFloat(product.price),
      },
    ],
  })
  window.fbq?.('track', 'ViewContent', {
    value: product.price,
    currency: product.currency || 'INR',
    content_name: product.name,
  })
}

export function trackPurchase(order: {
  id: string
  total: string
  items: Array<{ item_id: string; item_name: string; price: number; quantity: number }>
}) {
  if (typeof window === 'undefined') return
  window.gtag?.('event', 'purchase', {
    transaction_id: order.id,
    value: parseFloat(order.total),
    currency: 'INR',
    items: order.items,
  })
  window.fbq?.('track', 'Purchase', { value: order.total, currency: 'INR' })
}

export function trackBeginCheckout(items: Array<{ item_id: string; item_name?: string; price?: number; quantity: number }>, currency?: string) {
  if (typeof window === 'undefined') return;
  try {
    const value = items.every(item => Number.isFinite(item.price))
      ? items.reduce((sum, item) => sum + (item.price || 0) * item.quantity, 0) : undefined;
    window.gtag?.('event', 'begin_checkout', { items, ...(currency ? { currency } : {}), ...(value !== undefined ? { value } : {}), transport_type: 'beacon' });
    window.fbq?.('track', 'InitiateCheckout', { ...(currency ? { currency } : {}), ...(value !== undefined ? { value } : {}) });
  } catch { /* Tracking must never block checkout. */ }
}
