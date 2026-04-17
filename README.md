# 🌤️ Aplicación del Clima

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

### Opción 1: Ejecutar directamente en el navegador

```bash
# 1. Clonar o descargar el repositorio
git clone https://github.com/tuusuario/app-clima.git
cd app-clima

# 2. Abrir en el navegador
# Simplemente abre index.html en tu navegador favorito
# O usa un servidor local:

# Opción A: Con Python 3
python -m http.server 8000

# Opción B: Con Node.js (http-server)
npx http-server

# Opción C: Con Live Server en VS Code
# Instala la extensión "Live Server" y haz clic derecho en index.html
```

Luego abre `http://localhost:8000` en tu navegador.

### Opción 2: Instalar dependencias de desarrollo

```bash
# Instalar dependencias
npm install

# Ejecutar pruebas
npm test

# Ver cambios en tiempo real (watch mode)
npm run test:watch

# Iniciar servidor local
npm run serve
```

## 💻 Estructura de Archivos

```
app-clima/
├── index.html              # Interfaz HTML principal
├── weather.js              # Módulo principal con función getWeather
├── app.js                  # Lógica de la aplicación (UI y caché)
├── weather.test.js         # Suite de pruebas unitarias
├── package.json            # Configuración del proyecto
├── README.md              # Este archivo
└── SECURITY.md            # Guía de seguridad y consideraciones éticas
```

## 🔧 API Principales

### getWeather(cityName)

Obtiene datos meteorológicos de una ciudad.

```javascript
/**
 * @async
 * @param {string} cityName - Nombre de la ciudad
 * @returns {Promise<Object>} Objeto con datos del clima
 * @throws {Error} Si la ciudad no existe o hay problemas de conexión
 */

// Ejemplo de uso:
const weather = await getWeather("Madrid");
console.log(`Temperatura: ${weather.temperature}°C`);
console.log(`Clima: ${weather.description}`);
// Output:
// {
//   city: "Madrid, España",
//   latitude: 40.4168,
//   longitude: -3.7038,
//   temperature: 22,
//   description: "Parcialmente nublado",
//   humidity: 65,
//   windSpeed: 12.5,
//   timestamp: "2024-04-16T15:30:45.123Z",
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

const cities = ["Madrid", "Barcelona", "Valencia"];
const weatherData = await getWeatherMultipleCities(cities);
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
# Opción 1: Con Node.js directo
node weather.test.js

# Opción 2: Con npm
npm test

# Opción 3: Con modo watch
npm run test:watch
```

### Ejemplo de output:

```
============================================================
🧪 SUITE DE PRUEBAS - APLICACIÓN DEL CLIMA
============================================================

📋 Test 1: Obtener clima de una ciudad correctamente
  ✓ city definida
  ✓ latitude definida
  ✓ longitude definida
  ...
✓ Test 1 PASADO: 11/11 validaciones exitosas

📋 Test 2: Manejo de errores para ciudad inválida
  ✓ error es Error
  ✓ error incluye "no encontrada"
  ...
✓ Test 2 PASADO: 3/3 validaciones exitosas

...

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

## 🔍 Debugging

### En la consola del navegador:
```javascript
// Ver caché actual
console.log(JSON.parse(localStorage.getItem('weatherAppCache')));

// Limpiar caché manualmente
localStorage.removeItem('weatherAppCache');

// Obtener clima directamente
const result = await getWeather("Madrid");
console.log(result);
```

### Con Node.js:
```bash
# Ejecutar con debugging
NODE_DEBUG=* node weather.test.js
```

## 📊 Estadísticas de Cobertura

- **Funciones**: 8 funciones principales
- **Pruebas**: 6 tests unitarios
- **Cobertura de errores**: Manejo de 5+ tipos de errores diferentes
- **Líneas de código**: ~600 líneas de código funcional

## 🌍 Ejemplos de Uso

### Ejemplo 1: Uso básico en HTML
```html
<script src="weather.js"></script>
<script>
  async function buscarClima() {
    try {
      const result = await getWeather("Barcelona");
      document.getElementById("resultado").innerHTML = `
        <h2>${result.city}</h2>
        <p>Temperatura: ${result.temperature}°C</p>
        <p>Clima: ${result.description}</p>
      `;
    } catch (error) {
      alert("Error: " + error.message);
    }
  }
</script>
```

### Ejemplo 2: Uso en Node.js
```javascript
const { getWeather, getWeatherMultipleCities } = require('./weather.js');

async function main() {
  try {
    const weather = await getWeather("Paris");
    console.log(`Paris: ${weather.temperature}°C, ${weather.description}`);
  } catch (error) {
    console.error(error.message);
  }
}

main();
```

### Ejemplo 3: Múltiples ciudades
```javascript
const ciudades = ["Madrid", "Barcelona", "Valencia", "Bilbao"];
getWeatherMultipleCities(ciudades).then(resultados => {
  resultados.forEach(r => {
    console.log(`${r.city}: ${r.temperature}°C`);
  });
});
```

## 📈 Mejoras Futuras

- [ ] Pronóstico de 7 días
- [ ] Gráficos de tendencias
- [ ] Alertas meteorológicas
- [ ] Localización automática del usuario
- [ ] Exportación a CSV/JSON
- [ ] Modo oscuro/claro automático
- [ ] PWA (Progressive Web App)
- [ ] Historial de búsquedas

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Haz un fork del proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la licencia **MIT** - ver el archivo [LICENSE](LICENSE) para más detalles.

## 🙏 Agradecimientos

- [Open-Meteo](https://open-meteo.com/) - Por su excelente API gratuita y de código abierto
- Comunidad JavaScript/Web Development
- Todos los contribuidores

## 📞 Soporte

Para reportar bugs o solicitar features:
- 📧 Email: tumail@ejemplo.com
- 🐛 GitHub Issues: [crear issue](https://github.com/tuusuario/app-clima/issues)
- 💬 Discussions: [ver discusiones](https://github.com/tuusuario/app-clima/discussions)

---

**Última actualización**: 16 de abril de 2024  
**Versión**: 1.0.0  
**Estado**: ✅ Producción
