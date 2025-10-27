# Guía de Testing - M7 AE5 Grupal

Esta guía te ayudará a probar todas las funcionalidades CRUD implementadas en el proyecto.

## Prerequisitos

1. **Base de datos PostgreSQL** ejecutándose
2. **Archivo .env** configurado (copia de .env.example)
3. **Base de datos "inventario"** creada manualmente
4. **Dependencias instaladas**: `npm install`

## Configuración Inicial

1. Crea tu archivo `.env`:
```bash
cp .env.example .env
```

2. Edita `.env` con tus credenciales:
```env
DB_USER=tu_usuario
DB_PASSWORD=tu_contraseña
DB_HOST=localhost
DB_PORT=5432
DB_NAME=producto_db
```

3. Crea la base de datos en PostgreSQL:
```sql
CREATE DATABASE producto_db [WITH OWNER=tu_usuario_dedicado];
```

4. Instala dependencias:
```bash
npm install express
npm start
# Luego visita: `http://localhost:3000`
# O ejecuta la demostración automática si andas con flojera:
npm run demo
```

## Endpoints API para testar con Postman, Bruno, o lo que te de la gana

```bash
# Muestra información de todos los endpoints disponibles.
GET http://localhost:3000/

# Crear un producto
POST http://localhost:3000/api/productos
Content-Type: application/json

{
  "nombre": "Laptop Gaming",
  "descripcion": "Laptop para gaming con RTX 4060",
  "precio": 1299.99,
  "cantidad": 10
}

# Obtener Todos los Productos
GET http://localhost:3000/api/productos

# Obtener Producto por ID
GET http://localhost:3000/api/productos/1


# Actualizar Producto
PUT http://localhost:3000/api/productos/1
Content-Type: application/json

{
  "precio": 1199.99,
  "cantidad": 8
}

# Eliminar Producto
DELETE http://localhost:3000/api/productos/1

# Demo completa
POST http://localhost:3000/api/demo
```

## Endpoints API para testar con cURL (o algo fancy como cURLIE)

### Crear producto:
```bash
curl -X POST http://localhost:3000/api/productos \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Mouse Gaming",
    "descripcion": "Mouse gaming RGB con 16000 DPI",
    "precio": 79.99,
    "cantidad": 25
  }'

# Obtener todos los productos:
curl http://localhost:3000/api/productos

# Obtener producto específico:
curl http://localhost:3000/api/productos/1

# Actualizar producto:
curl -X PUT http://localhost:3000/api/productos/1 \
  -H "Content-Type: application/json" \
  -d '{
    "precio": 69.99,
    "cantidad": 30
  }'

# Eliminar producto:
curl -X DELETE http://localhost:3000/api/productos/1
```