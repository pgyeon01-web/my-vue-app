<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import { count } from './cart'
</script>

<template>
  <header class="navbar">
    <RouterLink to="/" class="logo">🌿 Glow Skin</RouterLink>
    <nav>
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/shop">Shop</RouterLink>
      <RouterLink to="/contact">Contact</RouterLink>
      <RouterLink to="/shop" class="cart-pill">🛒 {{ count }}</RouterLink>
    </nav>
  </header>

  <main class="container">
    <RouterView />
  </main>

  <footer class="footer">© 2026 Glow Skin · Be kind to your skin 🌸</footer>
</template>

<style>
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Segoe UI', Arial, sans-serif;
  background: #fdf8f5;
  color: #4a3f3f;
  min-height: 100vh;
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 40px;
  background: white;
  box-shadow: 0 2px 12px rgba(201, 120, 138, 0.15);
  position: sticky;
  top: 0;
  z-index: 10;
}

.navbar .logo {
  font-size: 1.4rem;
  font-weight: 700;
  color: #c9788a;
  text-decoration: none;
}

.navbar nav {
  display: flex;
  gap: 6px;
  align-items: center;
}

.navbar nav a {
  color: #4a3f3f;
  text-decoration: none;
  padding: 8px 16px;
  border-radius: 20px;
  transition: background 0.2s;
}

.navbar nav a:hover {
  background: #fbeaea;
}

.navbar nav a.router-link-exact-active {
  background: #c9788a;
  color: white;
}

.cart-pill {
  background: #fbeaea;
  font-weight: 600;
}

.container {
  max-width: 1000px;
  margin: 40px auto;
  padding: 0 20px;
}

.card {
  background: white;
  padding: 32px;
  border-radius: 20px;
  box-shadow: 0 6px 20px rgba(201, 120, 138, 0.12);
}

.btn {
  display: inline-block;
  background: #c9788a;
  color: white;
  border: none;
  padding: 12px 26px;
  border-radius: 24px;
  font-size: 1rem;
  cursor: pointer;
  text-decoration: none;
  transition: background 0.2s, transform 0.1s;
}

.btn:hover {
  background: #b5657a;
}

.btn:active {
  transform: scale(0.97);
}

.btn-small {
  padding: 8px 18px;
  font-size: 0.9rem;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 20px;
}

.product {
  background: white;
  border-radius: 20px;
  padding: 24px;
  text-align: center;
  box-shadow: 0 6px 20px rgba(201, 120, 138, 0.12);
  transition: transform 0.2s;
}

.product:hover {
  transform: translateY(-4px);
}

.product .emoji {
  font-size: 3.5rem;
  background: #fbeaea;
  width: 100px;
  height: 100px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 16px;
}

.product .tag {
  font-size: 0.75rem;
  color: #c9788a;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.product h3 {
  margin: 6px 0;
  font-size: 1.05rem;
}

.product p {
  font-size: 0.9rem;
  color: #8a7d7d;
  margin-bottom: 12px;
}

.product .price {
  display: block;
  font-size: 1.2rem;
  font-weight: 700;
  margin-bottom: 12px;
}

.footer {
  text-align: center;
  padding: 30px;
  color: #a09494;
}

@media (max-width: 600px) {
  .navbar {
    flex-direction: column;
    gap: 10px;
    padding: 14px;
  }
}
</style>