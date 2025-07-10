// Mock de datos del menú para funcionamiento sin servidor
const mockMenuData = {
    "entradas": [
        {
            "id": 1,
            "nombre": "Ceviche de Pescado",
            "descripcion": "Pescado fresco marinado en limón con cebolla y ají",
            "precio": 25.00,
            "imagen": "assets/images/ceviche.jpg",
            "disponible": true,
            "categoria": "entradas"
        },
        {
            "id": 2,
            "nombre": "Causa Limeña",
            "descripcion": "Papa amarilla con pollo, palta y mayonesa",
            "precio": 18.00,
            "imagen": "assets/images/causa.jpg",
            "disponible": true,
            "categoria": "entradas"
        },
        {
            "id": 3,
            "nombre": "Tequeños",
            "descripcion": "Palitos de masa rellenos de queso",
            "precio": 15.00,
            "imagen": "assets/images/tequeños.jpg",
            "disponible": true,
            "categoria": "entradas"
        }
    ],
    "principales": [
        {
            "id": 4,
            "nombre": "Lomo Saltado",
            "descripcion": "Carne de res saltada con cebolla, tomate y papas fritas",
            "precio": 32.00,
            "imagen": "assets/images/lomo-saltado.jpg",
            "disponible": true,
            "categoria": "principales"
        },
        {
            "id": 5,
            "nombre": "Arroz con Pollo",
            "descripcion": "Arroz cocido con pollo, verduras y culantro",
            "precio": 28.00,
            "imagen": "assets/images/arroz-pollo.jpg",
            "disponible": true,
            "categoria": "principales"
        },
        {
            "id": 6,
            "nombre": "Pollo a la Brasa",
            "descripcion": "Pollo entero asado con papas y ensalada",
            "precio": 35.00,
            "imagen": "assets/images/pollo-brasa.jpg",
            "disponible": true,
            "categoria": "principales"
        },
        {
            "id": 7,
            "nombre": "Pescado a lo Macho",
            "descripcion": "Pescado en salsa de mariscos picante",
            "precio": 42.00,
            "imagen": "assets/images/pescado-macho.jpg",
            "disponible": true,
            "categoria": "principales"
        }
    ],
    "bebidas": [
        {
            "id": 8,
            "nombre": "Chicha Morada",
            "descripcion": "Bebida tradicional de maíz morado",
            "precio": 8.00,
            "imagen": "assets/images/chicha.jpg",
            "disponible": true,
            "categoria": "bebidas"
        },
        {
            "id": 9,
            "nombre": "Pisco Sour",
            "descripcion": "Cóctel tradicional peruano",
            "precio": 15.00,
            "imagen": "assets/images/pisco-sour.jpg",
            "disponible": true,
            "categoria": "bebidas"
        },
        {
            "id": 10,
            "nombre": "Inca Kola",
            "descripcion": "Gaseosa amarilla peruana",
            "precio": 6.00,
            "imagen": "assets/images/inca-kola.jpg",
            "disponible": true,
            "categoria": "bebidas"
        },
        {
            "id": 11,
            "nombre": "Jugo de Maracuyá",
            "descripcion": "Jugo natural de maracuyá",
            "precio": 10.00,
            "imagen": "assets/images/jugo-maracuya.jpg",
            "disponible": true,
            "categoria": "bebidas"
        }
    ],
    "postres": [
        {
            "id": 12,
            "nombre": "Suspiro a la Limeña",
            "descripcion": "Postre cremoso con merengue",
            "precio": 12.00,
            "imagen": "assets/images/suspiro.jpg",
            "disponible": true,
            "categoria": "postres"
        },
        {
            "id": 13,
            "nombre": "Tres Leches",
            "descripcion": "Torta empapada en tres tipos de leche",
            "precio": 14.00,
            "imagen": "assets/images/tres-leches.jpg",
            "disponible": true,
            "categoria": "postres"
        },
        {
            "id": 14,
            "nombre": "Mazamorra Morada",
            "descripcion": "Postre tradicional de maíz morado",
            "precio": 10.00,
            "imagen": "assets/images/mazamorra.jpg",
            "disponible": true,
            "categoria": "postres"
        },
        {
            "id": 15,
            "nombre": "Alfajores",
            "descripcion": "Galletas rellenas de manjar blanco",
            "precio": 8.00,
            "imagen": "assets/images/alfajores.jpg",
            "disponible": true,
            "categoria": "postres"
        }
    ]
};

// Función para simular llamada al servidor
function mockServerCall(endpoint, data = null) {
    return new Promise((resolve) => {
        // Simular delay de red
        setTimeout(() => {
            switch (endpoint) {
                case 'get_menu':
                    resolve({ success: true, data: mockMenuData });
                    break;
                
                case 'auth_login':
                    if (data && data.email === 'demo@ejemplo.com' && data.password === 'demo123') {
                        resolve({
                            success: true,
                            user: {
                                id: 1,
                                name: 'Usuario Demo',
                                email: 'demo@ejemplo.com'
                            },
                            token: 'demo_token_123'
                        });
                    } else {
                        resolve({
                            success: false,
                            message: 'Credenciales incorrectas. Prueba: demo@ejemplo.com / demo123'
                        });
                    }
                    break;
                
                case 'auth_register':
                    resolve({
                        success: true,
                        message: 'Usuario registrado exitosamente (modo demo)',
                        user: {
                            id: 2,
                            name: data?.name || 'Nuevo Usuario',
                            email: data?.email || 'nuevo@ejemplo.com'
                        }
                    });
                    break;
                
                case 'create_order':
                    const orderId = Math.floor(Math.random() * 10000) + 1000;
                    resolve({
                        success: true,
                        order_id: orderId,
                        message: 'Pedido creado exitosamente (modo demo)',
                        tracking_code: `TRK${orderId}`
                    });
                    break;
                
                case 'list_orders':
                    resolve({
                        success: true,
                        orders: [
                            {
                                id: 1001,
                                total: 65.00,
                                status: 'preparando',
                                date: new Date().toLocaleString(),
                                tracking_code: 'TRK1001',
                                items: [
                                    { name: 'Lomo Saltado', quantity: 1, price: 32.00 },
                                    { name: 'Ceviche de Pescado', quantity: 1, price: 25.00 },
                                    { name: 'Chicha Morada', quantity: 1, price: 8.00 }
                                ]
                            }
                        ]
                    });
                    break;
                
                case 'track_order':
                    resolve({
                        success: true,
                        order: {
                            tracking_code: data?.code || 'TRK1001',
                            status: 'en_camino',
                            estimated_time: '25 minutos',
                            steps: [
                                { status: 'confirmado', time: '18:30', completed: true },
                                { status: 'preparando', time: '18:35', completed: true },
                                { status: 'en_camino', time: '19:00', completed: true },
                                { status: 'entregado', time: '19:25', completed: false }
                            ]
                        }
                    });
                    break;
                
                case 'get_slots':
                    const slots = [];
                    for (let hour = 12; hour <= 22; hour++) {
                        for (let minute = 0; minute < 60; minute += 30) {
                            const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
                            slots.push({
                                time: timeString,
                                available: Math.random() > 0.3
                            });
                        }
                    }
                    resolve({
                        success: true,
                        slots: slots
                    });
                    break;
                
                case 'create_reservation':
                    resolve({
                        success: true,
                        message: 'Reserva confirmada exitosamente (modo demo)',
                        reservation_id: Math.floor(Math.random() * 10000) + 5000
                    });
                    break;
                
                default:
                    resolve({
                        success: false,
                        message: 'Endpoint no encontrado'
                    });
            }
        }, 500); // Simular 500ms de delay
    });
}

// Función para mostrar notificación de modo demo
function showDemoNotification() {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #ff9800;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        font-family: sans-serif;
        font-size: 14px;
        max-width: 300px;
        animation: slideIn 0.3s ease-out;
    `;
    
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px;">
            <i class="fas fa-info-circle"></i>
            <div>
                <strong>Modo Demo Activo</strong><br>
                Funcionando sin servidor backend.<br>
                <small>Datos simulados localmente.</small>
            </div>
            <button onclick="this.parentElement.parentElement.remove()" 
                    style="background: none; border: none; color: white; font-size: 18px; cursor: pointer;">×</button>
        </div>
    `;
    
    // Añadir animación CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Auto-remover después de 8 segundos
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideIn 0.3s ease-out reverse';
            setTimeout(() => notification.remove(), 300);
        }
    }, 8000);
}

// Mostrar notificación al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(showDemoNotification, 2000);
});

// Exportar para uso global
window.mockServerCall = mockServerCall;
window.mockMenuData = mockMenuData;
