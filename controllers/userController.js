/*
 * ========================================
 * CONTROLADOR DE USUARIOS (userController.js)
 * ========================================
 * 
 * Este archivo contiene la LÓGICA DE NEGOCIO para manejar usuarios.
 * 
 * CONCEPTOS CLAVE:
 * - Controlador: Maneja la lógica entre las rutas y los modelos
 * - CRUD: Create (Crear), Read (Leer), Update (Actualizar), Delete (Eliminar)
 * - req: Request (petición del cliente)
 * - res: Response (respuesta del servidor)
 * - Async/Await: Para manejar operaciones de base de datos
 */

// ========================================
// IMPORTACIONES
// ========================================

// Importamos el modelo User para interactuar con la base de datos
import User from '../models/User.js';

// ========================================
// OPERACIÓN: OBTENER TODOS LOS USUARIOS (READ)
// ========================================

/**
 * Función para obtener todos los usuarios de la base de datos
 * 
 * CUÁNDO SE USA: Cuando el cliente hace GET /api/users
 * QUÉ HACE: Busca todos los usuarios y los devuelve en formato JSON
 */
const getUsers = async (req, res) => {
    try {
        // User.find() sin parámetros obtiene TODOS los usuarios
        // await espera a que la base de datos responda antes de continuar
        const users = await User.find();
        
        // res.json() envía los usuarios al cliente en formato JSON
        // Status 200 (OK) se envía automáticamente
        res.json(users);
        
    } catch (error) {
        // Si algo sale mal (base de datos no disponible, etc.)
        // enviamos un error 500 (Internal Server Error)
        res.status(500).json({ 
            message: error.message,
            tip: "Error del servidor al obtener usuarios"
        });
    }
};

// ========================================
// OPERACIÓN: OBTENER UN USUARIO POR ID (READ)
// ========================================

/**
 * Función para obtener un usuario específico por su ID
 * 
 * CUÁNDO SE USA: Cuando el cliente hace GET /api/users/123abc
 * QUÉ HACE: Busca un usuario específico y lo devuelve
 */
const getUserById = async (req, res) => {
    try {
        // req.params.id obtiene el ID de la URL
        // Ejemplo: /api/users/123abc → req.params.id = "123abc"
        const user = await User.findById(req.params.id);
        
        // Verificamos si el usuario existe
        if (user) {
            // Si existe, lo enviamos al cliente
            res.json(user);
        } else {
            // Si no existe, enviamos error 404 (Not Found)
            res.status(404).json({ 
                message: 'Usuario no encontrado',
                tip: `No existe un usuario con ID: ${req.params.id}`
            });
        }
    } catch (error) {
        // Error 500 para problemas del servidor
        res.status(500).json({ 
            message: error.message,
            tip: "Error del servidor al buscar el usuario"
        });
    }
};

// ========================================
// OPERACIÓN: CREAR UN NUEVO USUARIO (CREATE)
// ========================================

/**
 * Función para crear un nuevo usuario
 * 
 * CUÁNDO SE USA: Cuando el cliente hace POST /api/users
 * QUÉ HACE: Toma los datos del cliente y crea un nuevo usuario
 */
const createUser = async (req, res) => {
    // Creamos una nueva instancia del modelo User
    // req.body contiene los datos enviados por el cliente
    const user = new User({
        nombre: req.body.nombre,     // Nombre del usuario
        avatar: req.body.avatar,     // URL del avatar (opcional)
        email: req.body.email,       // Email del usuario
        celular: req.body.celular    // Número de celular
    });

    try {
        // user.save() guarda el usuario en la base de datos
        // MongoDB automáticamente:
        // - Asigna un ID único
        // - Valida los datos según el esquema
        // - Añade timestamps (createdAt, updatedAt)
        const newUser = await user.save();
        
        // Status 201 significa "Created" (creado exitosamente)
        res.status(201).json({
            ...newUser.toObject(),
            tip: "Usuario creado exitosamente"
        });
        
    } catch (error) {
        // Error 400 significa "Bad Request" (datos inválidos)
        // Esto puede ocurrir si:
        // - Falta un campo requerido (nombre, email, celular)
        // - El email ya existe (violación de unique)
        // - Los datos no cumplen las validaciones
        res.status(400).json({ 
            message: error.message,
            tip: "Verifica que todos los campos requeridos estén presentes y sean válidos"
        });
    }
};

// ========================================
// OPERACIÓN: ACTUALIZAR UN USUARIO (UPDATE)
// ========================================

/**
 * Función para actualizar un usuario existente
 * 
 * CUÁNDO SE USA: Cuando el cliente hace PUT /api/users/123abc
 * QUÉ HACE: Busca el usuario y actualiza solo los campos enviados
 */
const updateUser = async (req, res) => {
    try {
        // Primero buscamos el usuario por ID
        const user = await User.findById(req.params.id);
        
        if (!user) {
            return res.status(404).json({ 
                message: 'Usuario no encontrado',
                tip: `No se puede actualizar. Usuario con ID ${req.params.id} no existe`
            });
        }

        // Actualizamos solo los campos que fueron enviados
        // Esto permite actualizaciones parciales (solo cambiar el nombre, por ejemplo)
        if (req.body.nombre) user.nombre = req.body.nombre;
        if (req.body.avatar) user.avatar = req.body.avatar;
        if (req.body.email) user.email = req.body.email;
        if (req.body.celular) user.celular = req.body.celular;

        // Guardamos los cambios en la base de datos
        // MongoDB automáticamente actualiza el campo updatedAt
        const updatedUser = await user.save();
        
        res.json({
            ...updatedUser.toObject(),
            tip: "Usuario actualizado exitosamente"
        });
        
    } catch (error) {
        // Error 400 para datos inválidos (ej: email duplicado)
        res.status(400).json({ 
            message: error.message,
            tip: "Error al actualizar. Verifica que los datos sean válidos"
        });
    }
};

// ========================================
// OPERACIÓN: ELIMINAR UN USUARIO (DELETE)
// ========================================

/**
 * Función para eliminar un usuario
 * 
 * CUÁNDO SE USA: Cuando el cliente hace DELETE /api/users/123abc
 * QUÉ HACE: Busca el usuario y lo elimina permanentemente
 */
const deleteUser = async (req, res) => {
    try {
        // Buscamos el usuario por ID
        const user = await User.findById(req.params.id);
        
        if (!user) {
            return res.status(404).json({ 
                message: 'Usuario no encontrado',
                tip: `No se puede eliminar. Usuario con ID ${req.params.id} no existe`
            });
        }

        // user.deleteOne() elimina el usuario de la base de datos
        // IMPORTANTE: Esta operación es IRREVERSIBLE
        await user.deleteOne();
        
        res.json({ 
            message: 'Usuario eliminado correctamente',
            tip: "El usuario ha sido eliminado permanentemente de la base de datos"
        });
        
    } catch (error) {
        // Error 500 para problemas del servidor
        res.status(500).json({ 
            message: error.message,
            tip: "Error del servidor al eliminar el usuario"
        });
    }
};

// ========================================
// EXPORTACIONES
// ========================================

// Exportamos todas las funciones para que puedan ser usadas en las rutas
// Usamos exportación nombrada (named exports) para mayor claridad
export { getUsers, getUserById, createUser, updateUser, deleteUser };

/*
 * ========================================
 * NOTAs:
 * ========================================
 * 
 * 1. ¿QUÉ ES UN CONTROLADOR?
 *    Es el "cerebro" que procesa las peticiones:
 *    - Recibe datos del cliente (req)
 *    - Interactúa con la base de datos
 *    - Envía respuesta al cliente (res)
 * 
 * 2. PATRÓN MVC (Model-View-Controller):
 *    - Model (User.js): Define la estructura de datos
 *    - View (Frontend): Lo que ve el usuario
 *    - Controller (este archivo): Lógica de negocio
 * 
 * 3. CÓDIGOS DE ESTADO HTTP IMPORTANTES:
 *    - 200: OK (operación exitosa)
 *    - 201: Created (recurso creado)
 *    - 400: Bad Request (datos inválidos)
 *    - 404: Not Found (recurso no encontrado)
 *    - 500: Internal Server Error (error del servidor)
 * 
 * 4. ¿POR QUÉ USAR TRY-CATCH?
 *    Las operaciones de base de datos pueden fallar:
 *    - Conexión perdida
 *    - Datos inválidos
 *    - Violación de restricciones
 *    try-catch captura estos errores y responde apropiadamente
 * 
 * 5. ¿QUÉ ES req.body?
 *    Contiene los datos enviados por el cliente:
 *    - En POST: datos para crear
 *    - En PUT: datos para actualizar
 *    - Viene en formato JSON
 * 
 * 6. ¿QUÉ ES req.params?
 *    Contiene parámetros de la URL:
 *    - /api/users/123 → req.params.id = "123"
 *    - /api/users/abc/posts/456 → req.params = {userId: "abc", postId: "456"}
 * 
 * 7. BUENAS PRÁCTICAS IMPLEMENTADAS:
 *    - Validación de existencia antes de operar
 *    - Mensajes de error descriptivos
 *    - Códigos de estado apropiados
 *    - Manejo de errores consistente
 *    - Actualizaciones parciales (solo campos enviados)
 * 
 * 8. FLUJO TÍPICO DE UNA PETICIÓN:
 *    Cliente → Ruta → Controlador → Modelo → Base de Datos
 *    Base de Datos → Modelo → Controlador → Ruta → Cliente
 */