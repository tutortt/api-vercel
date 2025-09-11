/*
 * ========================================
 * RUTAS DE PRODUCTOS (productRoutes.js)
 * ========================================
 * 
 * Este archivo define las RUTAS (endpoints) para manejar productos.
 * 
 * CONCEPTOS CLAVE:
 * - Similar a userRoutes.js pero para productos
 * - Demuestra el patrón RESTful aplicado a diferentes recursos
 * - Muestra cómo organizar rutas de manera consistente
 */

// ========================================
// IMPORTACIONES
// ========================================

// Importamos Express Router para crear rutas modulares
import express from 'express';

// Importamos todas las funciones del controlador de productos
// Nota: Aquí usamos destructuring porque productController usa export directo
import {
    createProduct,      // Función para crear productos
    getAllProducts,     // Función para obtener todos los productos
    getProductById,     // Función para obtener un producto específico
    updateProduct,      // Función para actualizar productos
    deleteProduct       // Función para eliminar productos
} from '../controllers/productController.js';

// ========================================
// CREACIÓN DEL ROUTER
// ========================================

// Creamos un nuevo router específico para productos
// Este router manejará todas las rutas relacionadas con productos
const router = express.Router();

// ========================================
// DEFINICIÓN DE RUTAS - PATRÓN RESTful PARA PRODUCTOS
// ========================================

/**
 * RUTA: POST /api/products
 * PROPÓSITO: Crear un nuevo producto
 * MÉTODO HTTP: POST (para CREAR recursos)
 * DATOS ESPERADOS EN req.body:
 * {
 *   "name": "Laptop Gaming",
 *   "description": "Laptop para gaming de alta gama",
 *   "price": 1299.99,
 *   "inStock": true
 * }
 * 
 * RESPUESTA ESPERADA: 201 Created + datos del producto creado
 */
router.post('/', createProduct);

/**
 * RUTA: GET /api/products
 * PROPÓSITO: Obtener todos los productos
 * MÉTODO HTTP: GET (para LEER datos)
 * PARÁMETROS: Ninguno
 * 
 * CASOS DE USO:
 * - Mostrar catálogo de productos en una tienda online
 * - Listar productos en panel de administración
 * - Obtener inventario completo
 * 
 * RESPUESTA ESPERADA: 200 OK + array de productos
 */
router.get('/', getAllProducts);

/**
 * RUTA: GET /api/products/:id
 * PROPÓSITO: Obtener un producto específico por su ID
 * MÉTODO HTTP: GET (para LEER datos)
 * PARÁMETRO: :id (ID del producto en la URL)
 * 
 * EJEMPLOS DE USO:
 * - GET /api/products/507f1f77bcf86cd799439011
 * - Mostrar página de detalles de producto
 * - Verificar información antes de comprar
 * 
 * RESPUESTA ESPERADA: 200 OK + datos del producto | 404 Not Found
 */
router.get('/:id', getProductById);

/**
 * RUTA: PUT /api/products/:id
 * PROPÓSITO: Actualizar un producto existente
 * MÉTODO HTTP: PUT (para ACTUALIZAR recursos completos)
 * PARÁMETRO: :id (ID del producto a actualizar)
 * DATOS: Nuevos datos del producto en req.body
 * 
 * EJEMPLO DE DATOS:
 * {
 *   "name": "Laptop Gaming Pro",
 *   "description": "Laptop gaming actualizada",
 *   "price": 1399.99,
 *   "inStock": false
 * }
 * 
 * RESPUESTA ESPERADA: 200 OK + producto actualizado | 404 Not Found
 */
router.put('/:id', updateProduct);

/**
 * RUTA: DELETE /api/products/:id
 * PROPÓSITO: Eliminar un producto
 * MÉTODO HTTP: DELETE (para ELIMINAR recursos)
 * PARÁMETRO: :id (ID del producto a eliminar)
 * 
 * CASOS DE USO:
 * - Remover productos descontinuados
 * - Limpiar inventario
 * - Eliminar productos por error
 * 
 * IMPORTANTE: Esta operación es IRREVERSIBLE
 * RESPUESTA ESPERADA: 200 OK + mensaje de confirmación | 404 Not Found
 */
router.delete('/:id', deleteProduct);

// ========================================
// EXPORTACIÓN DEL ROUTER
// ========================================

// Exportamos el router para que sea usado en api/index.js
// Se montará con el prefijo '/api/products'
export default router;

/*
 * ========================================
 * NOTAS EDUCATIVAS:
 * ========================================
 * 
 * 1. COMPARACIÓN CON userRoutes.js:
 *    
 *    SIMILITUDES:
 *    ✅ Mismo patrón RESTful (GET, POST, PUT, DELETE)
 *    ✅ Misma estructura de rutas
 *    ✅ Uso de parámetros dinámicos (:id)
 *    ✅ Separación de responsabilidades (rutas vs controladores)
 *    
 *    DIFERENCIAS:
 *    🔄 Orden de las rutas (POST primero vs GET primero)
 *    🔄 Estilo de importación (destructuring vs import individual)
 *    🔄 Nombres de funciones (createProduct vs createUser)
 * 
 * 2. ¿POR QUÉ EL ORDEN DE RUTAS IMPORTA?
 *    Express evalúa las rutas en el orden que se definen:
 *    
 *    ❌ PROBLEMÁTICO:
 *    router.get('/:id', getProductById);  // Esta captura TODO
 *    router.get('/featured', getFeatured); // Nunca se ejecuta
 *    
 *    ✅ CORRECTO:
 *    router.get('/featured', getFeatured); // Rutas específicas primero
 *    router.get('/:id', getProductById);   // Rutas dinámicas después
 * 
 * 3. PATRÓN RESTful COMPLETO PARA PRODUCTOS:
 *    
 *    Recurso: products
 *    - POST /products → Crear producto
 *    - GET /products → Listar todos los productos
 *    - GET /products/:id → Obtener producto específico
 *    - PUT /products/:id → Actualizar producto completo
 *    - PATCH /products/:id → Actualizar producto parcial (no implementado)
 *    - DELETE /products/:id → Eliminar producto
 * 
 * 4. RUTAS ADICIONALES QUE PODRÍAS AGREGAR:
 *    
 *    // Filtros y búsquedas
 *    router.get('/search', searchProducts);
 *    router.get('/category/:category', getProductsByCategory);
 *    router.get('/price-range/:min/:max', getProductsByPriceRange);
 *    
 *    // Operaciones especiales
 *    router.patch('/:id/stock', updateStock);
 *    router.get('/featured', getFeaturedProducts);
 *    router.get('/on-sale', getProductsOnSale);
 * 
 * 5. MIDDLEWARE ESPECÍFICO PARA PRODUCTOS:
 *    
 *    // Validación de datos
 *    router.post('/', validateProductData, createProduct);
 *    
 *    // Autorización (solo admin puede crear/editar/eliminar)
 *    router.post('/', requireAdmin, createProduct);
 *    router.put('/:id', requireAdmin, updateProduct);
 *    router.delete('/:id', requireAdmin, deleteProduct);
 *    
 *    // Logging de operaciones
 *    router.use(logProductOperations);
 * 
 * 6. EJEMPLOS DE PETICIONES CON CURL:
 *    
 *    # Crear producto
 *    curl -X POST http://localhost:5000/api/products \
 *      -H "Content-Type: application/json" \
 *      -d '{"name":"Laptop","description":"Gaming laptop","price":1299.99}'
 *    
 *    # Obtener todos los productos
 *    curl http://localhost:5000/api/products
 *    
 *    # Obtener producto específico
 *    curl http://localhost:5000/api/products/507f1f77bcf86cd799439011
 *    
 *    # Actualizar producto
 *    curl -X PUT http://localhost:5000/api/products/507f1f77bcf86cd799439011 \
 *      -H "Content-Type: application/json" \
 *      -d '{"price":1199.99}'
 *    
 *    # Eliminar producto
 *    curl -X DELETE http://localhost:5000/api/products/507f1f77bcf86cd799439011
 * 
 * 7. CÓDIGOS DE ESTADO HTTP ESPERADOS:
 *    
 *    POST /products:
 *    - 201 Created: Producto creado exitosamente
 *    - 400 Bad Request: Datos inválidos o incompletos
 *    
 *    GET /products:
 *    - 200 OK: Lista de productos (puede estar vacía)
 *    
 *    GET /products/:id:
 *    - 200 OK: Producto encontrado
 *    - 404 Not Found: Producto no existe
 *    
 *    PUT /products/:id:
 *    - 200 OK: Producto actualizado
 *    - 404 Not Found: Producto no existe
 *    - 400 Bad Request: Datos inválidos
 *    
 *    DELETE /products/:id:
 *    - 200 OK: Producto eliminado
 *    - 404 Not Found: Producto no existe
 * 
 * 8. BUENAS PRÁCTICAS IMPLEMENTADAS:
 *    ✅ Rutas consistentes y predecibles
 *    ✅ Métodos HTTP apropiados para cada operación
 *    ✅ Separación clara entre rutas y lógica de negocio
 *    ✅ Importaciones organizadas y comentadas
 *    ✅ Documentación clara de cada endpoint
 * 
 * 9. ESCALABILIDAD Y MANTENIMIENTO:
 *    - Fácil agregar nuevas rutas siguiendo el mismo patrón
 *    - Controladores separados facilitan testing
 *    - Estructura predecible para otros desarrolladores
 *    - Posible agregar middleware sin cambiar controladores
 */
