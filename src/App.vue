<script setup>
import { RouterLink, RouterView } from 'vue-router';
</script>

<template>
  <div id="app">
    <header class="header">
      <div class="container-fluid d-flex justify-content-between align-items-center">
        <h1 class="header__logo">🌤️ WeatherApp</h1>
        <nav class="header__nav">
          <router-link to="/" class="nav-link">Inicio</router-link>
        </nav>
      </div>
    </header>

    <main class="main">
      <router-view />
    </main>

    <footer class="footer mt-auto">
      <div class="container">
        <p class="footer__text">
          &copy; 2026 WeatherApp - Creado con ❤️ por <strong>GioXdaZ</strong>
        </p>
      </div>
    </footer>
  </div>
</template>

<style>
/* Estilos globales */
body {
  font-family: 'Segoe UI', Arial, sans-serif;
  background-color: #f4f4f4;
  margin: 0;
  padding: 0;
}

#app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.header {
  background-color: #2c3e50;
  color: white;
  padding: 16px 24px;
}

.header__logo {
  font-size: 24px;
  margin: 0;
}

.header__nav .nav-link {
  color: white;
  text-decoration: none;
  margin-left: 16px;
}

.header__nav .nav-link:hover {
  text-decoration: underline;
}

.main {
  flex: 1;
  padding: 24px 16px;
}

.footer {
  background-color: #2c3e50;
  color: #ccc;
  text-align: center;
  padding: 16px;
  margin-top: auto;
}

.footer__text {
  margin: 0;
  font-size: 14px;
}

.footer__text strong {
  color: white;
}
</style>