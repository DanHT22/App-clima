# 🌤️ Aplicación del Clima - Daniela Heredia - CH29

Una aplicación web moderna que obtiene datos meteorológicos en tiempo real usando la **API Fetch de JavaScript** y **Open-Meteo** (API meteorológica gratuita y de código abierto).

## 📋 Descripción

La aplicación permite a los usuarios buscar información meteorológica de cualquier ciudad del mundo de forma rápida y sencilla. Incluye características avanzadas como:

- **Caché local** para optimizar llamadas a API
- **Soporte para múltiples ciudades** simultáneamente
- **Interfaz responsiva** y moderna
- **Manejo robusto de errores**
- **Pruebas automatizadas**

## ✨ Características

### Funcionalidades Principales
- ✅ Búsqueda de ciudades por nombre
- ✅ Obtención de coordenadas geográficas (Geocoding)
- ✅ Datos meteorológicos en tiempo real
- ✅ Soporte para múltiples ciudades
- ✅ Sistema de caché local (30 minutos)

### Funcionalidades Avanzadas
- 🚀 **Caché Local**: Los datos se almacenan en `localStorage` para reducir llamadas a API
- 🗺️ **Múltiples Ciudades**: Visualiza el clima de varias ciudades simultáneamente
- 🎨 **Interfaz Mejorada**: Diseño gradiente, animaciones suaves y responsivo
- 📱 **Responsive Design**: Funciona en desktop, tablet y móvil
- 🔄 **Actualización Automática**: Caché se refresca cada 30 minutos
- 🌙 **Interpretación de Códigos WMO**: Traduce códigos meteorológicos a descripciones claras
- ⚡ **Gestión de Errores Robusta**: Mensajes claros para cada tipo de error

## 🌐 APIs Utilizadas

### Open-Meteo Geocoding API
```
https://geocoding-api.open-meteo.com/v1/search
```
- Convierte nombres de ciudades en coordenadas (latitud/longitud)
- Completamente gratuita sin autenticación requerida
- Documentación: https://open-meteo.com/en/docs/geocoding-api

### Open-Meteo Weather API
```
https://api.open-meteo.com/v1/forecast
```
- Proporciona datos meteorológicos actuales y pronósticos
- Código abierto y sin licencia
- Documentación: https://open-meteo.com/en/docs

## 📦 Requisitos

### Para ejecutar la aplicación:
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Conexión a internet

### Para desarrollo y pruebas:
- Node.js 14+ (opcional, para ejecutar pruebas)
- npm o yarn (opcional)

## 🚀 Instalación y Uso

### ⭐ Forma más fácil: Abrir directamente en navegador

```bash
# 1. Navega a la carpeta del proyecto
cd app-clima

# 2. Abre src/index.html en tu navegador
# Opción A: Doble clic en src/index.html
# Opción B: Arrastra src/index.html al navegador
```

### 🖥️ Con servidor local (recomendado)

```bash
# Opción A: Con Python 3
cd src
python -m http.server 8000

# Opción B: Con Node.js (http-server)
npx http-server src

# Opción C: Con Live Server en VS Code
# Instala la extensión "Live Server" y haz clic derecho en src/index.html
```

Luego abre en tu navegador: `http://localhost:8000`

## 💻 Estructura de Archivos

```
app-clima/
├── src/
│   ├── index.html              # Interfaz HTML principal
│   └── js/
│       ├── weather.js          # Módulo principal con función getWeather
│       └── app.js              # Lógica de la aplicación (UI y caché)
├── tests/
│   └── weather.test.js         # Suite de pruebas unitarias (6 tests)
├── README.md                   # Este archivo
└── RESUMEN_PROYECTO.txt        # Resumen del proyecto para evaluación
```

## 🔧 API Principales

### getWeather(cityName)

Obtiene datos meteorológicos de una ciudad.

**Ubicación**: `src/js/weather.js`

```javascript
/**
 * @async
 * @param {string} cityName - Nombre de la ciudad
 * @returns {Promise<Object>} Objeto con datos del clima
 * @throws {Error} Si la ciudad no existe o hay problemas de conexión
 */

// Ejemplo de uso:
const weather = await getWeather("Ciudad de México");
console.log(`Temperatura: ${weather.temperature}°C`);
console.log(`Clima: ${weather.description}`);

// Output:
// {
//   city: "Ciudad de México, México",
//   latitude: 19.4326,
//   longitude: -99.1332,
//   temperature: 24,
//   description: "Parcialmente nublado",
//   humidity: 60,
//   windSpeed: 10.5,
//   timestamp: "2026-04-16T15:30:45.123Z",
//   weatherCode: 2
// }
```

### getWeatherMultipleCities(cities)

Obtiene datos de múltiples ciudades en paralelo.

```javascript
/**
 * @async
 * @param {string[]} cities - Array de nombres de ciudades
 * @returns {Promise<Object[]>} Array de objetos con datos
 */

const ciudades = ["Ciudad de México", "Guadalajara", "Monterrey"];
const weatherData = await getWeatherMultipleCities(ciudades);
```

## 🧪 Pruebas

La aplicación incluye **6 pruebas unitarias** que validan:

1. ✅ **Obtención correcta de datos** - Verifica estructura de respuesta
2. ✅ **Manejo de ciudad inválida** - Lanza error apropiado
3. ✅ **Validación de entrada vacía** - Rechaza entradas vacías
4. ✅ **Validación de tipo incorrecto** - Rechaza tipos no-string
5. ✅ **Interpretación de códigos WMO** - Traduce códigos meteorológicos
6. ✅ **Múltiples ciudades** - Procesa arrays de ciudades

### Ejecutar pruebas

```bash
# Con Node.js (necesitas Node.js instalado)
node tests/weather.test.js
```

### Ejemplo de output:

```
============================================================
🧪 SUITE DE PRUEBAS - APLICACIÓN DEL CLIMA
============================================================

📋 Test 1: Obtener clima de una ciudad correctamente
  ✓ city definida
  ✓ latitude definida
  ...
✓ Test 1 PASADO: 11/11 validaciones exitosas

📊 RESULTADOS: 6/6 tests pasados
============================================================
✓ ¡TODOS LOS TESTS PASARON! 🎉
```

## 🛡️ Seguridad y Ética

### Consideraciones de Seguridad

1. **No se almacenan credenciales** - No utilizamos API keys que requieran autenticación
2. **HTTPS recomendado** - Usa HTTPS en producción para cifrar datos en tránsito
3. **Sanitización de entrada** - Se valida y escapa correctamente el input del usuario
4. **CORS** - Las APIs de Open-Meteo permiten CORS público
5. **CSP (Content Security Policy)** - Considerar agregar headers en producción

```html
<!-- Ejemplo de CSP en producción -->
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               script-src 'self'; 
               connect-src 'self' https://api.open-meteo.com https://geocoding-api.open-meteo.com">
```

### Buenas Prácticas de Codificación

- ✅ Validación exhaustiva de entradas
- ✅ Manejo robusto de errores con try-catch
- ✅ JSDoc comments en todas las funciones
- ✅ Código modular y reutilizable
- ✅ Sin hardcoding de configuraciones sensibles

### Uso Responsable de APIs

1. **Rate Limiting**: Open-Meteo permite 10,000 llamadas/día de forma gratuita
2. **Caché Local**: Implementamos caché de 30 minutos para reducir llamadas
3. **Deduplicación**: No hacemos llamadas duplicadas para la misma ciudad
4. **User-Agent**: Identificamos las llamadas con User-Agent descriptivo

### Consideraciones Éticas

1. **Licencias Abiertas**
   - Open-Meteo: Código abierto bajo licencia AGPL-3.0 y datos bajo CC BY 4.0
   - Nuestra aplicación: MIT License

2. **Privacidad**
   - No almacenamos datos personales del usuario
   - Las búsquedas de ciudades se envían a Open-Meteo pero no se registran
   - El caché es local en el navegador del usuario

3. **Atribución**
   - Siempre da crédito a Open-Meteo en la aplicación
   - Respeta las licencias de cualquier código reutilizado

4. **Accesibilidad**
   - Interfaz limpia y fácil de usar
   - Soporta navegación por teclado
   - Mensajes de error claros en español

## ⚠️ Manejo de Errores

La aplicación maneja múltiples tipos de errores:

### 1. Ciudad No Encontrada
```
Error: Ciudad no encontrada: "Madrid xyz". 
Intenta con un nombre de ciudad válido.
```

### 2. Problemas de Conexión
```
Error: Problema de conectividad: Failed to fetch. 
Verifica tu conexión a internet.
```

### 3. Entrada Inválida
```
Error: El nombre de la ciudad no puede estar vacío
```

### 4. Error de API
```
Error: Error al obtener datos meteorológicos: 503 Service Unavailable
```

### 5. Cuota de Almacenamiento Excedida
```
Error: El almacenamiento local está lleno. 
Se ha limpiado el caché.
```

## � Cómo Navegar el Código

### `src/index.html`
- Interfaz principal de la aplicación
- Formulario de búsqueda de ciudades
- Botones rápidos para 5 ciudades de México
- Grid responsivo para mostrar datos del clima

### `src/js/weather.js`
- **Función principal**: `getWeather(cityName)`
  - Valida entrada del usuario
  - Consulta API Geocoding (obtiene lat/lon)
  - Consulta API Weather (obtiene datos actuales)
  - Retorna objeto con temperatura, humedad, viento, etc.

- **Función auxiliar**: `getWeatherDescription(code, isDay)`
  - Interpreta códigos WMO (Organización Meteorológica Mundial)
  - Devuelve descripción en español del clima

- **Función para múltiples ciudades**: `getWeatherMultipleCities(cities)`
  - Procesa array de ciudades en paralelo
  - Usa `Promise.allSettled()` para manejo robusto de errores

### `src/js/app.js`
- **Gestión del caché**: Almacena datos por 30 minutos en localStorage
- **Manejo de UI**: Muestra/oculta mensajes de error y éxito
- **Interactividad**: Escucha eventos de búsqueda y clicks
- **Grid de resultados**: Renderiza tarjetas con datos del clima

### `tests/weather.test.js`
- Suite de 6 pruebas unitarias
- Simula respuestas de API
- Valida todos los casos: éxito, errores, tipos incorrectos

## 🌟 Características Destacadas

✨ **Completamente funcional**: Las APIs reales funcionan sin configuración
✨ **Caché inteligente**: Reduce carga de servidores con almacenamiento local
✨ **Interfaz hermosa**: Gradientes, animaciones y completamente responsiva
✨ **Pruebas completas**: 6 tests automatizados incluidos
✨ **Código documentado**: JSDoc comments en todas las funciones
✨ **Manejo de errores**: Mensajes claros para cada tipo de problema

---

**Última actualización**: 16 de abril de 2026  
**Versión**: 1.0.0  
**Estado**: ✅ Completo y Funcional  
**Autor**: Daniela Heredia
