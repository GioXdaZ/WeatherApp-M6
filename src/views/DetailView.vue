<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { cargarClima } from '../services/weatherService.js';
import { obtenerIconoClima } from '../helpers/climaHelpers.js';

const route = useRoute();
const lugarId = parseInt(route.params.id);

const lugar = ref(null);
const cargando = ref(true);
const error = ref(null);

// Función para calcular estadísticas
const calcularEstadisticas = (pronostico) => {
  if (!pronostico || pronostico.length === 0) {
    return {
      min: '--',
      max: '--',
      promedio: '--',
      resumen: 'Datos insuficientes'
    };
  }

  const mins = pronostico.map(d => d.min);
  const maxs = pronostico.map(d => d.max);
  const min = Math.min(...mins);
  const max = Math.max(...maxs);

  const todasTemps = [...mins, ...maxs];
  const promedio = todasTemps.reduce((a, b) => a + b, 0) / todasTemps.length;

  const conteoEstados = {};
  pronostico.forEach(d => {
    conteoEstados[d.estado] = (conteoEstados[d.estado] || 0) + 1;
  });

  let resumen = '';
  const entries = Object.entries(conteoEstados);
  if (entries.length === 1) {
    resumen = `Semana completamente ${entries[0][0].toLowerCase()}.`;
  } else if (conteoEstados['Soleado'] > conteoEstados['Nublado'] && conteoEstados['Soleado'] > conteoEstados['Lluvia']) {
    resumen = 'Semana mayormente soleada.';
  } else if (conteoEstados['Lluvia'] > conteoEstados['Soleado'] && conteoEstados['Lluvia'] > conteoEstados['Nublado']) {
    resumen = 'Semana con varias lluvias.';
  } else if (conteoEstados['Nublado'] > conteoEstados['Soleado'] && conteoEstados['Nublado'] > conteoEstados['Lluvia']) {
    resumen = 'Semana mayormente nublada.';
  } else {
    resumen = 'Semana con clima variado.';
  }

  return {
    min: Math.round(min),
    max: Math.round(max),
    promedio: Math.round(promedio * 10) / 10,
    conteoEstados,
    resumen
  };
};

onMounted(async () => {
  try {
    const datos = await cargarClima();
    const encontrado = datos.find(l => l.id === lugarId);

    if (encontrado) {
      lugar.value = encontrado;
    } else {
      error.value = 'Ciudad no encontrada.';
    }
  } catch (err) {
    error.value = 'Error al cargar los datos del clima.';
    console.error(err);
  } finally {
    cargando.value = false;
  }
});
</script>

<template>
  <div class="container">
    <div v-if="cargando" class="text-center py-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Cargando...</span>
      </div>
      <p class="mt-2">Cargando detalles del lugar...</p>
    </div>

    <div v-else-if="error" class="alert alert-danger text-center">
      {{ error }}
      <br>
      <router-link to="/" class="btn btn--primary mt-3">Volver al inicio</router-link>
    </div>

    <div v-else-if="lugar" class="detail-view">
      <!-- Botón volver -->
      <router-link to="/" class="btn btn--secondary mb-4">← Volver</router-link>

      <!-- Card de detalle -->
      <div class="detail-card">
        <div class="detail-card__header">
          <h2>{{ lugar.nombre }}</h2>
          <p class="text-muted">{{ lugar.pais }}</p>
        </div>
        <div class="detail-card__body text-center py-4">
          <div class="display-1">{{ lugar.icono }}</div>
          <div class="display-4 fw-bold">
            {{ lugar.tempActual !== null ? Math.round(lugar.tempActual) + '°C' : '--' }}
          </div>
          <p class="fs-4">{{ lugar.estadoActual }}</p>
          <div class="d-flex justify-content-center gap-4 mt-3">
            <span>Mín: <strong>{{ lugar.pronosticoSemanal[0]?.min !== undefined ? Math.round(lugar.pronosticoSemanal[0].min) + '°C' : '-' }}</strong></span>
            <span>Máx: <strong>{{ lugar.pronosticoSemanal[0]?.max !== undefined ? Math.round(lugar.pronosticoSemanal[0].max) + '°C' : '-' }}</strong></span>
          </div>
        </div>
      </div>

      <!-- Pronóstico extendido -->
      <h3 class="mt-5">Pronóstico extendido</h3>
      <div class="row g-3" id="forecast-container">
        <div
          v-for="(dia, index) in lugar.pronosticoSemanal"
          :key="index"
          class="col-12 col-sm-6 col-md-4 col-lg-2"
        >
          <div class="forecast-card text-center p-3 border rounded">
            <div class="fw-bold">{{ dia.dia }}</div>
            <div class="fs-2">{{ obtenerIconoClima(dia.estado) }}</div>
            <div class="fw-bold">{{ Math.round(dia.min) }}°C / {{ Math.round(dia.max) }}°C</div>
            <div class="text-muted small">{{ dia.estado }}</div>
          </div>
        </div>
      </div>

      <!-- Estadísticas -->
      <div class="row g-3 mt-3">
        <div class="col-12">
          <h4>Estadísticas de la semana</h4>
          <ul class="list-unstyled">
            <li><strong>Mínima:</strong> {{ calcularEstadisticas(lugar.pronosticoSemanal).min }}°C</li>
            <li><strong>Máxima:</strong> {{ calcularEstadisticas(lugar.pronosticoSemanal).max }}°C</li>
            <li><strong>Promedio:</strong> {{ calcularEstadisticas(lugar.pronosticoSemanal).promedio }}°C</li>
          </ul>
          <h5>Resumen</h5>
          <p>{{ calcularEstadisticas(lugar.pronosticoSemanal).resumen }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.detail-card {
  background-color: #F5E6D3;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 4px 12px rgba(62, 39, 35, 0.15);
  max-width: 600px;
  margin: 0 auto;
}

.detail-card__header {
  text-align: center;
  margin-bottom: 16px;
}

.detail-card__header h2 {
  color: #3E2723;
}

.detail-card__header p {
  color: #5D4037;
}

.detail-card__body .display-1 {
  font-size: 64px;
}

.detail-card__body .display-4 {
  color: #3E2723;
}

.detail-card__body .fs-4 {
  color: #5D4037;
}

.detail-card__body .gap-4 span {
  color: #5D4037;
}

.detail-card__body .gap-4 span strong {
  color: #3E2723;
}

.forecast-card {
  background-color: #FFF8F0;
  border-radius: 8px;
  padding: 12px;
  box-shadow: 0 2px 8px rgba(62, 39, 35, 0.08);
  border: 1px solid #D7A86E !important;
}

.forecast-card .fw-bold {
  color: #3E2723;
}

.forecast-card .text-muted {
  color: #5D4037 !important;
}

.btn--secondary {
  background-color: transparent;
  color: #5D4037;
  padding: 6px 16px;
  border-radius: 30px;
  text-decoration: none;
  font-size: 0.9rem;
  border: 1px solid #5D4037;
  transition: background-color 0.2s, color 0.2s;
  display: inline-block;
}

.btn--secondary:hover {
  background-color: #5D4037;
  color: #FFF8F0;
}

h3, h4, h5 {
  color: #3E2723;
}

.list-unstyled li {
  color: #5D4037;
}

.list-unstyled li strong {
  color: #3E2723;
}
</style>