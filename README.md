# M7 AE5 grupal - Producto con PG y Sequelize

El propósito de esta actividad es que los estudiantes trabajen en equipo para comprender cómo crear clases en JavaScript, instanciarlas, y cómo usar Sequelize como ORM para manejar datos en una base de datos, realizando operaciones CRUD (crear, leer, actualizar y eliminar).

## Integrantes

- Hernán Barrales
- Sebastián Gallegos
- Carlos Pizarro

## Instrucciones

### Parte 1: Creación de la clase Producto

En esta sección, los estudiantes deberán crear una clase `Producto` que representará un artículo dentro de un sistema de gestión de inventarios. Los estudiantes deben trabajar juntos para realizar lo siguiente:

- Definir la clase `Producto` utilizando declaración de clase.
- Definir la clase `Producto` utilizando expresión de clase.
- Crear un método constructor que reciba los siguientes parámetros: nombre, descripcion, precio, cantidad.
- Implementar accesadores y mutadores para cada uno de los atributos de la clase.
- Crear un método personalizado llamado `mostrarInfo` que imprima en consola todos los detalles del producto.
- Instanciar al menos 3 productos diferentes en el equipo, utilizando el constructor.

> **NOTA**: Esta parte la puedes encontrar en [`/classes/Producto.js`](./classes/Producto.js) y para mirar su resultado simplemente puedes correr `npm run classes` o directamente `node classes/Producto.js`.

### Parte 2: Uso de Sequelize para Operaciones CRUD

Una vez que hayan creado las clases, los estudiantes deben configurar Sequelize para almacenar los productos en una base de datos. Los pasos que deben seguir en equipo son los siguientes:

- Instalar Sequelize y configurar una base de datos utilizando SQLite o MySQL (según disponibilidad).
- Crear una base de datos llamada inventario y configurar Sequelize.
- Crear un modelo Producto con los atributos: nombre, descripcion, precio, cantidad. Definir los tipos de datos apropiados para estos atributos.
- Implementar las operaciones CRUD (Crear, Leer, Actualizar y Eliminar) de la siguiente manera:
- Crear: Utilizar el método create() para agregar un nuevo producto a la base de datos.
- Leer: Utilizar findAll() para obtener todos los productos y findByPk() para obtener un producto específico por su ID.
- Actualizar: Utilizar update() para cambiar el precio o cantidad de un producto específico.
- Eliminar: Utilizar destroy() para eliminar un producto de la base de datos.

> **NOTA**: el archivo [`/demo/crud-demo.js`](./demo/crud-demo.js) tiene un listado de testings por si no te da la gana probar los endpoints a mano. Para ejecutar la demostración, simplemente corre `npm run demo`. También puedes correr `npm run start`, iniciando el servidor y darle a los endpoints a mano. Aunque OJO, el servidor con endpoints, no estaba explícitamente en los requerimientos, se pone para no quede tan fome. Observa que hacer una request al endpoint raíz `curl http://localhost:3000` te dará una mini información de los endpoints disponibles:

![captura](./screenshot.jpg)

> **OTRA NOTA**: puedes sapear más info en [/TESTING.md](./TESTING.md).

### Parte 3: Discusión en equipo sobre ORM y Sequelize

Los estudiantes deben trabajar juntos para responder y discutir las siguientes preguntas:

1. ¿Qué es un ORM? Explicar por qué utilizar un ORM en lugar de escribir consultas SQL manualmente.
2. Ventajas y desventajas de usar un ORM.

Los ORM son herramientas de software que permiten mapear objetos creados bajo el paradigma OOP (`classes`) a tablas de bases de datos, exponiendo una "api" o serie de funciones que permiten hacer llamadas de forma programática sin tener que escribir consultas `SQL` directamente. Una de sus ventajas es justamente no tener que escribir consultas sql de forma directa, además de que según su tamaño tienen integrada la capacidad de crear filtros y consultas medianamente complejas de forma nativa. Otra ventaja quizá la más relevante, es que el desarrollador no tiene que preocuparse por aprender las sutilezas de las diferencias entre motores de bases de datos. Los ORM son agnósticos a una base de datos específica y mapean perfectamente bien a cualquier tipo de base de datos simplemente switcheando el driver, pero esto además permite patrones como el *singleton* donde un solo modelo puede estar mapeado a más de un tipo de base de dato sin la necesidad de cambiar el código.

Por otra parte, una de las desventajas importantes es que aunque la convención es bastante universal, los ORM aún trabajan bajo estas y tienen una manera bastante opinada de cómo hacer las tablas y las relaciones entre tablas además de que los métodos que expone son una carga cognitiva que debe ser aprendida. Otra desventaja clara, es que es una capa extra en nuestra aplicación afectando potencialmente su performance comparado contra queries directas a la BD.

3. ¿Qué es un modelo en el contexto de un ORM como Sequelize?

Un modelo es el patrón conceptual y sintáctico que representa una tabla, basado en alguna clase. En ORM como Hibernate esta abstracción es sumamente clara porque "vemos" la clase de la que se origina el `/repository` pero en Node, Sequelize nos permite tanto usar un objeto con `Sequelize.define()` como con `class MiClase extends Model {}` que es lo que en última instancia realiza Sequelize internamente incluso en el primer caso.

4. ¿Qué son las relaciones entre modelos y cómo se gestionan en Sequelize?

En pocas palabras, las "relaciones" son simplemente abstracciones a manera de funciones que Sequelize expone para implementar las relaciones que es establecen entre las tablas, los típicos como el 1:N o N:M, por ejemplo. Una vez creadas las instancias de los modelos, se establecen sus relaciones a través de estas funciones como por ejemplo `MiModelo.define().hasMany(MiOtroModelo)` o `MiModelo.define().belongsTo(MiOtroModelo)`, supuesto que ambas son objetos Sequelize.

## Requerimientos adicionales

- **Manejo de errores**: Implementar manejo básico de errores para las operaciones CRUD (ej. qué hacer si el producto no existe al intentar actualizar o eliminar).
- **Documentación del proceso**: Los estudiantes deben documentar cómo se configuró Sequelize, cómo se definieron los modelos, y cómo se realizaron las operaciones CRUD.
- **Explicación sobre las propiedades de los modelos**: Explicar cómo se definieron los atributos del modelo y qué tipos de datos se eligieron para cada atributo.
