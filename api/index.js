/*
 * ========================================
 * CONFIGURACIÓN PRINCIPAL DE LA API (api/index.js)
 * ========================================
 * 
 * Este es el archivo CENTRAL de configuración de nuestra aplicación Express.
 * Aquí se configura todo lo necesario para que la API funcione correctamente.
 * 
 * CONCEPTOS CLAVE:
 * - Express: Framework web para Node.js que facilita crear APIs
 * - Middleware: Funciones que se ejecutan entre la petición y la respuesta
 * - CORS: Permite que navegadores accedan a la API desde otros dominios
 * - Archivos estáticos: Servir HTML, CSS, JS directamente
 */

// ========================================
// CONFIGURACIÓN DE VARIABLES DE ENTORNO
// ========================================

// IMPORTANTE: dotenv debe configurarse ANTES de importar otros módulos
// que puedan necesitar variables de entorno
import dotenv from 'dotenv';
dotenv.config();

// ========================================
// IMPORTACIONES PRINCIPALES
// ========================================

// Express: El framework web principal para crear la API
import express from "express";

// CORS: Cross-Origin Resource Sharing
// Permite que navegadores web accedan a nuestra API desde otros dominios
// Sin esto, un sitio web en ejemplo.com no podría usar nuestra API
import cors from "cors";

// Utilidades para manejar rutas de archivos en ES modules
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// ========================================
// IMPORTACIONES DE NUESTRA APLICACIÓN
// ========================================

// Función para conectar a la base de datos MongoDB
import connectDB from '../config/db.js';

// Routers que manejan las rutas específicas de cada recurso
import userRoutes from '../routes/userRoutes.js';
import productRoutes from '../routes/productRoutes.js';

// ========================================
// CONFIGURACIÓN DE RUTAS DE ARCHIVOS (ES MODULES)
// ========================================

// En ES modules, no tenemos __dirname disponible automáticamente
// Necesitamos recrearlo manualmente para poder servir archivos estáticos

// fileURLToPath convierte la URL del módulo actual a una ruta de archivo
const __filename = fileURLToPath(import.meta.url);

// dirname obtiene el directorio que contiene el archivo actual
const __dirname = dirname(__filename);

// ========================================
// CREACIÓN DE LA APLICACIÓN EXPRESS
// ========================================

// express() crea una nueva aplicación Express
// Esta aplicación manejará todas las peticiones HTTP
=======

const app = express();

// ========================================
// CONFIGURACIÓN DE MIDDLEWARE
// ========================================

/**
 * MIDDLEWARE: Funciones que se ejecutan en cada petición
 * Se ejecutan en el ORDEN que se definen
 * Cada middleware puede:
 * - Modificar req (request) y res (response)
 * - Ejecutar código
 * - Terminar el ciclo petición-respuesta
 * - Llamar al siguiente middleware
 */

// ----------------------------------------
// 1. MIDDLEWARE PARA PARSEAR JSON
// ----------------------------------------

// express.json() permite que Express entienda datos JSON en el body de las peticiones
// Sin esto, req.body sería undefined cuando el cliente envía JSON
// Ejemplo: POST /api/users con {"nombre": "Juan"} → req.body = {nombre: "Juan"}
app.use(express.json());

// ----------------------------------------
// 2. MIDDLEWARE CORS
// ----------------------------------------

// cors() habilita Cross-Origin Resource Sharing
// Permite que navegadores web accedan a nuestra API desde otros dominios
// Sin esto, una página web en https://mitienda.com no podría usar nuestra API
// 
// CORS resuelve el error: "Access to fetch at 'API_URL' from origin 'WEBSITE_URL' 
// has been blocked by CORS policy"
app.use(cors());

// ----------------------------------------
// 3. MIDDLEWARE PARA ARCHIVOS ESTÁTICOS
// ----------------------------------------

// express.static() sirve archivos estáticos (HTML, CSS, JS, imágenes)
// join(__dirname, '../public') construye la ruta al directorio public
// Esto permite acceder a archivos como:
// - http://localhost:5000/index.html → sirve public/index.html
// - http://localhost:5000/products.css → sirve public/products.css
app.use(express.static(join(__dirname, '../public')));

// ========================================
// CONEXIÓN A LA BASE DE DATOS
// ========================================

// connectDB() establece la conexión con MongoDB
// .catch(console.error) captura cualquier error de conexión y lo muestra
// La conexión es asíncrona, pero no bloqueamos el inicio del servidor
connectDB().catch(console.error);

// ========================================
// CONFIGURACIÓN DE RUTAS DE LA API
// ========================================
=======
const MENSAJE = process.env.MENSAJE;
app.get('/', (req, res) => {
    res.send("Pagina principal");
});
app.get('/contacto', (req, res) => {
    res.send("Pagina de contacto");
});
export default app;

/**
 * MONTAJE DE ROUTERS
 * 
 * app.use(prefijo, router) monta un router en un prefijo específico
 * Todas las rutas del router se prefijan automáticamente
 */

// ----------------------------------------
// RUTAS DE PRODUCTOS
// ----------------------------------------

// Monta productRoutes en '/api/products'
// Esto significa que todas las rutas de productRoutes se prefijan con '/api/products'
// Ejemplos:
// - router.get('/', ...) → GET /api/products/
// - router.get('/:id', ...) → GET /api/products/:id
// - router.post('/', ...) → POST /api/products/
app.use('/api/products', productRoutes);

// ----------------------------------------
// RUTAS DE USUARIOS
// ----------------------------------------

// Monta userRoutes en '/api/users'
// Ejemplos de rutas resultantes:
// - GET /api/users/ → Obtener todos los usuarios
// - GET /api/users/123 → Obtener usuario con ID 123
// - POST /api/users/ → Crear nuevo usuario
// - PUT /api/users/123 → Actualizar usuario con ID 123
// - DELETE /api/users/123 → Eliminar usuario con ID 123
app.use('/api/users', userRoutes);

// ========================================
// EXPORTACIÓN DE LA APLICACIÓN
// ========================================

// Exportamos la aplicación configurada para que server.js pueda usarla
// server.js se encarga únicamente de iniciar el servidor en un puerto
export default app;

/*
 * ========================================
 * NOTAS:
 * ========================================
 * 
 * 1. ¿QUÉ ES EXPRESS?
 *    Express es un framework web minimalista para Node.js que:
 *    - Simplifica la creación de servidores web
 *    - Maneja rutas (URLs) de forma fácil
 *    - Proporciona middleware para funcionalidades comunes
 *    - Es muy popular y tiene gran comunidad
 * 
 * 2. ¿QUÉ ES MIDDLEWARE?
 *    Son funciones que se ejecutan durante el ciclo de vida de una petición:
 *    
 *    Cliente → Middleware 1 → Middleware 2 → Controlador → Respuesta
 *    
 *    Ejemplos de middleware:
 *    - express.json(): Parsea JSON del body
 *    - cors(): Habilita CORS
 *    - express.static(): Sirve archivos estáticos
 *    - Autenticación: Verifica si el usuario está logueado
 *    - Logging: Registra todas las peticiones
 * 
 * 3. ¿QUÉ ES CORS Y POR QUÉ ES NECESARIO?
 *    CORS (Cross-Origin Resource Sharing) es una política de seguridad de navegadores.
 *    
 *    SIN CORS:
 *    - Una página web en dominio-a.com NO puede hacer peticiones a api.dominio-b.com
 *    - Esto protege contra ataques maliciosos
 *    
 *    CON CORS:
 *    - El servidor (nuestra API) dice: "Permito peticiones desde otros dominios"
 *    - Los navegadores permiten las peticiones
 * 
 * 4. ARCHIVOS ESTÁTICOS:
 *    express.static() permite servir archivos directamente:
 *    - HTML: Páginas web
 *    - CSS: Estilos
 *    - JS: Scripts del frontend
 *    - Imágenes: PNG, JPG, etc.
 *    
 *    Sin esto, solo podrías servir datos JSON, no páginas web completas.
 * 
 * 5. SEPARACIÓN DE RESPONSABILIDADES:
 *    
 *    server.js:
 *    - Inicia el servidor
 *    - Configura el puerto
 *    - Maneja el arranque
 *    
 *    api/index.js (este archivo):
 *    - Configura Express
 *    - Define middleware
 *    - Monta rutas
 *    - Conecta base de datos
 * 
 * 6. ORDEN DE MIDDLEWARE IMPORTA:
 *    Los middleware se ejecutan en el orden que se definen:
 *    
 *    CORRECTO:
 *    app.use(express.json());  // Parsea JSON primero
 *    app.use('/api/users', userRoutes);  // Luego maneja rutas
 *    
 *    PROBLEMÁTICO:
 *    app.use('/api/users', userRoutes);  // req.body será undefined
 *    app.use(express.json());  // Demasiado tarde
 * 
 * 7. ESTRUCTURA DE URLS RESULTANTE:
 *    Con esta configuración, las URLs finales son:
 *    
 *    PRODUCTOS:
 *    - GET /api/products → Listar productos
 *    - POST /api/products → Crear producto
 *    - GET /api/products/123 → Obtener producto 123
 *    - PUT /api/products/123 → Actualizar producto 123
 *    - DELETE /api/products/123 → Eliminar producto 123
 *    
 *    USUARIOS:
 *    - GET /api/users → Listar usuarios
 *    - POST /api/users → Crear usuario
 *    - GET /api/users/123 → Obtener usuario 123
 *    - PUT /api/users/123 → Actualizar usuario 123
 *    - DELETE /api/users/123 → Eliminar usuario 123
 *    
 *    ARCHIVOS ESTÁTICOS:
 *    - GET / → public/index.html
 *    - GET /products.html → public/products.html
 *    - GET /styles.css → public/styles.css
 * 
 * 8. VARIABLES DE ENTORNO:
 *    dotenv.config() debe llamarse ANTES de importar otros módulos
 *    porque esos módulos pueden necesitar process.env.VARIABLE_NAME
 *    
 *    Ejemplo de archivo .env:
 *    MONGODB_URL=mongodb://localhost:27017/miapp
 *    PORT=5000
 *    JWT_SECRET=mi_clave_secreta
 * 
 * 9. ESCALABILIDAD:
 *    Esta estructura permite fácilmente:
 *    - Agregar nuevos recursos (ej: /api/orders)
 *    - Añadir middleware global (autenticación, logging)
 *    - Configurar diferentes entornos (desarrollo, producción)
 *    - Implementar versionado de API (ej: /api/v1/, /api/v2/)
 */
