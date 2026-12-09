<script setup lang="ts">
import { ref, computed } from 'vue'
import { products } from '../products'
import { items, total, addToCart, removeFromCart, clearCart } from '../cart'

const categories = ['All', ...new Set(products.map((p) => p.category))]
const selected = ref('All')

const filtered = computed(() =>
  selected.value === 'All'
    ? products
    : products.filter((p) => p.category === selected.value),
)

const ordered = ref(false)

function checkout() {
  clearCart()
  ordered.value = true
}
</script>

<template>
  <h1 class="title">Shop</h1>

  <div class="filters">
    <button
      v-for="c in categories"
      :key="c"
      :class="{ active: selected === c }"
      @click="selected = c"
    >
      {{ c }}
    </button>
  </div>

  <div class="grid">
    <div v-for="p in filtered" :key="p.id" class="product">
      <div class="emoji">{{ p.emoji }}</div>
      <span class="tag">{{ p.category }}</span>
      <h3>{{ p.name }}</h3>
      <p>{{ p.desc }}</p>
      <span class="price">${{ p.price }}</span>
      <button class="btn btn-small" @click="addToCart(p)">Add to cart</button>
    </div>
  </div>

  <div class="card cart">
    <h2>🛒 Your cart</h2>
    <p v-if="ordered" class="success">✅ Thank you! Your order was placed.</p>
    <p v-if="items.length === 0 && !ordered">Your cart is empty.</p>

    <ul v-if="items.length">
      <li v-for="i in items" :key="i.product.id">
        <span>{{ i.product.emoji }} {{ i.product.name }} × {{ i.qty }}</span>
        <span>
          ${{ i.product.price * i.qty }}
          <button class="remove" @click="removeFromCart(i.product.id)">✕</button>
        </span>
      </li>
    </ul>

    <div v-if="items.length" class="total">
      <strong>Total: ${{ total }}</strong>
      <button class="btn" @click="checkout">Checkout</button>
    </div>
  </div>
</template>

<style scoped>
.title {
  color: #a85a6c;
  margin-bottom: 16px;
}

.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 24px;
}

.filters button {
  border: 1px solid #c9788a;
  background: white;
  color: #c9788a;
  padding: 8px 18px;
  border-radius: 20px;
  cursor: pointer;
  font-size: 0.95rem;
}

.filters button.active {
  background: #c9788a;
  color: white;
}

.cart {
  margin-top: 40px;
}

.cart ul {
  list-style: none;
  margin: 16px 0;
}

.cart li {
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
  border-bottom: 1px solid #f3e6e6;
}

.remove {
  border: none;
  background: none;
  color: #c9788a;
  cursor: pointer;
  margin-left: 10px;
  font-size: 1rem;
}

.total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 16px;
  font-size: 1.1rem;
}

.success {
  color: #2a8f66;
  font-weight: 600;
}
</style>