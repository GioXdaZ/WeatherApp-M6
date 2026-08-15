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
  background-color: #FFF8F0;
  margin: 0;
  padding: 0;
}

#app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.header {
  background-color: #3E2723;
  color: #FFF8F0;
  padding: 16px 24px;
}

.header__logo {
  font-size: 24px;
  margin: 0;
  color: #D7A86E;
}

.header__nav .nav-link {
  color: #FFF8F0;
  text-decoration: none;
  margin-left: 16px;
}

.header__nav .nav-link:hover {
  color: #D7A86E;
  text-decoration: underline;
}

.main {
  flex: 1;
  padding: 24px 16px;
}

.footer {
  background-color: #3E2723;
  color: #000000;
  text-align: center;
  padding: 16px;
  margin-top: auto;
}

.footer__text {
  margin: 0;
  font-size: 14px;
  color: #000000;
}

.footer__text strong {
  color: #D7A86E;
}
</style>