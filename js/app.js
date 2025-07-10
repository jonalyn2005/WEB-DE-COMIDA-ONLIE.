// RESTAURANTE WEB - JAVASCRIPT PRINCIPAL OPTIMIZADO
// Incluye: autenticación, menú, carrito, pedidos y performance

// ===== CONFIGURACIÓN GLOBAL =====
const APP_CONFIG = {
    apiUrl: 'php/',
    cache: {
        enabled: true,
        duration: 5 * 60 * 1000, // 5 minutos
        maxSize: 50
    },
    performance: {
        lazyLoading: true,
        debounceDelay: 300
    }
};

// ===== VARIABLES GLOBALES =====
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let menuItems = [];
const performanceCache = new Map();

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

function initApp() {
    // Eliminar FOUC
    document.body.classList.remove('loading-skeleton');
    document.body.classList.add('no-fouc');
    
    // Inicializar módulos
    initAuth();
    initMenu();
    initCart();
    initPerformance();
    initEventListeners();
    
    console.log('✅ Aplicación inicializada correctamente');
}

// ===== SISTEMA DE AUTENTICACIÓN =====
function initAuth() {
    updateAuthUI();
    if (currentUser) {
        validateSession();
    }
}

function updateAuthUI() {
    const loginBtn = document.querySelector('.btn-login');
    const registerBtn = document.querySelector('.btn-register');
    const userMenu = document.getElementById('user-menu');
    const userName = document.getElementById('user-name');
    const myOrdersLink = document.getElementById('my-orders-link');
    const myOrdersSection = document.getElementById('my-orders');
    const cartContainer = document.getElementById('cart-container');
    const authRequired = document.getElementById('auth-required');

    if (currentUser) {
        // Usuario logueado
        if (loginBtn) loginBtn.style.display = 'none';
        if (registerBtn) registerBtn.style.display = 'none';
        if (userMenu) userMenu.style.display = 'flex';
        if (userName) userName.textContent = currentUser.name;
        if (myOrdersLink) myOrdersLink.style.display = 'block';
        if (myOrdersSection) myOrdersSection.style.display = 'block';
        if (cartContainer) cartContainer.style.display = 'block';
        if (authRequired) authRequired.style.display = 'none';
        
        loadUserOrders();
    } else {
        // Usuario no logueado
        if (loginBtn) loginBtn.style.display = 'block';
        if (registerBtn) registerBtn.style.display = 'block';
        if (userMenu) userMenu.style.display = 'none';
        if (myOrdersLink) myOrdersLink.style.display = 'none';
        if (myOrdersSection) myOrdersSection.style.display = 'none';
        if (cartContainer) cartContainer.style.display = 'none';
        if (authRequired) authRequired.style.display = 'block';
    }
}

// ===== MODAL DE AUTENTICACIÓN - OPTIMIZADO =====
function showAuthModal(type) {
    const modal = document.getElementById('auth-modal');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    
    if (!modal || !loginForm || !registerForm) {
        console.error('Elementos del modal no encontrados');
        return;
    }
    
    // Limpiar estado previo
    modal.classList.remove('active');
    modal.style.display = 'none';
    
    // Configurar formularios
    if (type === 'login') {
        loginForm.style.display = 'block';
        registerForm.style.display = 'none';
    } else {
        loginForm.style.display = 'none';
        registerForm.style.display = 'block';
    }
    
    // Mostrar modal
    modal.style.display = 'flex';
    document.body.classList.add('modal-open');
    
    // Activar con animación
    requestAnimationFrame(() => {
        modal.classList.add('active');
        
        // Enfocar primer input
        setTimeout(() => {
            const firstInput = type === 'login' 
                ? document.getElementById('login-email')
                : document.getElementById('register-name');
            if (firstInput) firstInput.focus();
        }, 300);
    });
}

function closeAuthModal() {
    const modal = document.getElementById('auth-modal');
    if (!modal) return;
    
    modal.classList.remove('active');
    
    setTimeout(() => {
        modal.style.display = 'none';
        document.body.classList.remove('modal-open');
        
        // Limpiar formularios
        const forms = modal.querySelectorAll('form');
        forms.forEach(form => form.reset());
    }, 300);
}

function switchAuthForm(type) {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    
    if (!loginForm || !registerForm) return;
    
    if (type === 'login') {
        loginForm.style.display = 'block';
        registerForm.style.display = 'none';
        setTimeout(() => {
            const emailInput = document.getElementById('login-email');
            if (emailInput) emailInput.focus();
        }, 50);
    } else {
        loginForm.style.display = 'none';
        registerForm.style.display = 'block';
        setTimeout(() => {
            const nameInput = document.getElementById('register-name');
            if (nameInput) nameInput.focus();
        }, 50);
    }
}

// ===== FUNCIONES DE LOGIN/REGISTER =====
async function login(event) {
    event.preventDefault();
    
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    // Demo: credenciales de prueba
    if (email === 'demo@ejemplo.com' && password === 'demo123') {
        currentUser = {
            id: 1,
            name: 'Usuario Demo',
            email: email,
            phone: '+1234567890',
            address: 'Dirección de ejemplo'
        };
        
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateAuthUI();
        closeAuthModal();
        showNotification('¡Bienvenido! Has iniciado sesión correctamente', 'success');
        return;
    }
    
    // Simulación de login real
    try {
        showLoading();
        
        // Simular delay de red
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // En un entorno real, aquí iría la llamada a la API
        // const response = await fetch(APP_CONFIG.apiUrl + 'auth.php', { ... });
        
        hideLoading();
        showNotification('Credenciales incorrectas', 'error');
        
    } catch (error) {
        hideLoading();
        showNotification('Error de conexión', 'error');
        console.error('Error de login:', error);
    }
}

async function register(event) {
    event.preventDefault();
    
    const formData = {
        name: document.getElementById('register-name').value,
        email: document.getElementById('register-email').value,
        phone: document.getElementById('register-phone').value,
        address: document.getElementById('register-address').value,
        password: document.getElementById('register-password').value,
        confirmPassword: document.getElementById('register-confirm-password').value
    };
    
    // Validación básica
    if (formData.password !== formData.confirmPassword) {
        showNotification('Las contraseñas no coinciden', 'error');
        return;
    }
    
    if (formData.password.length < 6) {
        showNotification('La contraseña debe tener al menos 6 caracteres', 'error');
        return;
    }
    
    try {
        showLoading();
        
        // Simular registro
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        currentUser = {
            id: Date.now(),
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            address: formData.address
        };
        
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        hideLoading();
        updateAuthUI();
        closeAuthModal();
        showNotification('¡Cuenta creada exitosamente!', 'success');
        
    } catch (error) {
        hideLoading();
        showNotification('Error al crear la cuenta', 'error');
        console.error('Error de registro:', error);
    }
}

function logout() {
    currentUser = null;
    cart = [];
    localStorage.removeItem('currentUser');
    localStorage.removeItem('cart');
    updateAuthUI();
    updateCartDisplay();
    showNotification('Has cerrado sesión correctamente', 'info');
}

// ===== SISTEMA DE MENÚ =====
function initMenu() {
    loadMenu();
    initMenuFilters();
}

async function loadMenu() {
    try {
        // Menú ampliado con imágenes optimizadas
        menuItems = [
            // ENTRADAS
            {
                id: 1,
                name: 'Guacamole Fresco',
                description: 'Guacamole preparado al momento con aguacates frescos, tomate, cebolla y cilantro',
                price: 8.99,
                category: 'entradas',
                image: 'https://images.unsplash.com/photo-1553456558-aff63285bdd1?w=400&h=300&fit=crop&auto=format',
                available: true
            },
            {
                id: 2,
                name: 'Quesadillas de Queso',
                description: 'Tortillas de maíz rellenas de queso Oaxaca derretido, servidas con salsa verde',
                price: 7.50,
                category: 'entradas',
                image: 'https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=400&h=300&fit=crop&auto=format',
                available: true
            },
            {
                id: 3,
                name: 'Nachos Supreme',
                description: 'Totopos crujientes con queso fundido, frijoles, jalapeños y crema',
                price: 9.99,
                category: 'entradas',
                image: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=400&h=300&fit=crop&auto=format',
                available: true
            },
            
            // PLATOS PRINCIPALES
            {
                id: 4,
                name: 'Tacos al Pastor',
                description: 'Deliciosos tacos con carne al pastor, piña, cebolla, cilantro y salsa roja',
                price: 12.99,
                category: 'principales',
                image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop&auto=format',
                available: true
            },
            {
                id: 5,
                name: 'Enchiladas Verdes',
                description: 'Tortillas rellenas de pollo bañadas en salsa verde, crema y queso fresco',
                price: 14.50,
                category: 'principales',
                image: 'https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=400&h=300&fit=crop&auto=format',
                available: true
            },
            {
                id: 6,
                name: 'Pozole Rojo',
                description: 'Tradicional sopa mexicana con maíz pozolero, carne de cerdo y especias',
                price: 16.99,
                category: 'principales',
                image: 'https://images.unsplash.com/photo-1604152135912-04a022e23696?w=400&h=300&fit=crop&auto=format',
                available: true
            },
            {
                id: 7,
                name: 'Mole Poblano',
                description: 'Pollo en mole poblano tradicional con más de 20 ingredientes',
                price: 18.99,
                category: 'principales',
                image: 'https://images.unsplash.com/photo-1606909322585-a82d5a82e3e5?w=400&h=300&fit=crop&auto=format',
                available: true
            },
            
            // POSTRES
            {
                id: 8,
                name: 'Flan Napolitano',
                description: 'Cremoso flan casero con caramelo y un toque de vainilla',
                price: 6.99,
                category: 'postres',
                image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop&auto=format',
                available: true
            },
            {
                id: 9,
                name: 'Churros con Cajeta',
                description: 'Churros recién hechos espolvoreados con azúcar y canela, con cajeta',
                price: 5.99,
                category: 'postres',
                image: 'https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?w=400&h=300&fit=crop&auto=format',
                available: true
            },
            {
                id: 10,
                name: 'Tres Leches',
                description: 'Pastel tres leches tradicional con cobertura de merengue y canela',
                price: 7.50,
                category: 'postres',
                image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop&auto=format',
                available: true
            },
            
            // BEBIDAS
            {
                id: 11,
                name: 'Agua de Horchata',
                description: 'Refrescante agua de horchata tradicional con canela y vainilla',
                price: 4.99,
                category: 'bebidas',
                image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&h=300&fit=crop&auto=format',
                available: true
            },
            {
                id: 12,
                name: 'Agua de Jamaica',
                description: 'Agua fresca de flor de jamaica con un toque de limón',
                price: 4.50,
                category: 'bebidas',
                image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&h=300&fit=crop&auto=format',
                available: true
            },
            {
                id: 13,
                name: 'Michelada',
                description: 'Cerveza preparada con limón, sal, chile y salsas especiales',
                price: 6.99,
                category: 'bebidas',
                image: 'https://images.unsplash.com/photo-1594736797933-d0401ba4d7c5?w=400&h=300&fit=crop&auto=format',
                available: true
            },
            {
                id: 14,
                name: 'Café de Olla',
                description: 'Café tradicional mexicano preparado con canela y piloncillo',
                price: 3.99,
                category: 'bebidas',
                image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&h=300&fit=crop&auto=format',
                available: true
            }
        ];
        
        displayMenuItems(menuItems);
        
    } catch (error) {
        console.error('Error cargando el menú:', error);
        showNotification('Error al cargar el menú', 'error');
    }
}

function displayMenuItems(items) {
    const container = document.getElementById('menu-items');
    if (!container) return;
    
    container.innerHTML = '';
    
    items.forEach((item, index) => {
        const menuItemHTML = `
            <div class="menu-item fade-in-up" data-category="${item.category}" style="animation-delay: ${index * 0.1}s">
                <div class="menu-item-image">
                    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect width='100%25' height='100%25' fill='%23f5f5f5'/%3E%3C/svg%3E" 
                         data-src="${item.image}" 
                         alt="${item.name}" 
                         class="lazy-load"
                         loading="lazy"
                         onerror="this.src='data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'400\' height=\'300\'%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'%23ddd\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' text-anchor=\'middle\' dy=\'.3em\' fill=\'%23999\'%3E${item.name}%3C/text%3E%3C/svg%3E'">
                    <div class="menu-item-overlay">
                        <button class="btn-quick-view" onclick="showQuickView(${item.id})">
                            <i class="fas fa-eye"></i> Vista Rápida
                        </button>
                    </div>
                </div>
                <div class="menu-item-content">
                    <div class="menu-item-header">
                        <h3>${item.name}</h3>
                        <button class="btn-favorite" onclick="toggleFavorite(${item.id})" title="Agregar a favoritos">
                            <i class="far fa-heart"></i>
                        </button>
                    </div>
                    <p class="menu-item-description">${item.description}</p>
                    <div class="menu-item-footer">
                        <div class="menu-item-price">$${item.price.toFixed(2)}</div>
                        <button class="btn-add-to-cart ${!item.available ? 'disabled' : ''}" 
                                onclick="addToCart(${item.id})"
                                ${!item.available ? 'disabled' : ''}>
                            ${item.available ? '<i class="fas fa-plus"></i> Agregar' : 'No Disponible'}
                        </button>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += menuItemHTML;
    });
    
    // Inicializar lazy loading para las nuevas imágenes
    initLazyLoading();
}

function initMenuFilters() {
    const filterButtons = document.querySelectorAll('.menu-category');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const category = this.dataset.category;
            
            // Actualizar botones activos
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filtrar items
            filterMenuItems(category);
        });
    });
}

function filterMenuItems(category) {
    const filteredItems = category === 'all' 
        ? menuItems 
        : menuItems.filter(item => item.category === category);
    
    displayMenuItems(filteredItems);
}

// ===== SISTEMA DE CARRITO =====
function initCart() {
    updateCartDisplay();
}

function addToCart(itemId) {
    const item = menuItems.find(item => item.id === itemId);
    if (!item) return;
    
    if (!currentUser) {
        showNotification('Debes iniciar sesión para agregar productos al carrito', 'warning');
        showAuthModal('login');
        return;
    }
    
    const existingItem = cart.find(cartItem => cartItem.id === itemId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...item,
            quantity: 1
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartDisplay();
    showNotification(`${item.name} agregado al carrito`, 'success');
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartDisplay();
}

function updateCartQuantity(itemId, quantity) {
    const item = cart.find(item => item.id === itemId);
    if (!item) return;
    
    if (quantity <= 0) {
        removeFromCart(itemId);
    } else {
        item.quantity = quantity;
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartDisplay();
    }
}

function clearCart() {
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartDisplay();
    showNotification('Carrito vaciado', 'info');
}

function updateCartDisplay() {
    const cartItems = document.getElementById('cart-items');
    const cartSubtotal = document.getElementById('cart-subtotal');
    const deliveryFee = document.getElementById('delivery-fee');
    const cartTotal = document.getElementById('cart-total');
    
    if (!cartItems) return;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Tu carrito está vacío</p>';
        if (cartSubtotal) cartSubtotal.textContent = '0.00';
        if (cartTotal) cartTotal.textContent = '5.00';
        return;
    }
    
    let subtotal = 0;
    cartItems.innerHTML = '';
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        
        const cartItemHTML = `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>$${item.price.toFixed(2)} c/u</p>
                </div>
                <div class="cart-item-controls">
                    <button onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    <button onclick="removeFromCart(${item.id})" class="btn-remove">🗑️</button>
                </div>
                <div class="cart-item-total">$${itemTotal.toFixed(2)}</div>
            </div>
        `;
        cartItems.innerHTML += cartItemHTML;
    });
    
    const delivery = 5.00;
    const total = subtotal + delivery;
    
    if (cartSubtotal) cartSubtotal.textContent = subtotal.toFixed(2);
    if (deliveryFee) deliveryFee.textContent = delivery.toFixed(2);
    if (cartTotal) cartTotal.textContent = total.toFixed(2);
}

// ===== SISTEMA DE PAGOS COMPLETO =====
function showCheckoutModal() {
    if (cart.length === 0) {
        showNotification('Tu carrito está vacío', 'warning');
        return;
    }
    
    const modal = document.getElementById('checkout-modal');
    if (!modal) return;
    
    // Mostrar modal
    modal.style.display = 'flex';
    modal.classList.add('active');
    document.body.classList.add('modal-open');
    
    // Actualizar resumen del pedido
    updateCheckoutSummary();
    
    // Prellenar dirección del usuario
    if (currentUser && currentUser.address) {
        const addressField = document.getElementById('delivery-address');
        if (addressField) {
            addressField.value = currentUser.address;
        }
    }
}

function closeCheckoutModal() {
    const modal = document.getElementById('checkout-modal');
    if (!modal) return;
    
    modal.classList.remove('active');
    setTimeout(() => {
        modal.style.display = 'none';
        document.body.classList.remove('modal-open');
    }, 300);
}

function updateCheckoutSummary() {
    const checkoutItems = document.getElementById('checkout-items');
    const checkoutSubtotal = document.getElementById('checkout-subtotal');
    const checkoutDelivery = document.getElementById('checkout-delivery');
    const checkoutTotal = document.getElementById('checkout-total');
    
    if (!checkoutItems) return;
    
    let subtotal = 0;
    checkoutItems.innerHTML = '';
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        
        checkoutItems.innerHTML += `
            <div class="checkout-item">
                <img src="${item.image}" alt="${item.name}" class="checkout-item-image">
                <div class="checkout-item-details">
                    <h4>${item.name}</h4>
                    <p>Cantidad: ${item.quantity}</p>
                    <p>Precio: $${item.price.toFixed(2)} c/u</p>
                </div>
                <div class="checkout-item-total">$${itemTotal.toFixed(2)}</div>
            </div>
        `;
    });
    
    const delivery = 5.00;
    const total = subtotal + delivery;
    
    if (checkoutSubtotal) checkoutSubtotal.textContent = subtotal.toFixed(2);
    if (checkoutDelivery) checkoutDelivery.textContent = delivery.toFixed(2);
    if (checkoutTotal) checkoutTotal.textContent = total.toFixed(2);
}

async function placeOrder() {
    const paymentMethod = document.getElementById('payment-method').value;
    const deliveryNotes = document.getElementById('delivery-notes').value;
    const deliveryAddress = document.getElementById('delivery-address').value;
    
    if (!paymentMethod) {
        showNotification('Por favor selecciona un método de pago', 'warning');
        return;
    }
    
    if (!deliveryAddress.trim()) {
        showNotification('Por favor ingresa la dirección de entrega', 'warning');
        return;
    }
    
    // Mostrar loading
    showLoading();
    
    try {
        // Simular procesamiento del pago
        await processPayment(paymentMethod);
        
        // Crear el pedido
        const order = {
            id: Date.now(),
            userId: currentUser.id,
            items: [...cart],
            subtotal: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
            delivery: 5.00,
            total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) + 5.00,
            paymentMethod: paymentMethod,
            deliveryAddress: deliveryAddress,
            deliveryNotes: deliveryNotes,
            status: 'confirmed',
            orderDate: new Date().toISOString(),
            estimatedDelivery: new Date(Date.now() + 45 * 60000).toISOString() // 45 minutos
        };
        
        // Guardar pedido
        const orders = JSON.parse(localStorage.getItem('userOrders')) || [];
        orders.push(order);
        localStorage.setItem('userOrders', JSON.stringify(orders));
        
        // Limpiar carrito
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        
        hideLoading();
        closeCheckoutModal();
        updateCartDisplay();
        
        // Mostrar confirmación
        showOrderConfirmation(order);
        
        // Simular actualización de estado del pedido
        simulateOrderProgress(order.id);
        
    } catch (error) {
        hideLoading();
        showNotification('Error al procesar el pedido: ' + error.message, 'error');
    }
}

async function processPayment(method) {
    // Simular diferentes tiempos de procesamiento según el método
    const processingTimes = {
        'cash': 500,        // Efectivo - instantáneo
        'card': 2000,       // Tarjeta - 2 segundos
        'transfer': 3000    // Transferencia - 3 segundos
    };
    
    const delay = processingTimes[method] || 1000;
    
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simular falla ocasional (5% de probabilidad)
            if (Math.random() < 0.05) {
                reject(new Error('Error en el procesamiento del pago. Intenta nuevamente.'));
            } else {
                resolve();
            }
        }, delay);
    });
}

function showOrderConfirmation(order) {
    const modal = document.createElement('div');
    modal.className = 'modal order-confirmation-modal active';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="confirmation-header">
                <i class="fas fa-check-circle"></i>
                <h2>¡Pedido Confirmado!</h2>
            </div>
            <div class="confirmation-details">
                <p><strong>Número de Pedido:</strong> #${order.id}</p>
                <p><strong>Total:</strong> $${order.total.toFixed(2)}</p>
                <p><strong>Método de Pago:</strong> ${getPaymentMethodName(order.paymentMethod)}</p>
                <p><strong>Tiempo Estimado:</strong> 30-45 minutos</p>
                <p><strong>Dirección:</strong> ${order.deliveryAddress}</p>
                ${order.deliveryNotes ? `<p><strong>Notas:</strong> ${order.deliveryNotes}</p>` : ''}
            </div>
            <div class="confirmation-actions">
                <button class="btn-track-order" onclick="showTrackingModal(${order.id}); closeOrderConfirmation();">
                    <i class="fas fa-map-marker-alt"></i> Rastrear Pedido
                </button>
                <button class="btn-close" onclick="closeOrderConfirmation()">
                    Continuar Navegando
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function closeOrderConfirmation() {
    const modal = document.querySelector('.order-confirmation-modal');
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => {
            if (document.body.contains(modal)) {
                document.body.removeChild(modal);
            }
        }, 300);
    }
}

function getPaymentMethodName(method) {
    const methods = {
        'cash': 'Efectivo',
        'card': 'Tarjeta de Crédito/Débito',
        'transfer': 'Transferencia Bancaria'
    };
    return methods[method] || method;
}

function simulateOrderProgress(orderId) {
    // Simular progreso del pedido
    const statuses = [
        { status: 'confirmed', delay: 0 },
        { status: 'preparing', delay: 5000 },    // 5 segundos
        { status: 'ready', delay: 20000 },       // 20 segundos adicionales
        { status: 'in_transit', delay: 10000 },  // 10 segundos adicionales
        { status: 'delivered', delay: 15000 }    // 15 segundos adicionales
    ];
    
    statuses.forEach((statusUpdate, index) => {
        setTimeout(() => {
            updateOrderStatus(orderId, statusUpdate.status);
            
            // Mostrar notificación del cambio de estado
            const statusMessages = {
                'confirmed': 'Tu pedido ha sido confirmado',
                'preparing': 'Tu pedido está siendo preparado',
                'ready': 'Tu pedido está listo para entrega',
                'in_transit': 'Tu pedido está en camino',
                'delivered': 'Tu pedido ha sido entregado'
            };
            
            if (statusUpdate.status !== 'confirmed') {
                showNotification(statusMessages[statusUpdate.status], 'info');
            }
        }, statuses.slice(0, index + 1).reduce((sum, s) => sum + s.delay, 0));
    });
}

function updateOrderStatus(orderId, newStatus) {
    const orders = JSON.parse(localStorage.getItem('userOrders')) || [];
    const orderIndex = orders.findIndex(order => order.id === orderId);
    
    if (orderIndex !== -1) {
        orders[orderIndex].status = newStatus;
        orders[orderIndex].lastUpdate = new Date().toISOString();
        localStorage.setItem('userOrders', JSON.stringify(orders));
        
        // Actualizar UI si está visible
        loadUserOrders();
    }
}

function showTrackingModal(orderId) {
    const orders = JSON.parse(localStorage.getItem('userOrders')) || [];
    const order = orders.find(o => o.id === orderId);
    
    if (!order) {
        showNotification('Pedido no encontrado', 'error');
        return;
    }
    
    const modal = document.getElementById('tracking-modal');
    if (!modal) return;
    
    // Actualizar información del pedido
    document.getElementById('tracking-order-id').textContent = order.id;
    document.getElementById('tracking-status').textContent = getStatusName(order.status);
    
    // Actualizar timeline
    updateTrackingTimeline(order.status);
    
    // Mostrar modal
    modal.style.display = 'flex';
    modal.classList.add('active');
    document.body.classList.add('modal-open');
}

function closeTrackingModal() {
    const modal = document.getElementById('tracking-modal');
    if (!modal) return;
    
    modal.classList.remove('active');
    setTimeout(() => {
        modal.style.display = 'none';
        document.body.classList.remove('modal-open');
    }, 300);
}

function updateTrackingTimeline(currentStatus) {
    const timelineItems = document.querySelectorAll('.timeline-item');
    const statusOrder = ['confirmed', 'preparing', 'ready', 'in_transit', 'delivered'];
    const currentIndex = statusOrder.indexOf(currentStatus);
    
    timelineItems.forEach((item, index) => {
        const itemStatus = item.getAttribute('data-status');
        const itemIndex = statusOrder.indexOf(itemStatus);
        
        item.classList.remove('active', 'completed');
        
        if (itemIndex < currentIndex) {
            item.classList.add('completed');
        } else if (itemIndex === currentIndex) {
            item.classList.add('active');
        }
    });
}

function getStatusName(status) {
    const statusNames = {
        'confirmed': 'Confirmado',
        'preparing': 'Preparando',
        'ready': 'Listo',
        'in_transit': 'En Camino',
        'delivered': 'Entregado'
    };
    return statusNames[status] || status;
}

// ===== OPTIMIZACIONES DE PERFORMANCE MEJORADAS =====
function initPerformance() {
    // Lazy loading de imágenes mejorado
    initLazyLoading();
    
    // Scroll progress
    updateScrollProgress();
    
    // Botón scroll to top
    initScrollToTop();
    
    // Precargar imágenes críticas
    preloadCriticalImages();
    
    // Optimizar animaciones
    optimizeAnimations();
}

function initLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    
                    // Mostrar loading
                    img.style.filter = 'blur(2px)';
                    img.style.transition = 'filter 0.3s ease';
                    
                    // Cargar imagen real
                    const tempImg = new Image();
                    tempImg.onload = function() {
                        img.src = img.dataset.src;
                        img.style.filter = 'none';
                        img.classList.remove('lazy-load');
                        img.classList.add('loaded');
                    };
                    tempImg.onerror = function() {
                        img.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect width='100%25' height='100%25' fill='%23ddd'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='%23999'%3EImagen no disponible%3C/text%3E%3C/svg%3E";
                        img.style.filter = 'none';
                    };
                    tempImg.src = img.dataset.src;
                    
                    imageObserver.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px',
            threshold: 0.1
        });
        
        // Observar todas las imágenes lazy
        document.querySelectorAll('img.lazy-load').forEach(img => {
            imageObserver.observe(img);
        });
    } else {
        // Fallback para navegadores sin IntersectionObserver
        document.querySelectorAll('img.lazy-load').forEach(img => {
            if (img.dataset.src) {
                img.src = img.dataset.src;
            }
        });
    }
}

function preloadCriticalImages() {
    // Precargar las primeras 4 imágenes del menú
    const criticalImages = [
        'https://images.unsplash.com/photo-1553456558-aff63285bdd1?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop&auto=format',
        'https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=400&h=300&fit=crop&auto=format'
    ];
    
    criticalImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

function optimizeAnimations() {
    // Reducir animaciones si el usuario prefiere menos movimiento
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.documentElement.style.setProperty('--animation-duration', '0.1s');
    }
    
    // Pausar animaciones cuando la pestaña no está visible
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            document.body.style.animationPlayState = 'paused';
        } else {
            document.body.style.animationPlayState = 'running';
        }
    });
}

// ===== VISTA RÁPIDA Y FAVORITOS =====
function showQuickView(itemId) {
    const item = menuItems.find(item => item.id === itemId);
    if (!item) return;
    
    const modal = document.createElement('div');
    modal.className = 'modal quick-view-modal active';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close" onclick="closeQuickView()">&times;</span>
            <div class="quick-view-content">
                <div class="quick-view-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="quick-view-info">
                    <h2>${item.name}</h2>
                    <p class="quick-view-description">${item.description}</p>
                    <div class="quick-view-price">$${item.price.toFixed(2)}</div>
                    <div class="quick-view-actions">
                        <button class="btn-add-to-cart" onclick="addToCart(${item.id}); closeQuickView();">
                            <i class="fas fa-plus"></i> Agregar al Carrito
                        </button>
                        <button class="btn-favorite" onclick="toggleFavorite(${item.id})">
                            <i class="far fa-heart"></i> Favorito
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    document.body.classList.add('modal-open');
}

function closeQuickView() {
    const modal = document.querySelector('.quick-view-modal');
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => {
            document.body.removeChild(modal);
            document.body.classList.remove('modal-open');
        }, 300);
    }
}

function toggleFavorite(itemId) {
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    const index = favorites.indexOf(itemId);
    
    if (index > -1) {
        favorites.splice(index, 1);
        showNotification('Eliminado de favoritos', 'info');
    } else {
        favorites.push(itemId);
        showNotification('Agregado a favoritos', 'success');
    }
    
    localStorage.setItem('favorites', JSON.stringify(favorites));
    updateFavoriteButtons();
}

function updateFavoriteButtons() {
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    document.querySelectorAll('.btn-favorite').forEach(btn => {
        const itemId = parseInt(btn.onclick.toString().match(/\d+/)[0]);
        const icon = btn.querySelector('i');
        
        if (favorites.includes(itemId)) {
            icon.className = 'fas fa-heart';
            btn.style.color = '#e74c3c';
        } else {
            icon.className = 'far fa-heart';
            btn.style.color = '#666';
        }
    });
}

function updateScrollProgress() {
    window.addEventListener('scroll', debounce(() => {
        const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        const progressBar = document.querySelector('.scroll-progress');
        if (progressBar) {
            progressBar.style.width = scrolled + '%';
        }
    }, 10));
}

function initScrollToTop() {
    const scrollBtn = document.querySelector('.scroll-to-top');
    if (!scrollBtn) return;
    
    window.addEventListener('scroll', debounce(() => {
        if (window.scrollY > 300) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
    }, 100));
}

// ===== EVENT LISTENERS =====
function initEventListeners() {
    // Cerrar modal con click fuera
    document.addEventListener('click', function(event) {
        const modal = document.getElementById('auth-modal');
        if (modal && event.target === modal && modal.classList.contains('active')) {
            closeAuthModal();
        }
    });
    
    // Cerrar modal con ESC
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            const modal = document.getElementById('auth-modal');
            if (modal && modal.classList.contains('active')) {
                closeAuthModal();
            }
        }
    });
    
    // Navegación suave
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ===== UTILIDADES =====
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function showNotification(message, type = 'info') {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Estilos inline para la notificación
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : type === 'warning' ? '#ffc107' : '#17a2b8'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 300px;
        word-wrap: break-word;
    `;
    
    document.body.appendChild(notification);
    
    // Mostrar con animación
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Ocultar después de 3 segundos
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

function showLoading() {
    const loader = document.createElement('div');
    loader.id = 'global-loader';
    loader.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 99999;
    `;
    
    loader.innerHTML = `
        <div style="
            width: 50px;
            height: 50px;
            border: 5px solid #f3f3f3;
            border-top: 5px solid #d4af37;
            border-radius: 50%;
            animation: spin 1s linear infinite;
        "></div>
    `;
    
    document.body.appendChild(loader);
}

function hideLoading() {
    const loader = document.getElementById('global-loader');
    if (loader) {
        document.body.removeChild(loader);
    }
}

function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ===== VALIDACIÓN DE SESIÓN =====
async function validateSession() {
    // En un entorno real, aquí se validaría la sesión con el servidor
    console.log('Validando sesión...');
}

// ===== RESERVAS (SIMPLIFICADO) =====
document.addEventListener('DOMContentLoaded', function() {
    const reservationForm = document.getElementById('reservation-form');
    if (reservationForm) {
        reservationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showNotification('Reserva enviada correctamente', 'success');
            this.reset();
        });
    }
});

console.log('✅ JavaScript principal cargado y optimizado');
