import { obtenerEstadoClima, obtenerIconoClima, obtenerNombreDia } from '../helpers/climaHelpers.js';
import { lugares } from '../data/lugares.js';

/**
 * Carga los datos del clima para todos los lugares desde Open-Meteo
 * @returns {Promise<Array>} Lista de lugares con clima y pronóstico
 */
export async function cargarClima() {
    try {
        // Recorremos cada lugar y hacemos la petición a la API
        const lugaresConClima = await Promise.all(
            lugares.map(async (lugar) => {
                const url = `https://api.open-meteo.com/v1/forecast?latitude=${lugar.lat}&longitude=${lugar.lon}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto&forecast_days=7`;

                const respuesta = await fetch(url);
                const datos = await respuesta.json();

                // Procesamos el clima actual
                const tempActual = datos.current_weather.temperature;
                const estadoActual = obtenerEstadoClima(datos.current_weather.weathercode);
                const icono = obtenerIconoClima(datos.current_weather.weathercode);

                // Procesamos el pronóstico semanal
                const pronosticoSemanal = datos.daily.time.map((fecha, i) => ({
                    dia: obtenerNombreDia(fecha),
                    min: datos.daily.temperature_2m_min[i],
                    max: datos.daily.temperature_2m_max[i],
                    estado: obtenerEstadoClima(datos.daily.weathercode[i])
                }));

                // Devolvemos el lugar enriquecido con los datos del clima
                return {
                    ...lugar,
                    tempActual,
                    estadoActual,
                    icono,
                    pronosticoSemanal
                };
            })
        );

        return lugaresConClima;
    } catch (error) {
        console.error('Error al cargar el clima:', error);
        // En caso de error, devolvemos los lugares sin datos de clima (o con datos de respaldo)
        return lugares.map(lugar => ({
            ...lugar,
            tempActual: null,
            estadoActual: 'No disponible',
            icono: '❓',
            pronosticoSemanal: []
        }));
    }
}