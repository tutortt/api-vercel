/*
 * ========================================
 * ARCHIVO PRINCIPAL DEL SERVIDOR (server.js)
 * ========================================
 * 
 * Este es el punto de entrada principal de nuestra aplicación.
 * Su función es inicializar y arrancar el servidor web.
 * 
 * CONCEPTOS CLAVE:
 * - Este archivo se ejecuta cuando iniciamos la aplicación con "npm start"
 * - Configura las variables de entorno y arranca el servidor
 * - Delega la configuración principal a api/index.js
 */

// ========================================
// IMPORTACIONES (ES Modules)
// ========================================

// dotenv: Librería que nos permite leer variables de entorno desde un archivo .env
// Las variables de entorno son configuraciones que pueden cambiar según el ambiente
// (desarrollo, producción, etc.) sin modificar el código
import dotenv from "dotenv";

// Importamos la configuración principal de nuestra aplicación desde api/index.js
// Este archivo contiene toda la configuración de Express, rutas, middleware, etc.
import app from "./api/index.js";

// ========================================
// CONFIGURACIÓN DE VARIABLES DE ENTORNO
// ========================================

// dotenv.config() lee el archivo .env y carga las variables en process.env
// Esto nos permite acceder a configuraciones como la URL de la base de datos,
// puertos, claves secretas, etc.
dotenv.config();

// ========================================
// CONFIGURACIÓN DEL PUERTO
// ========================================

// Definimos en qué puerto va a "escuchar" nuestro servidor
// process.env.PORT: Variable de entorno que puede ser definida por el hosting (como Vercel)
// || 5000: Si no existe la variable PORT, usa el puerto 5000 por defecto
// Esto es útil porque en producción el hosting asigna automáticamente un puerto
const PORT = process.env.PORT || 5000;

// ========================================
// INICIO DEL SERVIDOR
// ========================================

// app.listen() inicia el servidor web en el puerto especificado
// Cuando el servidor esté listo, ejecuta la función callback que muestra un mensaje
app.listen(PORT, () => {
    console.log(`🚀 Servidor ejecutándose en el puerto ${PORT}`);
    console.log(`📍 URL local: http://localhost:${PORT}`);
    console.log(`📚 Campista desde el server: Este mensaje confirma que el servidor está funcionando correctamente`);
});

/*
 * ========================================
 * NOTAS:
 * ========================================
 * 
 * 1. ¿QUÉ ES UN SERVIDOR WEB?
 *    Un servidor web es un programa que "escucha" peticiones HTTP y responde con datos.
 *    Es como un mesero en un restaurante que toma pedidos y trae la comida.
 * 
 * 2. ¿QUÉ ES UN PUERTO?
 *    Un puerto es como una "puerta" en tu computadora donde el servidor recibe peticiones.
 *    Cada aplicación usa un puerto diferente para no interferir entre sí.
 * 
 * 3. ¿POR QUÉ SEPARAMOS server.js DE api/index.js?
 *    - server.js: Se encarga SOLO de arrancar el servidor
 *    - api/index.js: Contiene toda la lógica de la aplicación
 *    Esto hace el código más organizado y fácil de mantener.
 * 
 * 4. VARIABLES DE ENTORNO:
 *    Son configuraciones que pueden cambiar sin modificar el código.
 *    Ejemplo: En desarrollo usas una base de datos local, en producción una remota.
 */
