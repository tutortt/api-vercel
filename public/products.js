// Variables globales
// Estas variables almacenan las URLs de las APIs y el estado actual de la edición de productos y usuario.
const API_URL_PRODUCT = '/api/products';
const API_URL = '/api/users';
let editingProductId = null;
let currentUser = null;

// Referencias a elementos del DOM
// Aquí se obtienen los elementos HTML que serán manipulados en el código.
const productForm = document.getElementById('productForm');
const productTable = document.getElementById('productTable');
const formTitle = document.getElementById('formTitle');
const cancelEditBtn = document.getElementById('cancelEdit');
const confirmModal = document.getElementById('confirmModal');
const confirmDeleteBtn = document.getElementById('confirmDelete');
const cancelDeleteBtn = document.getElementById('cancelDelete');
const userAvatar = document.getElementById('userAvatar');
const userName = document.getElementById('userName');

// Eventos
// Se configuran los eventos iniciales para cargar productos, usuario y manejar interacciones.
document.addEventListener('DOMContentLoaded', () => {
    loadProducts(); // Carga los productos al iniciar la página.
    loadCurrentUser(); // Carga el usuario actual al iniciar la página.
});
productForm.addEventListener('submit', handleSubmit); // Maneja el envío del formulario.
cancelEditBtn.addEventListener('click', cancelEdit); // Cancela la edición del producto.
cancelDeleteBtn.addEventListener('click', () => confirmModal.style.display = 'none'); // Cierra el modal de confirmación.

// Cargar usuario actual
// Obtiene el primer usuario de la API y actualiza la barra de usuario.
async function loadCurrentUser() {
    try {
        const response = await fetch(API_URL);
        const users = await response.json();
        
        if (users && users.length > 0) {
            currentUser = users[0]; // Tomamos el primer usuario como ejemplo.
            updateUserBar(); // Actualiza la barra de usuario con los datos obtenidos.
        }
    } catch (error) {
        console.error('Error al cargar el usuario:', error);
    }
}

// Actualizar la barra de usuario
// Muestra el avatar y nombre del usuario actual en la interfaz.
function updateUserBar() {
    if (currentUser) {
        userAvatar.src = currentUser.avatar || 'https://img.freepik.com/vector-gratis/ilustracion-joven-sonriente_1308-174669.jpg?semt=ais_hybrid&w=740&q=80';
        userAvatar.alt = `Avatar de ${currentUser.nombre}`;
        userName.textContent = currentUser.nombre;
    }
}

// Cargar productos
// Obtiene los productos de la API y los renderiza en la tabla.
async function loadProducts() {
    try {
        const response = await fetch(API_URL_PRODUCT);
        const products = await response.json();
        
        // Verificar si hay productos
        if (!products || products.length === 0) {
            renderEmptyProductsState(); // Muestra un mensaje si no hay productos.
            return;
        }
        
        const productsArray = products.products || [];
        if (!Array.isArray(productsArray)) {
            console.error('La propiedad `products` no es un array:', productsArray);
            renderEmptyProductsState();
            return;
        }
        renderProducts(productsArray); // Renderiza los productos en la tabla.
    } catch (error) {
        console.error('Error al cargar productos:', error);
        // Muestra un mensaje de error con SweetAlert2.
        Swal.fire({
            icon: 'error',
            title: '¡Oops! Error de conexión',
            text: 'No se pudieron cargar los productos. Verifica tu conexión a internet.',
            confirmButtonText: 'Reintentar',
            confirmButtonColor: '#3085d6'
        }).then((result) => {
            if (result.isConfirmed) {
                loadProducts(); // Reintentar cargar productos.
            }
        });
    }
}

// Renderizar estado vacío
// Muestra un mensaje cuando no hay productos registrados.
function renderEmptyProductsState() {
    productTable.innerHTML = `
        <tr>
            <td colspan="4" class="empty-state">
                <div style="text-align: center; padding: 40px; color: #666;">
                    <h3>📦 No hay productos registrados</h3>
                    <p>¡Comienza creando tu primer producto!</p>
                    <p style="font-size: 0.9em; margin-top: 10px;">
                        Usa el formulario de arriba para agregar productos a tu inventario.
                    </p>
                </div>
            </td>
        </tr>
    `;
}

// Renderizar productos
// Genera las filas de la tabla con los datos de los productos.
function renderProducts(products) {
    productTable.innerHTML = products.map(product => {
        const precio = product.price ? product.price.toFixed(2) : 'N/A';
        return `
            <tr>
                <td>${product.name || 'No name'}</td>
                <td>${product.description || 'No description'}</td>
                <td>$${precio}</td>
                <td class="action-buttons">
                    <button onclick="editProduct('${product._id}')" class="btn btn-primary">Editar</button>
                    <button onclick="showDeleteConfirm('${product._id}')" class="btn btn-danger">Eliminar</button>
                </td>
            </tr>
        `;
    }).join('');
}

// Manejar envío del formulario
// Envía los datos del formulario para crear o editar un producto.
async function handleSubmit(e) {
    e.preventDefault();
    
    const productData = {
        name: document.getElementById('nombre').value,
        description: document.getElementById('descripcion').value,
        price: parseFloat(document.getElementById('precio').value)
    };

    try {
        const url = editingProductId ? `${API_URL_PRODUCT}/${editingProductId}` : API_URL_PRODUCT;
        const method = editingProductId ? 'PUT' : 'POST';

        const response = await fetch(url, {
            method,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(productData)
        });

        if (!response.ok) throw new Error(editingProductId ? 'Error al editar el producto' : 'Error al crear el producto');

        loadProducts(); // Recarga la lista de productos.
        resetForm(); // Resetea el formulario.
        
        // Muestra un mensaje de éxito con SweetAlert2.
        Swal.fire({
            icon: 'success',
            title: '¡Excelente!',
            text: editingProductId ? 'Producto editado correctamente' : 'Producto creado correctamente',
            timer: 2000,
            showConfirmButton: false,
            toast: true,
            position: 'top-end'
        });
        
        if (editingProductId) {
            editingProductId = null;
        }
    } catch (error) {
        console.error('Error:', error);
        // Muestra un mensaje de error con SweetAlert2.
        Swal.fire({
            icon: 'error',
            title: 'Error al guardar',
            text: 'No se pudo guardar el producto. Verifica que todos los campos estén correctos.',
            confirmButtonText: 'Entendido',
            confirmButtonColor: '#d33'
        });
    }
}

// Editar producto
// Carga los datos de un producto en el formulario para editarlo.
async function editProduct(productId) {
    try {
        const response = await fetch(`${API_URL_PRODUCT}/${productId}`);
        const product = await response.json();

        document.getElementById('nombre').value = product.name;
        document.getElementById('descripcion').value = product.description;
        document.getElementById('precio').value = product.price;
        
        editingProductId = productId;
        formTitle.textContent = 'Editar Producto';
        cancelEditBtn.style.display = 'inline-block';
        
        // Realiza un scroll suave al formulario.
        document.querySelector('.form-container').scrollIntoView({ 
            behavior: 'smooth' 
        });
        
    } catch (error) {
        console.error('Error al cargar producto:', error);
        // Muestra un mensaje de error con SweetAlert2.
        Swal.fire({
            icon: 'error',
            title: 'Error al cargar',
            text: 'No se pudieron cargar los datos del producto.',
            confirmButtonText: 'Entendido',
            confirmButtonColor: '#d33'
        });
    }
}

// Mostrar confirmación de eliminación
// Muestra un modal de confirmación antes de eliminar un producto.
function showDeleteConfirm(productId) {
    // Reemplazar modal nativo con SweetAlert2
    Swal.fire({
        title: '¿Estás seguro?',
        text: 'Esta acción no se puede deshacer. El producto será eliminado permanentemente.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Sí, eliminar',
        cancelButtonText: 'Cancelar',
        reverseButtons: true
    }).then((result) => {
        if (result.isConfirmed) {
            deleteProduct(productId); // Llama a la función para eliminar el producto.
        }
    });
}

// Eliminar producto
// Elimina un producto de la base de datos y actualiza la lista.
async function deleteProduct(productId) {
    try {
        const response = await fetch(`${API_URL_PRODUCT}/${productId}`, {
            method: 'DELETE'
        });

        if (!response.ok) throw new Error('Error al eliminar');

        loadProducts(); // Recarga la lista de productos.
        
        // Muestra un mensaje de éxito con SweetAlert2.
        Swal.fire({
            icon: 'success',
            title: '¡Eliminado!',
            text: 'El producto ha sido eliminado correctamente.',
            timer: 2000,
            showConfirmButton: false,
            toast: true,
            position: 'top-end'
        });
    } catch (error) {
        console.error('Error:', error);
        // Muestra un mensaje de error con SweetAlert2.
        Swal.fire({
            icon: 'error',
            title: 'Error al eliminar',
            text: 'No se pudo eliminar el producto. Inténtalo de nuevo.',
            confirmButtonText: 'Entendido',
            confirmButtonColor: '#d33'
        });
    }
}

// Cancelar edición
// Resetea el formulario y cancela el estado de edición.
function cancelEdit() {
    resetForm();
}

// Resetear formulario
// Limpia los campos del formulario y restablece el estado inicial.
function resetForm() {
    productForm.reset();
    editingProductId = null;
    formTitle.textContent = 'Crear Nuevo Producto';
    cancelEditBtn.style.display = 'none';
}
