<script setup>
import { ref, computed, onMounted } from 'vue';
import { cargarClima } from '../services/weatherService.js';

const lugares = ref([]);
const cargando = ref(true);
const error = ref(null);
const busqueda = ref('');

onMounted(async () => {
  try {
    const datos = await cargarClima();
    lugares.value = datos;
  } catch (err) {
    error.value = 'No se pudieron cargar los datos del clima.';
    console.error(err);
  } finally {
    cargando.value = false;
  }
});

const lugaresFiltrados = computed(() => {
  const texto = busqueda.value.toLowerCase().trim();
  if (!texto) return lugares.value;
  return lugares.value.filter(lugar =>
    lugar.nombre.toLowerCase().includes(texto)
  );
});
</script>

<template>
  <div class="container">
    <h1 class="main__title">Clima en capitales del mundo</h1>
    <p class="main__subtitle">Información actualizada de {{ lugaresFiltrados.length }} ciudades</p>

    <!-- Barra de búsqueda -->
    <div class="search-box mb-4">
      <input
        type="text"
        class="form-control"
        placeholder="Buscar ciudad..."
        v-model="busqueda"
      />
    </div>

    <div v-if="cargando" class="text-center py-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Cargando...</span>
      </div>
      <p class="mt-2">Cargando datos del clima...</p>
    </div>

    <div v-else-if="error" class="alert alert-danger text-center">
      {{ error }}
    </div>

    <div v-else-if="lugaresFiltrados.length === 0" class="text-center py-5">
      <p>No se encontraron ciudades con ese nombre.</p>
    </div>

    <div v-else class="row g-4">
      <div
        v-for="lugar in lugaresFiltrados"
        :key="lugar.id"
        class="col-12 col-sm-6 col-md-4 col-lg-3"
      >
        <div class="place-card">
          <h3 class="place-card__name">{{ lugar.nombre }}</h3>
          <p class="place-card__country">{{ lugar.pais }}</p>
          <div class="place-card__icon">{{ lugar.icono }}</div>
          <div class="place-card__temp">
            {{ lugar.tempActual !== null ? Math.round(lugar.tempActual) + '°C' : '--' }}
          </div>
          <p class="place-card__condition">{{ lugar.estadoActual }}</p>
          <div class="place-card__details">
            <span class="place-card__min">
              Mín: <span>{{ lugar.pronosticoSemanal[0]?.min !== undefined ? Math.round(lugar.pronosticoSemanal[0].min) + '°C' : '-' }}</span>
            </span>
            <span class="place-card__max">
              Máx: <span>{{ lugar.pronosticoSemanal[0]?.max !== undefined ? Math.round(lugar.pronosticoSemanal[0].max) + '°C' : '-' }}</span>
            </span>
          </div>
          <router-link :to="`/lugar/${lugar.id}`" class="btn btn--primary mt-3">
            Ver detalle
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.main__title {
  text-align: center;
  margin-bottom: 8px;
  color: #3E2723;
}
.main__subtitle {
  text-align: center;
  color: #5D4037;
  margin-bottom: 24px;
}
.search-box {
  max-width: 400px;
  margin: 0 auto 20px auto;
}
.search-box input {
  padding: 10px 16px;
  border-radius: 30px;
  border: 1px solid #D7A86E;
  width: 100%;
  background-color: #FFF8F0;
}
.place-card {
  background-color: #F5E6D3;
  border-radius: 12px;
  padding: 16px;
  text-align: center;
  box-shadow: 0 4px 12px rgba(62, 39, 35, 0.15);
  transition: transform 0.2s, box-shadow 0.2s;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.place-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(62, 39, 35, 0.25);
}

.place-card__name {
  font-size: 1.2rem;
  font-weight: 700;
  margin-bottom: 2px;
  color: #3E2723;
}

.place-card__country {
  font-size: 0.9rem;
  color: #5D4037;
  margin-bottom: 8px;
}

.place-card__icon {
  font-size: 40px;
  margin-bottom: 4px;
}

.place-card__temp {
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 2px;
  color: #3E2723;
}

.place-card__condition {
  font-size: 0.9rem;
  color: #5D4037;
  margin-bottom: 8px;
}

.place-card__details {
  font-size: 0.85rem;
  color: #5D4037;
  display: flex;
  gap: 16px;
  margin-bottom: 12px;
}

.place-card__details span {
  display: flex;
  gap: 4px;
}

.place-card__details span span {
  font-weight: 600;
  color: #3E2723;
}

.btn--primary {
  background-color: #D7A86E;
  color: white;
  padding: 6px 16px;
  border-radius: 30px;
  text-decoration: none;
  font-size: 0.9rem;
  transition: background-color 0.2s;
  display: inline-block;
}

.btn--primary:hover {
  background-color: #c49a5e;
}
</style>