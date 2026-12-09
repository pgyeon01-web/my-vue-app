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
    <h1>Contact</h1>
    <p>Send me a message!</p>

    <p v-if="sent" class="success">✅ Thank you! Your message was sent.</p>

    <div class="form">
      <input v-model="name" type="text" placeholder="Your name" />
      <input v-model="email" type="email" placeholder="Your email" />
      <textarea v-model="message" rows="4" placeholder="Your message"></textarea>
      <button class="btn" @click="send">Send</button>
    </div>
  </div>
</template>

<style scoped>
.form {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 16px;
}

input,
textarea {
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
  font-family: inherit;
}

input:focus,
textarea:focus {
  outline: none;
  border-color: #42b883;
}

.success {
  color: #2a8f66;
  font-weight: 600;
}
</style>