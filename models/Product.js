/*
 * ========================================
 * MODELO DE PRODUCTO (Product.js)
 * ========================================
 * 
 * Este archivo define la estructura y reglas de los productos en nuestra base de datos.
 * 
 * CONCEPTOS CLAVE:
 * - Este modelo representa productos que se pueden vender
 * - Define qué información debe tener cada producto
 * - Establece validaciones para garantizar datos consistentes
 */

// ========================================
// IMPORTACIONES
// ========================================

// Importamos mongoose para crear el esquema y modelo de productos
import mongoose from 'mongoose';

// ========================================
// DEFINICIÓN DEL ESQUEMA DE PRODUCTO
// ========================================

/**
 * El esquema de producto define la estructura de cada producto en nuestra tienda
 * Incluye información básica como nombre, descripción, precio y disponibilidad
 */
const productSchema = new mongoose.Schema({
    // ========================================
    // CAMPO: NOMBRE DEL PRODUCTO
    // ========================================
    name: {
        type: String,           // Tipo de dato: texto
        required: true,         // Validación: este campo es obligatorio
        trim: true              // Validación: elimina espacios al inicio y final
        // trim es útil para evitar nombres como "  Laptop  " → "Laptop"
    },
    
    // ========================================
    // CAMPO: DESCRIPCIÓN DEL PRODUCTO
    // ========================================
    description: {
        type: String,           // Tipo de dato: texto
        required: true          // Validación: este campo es obligatorio
        // La descripción ayuda a los clientes a entender qué están comprando
    },
    
    // ========================================
    // CAMPO: PRECIO DEL PRODUCTO
    // ========================================
    price: {
        type: Number,           // Tipo de dato: número
        required: true          // Validación: este campo es obligatorio
        // Usamos Number para poder hacer cálculos matemáticos (descuentos, totales, etc.)
    },
    
    // ========================================
    // CAMPO: DISPONIBILIDAD EN STOCK
    // ========================================
    inStock: {
        type: Boolean,          // Tipo de dato: verdadero/falso
        default: true           // Valor por defecto: true (disponible)
        // Si no especificamos inStock al crear un producto, será true automáticamente
        // Útil para mostrar/ocultar productos agotados en la tienda
    }
}, {
    // ========================================
    // OPCIONES DEL ESQUEMA
    // ========================================
    
    // timestamps: true añade automáticamente:
    // - createdAt: cuándo se creó el producto
    // - updatedAt: cuándo se modificó por última vez
    // Útil para saber cuándo se agregaron productos nuevos o se actualizaron precios
    timestamps: true
});

// ========================================
// CREACIÓN Y EXPORTACIÓN DEL MODELO
// ========================================

/**
 * Creamos el modelo 'Product' basado en el esquema definido arriba
 * 
 * MongoDB automáticamente:
 * - Crea una colección llamada 'products' (plural, minúsculas)
 * - Aplica todas las validaciones del esquema
 * - Proporciona métodos para operaciones CRUD
 */
export default mongoose.model('Product', productSchema);

/*
 * ========================================
 * NOTAS:
 * ========================================
 * 
 * 1. ¿POR QUÉ SEPARAR USUARIOS Y PRODUCTOS EN MODELOS DIFERENTES?
 *    - Principio de responsabilidad única: cada modelo tiene un propósito específico
 *    - Facilita el mantenimiento: cambios en productos no afectan usuarios
 *    - Mejor organización: código más limpio y fácil de entender
 * 
 * 2. ¿QUÉ ES EL CAMPO 'trim'?
 *    Elimina espacios en blanco al inicio y final del texto:
 *    - Entrada: "  Laptop Gaming  "
 *    - Resultado: "Laptop Gaming"
 *    Evita problemas de búsqueda y duplicados accidentales
 * 
 * 3. ¿POR QUÉ PRICE ES NUMBER Y NO STRING?
 *    Con Number podemos:
 *    - Hacer cálculos: precio * cantidad
 *    - Aplicar descuentos: precio * 0.9
 *    - Ordenar por precio: de menor a mayor
 *    - Validar rangos: precio > 0
 * 
 * 4. ¿QUÉ ES UN CAMPO BOOLEAN?
 *    Solo puede tener dos valores: true o false
 *    Perfecto para estados como:
 *    - inStock: true/false (disponible/agotado)
 *    - isActive: true/false (activo/inactivo)
 *    - isFeatured: true/false (destacado/normal)
 * 
 * 5. ¿QUÉ ES 'default'?
 *    Valor que se asigna automáticamente si no se proporciona:
 *    - Si creas un producto sin especificar inStock, será true
 *    - Útil para campos opcionales con valores comunes
 * 
 * 6. EJEMPLOS DE USO EN CONTROLADORES:
 *    - Product.find() → Obtener todos los productos
 *    - Product.find({inStock: true}) → Solo productos disponibles
 *    - Product.find({price: {$lt: 100}}) → Productos menores a $100
 *    - new Product(datos).save() → Crear nuevo producto
 * 
 * 7. POSIBLES MEJORAS FUTURAS:
 *    Este modelo básico se puede extender con:
 *    - category: String (categoría del producto)
 *    - images: [String] (array de URLs de imágenes)
 *    - rating: Number (calificación promedio)
 *    - reviews: [ObjectId] (referencias a reseñas)
 *    - tags: [String] (etiquetas para búsqueda)
 */
