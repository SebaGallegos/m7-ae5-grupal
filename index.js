const sequelize = require('./config/db');

async function main() {
  try {
    // Si no se ha creado la base de datos, 
    // primero crearla de forma manual
    await sequelize.sync();
    console.log('Conexión a la base de datos establecida correctamente.');

    // aquí irian los ejemplos de uso de las operaciones CRUD
    
  } catch (error) {
    console.error('Error al conectar con la base de datos:', error);
  }
}

main();