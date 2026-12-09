import { ref, computed } from 'vue'
import type { Product } from './products'

interface CartItem {
  product: Product
  qty: number
}

export const items = ref<CartItem[]>([])

export const count = computed(() =>
  items.value.reduce((sum, i) => sum + i.qty, 0),
)

export const total = computed(() =>
  items.value.reduce((sum, i) => sum + i.qty * i.product.price, 0),
)

export function addToCart(product: Product) {
  const found = items.value.find((i) => i.product.id === product.id)
  if (found) found.qty++
  else items.value.push({ product, qty: 1 })
}

export function removeFromCart(id: number) {
  items.value = items.value.filter((i) => i.product.id !== id)
}

export function clearCart() {
  items.value = []
}