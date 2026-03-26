# PokéTienda

## Estructura

- `backend/`: API REST con JWT, roles, productos (Pokémon), usuarios y mochila (carrito).
- `frontend/`: aplicación SPA hecha con Vite + Svelte 5.

## Requisitos

- Node.js 20+ (recomendado 22 o superior)
- MongoDB
- Redis (opcional, funciona sin él)

## Backend - ejecución

1. Entrar en `backend/`
2. Instalar dependencias:
   - `npm install`
3. Crear entorno:
   - Copiar `.env.example` a `.env` y configurar la URI de MongoDB
4. (Opcional) seed de Pokémon iniciales:
   - `npm run seed`
   - Carga 30 Pokémon con imágenes oficiales en la base de datos
5. Ejecutar:
   - `npm run dev`

Servidor por defecto: `http://localhost:3000`

## Frontend - ejecución

1. Entrar en `frontend/`
2. Instalar dependencias:
   - `npm install`
3. Ejecutar:
   - `npm run dev`

Frontend por defecto: `http://localhost:5173`

## Endpoints del backend usados

- Auth:
  - `POST /api/login`
  - `POST /api/register`
- Productos (Pokémon):
  - `GET /api/productos`
  - `POST /api/productos` (admin)
  - `PUT /api/productos/:id` (admin)
  - `DELETE /api/productos/:id` (admin)
- Mochila (Carrito):
  - `GET /api/cart`
  - `POST /api/cart/add`
  - `DELETE /api/cart/:productId`
- Usuarios (Entrenadores):
  - `GET /api/users` (admin)
  - `POST /api/users` (admin)
  - `PUT /api/users/:id` (admin)
  - `DELETE /api/users/:id` (admin)

## Runes de Svelte 5 usadas

### `$state()`
- Estado de sesión — token JWT y datos del usuario (`frontend/src/stores/session.svelte.js`)
- Estado de UI/toasts para notificaciones globales (`frontend/src/stores/ui.svelte.js`)
- Estado local en cada página: formularios, listas, loading, modales (`frontend/src/pages/*.svelte`)

### `$derived()`
- `isAuthenticated`, `isAdmin`, `currentUser` derivados del token en `session.svelte.js`
- `filteredProducts` — lista filtrada de Pokémon sin recargar la API (`ProductsPage.svelte`)
- `productCount` — contador derivado de productos filtrados (`ProductsPage.svelte`)
- `statusText`, `statusClass` — estado activo/no activo derivado (`ProductCard.svelte`)
- `total` — total derivado del carrito/mochila (`CartPage.svelte`)
- `isEditing` — derivado que indica si estamos editando o creando (`ProductForm.svelte`, `UserForm.svelte`)
- `imageUrl` — URL de imagen derivada del producto (`ProductCard.svelte`, `ProductDetailsModal.svelte`)
- `title` — título de página derivado de la ruta actual (`App.svelte`)

### `$effect()`
- Carga reactiva de datos al montar cada página: productos, carrito, usuarios
- Guardia de navegación: redirige al login si no hay token, y a la Pokédex si ya estás autenticado (`App.svelte`)
- Sincronización de formulario con el producto/usuario que se está editando (`ProductForm.svelte`, `UserForm.svelte`)

### `$props()`
- Definición de props en todos los componentes reutilizables:
  - `NavBar` — recibe `currentPath` y `onNavigate`
  - `ProductCard` — recibe `product`, `canManage`, `onAddToCart`, `onEdit`, `onDelete`, `onOpenDetails`
  - `ProductForm` — recibe `initialProduct`, `loading`, `onSave`, `onCancel`
  - `ProductDetailsModal` — recibe `product`, `onClose`
  - `UserForm` — recibe `initialUser`, `loading`, `onSave`, `onCancel`
  - `ToastList` — recibe `toasts`
  - `LoginPage` — recibe `onSuccess`
  - `ProfilePage` — recibe `onNavigate`
- Comunicación padre-hijo con callbacks: `onSave`, `onDelete`, `onNavigate`, `onAddToCart`, `onClose`, etc.

## Funcionalidad implementada

- Login/registro con JWT y gestión de sesión
- Persistencia de sesión en localStorage con logout completo
- Navegación SPA con rutas privadas y control por rol (admin/user)
- CRUD de Pokémon (productos) con detalle en modal y estado activo/no activo
- Búsqueda en backend + filtro local derivado
- Mochila (carrito) funcional con total derivado
- Administración de entrenadores (usuarios) — solo para rol admin
- UI responsive con tema Pokémon oscuro, feedback de carga, toasts y confirmaciones
