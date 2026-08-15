
// * Convierte el código de clima de Open-Meteo a texto descriptivo

export function obtenerEstadoClima(code) {
    const estados = {
        0: "Despejado",
        1: "Despejado",
        2: "Parcialmente nublado",
        3: "Nublado",
        45: "Niebla",
        48: "Niebla",
        51: "Llovizna",
        53: "Llovizna",
        55: "Llovizna",
        61: "Lluvia",
        63: "Lluvia",
        65: "Lluvia",
        71: "Nieve",
        73: "Nieve",
        75: "Nieve",
        80: "Lluvia",
        81: "Lluvia",
        82: "Lluvia",
        95: "Tormenta",
        96: "Tormenta",
        99: "Tormenta"
    };
    return estados[code] || "Desconocido";
}

// * Convierte el código de clima de Open-Meteo a un emoji
export function obtenerIconoClima(code) {
    const iconos = {
        0: "☀️",
        1: "☀️",
        2: "⛅",
        3: "☁️",
        45: "🌫️",
        48: "🌫️",
        51: "🌦️",
        53: "🌦️",
        55: "🌦️",
        61: "🌧️",
        63: "🌧️",
        65: "🌧️",
        71: "❄️",
        73: "❄️",
        75: "❄️",
        80: "🌧️",
        81: "🌧️",
        82: "🌧️",
        95: "⛈️",
        96: "⛈️",
        99: "⛈️"
    };
    return iconos[code] || "🌤️";
}

// * Obtiene el nombre del día de la semana a partir de una fecha
export function obtenerNombreDia(fecha) {
    const dias = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
    const fechaObj = new Date(fecha);
    return dias[fechaObj.getDay()];
}