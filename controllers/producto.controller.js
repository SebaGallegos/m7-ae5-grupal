const Producto = require('../models/Producto');

// ================================================================
// OPERACIONES CRUD PARA EL MODELO PRODUCTO
// ================================================================

/**
 * CREAR - Agregar un nuevo producto a la base de datos
 * Utiliza el método create() de Sequelize
 */
const crearProducto = async (req, res) => {
  try {
    const { nombre, descripcion, precio, cantidad } = req.body;
    
    // Validaciones básicas
    if (!nombre || !descripcion || precio === undefined || cantidad === undefined) {
      return res.status(400).json({
        error: 'Todos los campos son requeridos: nombre, descripcion, precio, cantidad'
      });
    }

    if (precio < 0 || cantidad < 0) {
      return res.status(400).json({
        error: 'El precio y la cantidad deben ser valores positivos'
      });
    }

    // Crear el producto usando Sequelize
    const nuevoProducto = await Producto.create({
      nombre,
      descripcion,
      precio,
      cantidad
    });

    console.log('✅ Producto creado:', nuevoProducto.toJSON());

    res.status(201).json({
      mensaje: 'Producto creado exitosamente',
      producto: nuevoProducto
    });

  } catch (error) {
    console.error('❌ Error al crear producto:', error);
    res.status(500).json({
      error: 'Error interno del servidor al crear el producto',
      detalle: error.message
    });
  }
};

/**
 * LEER TODOS - Obtener todos los productos
 * Utiliza el método findAll() de Sequelize
 */
const obtenerTodosLosProductos = async (req, res) => {
  try {
    // Obtener todos los productos
    const productos = await Producto.findAll({
      order: [['id', 'ASC']] // Ordenar por ID ascendente
    });

    console.log(`>>> Se encontraron ${productos.length} productos`);

    res.status(200).json({
      mensaje: `Se encontraron ${productos.length} productos`,
      productos: productos
    });

  } catch (error) {
    console.error('❌ Error al obtener productos:', error);
    res.status(500).json({
      error: 'Error interno del servidor al obtener los productos',
      detalle: error.message
    });
  }
};

/**
 * LEER UNO - Obtener un producto específico por su ID
 * Utiliza el método findByPk() de Sequelize
 */
const obtenerProductoPorId = async (req, res) => {
  try {
    const { id } = req.params;

    // Validar que el ID sea un número
    if (isNaN(id)) {
      return res.status(400).json({
        error: 'El ID debe ser un número válido'
      });
    }

    // Buscar el producto por clave primaria
    const producto = await Producto.findByPk(id);

    if (!producto) {
      return res.status(404).json({
        error: `No se encontró un producto con ID ${id}`
      });
    }

    console.log('>>> Producto encontrado:', producto.toJSON());

    res.status(200).json({
      mensaje: 'Producto encontrado',
      producto: producto
    });

  } catch (error) {
    console.error('❌ Error al obtener producto por ID:', error);
    res.status(500).json({
      error: 'Error interno del servidor al obtener el producto',
      detalle: error.message
    });
  }
};

/**
 * ACTUALIZAR - Cambiar el precio o cantidad de un producto específico
 * Utiliza el método update() de Sequelize
 */
const actualizarProducto = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, descripcion, precio, cantidad } = req.body;

    // Validar que el ID sea un número
    if (isNaN(id)) {
      return res.status(400).json({
        error: 'El ID debe ser un número válido'
      });
    }

    // Verificar que el producto existe
    const productoExistente = await Producto.findByPk(id);
    if (!productoExistente) {
      return res.status(404).json({
        error: `No se encontró un producto con ID ${id}`
      });
    }

    // Preparar los datos a actualizar (solo los campos enviados)
    const datosActualizacion = {};
    if (nombre !== undefined) datosActualizacion.nombre = nombre;
    if (descripcion !== undefined) datosActualizacion.descripcion = descripcion;
    if (precio !== undefined) {
      if (precio < 0) {
        return res.status(400).json({
          error: 'El precio debe ser un valor positivo'
        });
      }
      datosActualizacion.precio = precio;
    }
    if (cantidad !== undefined) {
      if (cantidad < 0) {
        return res.status(400).json({
          error: 'La cantidad debe ser un valor positivo'
        });
      }
      datosActualizacion.cantidad = cantidad;
    }

    // Verificar que se enviaron datos para actualizar
    if (Object.keys(datosActualizacion).length === 0) {
      return res.status(400).json({
        error: 'Debe proporcionar al menos un campo para actualizar'
      });
    }

    // Actualizar el producto
    await Producto.update(datosActualizacion, {
      where: { id: id }
    });

    // Obtener el producto actualizado
    const productoActualizado = await Producto.findByPk(id);

    console.log('>>> Producto actualizado:', productoActualizado.toJSON());

    res.status(200).json({
      mensaje: 'Producto actualizado exitosamente',
      producto: productoActualizado
    });

  } catch (error) {
    console.error('❌ Error al actualizar producto:', error);
    res.status(500).json({
      error: 'Error interno del servidor al actualizar el producto',
      detalle: error.message
    });
  }
};

/**
 * ELIMINAR - Eliminar un producto de la base de datos
 * Utiliza el método destroy() de Sequelize
 */
const eliminarProducto = async (req, res) => {
  try {
    const { id } = req.params;

    // Validar que el ID sea un número
    if (isNaN(id)) {
      return res.status(400).json({
        error: 'El ID debe ser un número válido'
      });
    }

    // Verificar que el producto existe antes de eliminarlo
    const producto = await Producto.findByPk(id);
    if (!producto) {
      return res.status(404).json({
        error: `No se encontró un producto con ID ${id}`
      });
    }

    // Guardar información del producto antes de eliminarlo
    const productoEliminado = producto.toJSON();

    // Eliminar el producto
    await Producto.destroy({
      where: { id: id }
    });

    console.log('>>> Producto eliminado:', productoEliminado);

    res.status(200).json({
      mensaje: 'Producto eliminado exitosamente',
      productoEliminado: productoEliminado
    });

  } catch (error) {
    console.error('❌ Error al eliminar producto:', error);
    res.status(500).json({
      error: 'Error interno del servidor al eliminar el producto',
      detalle: error.message
    });
  }
};

// ================================================================
// FUNCIONES ADICIONALES PARA DEMOSTRACIÓN
// ================================================================

/**
 * Función para demostrar todas las operaciones CRUD desde consola
 */
const demostrarCRUD = async () => {
  try {
    console.log('\n=== DEMOSTRACIÓN DE OPERACIONES CRUD ===\n');

    // 1. CREAR productos
    console.log('1️⃣ CREANDO PRODUCTOS...');
    const producto1 = await Producto.create({
      nombre: 'Smartphone Samsung',
      descripcion: 'Smartphone Galaxy con pantalla de 6.5 pulgadas',
      precio: 699.99,
      cantidad: 20
    });

    const producto2 = await Producto.create({
      nombre: 'Auriculares Bluetooth',
      descripcion: 'Auriculares inalámbricos con cancelación de ruido',
      precio: 149.99,
      cantidad: 35
    });

    const producto3 = await Producto.create({
      nombre: 'Tablet iPad',
      descripcion: 'Tablet de 10.9 pulgadas con chip M1',
      precio: 599.99,
      cantidad: 15
    });

    console.log('✅ Productos creados exitosamente\n');

    // 2. LEER todos los productos
    console.log('2️⃣ OBTENIENDO TODOS LOS PRODUCTOS...');
    const todosLosProductos = await Producto.findAll();
    console.log(`📋 Total de productos: ${todosLosProductos.length}`);
    todosLosProductos.forEach(p => {
      console.log(`   - ${p.nombre}: $${p.precio} (${p.cantidad} unidades)`);
    });
    console.log();

    // 3. LEER un producto específico
    console.log('3️⃣ OBTENIENDO PRODUCTO ESPECÍFICO...');
    const productoEspecifico = await Producto.findByPk(producto1.id);
    console.log(`🔍 Producto encontrado: ${productoEspecifico.nombre}\n`);

    // 4. ACTUALIZAR un producto
    console.log('4️⃣ ACTUALIZANDO PRODUCTO...');
    await Producto.update(
      { precio: 649.99, cantidad: 18 },
      { where: { id: producto1.id } }
    );
    const productoActualizado = await Producto.findByPk(producto1.id);
    console.log(`🔄 Precio actualizado: $${productoActualizado.precio}\n`);

    // 5. ELIMINAR un producto
    console.log('5️⃣ ELIMINANDO PRODUCTO...');
    await Producto.destroy({ where: { id: producto3.id } });
    console.log(`🗑️ Producto eliminado: ${producto3.nombre}\n`);

    // Verificar estado final
    console.log('6️⃣ ESTADO FINAL...');
    const productosFinales = await Producto.findAll();
    console.log(`📊 Productos restantes: ${productosFinales.length}`);

    console.log('\n✅ DEMOSTRACIÓN CRUD COMPLETADA\n');

  } catch (error) {
    console.error('❌ Error en demostración CRUD:', error);
  }
};

// Exportar todas las funciones
module.exports = {
  crearProducto,
  obtenerTodosLosProductos,
  obtenerProductoPorId,
  actualizarProducto,
  eliminarProducto,
  demostrarCRUD
};