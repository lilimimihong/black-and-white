<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header>
    <div class="wrapper">
      <nav>
        <RouterLink to="/">开始游戏</RouterLink>
        <RouterLink to="/about">游戏规则</RouterLink>
      </nav>
    </div>
  </header>

  <RouterView />
</template>

<style scoped>
header {
  width: 100%;
  padding: 1rem 0;
  background-color: #1a1a1a;
  box-shadow: 0 2px 8px rgba(0,0,0,0.2);
}

nav {
  width: 100%;
  font-size: 16px;
  text-align: center;
}

nav a {
  display: inline-block;
  padding: 0 1rem;
  color: #ccc;
  text-decoration: none;
}

nav a.router-link-exact-active {
  color: #42b883;
  font-weight: bold;
}
</style>