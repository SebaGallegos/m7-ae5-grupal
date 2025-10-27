const express = require('express');
const sequelize = require('./config/db');
const {
  crearProducto,
  obtenerTodosLosProductos,
  obtenerProductoPorId,
  actualizarProducto,
  eliminarProducto,
  demostrarCRUD
} = require('./controllers/producto.controller');

// Configurar Express
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ================================================================
// RUTAS API PARA OPERACIONES CRUD
// ================================================================

// Ruta de bienvenida
app.get('/', (req, res) => {
  res.json({
    mensaje: 'M7 AE5 Grupal - API de Productos con Sequelize',
    endpoints: {
      'GET /api/productos': 'Obtener todos los productos',
      'GET /api/productos/:id': 'Obtener producto por ID',
      'POST /api/productos': 'Crear nuevo producto',
      'PUT /api/productos/:id': 'Actualizar producto',
      'DELETE /api/productos/:id': 'Eliminar producto',
      'POST /api/demo': 'Ejecutar demostración CRUD completa'
    }    
  });
});

// RUTAS CRUD
app.get('/api/productos', obtenerTodosLosProductos);
app.get('/api/productos/:id', obtenerProductoPorId);
app.post('/api/productos', crearProducto);
app.put('/api/productos/:id', actualizarProducto);
app.delete('/api/productos/:id', eliminarProducto);

// Ruta para ejecutar demostración CRUD
app.post('/api/demo', async (req, res) => {
  try {
    console.log('>>> Iniciando demostración CRUD...');
    await demostrarCRUD();
    res.json({
      mensaje: 'Demostración CRUD ejecutada exitosamente',
      nota: 'Revisa la consola para ver los detalles de las operaciones'
    });
  } catch (error) {
    console.error('❌ Error en demostración:', error);
    res.status(500).json({
      error: 'Error al ejecutar la demostración',
      detalle: error.message
    });
  }
});

// Middleware para rutas no encontradas
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Ruta no encontrada',
    mensaje: 'Visita GET / para ver los endpoints disponibles'
  });
});

// ================================================================
// INICIALIZACIÓN DEL SERVIDOR
// ================================================================

async function iniciarServidor() {
  try {
    console.log('>>> Iniciando servidor...');
    
    // Probar conexión a la base de datos
    await sequelize.authenticate();
    console.log('✅ Conexión a la base de datos establecida correctamente.');

    // Sincronizar modelos (crear tablas si no existen)
    await sequelize.sync();
    console.log('✅ Modelos sincronizados con la base de datos.');

    // Iniciar servidor Express
    app.listen(PORT, () => {
      console.log(`\nServidor con la paila en http://localhost:${PORT}`);
      console.log('>>> Endpoints disponibles:');
      console.log(`   • GET    http://localhost:${PORT}/`);
      console.log(`   • GET    http://localhost:${PORT}/api/productos`);
      console.log(`   • POST   http://localhost:${PORT}/api/productos`);
      console.log(`   • GET    http://localhost:${PORT}/api/productos/:id`);
      console.log(`   • PUT    http://localhost:${PORT}/api/productos/:id`);
      console.log(`   • DELETE http://localhost:${PORT}/api/productos/:id`);
      console.log(`   • POST   http://localhost:${PORT}/api/demo`);
      console.log('\n API lista para testing y demostración!\n');
    });

  } catch (error) {
    console.error('❌ Error al iniciar el servidor:', error);
    console.error('>>> Asegúrate de:');
    console.error('   1. Tener PostgreSQL ejecutándose');
    console.error('   2. Crear archivo .env con las credenciales de DB');
    console.error('   3. Crear la base de datos "inventario" manualmente');
    process.exit(1);
  }
}

// Iniciar la aplicación
iniciarServidor();