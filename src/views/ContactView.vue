<script setup lang="ts">
import { ref } from 'vue'

const name = ref('')
const email = ref('')
const message = ref('')
const sent = ref(false)

function send() {
  sent.value = true
  name.value = ''
  email.value = ''
  message.value = ''
}
</script>

<template>
  <div class="card">
    <h1>Contact us 💌</h1>
    <p>Questions about your skin type or an order? We're happy to help.</p>

    <p v-if="sent" class="success">✅ Thank you! We will reply soon.</p>

    <div class="form">
      <input v-model="name" type="text" placeholder="Your name" />
      <input v-model="email" type="email" placeholder="Your email" />
      <textarea v-model="message" rows="4" placeholder="How can we help?"></textarea>
      <button class="btn" @click="send">Send message</button>
    </div>

    <p class="info">📍 Phnom Penh &nbsp; | &nbsp; ✉️ hello@glowskin.com &nbsp; | &nbsp; 🕘 Mon–Sat 9:00–18:00</p>
  </div>
</template>

<style scoped>
h1 {
  color: #a85a6c;
  margin-bottom: 8px;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 20px 0;
}

input,
textarea {
  padding: 12px;
  border: 1px solid #ecd6d6;
  border-radius: 12px;
  font-size: 1rem;
  font-family: inherit;
}

input:focus,
textarea:focus {
  outline: none;
  border-color: #c9788a;
}

.success {
  color: #2a8f66;
  font-weight: 600;
  margin-top: 12px;
}

.info {
  color: #8a7d7d;
  font-size: 0.9rem;
}
</style>