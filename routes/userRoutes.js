/*
 * ========================================
 * RUTAS DE USUARIOS (userRoutes.js)
 * ========================================
 * 
 * Este archivo define las RUTAS (endpoints) para manejar usuarios.
 * 
 * CONCEPTOS CLAVE:
 * - Ruta: Una URL específica que el cliente puede visitar
 * - Endpoint: Punto de acceso a la API (combinación de método HTTP + ruta)
 * - Router: Organizador de rutas relacionadas
 * - Middleware: Funciones que se ejecutan antes de la respuesta final
 */

// ========================================
// IMPORTACIONES
// ========================================

// Express Router nos permite crear un "mini-aplicación" con sus propias rutas
// Es como crear un módulo de rutas que luego se conecta a la aplicación principal
import express from 'express';

// Importamos todas las funciones del controlador de usuarios
// Estas funciones contienen la lógica de negocio para cada operación
import { getUsers, getUserById, createUser, updateUser, deleteUser } from '../controllers/userController.js';

// ========================================
// CREACIÓN DEL ROUTER
// ========================================

// express.Router() crea un nuevo router
// Un router es como un "sub-servidor" que maneja un grupo específico de rutas
const router = express.Router();

// ========================================
// DEFINICIÓN DE RUTAS - OPERACIONES CRUD
// ========================================

/**
 * RUTA: GET /api/users
 * PROPÓSITO: Obtener todos los usuarios
 * CUÁNDO SE USA: Para mostrar una lista de todos los usuarios
 * EJEMPLO DE USO: Página de administración, listado de usuarios
 */
// router.get(ruta, función_controlador)
// '/' significa la ruta base, que se combina con el prefijo en api/index.js
// Resultado final: GET /api/users/
router.get('/', getUsers);

/**
 * RUTA: GET /api/users/:id
 * PROPÓSITO: Obtener un usuario específico por su ID
 * PARÁMETRO: :id es un parámetro dinámico (puede ser cualquier valor)
 * EJEMPLOS:
 * - GET /api/users/123abc → req.params.id = "123abc"
 * - GET /api/users/507f1f77bcf86cd799439011 → req.params.id = "507f1f77bcf86cd799439011"
 */
router.get('/:id', getUserById);

/**
 * RUTA: POST /api/users
 * PROPÓSITO: Crear un nuevo usuario
 * MÉTODO HTTP: POST se usa para CREAR recursos
 * DATOS: Los datos del nuevo usuario vienen en req.body
 * EJEMPLO DE DATOS:
 * {
 *   "nombre": "Juan Pérez",
 *   "email": "juan@email.com",
 *   "celular": "555-1234",
 *   "avatar": "https://ejemplo.com/avatar.jpg"
 * }
 */
router.post('/', createUser);

/**
 * RUTA: PUT /api/users/:id
 * PROPÓSITO: Actualizar un usuario existente
 * MÉTODO HTTP: PUT se usa para ACTUALIZAR recursos completos
 * PARÁMETRO: :id identifica qué usuario actualizar
 * DATOS: Los nuevos datos vienen en req.body
 * EJEMPLO: PUT /api/users/123abc con datos en el body
 */
router.put('/:id', updateUser);

/**
 * RUTA: DELETE /api/users/:id
 * PROPÓSITO: Eliminar un usuario
 * MÉTODO HTTP: DELETE se usa para ELIMINAR recursos
 * PARÁMETRO: :id identifica qué usuario eliminar
 * EJEMPLO: DELETE /api/users/123abc
 * IMPORTANTE: Esta operación es irreversible
 */
router.delete('/:id', deleteUser);

// ========================================
// EXPORTACIÓN DEL ROUTER
// ========================================

// Exportamos el router para que pueda ser usado en api/index.js
// Allí se montará con el prefijo '/api/users'
export default router;

/*
 * ========================================
 * NOTAS:
 * ========================================
 * 
 * 1. ¿QUÉ ES UNA RUTA (ROUTE)?
 *    Es como una "dirección" en tu API donde los clientes pueden hacer peticiones.
 *    Ejemplo: /api/users es la dirección para acceder a usuarios.
 * 
 * 2. MÉTODOS HTTP Y SU PROPÓSITO:
 *    - GET: LEER datos (no modifica nada)
 *    - POST: CREAR nuevos recursos
 *    - PUT: ACTUALIZAR recursos existentes (reemplaza completamente)
 *    - PATCH: ACTUALIZAR parcialmente (solo algunos campos)
 *    - DELETE: ELIMINAR recursos
 * 
 * 3. ¿QUÉ SON LOS PARÁMETROS DE RUTA (:id)?
 *    Son "variables" en la URL que pueden cambiar:
 *    - /users/:id → :id puede ser 123, abc, 507f1f77bcf86cd799439011, etc.
 *    - /users/:userId/posts/:postId → Múltiples parámetros
 *    Se acceden con req.params.nombreParametro
 * 
 * 4. PATRÓN RESTful IMPLEMENTADO:
 *    REST (Representational State Transfer) es un estilo de arquitectura:
 *    
 *    Recurso: users
 *    - GET /users → Listar todos
 *    - GET /users/:id → Obtener uno específico
 *    - POST /users → Crear nuevo
 *    - PUT /users/:id → Actualizar existente
 *    - DELETE /users/:id → Eliminar
 * 
 * 5. ¿POR QUÉ SEPARAR RUTAS Y CONTROLADORES?
 *    - RUTAS: Se encargan solo de definir endpoints y conectar con controladores
 *    - CONTROLADORES: Contienen la lógica de negocio
 *    - BENEFICIOS: Código más organizado, fácil de mantener y testear
 * 
 * 6. FLUJO DE UNA PETICIÓN:
 *    1. Cliente hace petición: GET /api/users/123
 *    2. Express encuentra la ruta: router.get('/:id', ...)
 *    3. Extrae parámetros: req.params.id = "123"
 *    4. Ejecuta controlador: getUserById(req, res)
 *    5. Controlador consulta base de datos
 *    6. Controlador envía respuesta: res.json(usuario)
 *    7. Cliente recibe respuesta
 * 
 * 7. EJEMPLOS DE USO CON HERRAMIENTAS:
 *    
 *    Con curl:
 *    - curl http://localhost:5000/api/users (GET todos)
 *    - curl http://localhost:5000/api/users/123 (GET uno)
 *    - curl -X POST -H "Content-Type: application/json" -d '{"nombre":"Juan"}' http://localhost:5000/api/users
 *    
 *    Con Postman:
 *    - Crear colección "Users API"
 *    - Agregar requests para cada endpoint
 *    - Probar diferentes métodos HTTP
 * 
 * 8. CÓDIGOS DE RESPUESTA ESPERADOS:
 *    - GET /users → 200 (OK) + lista de usuarios
 *    - GET /users/123 → 200 (OK) + usuario | 404 (Not Found)
 *    - POST /users → 201 (Created) + nuevo usuario | 400 (Bad Request)
 *    - PUT /users/123 → 200 (OK) + usuario actualizado | 404 (Not Found)
 *    - DELETE /users/123 → 200 (OK) + mensaje | 404 (Not Found)
 * 
 * 9. MIDDLEWARE EN RUTAS (CONCEPTOS AVANZADOS):
 *    Podrías agregar middleware específico:
 *    - router.get('/', authenticateUser, getUsers) → Autenticación
 *    - router.post('/', validateUserData, createUser) → Validación
 *    - router.delete('/:id', requireAdmin, deleteUser) → Autorización
 */
