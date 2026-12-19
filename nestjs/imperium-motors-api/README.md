# Imperium Motors API

API REST de aprendizaje para administrar categorías de motocicletas y motocicletas usando NestJS, TypeORM y PostgreSQL.

## Modelo de datos

- `categories` es la tabla padre. Una categoría tiene muchas motocicletas.
- `motorcycles` es la tabla hija y contiene la clave foránea `category_id`. Cada motocicleta pertenece a una categoría.
- La API contiene dos módulos CRUD: `categories` y `motorcycles`.

La categoría no se puede borrar mientras tenga motocicletas asociadas. Primero reasigna o elimina las motocicletas hijas.

## Configuración

1. Instala PostgreSQL y crea una base llamada `imperium_motors`.
2. Copia `.env.example` a `.env` y ajusta usuario, contraseña y base de datos.
3. Instala dependencias y ejecuta la aplicación:

```bash
npm install
npm run start:dev
```

Con `DB_SYNCHRONIZE=true`, TypeORM crea las tablas desde las entidades al iniciar. Es una opción de aprendizaje; no debe habilitarse en producción, donde se deben usar migraciones.

La API escucha en `http://localhost:3000/api`.

## Rutas CRUD

### Categorías

- `POST /api/categories`
- `GET /api/categories`
- `GET /api/categories/:id`
- `PATCH /api/categories/:id`
- `DELETE /api/categories/:id`

Ejemplo de categoría:

```json
{
  "name": "Urbana",
  "description": "Motocicletas para recorridos por la ciudad"
}
```

### Motocicletas

- `POST /api/motorcycles`
- `GET /api/motorcycles`
- `GET /api/motorcycles/:id`
- `PATCH /api/motorcycles/:id`
- `DELETE /api/motorcycles/:id`

Ejemplo de motocicleta:

```json
{
  "model": "Honda CB125F",
  "brand": "Honda",
  "plate": "IM-125-A",
  "displacement": 125,
  "price": 2200,
  "status": "available",
  "categoryId": "UUID_DE_CATEGORIA"
}
```

Estados aceptados: `available`, `reserved` y `maintenance`.

## Comprobaciones

```bash
npm run build
npm test
```