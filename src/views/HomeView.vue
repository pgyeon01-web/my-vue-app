<script setup lang="ts">
import { products } from '../products'
import { addToCart } from '../cart'

const featured = products.slice(0, 3)
</script>

<template>
  <section class="hero">
    <h1>Healthy skin starts here 🌸</h1>
    <p>Gentle, simple skincare made for everyday glow.</p>
    <RouterLink to="/shop" class="btn">Shop now</RouterLink>
  </section>

  <h2 class="title">Best sellers</h2>
  <div class="grid">
    <div v-for="p in featured" :key="p.id" class="product">
      <div class="emoji">{{ p.emoji }}</div>
      <span class="tag">{{ p.category }}</span>
      <h3>{{ p.name }}</h3>
      <p>{{ p.desc }}</p>
      <span class="price">${{ p.price }}</span>
      <button class="btn btn-small" @click="addToCart(p)">Add to cart</button>
    </div>
  </div>

  <div class="perks">
    <div class="card">🌿<h4>Natural</h4><p>Gentle ingredients</p></div>
    <div class="card">🐰<h4>Cruelty-free</h4><p>Never tested on animals</p></div>
    <div class="card">🚚<h4>Free shipping</h4><p>On orders over $50</p></div>
  </div>
</template>

<style scoped>
.hero {
  text-align: center;
  padding: 70px 20px;
  border-radius: 24px;
  background: linear-gradient(135deg, #fbeaea, #fff3e8);
  margin-bottom: 40px;
}

.hero h1 {
  font-size: 2.4rem;
  color: #a85a6c;
  margin-bottom: 12px;
}

.hero p {
  margin-bottom: 24px;
  font-size: 1.1rem;
}

.title {
  margin-bottom: 20px;
  color: #a85a6c;
}

.perks {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-top: 40px;
  text-align: center;
  font-size: 2rem;
}

.perks h4 {
  font-size: 1rem;
  margin-top: 8px;
}

.perks p {
  font-size: 0.9rem;
  color: #8a7d7d;
}
</style>