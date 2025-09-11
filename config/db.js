/*
 * ========================================
 * CONFIGURACIÓN DE BASE DE DATOS (db.js)
 * ========================================
 * 
 * Este archivo maneja la conexión a MongoDB usando Mongoose.
 * 
 * CONCEPTOS CLAVE:
 * - MongoDB: Base de datos NoSQL que almacena documentos en formato JSON
 * - Mongoose: Librería que facilita la interacción con MongoDB desde Node.js
 * - Conexión asíncrona: La conexión a la base de datos toma tiempo, por eso usamos async/await
 */

// ========================================
// IMPORTACIONES
// ========================================

// Mongoose es un ODM (Object Document Mapper) para MongoDB
// Nos permite definir esquemas, validaciones y realizar operaciones en la base de datos
import mongoose from 'mongoose';

// ========================================
// FUNCIÓN DE CONEXIÓN A LA BASE DE DATOS
// ========================================

/**
 * Función asíncrona que establece conexión con MongoDB
 * 
 * ¿POR QUÉ ES ASÍNCRONA?
 * Conectarse a una base de datos toma tiempo (puede ser varios segundos)
 * Si fuera síncrona, bloquearía toda la aplicación hasta conectarse
 * Con async/await, la aplicación puede hacer otras cosas mientras se conecta
 */
const connectDB = async () => {
  try {
    // ========================================
    // OBTENER URL DE CONEXIÓN
    // ========================================
    
    // Obtenemos la URL de MongoDB desde las variables de entorno
    // Esto es una buena práctica de seguridad: nunca hardcodear credenciales en el código
    const mongoUrl = process.env.MONGODB_URL;
    
    // ========================================
    // VALIDACIÓN DE CONFIGURACIÓN
    // ========================================
    
    // Verificamos que la URL existe antes de intentar conectar
    // Si no existe, lanzamos un error descriptivo para ayudar al desarrollador
    if (!mongoUrl) {
      throw new Error('❌ MONGODB_URL no está definida en las variables de entorno');
    }
    
    // ========================================
    // ESTABLECER CONEXIÓN
    // ========================================
    
    // mongoose.connect() establece la conexión con MongoDB
    // await espera a que la conexión se complete antes de continuar
    // Si la conexión falla, se ejecutará el bloque catch
    await mongoose.connect(mongoUrl);
    
    // Si llegamos aquí, la conexión fue exitosa
    console.log('✅ MongoDB conectado exitosamente');
    console.log('📚 Campistas desde db.js: La base de datos está lista para recibir operaciones');
    
  } catch (err) {
    // ========================================
    // MANEJO DE ERRORES
    // ========================================
    
    // Si algo sale mal, mostramos un mensaje de error claro
    console.error('❌ Error conectando a MongoDB:', err.message);
    console.error('💡 Verifica que:');
    console.error('   1. La variable MONGODB_URL esté definida en tu archivo .env');
    console.error('   2. La URL de MongoDB sea correcta');
    console.error('   3. Tu base de datos esté disponible');
    
    // Re-lanzamos el error para que el código que llama esta función pueda manejarlo
    throw err;
  }
};

// ========================================
// EXPORTACIÓN
// ========================================

// Exportamos la función para que pueda ser importada y usada en otros archivos
// En este caso, se usa en api/index.js para conectar cuando inicia la aplicación
export default connectDB;

/*
 * ========================================
 * NOTAS:
 * ========================================
 * 
 * 1. ¿QUÉ ES UNA BASE DE DATOS?
 *    Es como un archivo Excel gigante donde guardamos información de forma organizada.
 *    MongoDB guarda "documentos" (como filas) en "colecciones" (como hojas).
 * 
 * 2. ¿QUÉ ES MONGODB?
 *    - Base de datos NoSQL (No solo SQL)
 *    - Guarda datos en formato JSON (JavaScript Object Notation)
 *    - Muy flexible: no necesitas definir estructura fija como en SQL
 * 
 * 3. ¿QUÉ ES MONGOOSE?
 *    - Librería que hace más fácil trabajar con MongoDB desde Node.js
 *    - Permite definir "esquemas" (estructura de los datos)
 *    - Proporciona validaciones automáticas
 *    - Simplifica las operaciones CRUD (Create, Read, Update, Delete)
 * 
 * 4. ¿POR QUÉ USAR VARIABLES DE ENTORNO PARA LA URL?
 *    - Seguridad: No expones credenciales en el código
 *    - Flexibilidad: Puedes usar diferentes bases de datos según el ambiente
 *    - Buenas prácticas: El código es más mantenible y seguro
 * 
 * 5. ¿QUÉ ES ASYNC/AWAIT?
 *    - Forma moderna de manejar operaciones asíncronas en JavaScript
 *    - async: Marca una función como asíncrona
 *    - await: Espera a que una operación asíncrona termine
 *    - Hace el código más legible que usar .then() y .catch()
 */