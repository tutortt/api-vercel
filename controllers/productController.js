/*
 * ========================================
 * CONTROLADOR DE PRODUCTOS (productController.js)
 * ========================================
 * 
 * Este archivo maneja toda la lógica de negocio relacionada con productos.
 * 
 * CONCEPTOS CLAVE:
 * - Este controlador implementa las mismas operaciones CRUD que userController
 * - Usa un estilo ligeramente diferente (export directo vs export al final)
 * - Demuestra diferentes formas de hacer las mismas operaciones
 */

// ========================================
// IMPORTACIONES
// ========================================

// Importamos el modelo Product para interactuar con la colección de productos
import Product from '../models/Product.js';

// ========================================
// OPERACIÓN: CREAR UN NUEVO PRODUCTO (CREATE)
// ========================================

/**
 * Función para crear un nuevo producto en la base de datos
 * 
 * CUÁNDO SE USA: Cuando el cliente hace POST /api/products
 * QUÉ HACE: Toma los datos del cliente y crea un nuevo producto
 * 
 * DIFERENCIA CON userController: Aquí exportamos directamente cada función
 */
export const createProduct = async (req, res) => {
    try {
        // MÉTODO ALTERNATIVO: En lugar de crear manualmente como en userController,
        // aquí pasamos directamente req.body al constructor
        // Mongoose automáticamente toma solo los campos válidos del esquema
        const product = new Product(req.body);
        
        // Guardamos el producto en la base de datos
        // MongoDB automáticamente:
        // - Asigna un ID único (_id)
        // - Valida según el esquema (name, description, price requeridos)
        // - Aplica valores por defecto (inStock: true)
        // - Añade timestamps (createdAt, updatedAt)
        const savedProduct = await product.save();
        
        // Status 201 = "Created" (recurso creado exitosamente)
        res.status(201).json({
            ...savedProduct.toObject(),
            tip: "Producto creado exitosamente"
        });
        
    } catch (error) {
        // Error 400 = "Bad Request" (datos inválidos)
        // Posibles causas:
        // - Campos requeridos faltantes (name, description, price)
        // - Tipos de datos incorrectos (price como string)
        // - Validaciones del esquema no cumplidas
        res.status(400).json({ 
            message: error.message,
            tip: "Verifica que name, description y price estén presentes y sean válidos"
        });
    }
};

// ========================================
// OPERACIÓN: OBTENER TODOS LOS PRODUCTOS (READ)
// ========================================

/**
 * Función para obtener todos los productos de la base de datos
 * 
 * CUÁNDO SE USA: Cuando el cliente hace GET /api/products
 * QUÉ HACE: Busca todos los productos y los devuelve
 * 
 * CASOS DE USO COMUNES:
 * - Mostrar catálogo de productos en una tienda
 * - Listar productos para administración
 * - Obtener datos para reportes
 */
export const getAllProducts = async (req, res) => {
    try {
        // Product.find() sin filtros obtiene TODOS los productos
        // En una aplicación real, podrías agregar:
        // - Paginación: Product.find().limit(10).skip(page * 10)
        // - Filtros: Product.find({inStock: true})
        // - Ordenamiento: Product.find().sort({price: 1}) // 1 = ascendente, -1 = descendente
        const products = await Product.find();
        
        // Enviamos todos los productos al cliente
        // Status 200 (OK) se envía automáticamente
        res.json({
            products,
            count: products.length,
            tip: `Se encontraron ${products.length} productos`
        });
        
    } catch (error) {
        // Error 500 = "Internal Server Error" (problema del servidor)
        res.status(500).json({ 
            message: error.message,
            tip: "Error del servidor al obtener productos"
        });
    }
};

// ========================================
// OPERACIÓN: OBTENER UN PRODUCTO POR ID (READ)
// ========================================

/**
 * Función para obtener un producto específico por su ID
 * 
 * CUÁNDO SE USA: Cuando el cliente hace GET /api/products/123abc
 * QUÉ HACE: Busca un producto específico y lo devuelve
 * 
 * CASOS DE USO:
 * - Mostrar detalles de un producto
 * - Editar un producto específico
 * - Verificar existencia antes de comprar
 */
export const getProductById = async (req, res) => {
    try {
        // req.params.id contiene el ID de la URL
        // Ejemplo: GET /api/products/507f1f77bcf86cd799439011
        const product = await Product.findById(req.params.id);
        
        // Verificamos si el producto existe
        if (!product) {
            // Error 404 = "Not Found" (recurso no encontrado)
            return res.status(404).json({ 
                message: 'Producto no encontrado',
                tip: `No existe un producto con ID: ${req.params.id}`
            });
        }
        
        // Si existe, lo enviamos al cliente
        res.json({
            ...product.toObject(),
            tip: "Producto encontrado exitosamente"
        });
        
    } catch (error) {
        // Error 500 para problemas del servidor
        // Nota: Si el ID tiene formato inválido, Mongoose lanza error
        res.status(500).json({ 
            message: error.message,
            tip: "Error del servidor al buscar el producto. Verifica que el ID sea válido"
        });
    }
};

// ========================================
// OPERACIÓN: ACTUALIZAR UN PRODUCTO (UPDATE)
// ========================================

/**
 * Función para actualizar un producto existente
 * 
 * CUÁNDO SE USA: Cuando el cliente hace PUT /api/products/123abc
 * QUÉ HACE: Busca el producto y actualiza con los nuevos datos
 * 
 * DIFERENCIA CON userController: Aquí usamos findByIdAndUpdate
 * que es más directo pero menos flexible
 */
export const updateProduct = async (req, res) => {
    try {
        // findByIdAndUpdate es un método más directo que:
        // 1. Busca el documento por ID
        // 2. Lo actualiza con los datos de req.body
        // 3. Devuelve el documento actualizado
        // 
        // Opciones:
        // - new: true → Devuelve el documento DESPUÉS de actualizarlo
        // - new: false (default) → Devuelve el documento ANTES de actualizarlo
        const product = await Product.findByIdAndUpdate(
            req.params.id,      // ID del producto a actualizar
            req.body,           // Nuevos datos
            { new: true }       // Devolver documento actualizado
        );
        
        if (!product) {
            return res.status(404).json({ 
                message: 'Producto no encontrado',
                tip: `No se puede actualizar. Producto con ID ${req.params.id} no existe`
            });
        }
        
        res.json({
            ...product.toObject(),
            tip: "Producto actualizado exitosamente"
        });
        
    } catch (error) {
        // Error 500 para problemas del servidor
        res.status(500).json({ 
            message: error.message,
            tip: "Error al actualizar el producto"
        });
    }
};

// ========================================
// OPERACIÓN: ELIMINAR UN PRODUCTO (DELETE)
// ========================================

/**
 * Función para eliminar un producto
 * 
 * CUÁNDO SE USA: Cuando el cliente hace DELETE /api/products/123abc
 * QUÉ HACE: Busca el producto y lo elimina permanentemente
 * 
 * DIFERENCIA CON userController: Aquí usamos findByIdAndDelete
 * que es más directo
 */
export const deleteProduct = async (req, res) => {
    try {
        // findByIdAndDelete es un método directo que:
        // 1. Busca el documento por ID
        // 2. Lo elimina de la base de datos
        // 3. Devuelve el documento eliminado (o null si no existía)
        const product = await Product.findByIdAndDelete(req.params.id);
        
        if (!product) {
            return res.status(404).json({ 
                message: 'Producto no encontrado',
                tip: `No se puede eliminar. Producto con ID ${req.params.id} no existe`
            });
        }
        
        res.json({ 
            message: 'Producto eliminado correctamente',
            deletedProduct: product.name, // Mostramos qué producto se eliminó
            tip: "El producto ha sido eliminado permanentemente de la base de datos"
        });
        
    } catch (error) {
        // Error 500 para problemas del servidor
        res.status(500).json({ 
            message: error.message,
            tip: "Error del servidor al eliminar el producto"
        });
    }
};

/*
 * ========================================
 * NOTAS:
 * ========================================
 * 
 * 1. DIFERENCIAS CON userController.js:
 *    
 *    userController.js:
 *    - Exporta al final: export { func1, func2 }
 *    - Usa findById + save() para actualizar
 *    - Validaciones manuales campo por campo
 *    
 *    productController.js:
 *    - Exporta directamente: export const func = ...
 *    - Usa findByIdAndUpdate para actualizar
 *    - Pasa req.body completo al constructor
 * 
 * 2. ¿CUÁL ESTILO ES MEJOR?
 *    Ambos son válidos, depende del caso:
 *    
 *    findById + save():
 *    ✅ Más control sobre validaciones
 *    ✅ Mejor para lógica compleja
 *    ✅ Triggers de middleware se ejecutan
 *    
 *    findByIdAndUpdate():
 *    ✅ Más conciso
 *    ✅ Menos código
 *    ✅ Mejor rendimiento (una sola operación)
 * 
 * 3. MÉTODOS DE MONGOOSE ÚTILES:
 *    - find(): Buscar múltiples documentos
 *    - findById(): Buscar por ID
 *    - findOne(): Buscar un documento
 *    - findByIdAndUpdate(): Buscar y actualizar
 *    - findByIdAndDelete(): Buscar y eliminar
 *    - save(): Guardar cambios
 *    - deleteOne(): Eliminar documento actual
 * 
 * 4. OPCIONES COMUNES EN CONSULTAS:
 *    - new: true → Devolver documento actualizado
 *    - runValidators: true → Ejecutar validaciones en update
 *    - select: 'name price' → Solo devolver campos específicos
 *    - populate: 'category' → Llenar referencias
 * 
 * 5. FILTROS Y CONSULTAS AVANZADAS:
 *    - Product.find({price: {$lt: 100}}) → Precio menor a 100
 *    - Product.find({inStock: true}) → Solo productos disponibles
 *    - Product.find().sort({price: -1}) → Ordenar por precio desc
 *    - Product.find().limit(10) → Solo 10 resultados
 * 
 * 6. BUENAS PRÁCTICAS IMPLEMENTADAS:
 *    - Manejo consistente de errores
 *    - Validación de existencia
 *    - Mensajes descriptivos
 *    - Códigos de estado apropiados
 *    - Información adicional en respuestas (tips)
 * 
 * 7. POSIBLES MEJORAS:
 *    - Paginación para getAllProducts
 *    - Filtros de búsqueda
 *    - Validación de permisos
 *    - Logging de operaciones
 *    - Cache para consultas frecuentes
 */
