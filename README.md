# 🌤️ WeatherApp - SPA con Vue.js

Aplicación de clima como Single Page Application (SPA) construida con Vue 3, Vue Router y Open-Meteo API. Muestra el clima actual y pronóstico de 8 capitales del mundo, con búsqueda en tiempo real y estadísticas semanales.

## 🎨 Paleta de colores

Para hacer la interfaz más amigable y cálida, se aplicó una paleta de colores café crema:

| Color | Uso |
|-------|-----|
| #3E2723 | Textos principales y encabezados |
| #5D4037 | Textos secundarios y bordes |
| #D7A86E | Botones, acentos y detalles |
| #F5E6D3 | Fondo de tarjetas y secciones |
| #FFF8F0 | Fondo general de la aplicación |

## 🧭 Vistas principales

| Ruta | Vista | Descripción |
|------|-------|-------------|
| / | Home | Listado de todas las ciudades con clima actual. Incluye barra de búsqueda para filtrar por nombre. |
| /lugar/:id | Detalle | Información ampliada de una ciudad: clima actual, pronóstico extendido y estadísticas semanales. |

## 🛠️ Tecnologías utilizadas

- Vue 3 (Composition API, script setup)
- Vue Router 4 (rutas dinámicas y props: true)
- Bootstrap 5 (grid responsivo y componentes)
- Open-Meteo API (datos de clima en tiempo real)

## 🚀 Cómo ejecutar el proyecto

1. Clonar el repositorio:
   git clone https://github.com/GioXdaZ/WeatherApp-M6
   cd weather-app-vue

2. Instalar dependencias:
   npm install

3. Ejecutar en modo desarrollo:
   npm run dev

4. Abrir el navegador en http://localhost:5173

## 📦 Estructura del proyecto
```plaintext
src/
├── data/
│   └── lugares.js          # Lista de ciudades con coordenadas
├── helpers/
│   └── climaHelpers.js     # Conversión de códigos Open-Meteo a texto/icono
├── services/
│   └── weatherService.js   # Llamada a la API y procesamiento de datos
├── views/
│   ├── HomeView.vue        # Listado con búsqueda
│   └── DetailView.vue      # Detalle con pronóstico y estadísticas
├── router/
│   └── index.js            # Configuración de rutas (props: true, alias)
├── App.vue                 # Layout principal (header, footer, router-view)
└── main.js                 # Punto de entrada
```
## 📝 Commits realizados

| Commit | Descripción |
|--------|-------------|
| feat: estructura inicial de Vue SPA con Home y Detail | Configuración inicial del proyecto, rutas y componentes base |
| style: aplicar paleta de colores café crema en toda la interfaz | Cambio de colores en Home, Detail, header y footer para una experiencia más cálida |
| docs: agregar README con descripción y rutas | Este archivo |

## 🔗 Repositorio

[[URL del repositorio en GitHub](https://github.com/GioXdaZ/WeatherApp-M6)]

---

Desarrollado por GioXdaZ ❤️