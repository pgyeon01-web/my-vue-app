<script setup lang="ts">
const skills = ['Vue 3', 'Vue Router', 'HTML & CSS', 'Git & GitHub']
</script>

<template>
  <div class="card">
    <h1>About</h1>
    <p>I'm learning web development. This project shows what I have learned so far.</p>
    <h3>What I used</h3>
    <ul class="skills">
      <li v-for="skill in skills" :key="skill">{{ skill }}</li>
    </ul>
  </div>
</template>

<style scoped>
.skills {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  list-style: none;
  margin-top: 12px;
}

.skills li {
  background: #e8f7f0;
  color: #2a8f66;
  padding: 8px 16px;
  border-radius: 20px;
  font-weight: 600;
}
</style>