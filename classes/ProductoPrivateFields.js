// Este ejemplo utiliza campos privados y se pone como ejemplo de
// buenas prácticas pero hoy en día las grandes herramientas del 
// ecosistema JS/Node no los soportan del todo bien (ej: Sequelize, React, Vue, etc.)

// 1 - declaración de clase
class Producto {

  #nombre;
  #descripcion
  #precio;
  #cantidad;

  constructor(nombre, descripcion, precio, cantidad) {
    this.#nombre = nombre;
    this.#descripcion = descripcion;
    this.#precio = precio;
    this.#cantidad = cantidad;
  }

  // getters

  get nombre() {
    return this.#nombre;
  }

  get descripcion() {
    return this.#descripcion;
  }

  get precio() {
    return this.#precio;
  }

  get cantidad() {
    return this.#cantidad;
  }

  // setters

  set nombre(nombre) {
    this.#nombre = nombre;
  }

  set descripcion(descripcion) {
    this.#descripcion = descripcion;
  }

  set precio(precio) {
    this.#precio = precio;
  }

  set cantidad(cantidad) {
    this.#cantidad = cantidad;
  }

  mostrarInfo() {
    return `Producto: ${this.#nombre}\nDescripción: ${this.#descripcion}\nPrecio: $${this.#precio}\nCantidad: ${this.#cantidad}`;
  }
};

// 2 - expresión de clase
const Producto2 = class {
  #nombre;
  #descripcion
  #precio
  #cantidad;

  constructor(nombre, descripcion, precio, cantidad) {
    this.#nombre = nombre;
    this.#descripcion = descripcion;
    this.#precio = precio;
    this.#cantidad = cantidad;
  }

  // getters

  get nombre() {
    return this.#nombre;
  }

  get descripcion() {
    return this.#descripcion;
  }

  get precio() {
    return this.#precio;
  }

  get cantidad() {
    return this.#cantidad;
  }

  // setters

  set nombre(nombre) {
    this.#nombre = nombre;
  }

  set descripcion(descripcion) {
    this.#descripcion = descripcion;
  }

  set precio(precio) {
    this.#precio = precio;
  }

  set cantidad(cantidad) {
    this.#cantidad = cantidad;
  }

  mostrarInfo() {
    return `Producto: ${this.#nombre}\nDescripción: ${this.#descripcion}\nPrecio: $${this.#precio}\nCantidad: ${this.#cantidad}`;
  }
};

// Productos creados con la sintaxis de declaración de clase
const productos = [
  new Producto('Laptop', 'Computadora portátil de alta gama', 1500, 10),
  new Producto('Smartphone', 'Teléfono inteligente con cámara avanzada', 800, 25),
  new Producto('Tablet', 'Dispositivo portátil para entretenimiento y trabajo', 600, 15),
]

for (const producto of productos) {
  console.log(producto.mostrarInfo());
  console.log('-------------------');
}

// Productos creados con la sintaxis de expresión de clase
const productos2 = [
  new Producto2('Monitor', 'Pantalla LED de 27 pulgadas', 300, 20),
  new Producto2('Teclado', 'Teclado mecánico retroiluminado', 100, 50),
  new Producto2('Mouse', 'Ratón inalámbrico ergonómico', 50, 40),
]

for (const producto of productos2) {
  console.log(producto.mostrarInfo());
  console.log('-------------------');
}