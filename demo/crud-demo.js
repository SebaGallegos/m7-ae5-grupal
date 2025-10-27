require('dotenv').config();
const sequelize = require('../config/db');
const { demostrarCRUD } = require('../controllers/producto.controller');

// ================================================================
// SCRIPT DE DEMOSTRACIÓN CRUD INDEPENDIENTE
// ================================================================

async function ejecutarDemo() {
  try {
    console.log('>>> Iniciando demostración CRUD independiente...\n');
    
    // Conectar a la base de datos
    await sequelize.authenticate();
    console.log('✅ Conexión a la base de datos establecida.\n');

    // Sincronizar modelos
    await sequelize.sync();
    console.log('✅ Modelos sincronizados.\n');

    // Ejecutar demostración CRUD
    await demostrarCRUD();

    console.log('>>> Demostración completada exitosamente!');
    
  } catch (error) {
    console.error('❌ Error en la demostración:', error);
    console.error('💡 Asegúrate de tener configurado el archivo .env y la base de datos');
  } finally {
    // Cerrar conexión
    await sequelize.close();
    console.log('>>> Conexión a la base de datos cerrada.');
    process.exit(0);
  }
}

ejecutarDemo();