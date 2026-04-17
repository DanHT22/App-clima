/**
 * Weather Service Module
 * Fetches weather data from Open-Meteo API
 */

/**
 * Obtiene datos meteorológicos de una ciudad
 * 
 * Esta función recibe el nombre de una ciudad, obtiene sus coordenadas geográficas
 * utilizando la API de Geocoding de Open-Meteo, y luego obtiene los datos
 * meteorológicos actuales de esa ubicación.
 * 
 * @async
 * @function getWeather
 * @param {string} cityName - Nombre de la ciudad (ej: "Madrid", "Barcelona")
 * @returns {Promise<Object>} Objeto JSON con la siguiente estructura:
 *   - {string} city - Nombre de la ciudad
 *   - {number} latitude - Latitud de la ciudad
 *   - {number} longitude - Longitud de la ciudad
 *   - {number} temperature - Temperatura actual en grados Celsius
 *   - {string} description - Descripción del estado del clima
 *   - {number} humidity - Humedad relativa en porcentaje
 *   - {number} windSpeed - Velocidad del viento en km/h
 *   - {number} timestamp - Marca de tiempo de la consulta
 * 
 * @throws {Error} Si la ciudad no se encuentra o hay problemas de red
 * 
 * @example
 * // Uso básico
 * try {
 *   const weather = await getWeather("Madrid");
 *   console.log(`Temperatura en ${weather.city}: ${weather.temperature}°C`);
 *   console.log(`Clima: ${weather.description}`);
 * } catch (error) {
 *   console.error("Error al obtener el clima:", error.message);
 * }
 * 
 * @example
 * // Con múltiples ciudades
 * const cities = ["Madrid", "Barcelona", "Valencia"];
 * const weatherData = await Promise.all(
 *   cities.map(city => getWeather(city))
 * );
 */
async function getWeather(cityName) {
  // Validar entrada
  if (!cityName || typeof cityName !== 'string' || cityName.trim() === '') {
    throw new Error('El nombre de la ciudad no puede estar vacío');
  }

  const normalizedCity = cityName.trim();

  try {
    // Paso 1: Obtener coordenadas geográficas desde Geocoding API
    const geoResponse = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
        normalizedCity
      )}&count=1&language=es&format=json`,
      {
        headers: {
          'User-Agent': 'WeatherApp/1.0'
        },
        timeout: 5000
      }
    );

    if (!geoResponse.ok) {
      throw new Error(`Error de red: ${geoResponse.status} ${geoResponse.statusText}`);
    }

    const geoData = await geoResponse.json();

    // Validar que la API retornó resultados
    if (!geoData.results || geoData.results.length === 0) {
      throw new Error(
        `Ciudad no encontrada: "${normalizedCity}". Intenta con un nombre de ciudad válido.`
      );
    }

    const location = geoData.results[0];
    const { latitude, longitude, name, country } = location;

    // Paso 2: Obtener datos meteorológicos actuales
    const weatherResponse = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&temperature_unit=celsius&timezone=auto`,
      {
        headers: {
          'User-Agent': 'WeatherApp/1.0'
        },
        timeout: 5000
      }
    );

    if (!weatherResponse.ok) {
      throw new Error(
        `Error al obtener datos meteorológicos: ${weatherResponse.status} ${weatherResponse.statusText}`
      );
    }

    const weatherData = await weatherResponse.json();

    if (!weatherData.current) {
      throw new Error('No se pudieron obtener los datos meteorológicos actuales');
    }

    const current = weatherData.current;

    // Paso 3: Interpretar código meteorológico a descripción
    const description = getWeatherDescription(current.weather_code, current.is_day);

    // Paso 4: Construir objeto de respuesta
    return {
      city: `${name}, ${country}`,
      latitude,
      longitude,
      temperature: current.temperature_2m,
      description,
      humidity: current.relative_humidity_2m,
      windSpeed: current.wind_speed_10m,
      timestamp: new Date().toISOString(),
      weatherCode: current.weather_code
    };
  } catch (error) {
    // Mejorar mensajes de error
    if (error instanceof TypeError) {
      throw new Error(
        `Problema de conectividad: ${error.message}. Verifica tu conexión a internet.`
      );
    }
    throw error;
  }
}

/**
 * Interpreta el código meteorológico WMO a descripción legible
 * @param {number} code - Código meteorológico WMO
 * @param {boolean} isDay - Si es de día o noche
 * @returns {string} Descripción del clima
 */
function getWeatherDescription(code, isDay = true) {
  const descriptions = {
    0: 'Cielo despejado',
    1: 'Principalmente despejado',
    2: 'Parcialmente nublado',
    3: 'Nublado',
    45: 'Niebla',
    48: 'Niebla depositada',
    51: 'Llovizna ligera',
    53: 'Llovizna moderada',
    55: 'Llovizna intensa',
    61: 'Lluvia ligera',
    63: 'Lluvia moderada',
    65: 'Lluvia intensa',
    71: 'Nieve ligera',
    73: 'Nieve moderada',
    75: 'Nieve intensa',
    77: 'Nieve granulada',
    80: 'Chubascos ligeros',
    81: 'Chubascos moderados',
    82: 'Chubascos intensos',
    85: 'Chubascos de nieve ligeros',
    86: 'Chubascos de nieve intensos',
    95: 'Tormenta',
    96: 'Tormenta con granizo ligero',
    99: 'Tormenta con granizo intenso'
  };

  return descriptions[code] || 'Clima desconocido';
}

/**
 * Obtiene datos meteorológicos de múltiples ciudades
 * @async
 * @param {string[]} cities - Array de nombres de ciudades
 * @returns {Promise<Object[]>} Array de objetos con datos meteorológicos
 * @throws {Error} Si alguna ciudad falla, retorna los datos obtenidos exitosamente
 */
async function getWeatherMultipleCities(cities) {
  if (!Array.isArray(cities) || cities.length === 0) {
    throw new Error('Debe proporcionar un array de ciudades no vacío');
  }

  const results = await Promise.allSettled(cities.map(city => getWeather(city)));

  return results.map((result, index) => {
    if (result.status === 'fulfilled') {
      return result.value;
    } else {
      return {
        city: cities[index],
        error: result.reason.message,
        temperature: null,
        description: 'Error'
      };
    }
  });
}

// Exportar para Node.js/CommonJS
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { getWeather, getWeatherMultipleCities, getWeatherDescription };
}
