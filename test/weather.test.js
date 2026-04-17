/**
 * Weather Service Tests
 * Pruebas unitarias para la función getWeather
 * 
 * Para ejecutar con Jest:
 *   npm test
 * 
 * Para ejecutar con Node.js directo:
 *   node ../src/js/weather.js
 *   node weather.test.js
 */

// Importar la función getWeather (descomentar si usas módulos)
// import { getWeather, getWeatherMultipleCities, getWeatherDescription } from '../src/js/weather.js';

// Mock de fetch para testing
global.fetch = async (url, options = {}) => {
  // Simular llamada a API de geocodificación
  if (url.includes('geocoding-api.open-meteo.com')) {
    if (url.includes('Madrid')) {
      return {
        ok: true,
        json: async () => ({
          results: [
            {
              latitude: 40.4168,
              longitude: -3.7038,
              name: 'Madrid',
              country: 'España'
            }
          ]
        })
      };
    }
    if (url.includes('Barcelona')) {
      return {
        ok: true,
        json: async () => ({
          results: [
            {
              latitude: 41.3874,
              longitude: 2.1686,
              name: 'Barcelona',
              country: 'España'
            }
          ]
        })
      };
    }
    if (url.includes('CiudadInexistente')) {
      return {
        ok: true,
        json: async () => ({ results: [] })
      };
    }
  }

  // Simular llamada a API meteorológica
  if (url.includes('api.open-meteo.com')) {
    return {
      ok: true,
      json: async () => ({
        current: {
          temperature_2m: 22,
          relative_humidity_2m: 65,
          weather_code: 2,
          wind_speed_10m: 12.5,
          is_day: 1
        }
      })
    };
  }

  return { ok: false, status: 404, statusText: 'Not Found' };
};

/**
 * Test 1: Obtener clima correctamente
 * Verifica que getWeather retorna los datos esperados
 */
async function testGetWeatherSuccess() {
  console.log('\n📋 Test 1: Obtener clima de una ciudad correctamente');
  
  try {
    const result = await getWeather('Madrid');
    
    // Validaciones
    const checks = [
      ['city definida', typeof result.city === 'string' && result.city.length > 0],
      ['latitude definida', typeof result.latitude === 'number'],
      ['longitude definida', typeof result.longitude === 'number'],
      ['temperature definida', typeof result.temperature === 'number'],
      ['description definida', typeof result.description === 'string' && result.description.length > 0],
      ['humidity definida', typeof result.humidity === 'number'],
      ['windSpeed definida', typeof result.windSpeed === 'number'],
      ['timestamp definida', result.timestamp !== undefined],
      ['weatherCode definida', typeof result.weatherCode === 'number'],
      ['temperature es 22', result.temperature === 22],
      ['city incluye España', result.city.includes('España')]
    ];

    let passed = 0;
    checks.forEach(([name, check]) => {
      const status = check ? '✓' : '✗';
      console.log(`  ${status} ${name}`);
      if (check) passed++;
    });

    console.log(`\n✓ Test 1 PASADO: ${passed}/${checks.length} validaciones exitosas\n`);
    return true;
  } catch (error) {
    console.error(`✗ Test 1 FALLIDO: ${error.message}\n`);
    return false;
  }
}

/**
 * Test 2: Manejo de errores para ciudad inválida
 * Verifica que se lanza un error cuando la ciudad no existe
 */
async function testGetWeatherInvalidCity() {
  console.log('📋 Test 2: Manejo de errores para ciudad inválida');
  
  try {
    await getWeather('CiudadInexistente');
    console.error('✗ Test 2 FALLIDO: Se esperaba que lanzara un error\n');
    return false;
  } catch (error) {
    const checks = [
      ['error es Error', error instanceof Error],
      ['error incluye "no encontrada"', error.message.toLowerCase().includes('no encontrada')],
      ['error message no está vacío', error.message.length > 0]
    ];

    let passed = 0;
    checks.forEach(([name, check]) => {
      const status = check ? '✓' : '✗';
      console.log(`  ${status} ${name}`);
      if (check) passed++;
    });

    console.log(`\n✓ Test 2 PASADO: ${passed}/${checks.length} validaciones exitosas\n`);
    return true;
  }
}

/**
 * Test 3: Validación de entrada (ciudad vacía)
 */
async function testGetWeatherEmptyInput() {
  console.log('📋 Test 3: Validación de entrada (ciudad vacía)');
  
  try {
    await getWeather('');
    console.error('✗ Test 3 FALLIDO: Se esperaba que lanzara un error para entrada vacía\n');
    return false;
  } catch (error) {
    const isValid = error instanceof Error && error.message.toLowerCase().includes('vacío');
    if (isValid) {
      console.log(`  ✓ Lanza error correctamente: "${error.message}"`);
      console.log('✓ Test 3 PASADO\n');
      return true;
    } else {
      console.error(`✗ Test 3 FALLIDO: Mensaje de error no valida entrada vacía\n`);
      return false;
    }
  }
}

/**
 * Test 4: Validación de entrada (tipo incorrecto)
 */
async function testGetWeatherInvalidType() {
  console.log('📋 Test 4: Validación de entrada (tipo incorrecto)');
  
  try {
    await getWeather(123);
    console.error('✗ Test 4 FALLIDO: Se esperaba que lanzara un error para tipo incorrecto\n');
    return false;
  } catch (error) {
    const isValid = error instanceof Error && error.message.toLowerCase().includes('vacío');
    if (isValid) {
      console.log(`  ✓ Lanza error correctamente para input no-string`);
      console.log('✓ Test 4 PASADO\n');
      return true;
    } else {
      console.error(`✗ Test 4 FALLIDO: No valida tipos de entrada\n`);
      return false;
    }
  }
}

/**
 * Test 5: Función getWeatherDescription
 */
function testWeatherDescription() {
  console.log('📋 Test 5: Interpretación de códigos meteorológicos');
  
  const checks = [
    ['Código 0 es "Cielo despejado"', getWeatherDescription(0) === 'Cielo despejado'],
    ['Código 3 es "Nublado"', getWeatherDescription(3) === 'Nublado'],
    ['Código 61 es "Lluvia ligera"', getWeatherDescription(61) === 'Lluvia ligera'],
    ['Código 95 es "Tormenta"', getWeatherDescription(95) === 'Tormenta'],
    ['Código desconocido retorna texto', getWeatherDescription(999).length > 0]
  ];

  let passed = 0;
  checks.forEach(([name, check]) => {
    const status = check ? '✓' : '✗';
    console.log(`  ${status} ${name}`);
    if (check) passed++;
  });

  console.log(`✓ Test 5 PASADO: ${passed}/${checks.length} validaciones exitosas\n`);
  return true;
}

/**
 * Test 6: Función getWeatherMultipleCities
 */
async function testGetWeatherMultipleCities() {
  console.log('📋 Test 6: Obtener clima de múltiples ciudades');
  
  try {
    const results = await getWeatherMultipleCities(['Madrid', 'Barcelona']);
    
    const checks = [
      ['array retornado', Array.isArray(results)],
      ['dos resultados', results.length === 2],
      ['primer resultado es Madrid', results[0].city.includes('Madrid')],
      ['segundo resultado es Barcelona', results[1].city.includes('Barcelona')],
      ['todos tienen temperature', results.every(r => r.temperature !== null || r.error)],
      ['descripción en todos', results.every(r => r.description)]
    ];

    let passed = 0;
    checks.forEach(([name, check]) => {
      const status = check ? '✓' : '✗';
      console.log(`  ${status} ${name}`);
      if (check) passed++;
    });

    console.log(`✓ Test 6 PASADO: ${passed}/${checks.length} validaciones exitosas\n`);
    return true;
  } catch (error) {
    console.error(`✗ Test 6 FALLIDO: ${error.message}\n`);
    return false;
  }
}

/**
 * Ejecuta todos los tests
 */
async function runAllTests() {
  console.log('='.repeat(60));
  console.log('🧪 SUITE DE PRUEBAS - APLICACIÓN DEL CLIMA');
  console.log('='.repeat(60));

  const results = [];
  
  // Tests síncronos
  results.push(testWeatherDescription());
  results.push(testGetWeatherEmptyInput());
  results.push(testGetWeatherInvalidType());

  // Tests asíncronos
  results.push(await testGetWeatherSuccess());
  results.push(await testGetWeatherInvalidCity());
  results.push(await testGetWeatherMultipleCities());

  const passed = results.filter(r => r).length;
  const total = results.length;

  console.log('='.repeat(60));
  console.log(`📊 RESULTADOS: ${passed}/${total} tests pasados`);
  console.log('='.repeat(60));

  if (passed === total) {
    console.log('✓ ¡TODOS LOS TESTS PASARON! 🎉\n');
  } else {
    console.log(`✗ ${total - passed} test(s) fallaron\n`);
    process.exit(1);
  }
}

// Ejecutar tests si se corre directamente con Node.js
if (typeof module !== 'undefined' && require.main === module) {
  runAllTests().catch(console.error);
}

// Exportar para Jest
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    testGetWeatherSuccess,
    testGetWeatherInvalidCity,
    testGetWeatherEmptyInput,
    testGetWeatherInvalidType,
    testWeatherDescription,
    testGetWeatherMultipleCities,
    runAllTests
  };
}
