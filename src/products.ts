export interface Product {
  id: number
  name: string
  price: number
  emoji: string
  category: string
  desc: string
}

export const products: Product[] = [
  { id: 1, name: 'Gentle Foam Cleanser', price: 14, emoji: '🧴', category: 'Cleanser', desc: 'Removes dirt without drying your skin.' },
  { id: 2, name: 'Hydrating Toner', price: 16, emoji: '💧', category: 'Toner', desc: 'Balances and refreshes after cleansing.' },
  { id: 3, name: 'Vitamin C Serum', price: 28, emoji: '🍊', category: 'Serum', desc: 'Brightens dull skin and evens skin tone.' },
  { id: 4, name: 'Hyaluronic Serum', price: 26, emoji: '✨', category: 'Serum', desc: 'Deep hydration for plump, soft skin.' },
  { id: 5, name: 'Daily Moisturizer', price: 22, emoji: '🌸', category: 'Moisturizer', desc: 'Lightweight cream for all skin types.' },
  { id: 6, name: 'Sunscreen SPF 50', price: 18, emoji: '☀️', category: 'Sunscreen', desc: 'No white cast, perfect under makeup.' },
]