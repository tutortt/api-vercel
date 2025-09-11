/*
 * ========================================
 * JAVASCRIPT PARA GESTIÓN DE USUARIOS (script.js)
 * ========================================
 * 
 * Este archivo maneja toda la interactividad de la página de usuarios.
 * 
 * CONCEPTOS CLAVE:
 * - JavaScript: Lenguaje que hace las páginas web interactivas
 * - DOM: Document Object Model - representación de elementos HTML
 * - API: Application Programming Interface - comunicación con el servidor
 * - Async/Await: Manejo de operaciones asíncronas (peticiones HTTP)
 */

// ========================================
// VARIABLES GLOBALES
// ========================================

/**
 * Variables que se usan en múltiples funciones
 * 
 * ¿POR QUÉ VARIABLES GLOBALES?
 * - API_URL: Se usa en todas las funciones que hacen peticiones
 * - editingUserId: Necesita persistir entre diferentes funciones
 * - Referencias DOM: Se usan frecuentemente, mejor obtenerlas una vez
 */

// URL base de la API de usuarios - todas las peticiones van aquí
const API_URL = '/api/users';

// Variable para rastrear si estamos editando un usuario (null = creando nuevo)
let editingUserId = null;

// ========================================
// REFERENCIAS A ELEMENTOS DEL DOM
// ========================================

/**
 * DOM (Document Object Model) es la representación de HTML en JavaScript
 * document.getElementById() busca elementos por su atributo id
 * 
 * ¿POR QUÉ OBTENER REFERENCIAS AL INICIO?
 * - Mejor rendimiento: no buscar el elemento cada vez que lo usamos
 * - Código más limpio: nombres descriptivos en lugar de IDs
 * - Detección temprana de errores: si un elemento no existe, falla aquí
 */

// Formulario principal para crear/editar usuarios
const userForm = document.getElementById('userForm');

// Tabla donde se muestran todos los usuarios
const userTable = document.getElementById('userTable');

// Título del formulario (cambia entre "Crear" y "Editar")
const formTitle = document.getElementById('formTitle');

// Botón para cancelar edición (solo visible al editar)
const cancelEditBtn = document.getElementById('cancelEdit');

// Modal (ventana emergente) para confirmar eliminación
const confirmModal = document.getElementById('confirmModal');

// Botones del modal de confirmación
const confirmDeleteBtn = document.getElementById('confirmDelete');
const cancelDeleteBtn = document.getElementById('cancelDelete');

// ========================================
// CONFIGURACIÓN DE EVENTOS
// ========================================

/**
 * Los eventos permiten que JavaScript responda a acciones del usuario
 * 
 * TIPOS DE EVENTOS COMUNES:
 * - DOMContentLoaded: Cuando la página termina de cargar
 * - submit: Cuando se envía un formulario
 * - click: Cuando se hace clic en un elemento
 */

// Evento que se ejecuta cuando la página termina de cargar completamente
// Es importante esperar a que el DOM esté listo antes de manipularlo
document.addEventListener('DOMContentLoaded', loadUsers);

// Evento para manejar el envío del formulario (crear/editar usuario)
// preventDefault() evita que la página se recargue
userForm.addEventListener('submit', handleSubmit);

// Evento para cancelar la edición de un usuario
cancelEditBtn.addEventListener('click', cancelEdit);

// Evento para cerrar el modal sin eliminar
// Arrow function: forma moderna y concisa de escribir funciones
cancelDeleteBtn.addEventListener('click', () => confirmModal.style.display = 'none');

// ========================================
// FUNCIÓN: CARGAR USUARIOS
// ========================================

/**
 * Función asíncrona que obtiene todos los usuarios de la API
 * 
 * ¿QUÉ ES ASYNC/AWAIT?
 * - async: Marca la función como asíncrona
 * - await: Espera a que una promesa se resuelva
 * - Hace que el código asíncrono se lea como código síncrono
 */
async function loadUsers() {
    try {
        // fetch() hace una petición HTTP GET a la API
        // await espera a que el servidor responda
        const response = await fetch(API_URL);
        
        // .json() convierte la respuesta de texto a objeto JavaScript
        const users = await response.json();
        
        // Verificar si hay usuarios
        if (!users || users.length === 0) {
            // Mostrar mensaje informativo cuando no hay usuarios
            renderEmptyUsersState();
            return;
        }
        
        // Llamamos a la función que muestra los usuarios en la tabla
        renderUsers(users);
        
    } catch (error) {
        // Si algo sale mal (servidor no disponible, error de red, etc.)
        // mostramos el error en la consola y al usuario
        console.error('Error al cargar usuarios:', error);
        // SweetAlert2 para errores de conexión
        Swal.fire({
            icon: 'error',
            title: '¡Oops! Error de conexión',
            text: 'No se pudieron cargar los usuarios. Verifica tu conexión a internet.',
            confirmButtonText: 'Reintentar',
            confirmButtonColor: '#3085d6'
        }).then((result) => {
            if (result.isConfirmed) {
                loadUsers(); // Reintentar cargar usuarios
            }
        });
    }
}

// Renderizar estado vacío cuando no hay usuarios
function renderEmptyUsersState() {
    userTable.innerHTML = `
        <tr>
            <td colspan="5" class="empty-state">
                <div style="text-align: center; padding: 40px; color: #666;">
                    <h3>👥 No hay usuarios registrados</h3>
                    <p>¡Comienza creando tu primer usuario!</p>
                    <p style="font-size: 0.9em; margin-top: 10px;">
                        Usa el formulario de arriba para agregar usuarios al sistema.
                    </p>
                </div>
            </td>
        </tr>
    `;
}

// ========================================
// FUNCIÓN: RENDERIZAR USUARIOS EN LA TABLA
// ========================================

/**
 * Función que toma un array de usuarios y los muestra en la tabla HTML
 * 
 * CONCEPTOS CLAVE:
 * - Template literals (`backticks`): Permiten insertar variables en strings
 * - Array.map(): Transforma cada elemento del array
 * - innerHTML: Cambia el contenido HTML de un elemento
 */
function renderUsers(users) {
    // users.map() crea un nuevo array transformando cada usuario en HTML
    // .join('') convierte el array de strings en un solo string
    userTable.innerHTML = users.map(user => `
        <tr>
            <td>
                <!-- 
                Imagen del avatar con fallback
                ${user.avatar || 'URL_DEFAULT'}: Si no hay avatar, usa placeholder
                -->
                <img src="${user.avatar || 'https://via.placeholder.com/50'}" 
                     alt="Avatar de ${user.nombre}" 
                     class="avatar">
            </td>
            <td>${user.nombre}</td>
            <td>${user.email}</td>
            <td>${user.celular}</td>
            <td class="action-buttons">
                <!-- 
                Botones con eventos onclick
                '${user._id}': Pasa el ID del usuario a la función
                -->
                <button onclick="editUser('${user._id}')" class="btn btn-primary">Editar</button>
                <button onclick="showDeleteConfirm('${user._id}')" class="btn btn-danger">Eliminar</button>
            </td>
        </tr>
    `).join('');
}

// ========================================
// FUNCIÓN: MANEJAR ENVÍO DEL FORMULARIO
// ========================================

/**
 * Función que se ejecuta cuando el usuario envía el formulario
 * Maneja tanto la creación de nuevos usuarios como la edición de existentes
 */
async function handleSubmit(e) {
    // e.preventDefault() evita que el formulario se envíe de forma tradicional
    // (que recargaría la página)
    e.preventDefault();
    
    // Recopilamos los datos del formulario en un objeto
    // document.getElementById().value obtiene el valor de cada campo
    const userData = {
        nombre: document.getElementById('nombre').value,
        email: document.getElementById('email').value,
        celular: document.getElementById('celular').value,
        avatar: document.getElementById('avatar').value
    };

    try {
        // Determinamos la URL y método HTTP según si estamos editando o creando
        // Operador ternario: condición ? valorSiTrue : valorSiFalse
        const url = editingUserId ? `${API_URL}/${editingUserId}` : API_URL;
        const method = editingUserId ? 'PUT' : 'POST';
        
        // Hacemos la petición HTTP con los datos del usuario
        const response = await fetch(url, {
            method,                                    // 'POST' o 'PUT'
            headers: {
                'Content-Type': 'application/json'    // Decimos que enviamos JSON
            },
            body: JSON.stringify(userData)             // Convertimos objeto a JSON
        });

        // Verificamos si la petición fue exitosa
        if (!response.ok) throw new Error('Error en la operación');

        // Si todo salió bien:
        loadUsers();    // Recargamos la lista de usuarios
        resetForm();    // Limpiamos el formulario
        
        // SweetAlert2 para éxito
        Swal.fire({
            icon: 'success',
            title: '¡Excelente!',
            text: editingUserId ? 'Usuario actualizado correctamente' : 'Usuario creado correctamente',
            timer: 2000,
            showConfirmButton: false,
            toast: true,
            position: 'top-end'
        });
        
    } catch (error) {
        // Si algo sale mal, mostramos el error
        console.error('Error:', error);
        // SweetAlert2 para errores de guardado
        Swal.fire({
            icon: 'error',
            title: 'Error al guardar',
            text: 'No se pudo guardar el usuario. Verifica que todos los campos estén correctos.',
            confirmButtonText: 'Entendido',
            confirmButtonColor: '#d33'
        });
    }
}

// ========================================
// FUNCIÓN: EDITAR USUARIO
// ========================================

/**
 * Función que prepara el formulario para editar un usuario existente
 * Se llama cuando el usuario hace clic en "Editar"
 */
async function editUser(userId) {
    try {
        // Obtenemos los datos del usuario específico de la API
        const response = await fetch(`${API_URL}/${userId}`);
        const user = await response.json();

        // Llenamos el formulario con los datos del usuario
        // .value asigna valores a los campos del formulario
        document.getElementById('nombre').value = user.nombre;
        document.getElementById('email').value = user.email;
        document.getElementById('celular').value = user.celular;
        document.getElementById('avatar').value = user.avatar || '';  // '' si es null/undefined
        
        // Configuramos el estado de edición
        editingUserId = userId;                           // Guardamos qué usuario estamos editando
        formTitle.textContent = 'Editar Usuario';         // Cambiamos el título
        cancelEditBtn.style.display = 'inline-block';     // Mostramos botón cancelar
        
    } catch (error) {
        console.error('Error al cargar usuario:', error);
        // SweetAlert2 para errores de carga
        Swal.fire({
            icon: 'error',
            title: 'Error al cargar',
            text: 'No se pudieron cargar los datos del usuario.',
            confirmButtonText: 'Entendido',
            confirmButtonColor: '#d33'
        });
    }
}

// ========================================
// FUNCIÓN: MOSTRAR CONFIRMACIÓN DE ELIMINACIÓN
// ========================================

/**
 * Función que muestra el modal de confirmación antes de eliminar
 * Es una buena práctica pedir confirmación para acciones destructivas
 */
function showDeleteConfirm(userId) {
    // Reemplazar modal nativo con SweetAlert2
    Swal.fire({
        title: '¿Estás seguro?',
        text: 'Esta acción no se puede deshacer. El usuario será eliminado permanentemente.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Sí, eliminar',
        cancelButtonText: 'Cancelar',
        reverseButtons: true
    }).then((result) => {
        if (result.isConfirmed) {
            deleteUser(userId);
        }
    });
}

// ========================================
// FUNCIÓN: ELIMINAR USUARIO
// ========================================

/**
 * Función que elimina un usuario de la base de datos
 * Solo se ejecuta después de que el usuario confirme
 */
async function deleteUser(userId) {
    try {
        // Hacemos petición DELETE a la API
        const response = await fetch(`${API_URL}/${userId}`, {
            method: 'DELETE'
        });

        // Verificamos que la eliminación fue exitosa
        if (!response.ok) throw new Error('Error al eliminar');

        // Si todo salió bien:
        loadUsers();                                // Recargamos la lista
        // SweetAlert2 para confirmación de eliminación
        Swal.fire({
            icon: 'success',
            title: '¡Eliminado!',
            text: 'El usuario ha sido eliminado correctamente.',
            timer: 2000,
            showConfirmButton: false,
            toast: true,
            position: 'top-end'
        });
        
    } catch (error) {
        console.error('Error:', error);
        // SweetAlert2 para errores de eliminación
        Swal.fire({
            icon: 'error',
            title: 'Error al eliminar',
            text: 'No se pudo eliminar el usuario. Inténtalo de nuevo.',
            confirmButtonText: 'Entendido',
            confirmButtonColor: '#d33'
        });
    }
}

// ========================================
// FUNCIÓN: CANCELAR EDICIÓN
// ========================================

/**
 * Función que cancela la edición y vuelve al modo "crear nuevo"
 */
function cancelEdit() {
    resetForm();
}

// ========================================
// FUNCIÓN: RESETEAR FORMULARIO
// ========================================

/**
 * Función que limpia el formulario y lo vuelve al estado inicial
 * Se usa tanto al cancelar edición como después de guardar exitosamente
 */
function resetForm() {
    userForm.reset();                               // Limpia todos los campos del formulario
    editingUserId = null;                           // Ya no estamos editando
    formTitle.textContent = 'Crear Nuevo Usuario';  // Volvemos al título original
    cancelEditBtn.style.display = 'none';           // Ocultamos botón cancelar
}

/*
 * ========================================
 * NOTAS:
 * ========================================
 * 
 * 1. ¿QUÉ ES JAVASCRIPT?
 *    JavaScript hace que las páginas web sean interactivas:
 *    - Responde a clics, formularios, teclado
 *    - Modifica el contenido HTML dinámicamente
 *    - Se comunica con servidores (APIs)
 *    - Valida datos antes de enviarlos
 * 
 * 2. ¿QUÉ ES EL DOM?
 *    Document Object Model - representación de HTML en JavaScript:
 *    - Cada etiqueta HTML es un "elemento"
 *    - JavaScript puede buscar, modificar, crear y eliminar elementos
 *    - document.getElementById() busca elementos por ID
 *    - element.innerHTML cambia el contenido HTML
 *    - element.style.display cambia estilos CSS
 * 
 * 3. EVENTOS EN JAVASCRIPT:
 *    Los eventos permiten responder a acciones del usuario:
 *    - addEventListener(): Escucha eventos
 *    - 'DOMContentLoaded': Página cargada
 *    - 'submit': Formulario enviado
 *    - 'click': Elemento clickeado
 *    - preventDefault(): Evita comportamiento por defecto
 * 
 * 4. FUNCIONES ASÍNCRONAS (ASYNC/AWAIT):
 *    Para operaciones que toman tiempo (peticiones HTTP):
 *    - async function: Función asíncrona
 *    - await: Espera a que termine una operación
 *    - try/catch: Maneja errores
 *    - Más legible que .then() y .catch()
 * 
 * 5. FETCH API:
 *    Para comunicarse con el servidor:
 *    - fetch(url): Hace petición HTTP
 *    - GET: Obtener datos (por defecto)
 *    - POST: Crear nuevos datos
 *    - PUT: Actualizar datos existentes
 *    - DELETE: Eliminar datos
 *    - .json(): Convierte respuesta a objeto JavaScript
 * 
 * 6. MANIPULACIÓN DE ARRAYS:
 *    - .map(): Transforma cada elemento
 *    - .join(): Convierte array a string
 *    - .filter(): Filtra elementos
 *    - .find(): Busca un elemento específico
 * 
 * 7. TEMPLATE LITERALS:
 *    Strings con backticks (`) que permiten:
 *    - ${variable}: Insertar variables
 *    - Múltiples líneas
 *    - Más legible que concatenación con +
 * 
 * 8. MANEJO DE ERRORES:
 *    - try/catch: Captura errores
 *    - console.error(): Muestra errores en consola
 *    - alert(): Muestra mensaje al usuario
 *    - Siempre manejar errores de red/servidor
 * 
 * 9. BUENAS PRÁCTICAS IMPLEMENTADAS:
 *    ✅ Variables globales mínimas y bien nombradas
 *    ✅ Funciones pequeñas con responsabilidad única
 *    ✅ Manejo consistente de errores
 *    ✅ Comentarios explicativos
 *    ✅ Nombres descriptivos para funciones y variables
 *    ✅ Separación clara entre lógica y presentación
 * 
 * 10. FLUJO DE LA APLICACIÓN:
 *     1. Página carga → DOMContentLoaded → loadUsers()
 *     2. loadUsers() → fetch API → renderUsers()
 *     3. Usuario llena formulario → submit → handleSubmit()
 *     4. handleSubmit() → fetch API → loadUsers() → renderUsers()
 *     5. Usuario hace clic "Editar" → editUser() → llena formulario
 *     6. Usuario hace clic "Eliminar" → showDeleteConfirm() → deleteUser()
 * 
 * 11. CONCEPTOS AVANZADOS PARA EXPLORAR:
 *     - Event delegation (delegación de eventos)
 *     - Promises y async/await más profundo
 *     - Modules (import/export)
 *     - Local Storage para persistencia
 *     - Validación de formularios más robusta
 *     - Manejo de estados más complejo
 */
