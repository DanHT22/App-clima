/**
 * Weather App - Lógica de interfaz de usuario
 * Gestiona la UI, caché local y múltiples ciudades
 */

// Constantes
const CACHE_DURATION_MS = 30 * 60 * 1000; // 30 minutos
const CACHE_KEY = 'weatherAppCache';

// Variables globales
let weatherCache = {};

/**
 * Inicializa la aplicación
 */
function initializeApp() {
  loadCache();
  setupEventListeners();
  renderWeatherGrid();
}

/**
 * Configura los listeners de eventos
 */
function setupEventListeners() {
  const input = document.getElementById('cityInput');
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      addWeather();
    }
  });
}

/**
 * Carga el caché desde localStorage
 */
function loadCache() {
  const cached = localStorage.getItem(CACHE_KEY);
  if (cached) {
    try {
      const parsed = JSON.parse(cached);
      // Validar que los datos no hayan expirado
      const now = Date.now();
      weatherCache = {};
      Object.entries(parsed).forEach(([city, data]) => {
        if (now - data.timestamp < CACHE_DURATION_MS) {
          weatherCache[city] = data;
        }
      });
    } catch (error) {
      console.error('Error al cargar caché:', error);
      weatherCache = {};
    }
  }
  updateCacheInfo();
}

/**
 * Guarda el caché en localStorage
 */
function saveCache() {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(weatherCache));
    updateCacheInfo();
  } catch (error) {
    console.error('Error al guardar caché:', error);
    if (error.name === 'QuotaExceededError') {
      showError('El almacenamiento local está lleno. Se ha limpiado el caché.');
      weatherCache = {};
      localStorage.removeItem(CACHE_KEY);
    }
  }
}

/**
 * Actualiza la información del caché en la UI
 */
function updateCacheInfo() {
  const count = Object.keys(weatherCache).length;
  document.getElementById('cacheCount').textContent = count;
  
  const lastUpdate = Object.values(weatherCache).length > 0
    ? new Date(Math.max(...Object.values(weatherCache).map(d => d.timestamp)))
        .toLocaleTimeString('es-ES')
    : 'Nunca';
  document.getElementById('lastUpdate').textContent = lastUpdate;
}

/**
 * Agrega clima de una ciudad (con entrada del usuario)
 */
async function addWeather() {
  const input = document.getElementById('cityInput');
  const city = input.value.trim();

  if (!city) {
    showError('Por favor, ingresa el nombre de una ciudad');
    return;
  }

  input.value = '';
  await addWeatherQuick(city);
}

/**
 * Agrega clima de una ciudad
 * @param {string} city - Nombre de la ciudad
 */
async function addWeatherQuick(city) {
  const normalizedCity = city.trim().toLowerCase();

  // Verificar si ya existe en caché
  if (weatherCache[normalizedCity]) {
    showSuccess(`${city} ya está en la lista (caché)`);
    renderWeatherGrid();
    return;
  }

  showLoading(true);
  hideMessages();

  try {
    const weatherData = await getWeather(city);
    const cacheKey = weatherData.city.toLowerCase();
    
    // Guardar en caché
    weatherCache[cacheKey] = {
      ...weatherData,
      timestamp: Date.now()
    };

    saveCache();
    renderWeatherGrid();
    showSuccess(`✓ Clima de ${weatherData.city} agregado correctamente`);
  } catch (error) {
    showError(`Error: ${error.message}`);
  } finally {
    showLoading(false);
  }
}

/**
 * Elimina una ciudad del caché
 * @param {string} city - Nombre de la ciudad
 */
function removeCity(city) {
  const cacheKey = city.toLowerCase();
  delete weatherCache[cacheKey];
  saveCache();
  renderWeatherGrid();
  showSuccess(`${city} ha sido eliminada`);
}

/**
 * Limpia todo el caché
 */
function clearCache() {
  if (confirm('¿Estás seguro de que deseas limpiar todo el caché?')) {
    weatherCache = {};
    localStorage.removeItem(CACHE_KEY);
    renderWeatherGrid();
    showSuccess('Caché limpiado correctamente');
  }
}

/**
 * Renderiza la cuadrícula de clima
 */
function renderWeatherGrid() {
  const grid = document.getElementById('weatherGrid');
  const cities = Object.values(weatherCache);

  if (cities.length === 0) {
    grid.innerHTML = '<div class="empty-state">No hay ciudades agregadas. Busca una ciudad para comenzar.</div>';
    return;
  }

  grid.innerHTML = cities
    .sort((a, b) => b.timestamp - a.timestamp)
    .map(weatherData => createWeatherCard(weatherData))
    .join('');
}

/**
 * Crea una tarjeta de clima HTML
 * @param {Object} weatherData - Datos del clima
 * @returns {string} HTML de la tarjeta
 */
function createWeatherCard(weatherData) {
  const { city, temperature, description, humidity, windSpeed, timestamp } = weatherData;
  
  if (!temperature) {
    return `
      <div class="weather-card error">
        <h2>${city}</h2>
        <div class="weather-info">
          <div class="info-item">
            <span class="label">Error:</span>
            <span class="value">${description}</span>
          </div>
          <button class="delete-btn" onclick="removeCity('${city}')">Eliminar</button>
        </div>
      </div>
    `;
  }

  const updateTime = new Date(timestamp).toLocaleTimeString('es-ES');

  return `
    <div class="weather-card">
      <h2>
        ${city}
        <button class="delete-btn" onclick="removeCity('${city}')">✕</button>
      </h2>
      <div class="weather-info">
        <div class="temperature">${temperature}°C</div>
        <div class="info-item">
          <span class="label">Estado:</span>
          <span class="value">${description}</span>
        </div>
        <div class="info-item">
          <span class="label">Humedad:</span>
          <span class="value">${humidity}%</span>
        </div>
        <div class="info-item">
          <span class="label">Viento:</span>
          <span class="value">${windSpeed} km/h</span>
        </div>
        <div class="info-item">
          <span class="label">Actualizado:</span>
          <span class="value">${updateTime}</span>
        </div>
      </div>
    </div>
  `;
}

/**
 * Muestra mensaje de error
 * @param {string} message - Mensaje de error
 */
function showError(message) {
  const errorDiv = document.getElementById('errorMessage');
  errorDiv.textContent = message;
  errorDiv.classList.add('show');
  setTimeout(() => {
    errorDiv.classList.remove('show');
  }, 5000);
}

/**
 * Muestra mensaje de éxito
 * @param {string} message - Mensaje de éxito
 */
function showSuccess(message) {
  const successDiv = document.getElementById('successMessage');
  successDiv.textContent = message;
  successDiv.classList.add('show');
  setTimeout(() => {
    successDiv.classList.remove('show');
  }, 3000);
}

/**
 * Muestra/oculta indicador de carga
 * @param {boolean} show - Mostrar indicador
 */
function showLoading(show) {
  document.getElementById('loadingIndicator').style.display = show ? 'flex' : 'none';
}

/**
 * Oculta todos los mensajes
 */
function hideMessages() {
  document.getElementById('errorMessage').classList.remove('show');
  document.getElementById('successMessage').classList.remove('show');
}

// Actualizar caché cada 30 minutos automáticamente
setInterval(() => {
  loadCache();
  renderWeatherGrid();
}, 30 * 60 * 1000);

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', initializeApp);
