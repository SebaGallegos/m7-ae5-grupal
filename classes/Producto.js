// ================================================================
// PARTE 1: CREACIÓN DE LA CLASE PRODUCTO - VERSIÓN DEMOSTRATIVA
// ================================================================

// Como esta parte del requerimiento no tiene ningún valor funcional, 
// se ha comentado profusamente para que al menos sirva como material
// educativo. Aunque Sequelize podría haber utilizado directamente
// estas clases para definir el modelo a través de
// 
//            const { Model, DataTypes } = require('sequelize');
//            class Product extends Model {}
// 
// acá se ha utilizado Sequelize.define() para seguir el patrón enseñado.
// No se han utilizado campos privados (#) para no estar mirando qué cosa
// se rompe y cuál no, pero qué feo que todavía estemos usando this._private.

console.log('=== Clase Producto - Versión Demostrativa noma\' ===\n');

// ----------------------------------------------------------------
// 1. DEFINICIÓN DE LA CLASE UTILIZANDO DECLARACIÓN DE CLASE    
// ---------------------------------------------------------`-------

/**
 * Clase Producto - Declaración de clase
 * Representa un artículo dentro de un sistema de gestión de inventarios
 */
class Producto {
    /**
     * Constructor de la clase Producto
     * @param {string} nombre - Nombre del producto
     * @param {string} descripcion - Descripción del producto
     * @param {number} precio - Precio del producto
     * @param {number} cantidad - Cantidad en inventario
     */
    constructor(nombre, descripcion, precio, cantidad) {
        this._nombre = nombre;
        this._descripcion = descripcion;
        this._precio = precio;
        this._cantidad = cantidad;
    }

    // ============================================================
    // (GETTERS)
    // ============================================================

    /**
     * Obtiene el nombre del producto
     * @returns {string} El nombre del producto
     */
    get nombre() {
        return this._nombre;
    }

    /**
     * Obtiene la descripción del producto
     * @returns {string} La descripción del producto
     */
    get descripcion() {
        return this._descripcion;
    }

    /**
     * Obtiene el precio del producto
     * @returns {number} El precio del producto
     */
    get precio() {
        return this._precio;
    }

    /**
     * Obtiene la cantidad del producto
     * @returns {number} La cantidad en inventario
     */
    get cantidad() {
        return this._cantidad;
    }

    // ============================================================
    // (SETTERS)
    // ============================================================

    /**
     * Establece el nombre del producto
     * @param {string} nombre - Nuevo nombre del producto
     */
    set nombre(nombre) {
        if (typeof nombre === 'string' && nombre.trim().length > 0) {
            this._nombre = nombre.trim();
        } else {
            console.warn('El nombre debe ser una cadena de texto no vacía');
        }
    }

    /**
     * Establece la descripción del producto
     * @param {string} descripcion - Nueva descripción del producto
     */
    set descripcion(descripcion) {
        if (typeof descripcion === 'string' && descripcion.trim().length > 0) {
            this._descripcion = descripcion.trim();
        } else {
            console.warn('La descripción debe ser una cadena de texto no vacía');
        }
    }

    /**
     * Establece el precio del producto
     * @param {number} precio - Nuevo precio del producto
     */
    set precio(precio) {
        if (typeof precio === 'number' && precio >= 0) {
            this._precio = precio;
        } else {
            console.warn('El precio debe ser un número mayor o igual a 0');
        }
    }

    /**
     * Establece la cantidad del producto
     * @param {number} cantidad - Nueva cantidad en inventario
     */
    set cantidad(cantidad) {
        if (typeof cantidad === 'number' && cantidad >= 0 && Number.isInteger(cantidad)) {
            this._cantidad = cantidad;
        } else {
            console.warn('La cantidad debe ser un número entero mayor o igual a 0');
        }
    }

    // ============================================================
    // MÉTODO PERSONALIZADO
    // ============================================================

    /**
     * Método personalizado que muestra toda la información del producto
     */
    mostrarInfo() {
        console.log('┌─────────────────────────────────────────────────────────────────┐');
        console.log('│           INFORMACIÓN DEL PRODUCTO                              │');
        console.log('├─────────────────────────────────────────────────────────────────┤');
        console.log(`│ Nombre:      ${this._nombre.padEnd(50)} │`);
        console.log(`│ Descripción: ${this._descripcion.padEnd(50)} │`);
        console.log(`│ Precio:      $${this._precio.toFixed(2).padEnd(49)} │`);
        console.log(`│ Cantidad:    ${this._cantidad.toString().padEnd(50)} │`);
        console.log('└─────────────────────────────────────────────────────────────────┘');
        console.log();
    }
}

console.log('>>> Clase Producto (declaración) definida correctamente\n');

// ----------------------------------------------------------------
// 2. DEFINICIÓN DE LA CLASE UTILIZANDO EXPRESIÓN DE CLASE
// ----------------------------------------------------------------

// Esta custión si que no tiene sentido. Ya esto se puso boooriiing.

/**
 * Clase Producto - Expresión de clase
 * Versión alternativa utilizando expresión de clase
 */
const ProductoExpresion = class {
    /**
     * Constructor de la clase ProductoExpresion
     * @param {string} nombre - Nombre del producto
     * @param {string} descripcion - Descripción del producto
     * @param {number} precio - Precio del producto
     * @param {number} cantidad - Cantidad en inventario
     */
    constructor(nombre, descripcion, precio, cantidad) {
        this._nombre = nombre;
        this._descripcion = descripcion;
        this._precio = precio;
        this._cantidad = cantidad;
    }

    // Getters
    get nombre() { return this._nombre; }
    get descripcion() { return this._descripcion; }
    get precio() { return this._precio; }
    get cantidad() { return this._cantidad; }

    // Setters
    set nombre(nombre) {
        if (typeof nombre === 'string' && nombre.trim().length > 0) {
            this._nombre = nombre.trim();
        }
    }

    set descripcion(descripcion) {
        if (typeof descripcion === 'string' && descripcion.trim().length > 0) {
            this._descripcion = descripcion.trim();
        }
    }

    set precio(precio) {
        if (typeof precio === 'number' && precio >= 0) {
            this._precio = precio;
        }
    }

    set cantidad(cantidad) {
        if (typeof cantidad === 'number' && cantidad >= 0 && Number.isInteger(cantidad)) {
            this._cantidad = cantidad;
        }
    }

    /**
     * Método personalizado que muestra toda la información del producto
     */
    mostrarInfo() {
        console.log('🔷 PRODUCTO (Expresión de clase) 🔷');
        console.log(`Nombre: ${this._nombre}`);
        console.log(`Descripción: ${this._descripcion}`);
        console.log(`Precio: $${this._precio.toFixed(2)}`);
        console.log(`Cantidad: ${this._cantidad} unidades`);
        console.log('─'.repeat(40));
        console.log();
    }
};

console.log('>>> Clase ProductoExpresion (expresión) definida correctamente\n');

// ----------------------------------------------------------------
// 3. INSTANCIACIÓN DE AL MENOS 3 PRODUCTOS DIFERENTES
// ----------------------------------------------------------------

console.log('=== CREACIÓN DE INSTANCIAS ===\n');

// Producto 1: Utilizando declaración de clase
const producto1 = new Producto(
    'Laptop Gaming',
    'Laptop para gaming con tarjeta gráfica RTX 4060',
    1299.99,
    15
);

console.log('Producto 1 creado (Declaración de clase):');
producto1.mostrarInfo();

// Producto 2: Utilizando declaración de clase
const producto2 = new Producto(
    'Mouse Inalámbrico',
    'Mouse ergonómico inalámbrico con sensor óptico',
    29.99,
    50
);

console.log('Producto 2 creado (Declaración de clase):');
producto2.mostrarInfo();

// Producto 3: Utilizando expresión de clase
const producto3 = new ProductoExpresion(
    'Teclado Mecánico',
    'Teclado mecánico RGB con switches Cherry MX',
    149.99,
    25
);

console.log('Producto 3 creado (Expresión de clase):');
producto3.mostrarInfo();

// ----------------------------------------------------------------
// 4. DEMOSTRACIÓN DE ACCESADORES Y MUTADORES
// ----------------------------------------------------------------

console.log('=== DEMOSTRACIÓN DE GETTERS Y SETTERS ===\n');

console.log('📋 Información inicial del Producto 1:');
console.log(`Nombre: ${producto1.nombre}`);
console.log(`Precio: $${producto1.precio}`);
console.log(`Cantidad: ${producto1.cantidad}\n`);

console.log('🔧 Modificando el producto usando setters...');
producto1.precio = 1199.99;  // Aplicando descuento
producto1.cantidad = 12;     // Actualizando inventario

console.log('📋 Información actualizada del Producto 1:');
console.log(`Nombre: ${producto1.nombre}`);
console.log(`Precio: $${producto1.precio}`);
console.log(`Cantidad: ${producto1.cantidad}\n`);

console.log('🔧 Probando validaciones en setters...');
producto1.precio = -50;      // Debería mostrar advertencia
producto1.cantidad = 1.5;    // Debería mostrar advertencia
producto1.nombre = '';       // Debería mostrar advertencia

console.log('✅ Tamo redi con los requerimientos de esta parte!!');

// Exportar las clases para uso en otros archivos
// Sólo como buena práctica porque en realidad no lo haremos.
module.exports = { Producto, ProductoExpresion };