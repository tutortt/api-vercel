/*
 * ========================================
 * MODELO DE USUARIO (User.js)
 * ========================================
 * 
 * Este archivo define la estructura y reglas de los usuarios en nuestra base de datos.
 * 
 * CONCEPTOS CLAVE:
 * - Modelo: Representa una entidad (Usuario) en la base de datos
 * - Schema: Define la estructura, tipos de datos y validaciones
 * - Document: Cada usuario individual guardado en la base de datos
 */

// ========================================
// IMPORTACIONES
// ========================================

// Importamos mongoose para crear el esquema y modelo
import mongoose from 'mongoose';

// ========================================
// DEFINICIÓN DEL ESQUEMA
// ========================================

/**
 * Un esquema define:
 * 1. Qué campos puede tener un usuario
 * 2. Qué tipo de dato es cada campo (String, Number, Boolean, etc.)
 * 3. Qué validaciones aplicar (requerido, único, etc.)
 * 4. Valores por defecto
 * 
 * Es como crear una "plantilla" o "molde" para todos los usuarios
 */
const userSchema = new mongoose.Schema({
    // ========================================
    // CAMPO: NOMBRE
    // ========================================
    nombre: {
        type: String,           // Tipo de dato: texto
        required: true          // Validación: este campo es obligatorio
        // Si intentas crear un usuario sin nombre, MongoDB rechazará la operación
    },
    
    // ========================================
    // CAMPO: AVATAR (IMAGEN DE PERFIL)
    // ========================================
    avatar: {
        type: String,           // Tipo de dato: texto (URL de la imagen)
        required: false         // Validación: este campo es opcional
        // Los usuarios pueden tener avatar o no
    },
    
    // ========================================
    // CAMPO: EMAIL
    // ========================================
    email: {
        type: String,           // Tipo de dato: texto
        required: true,         // Validación: este campo es obligatorio
        unique: true            // Validación: no puede haber dos usuarios con el mismo email
        // MongoDB creará un índice único para garantizar esto
    },
    
    // ========================================
    // CAMPO: CELULAR
    // ========================================
    celular: {
        type: String,           // Tipo de dato: texto (no Number porque puede tener +, -, espacios)
        required: true          // Validación: este campo es obligatorio
    }
}, {
    // ========================================
    // OPCIONES DEL ESQUEMA
    // ========================================
    
    // timestamps: true añade automáticamente dos campos:
    // - createdAt: cuándo se creó el documento
    // - updatedAt: cuándo se modificó por última vez
    // Muy útil para auditoría y seguimiento
    timestamps: true
});

// ========================================
// CREACIÓN Y EXPORTACIÓN DEL MODELO
// ========================================

/**
 * mongoose.model() crea el modelo basado en el esquema
 * 
 * Parámetros:
 * 1. 'User': Nombre del modelo (singular, con mayúscula inicial)
 * 2. userSchema: El esquema que definimos arriba
 * 
 * MongoDB automáticamente:
 * - Crea una colección llamada 'users' (plural, minúsculas)
 * - Aplica todas las validaciones del esquema
 * - Proporciona métodos para CRUD (Create, Read, Update, Delete)
 */
export default mongoose.model('User', userSchema);

/*
 * ========================================
 * NOTAS:
 * ========================================
 * 
 * 1. ¿QUÉ ES UN MODELO EN BASES DE DATOS?
 *    Es como un "molde" que define cómo deben verse todos los usuarios.
 *    Ejemplo: Todos los usuarios DEBEN tener nombre y email, PUEDEN tener avatar.
 * 
 * 2. ¿QUÉ ES UN ESQUEMA (SCHEMA)?
 *    Es la "receta" que describe:
 *    - Qué ingredientes (campos) necesitas
 *    - Qué tipo de ingrediente es cada uno
 *    - Cuáles son obligatorios y cuáles opcionales
 * 
 * 3. TIPOS DE DATOS COMUNES EN MONGOOSE:
 *    - String: Texto ("Juan", "juan@email.com")
 *    - Number: Números (25, 3.14)
 *    - Boolean: Verdadero/Falso (true, false)
 *    - Date: Fechas (new Date())
 *    - Array: Listas ([1, 2, 3])
 *    - Object: Objetos complejos
 * 
 * 4. VALIDACIONES IMPORTANTES:
 *    - required: true → Campo obligatorio
 *    - unique: true → No puede repetirse
 *    - default: valor → Valor por defecto si no se proporciona
 *    - min/max: Para números
 *    - minlength/maxlength: Para strings
 * 
 * 5. ¿POR QUÉ CELULAR ES STRING Y NO NUMBER?
 *    Los números de teléfono pueden tener:
 *    - Códigos de país: +52, +1
 *    - Guiones: 555-123-4567
 *    - Espacios: 555 123 4567
 *    - Ceros al inicio: 01234567890
 * 
 * 6. TIMESTAMPS AUTOMÁTICOS:
 *    Con timestamps: true, MongoDB añade automáticamente:
 *    - createdAt: "2024-01-15T10:30:00Z"
 *    - updatedAt: "2024-01-20T15:45:00Z"
 * 
 * 7. ¿CÓMO SE USA ESTE MODELO?
 *    En los controladores podrás hacer:
 *    - User.find() → Obtener todos los usuarios
 *    - User.findById(id) → Obtener un usuario específico
 *    - new User(datos).save() → Crear un nuevo usuario
 *    - User.findByIdAndUpdate() → Actualizar un usuario
 *    - User.findByIdAndDelete() → Eliminar un usuario
 */
