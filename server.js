const express = require('express');
const path = require('path');
const cors = require('cors');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir archivos estáticos
app.use(express.static(__dirname));

// Ruta principal
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Simular endpoints PHP básicos
app.get('/php/get_menu.php', (req, res) => {
    const menuData = {
        "entradas": [
            {
                "id": 1,
                "nombre": "Ceviche de Pescado",
                "descripcion": "Pescado fresco marinado en limón con cebolla y ají",
                "precio": 25.00,
                "imagen": "assets/images/ceviche.jpg",
                "disponible": true
            },
            {
                "id": 2,
                "nombre": "Causa Limeña",
                "descripcion": "Papa amarilla con pollo, palta y mayonesa",
                "precio": 18.00,
                "imagen": "assets/images/causa.jpg",
                "disponible": true
            }
        ],
        "principales": [
            {
                "id": 3,
                "nombre": "Lomo Saltado",
                "descripcion": "Carne de res saltada con cebolla, tomate y papas fritas",
                "precio": 32.00,
                "imagen": "assets/images/lomo-saltado.jpg",
                "disponible": true
            },
            {
                "id": 4,
                "nombre": "Arroz con Pollo",
                "descripcion": "Arroz cocido con pollo, verduras y culantro",
                "precio": 28.00,
                "imagen": "assets/images/arroz-pollo.jpg",
                "disponible": true
            }
        ],
        "bebidas": [
            {
                "id": 5,
                "nombre": "Chicha Morada",
                "descripcion": "Bebida tradicional de maíz morado",
                "precio": 8.00,
                "imagen": "assets/images/chicha.jpg",
                "disponible": true
            },
            {
                "id": 6,
                "nombre": "Pisco Sour",
                "descripcion": "Cóctel tradicional peruano",
                "precio": 15.00,
                "imagen": "assets/images/pisco-sour.jpg",
                "disponible": true
            }
        ],
        "postres": [
            {
                "id": 7,
                "nombre": "Suspiro a la Limeña",
                "descripcion": "Postre cremoso con merengue",
                "precio": 12.00,
                "imagen": "assets/images/suspiro.jpg",
                "disponible": true
            },
            {
                "id": 8,
                "nombre": "Tres Leches",
                "descripcion": "Torta empapada en tres tipos de leche",
                "precio": 14.00,
                "imagen": "assets/images/tres-leches.jpg",
                "disponible": true
            }
        ]
    };
    
    res.json(menuData);
});

app.post('/php/auth.php', (req, res) => {
    const { action, email, password, name } = req.body;
    
    if (action === 'login') {
        // Simulación de login
        if (email === 'demo@ejemplo.com' && password === 'demo123') {
            res.json({
                success: true,
                user: {
                    id: 1,
                    name: 'Usuario Demo',
                    email: 'demo@ejemplo.com'
                },
                token: 'demo_token_123'
            });
        } else {
            res.json({
                success: false,
                message: 'Credenciales incorrectas'
            });
        }
    } else if (action === 'register') {
        // Simulación de registro
        res.json({
            success: true,
            message: 'Usuario registrado exitosamente',
            user: {
                id: 2,
                name: name,
                email: email
            }
        });
    }
});

app.post('/php/orders.php', (req, res) => {
    const { action } = req.body;
    
    if (action === 'create') {
        // Simular creación de pedido
        const orderId = Math.floor(Math.random() * 10000) + 1000;
        res.json({
            success: true,
            order_id: orderId,
            message: 'Pedido creado exitosamente',
            tracking_code: `TRK${orderId}`
        });
    } else if (action === 'list') {
        // Simular lista de pedidos
        res.json({
            success: true,
            orders: [
                {
                    id: 1001,
                    total: 65.00,
                    status: 'preparando',
                    date: '2024-01-15 18:30:00',
                    items: [
                        { name: 'Lomo Saltado', quantity: 1, price: 32.00 },
                        { name: 'Ceviche de Pescado', quantity: 1, price: 25.00 },
                        { name: 'Chicha Morada', quantity: 1, price: 8.00 }
                    ]
                }
            ]
        });
    }
});

app.get('/php/tracking.php', (req, res) => {
    const trackingCode = req.query.code;
    
    res.json({
        success: true,
        order: {
            tracking_code: trackingCode,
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
});

app.get('/php/get_available_slots.php', (req, res) => {
    const date = req.query.date;
    const today = new Date();
    const slots = [];
    
    // Generar horarios disponibles
    for (let hour = 12; hour <= 22; hour++) {
        for (let minute = 0; minute < 60; minute += 30) {
            const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
            slots.push({
                time: timeString,
                available: Math.random() > 0.3 // 70% de disponibilidad
            });
        }
    }
    
    res.json({
        success: true,
        slots: slots
    });
});

app.post('/php/process_reservation.php', (req, res) => {
    const { date, time, guests, name, email, phone } = req.body;
    
    res.json({
        success: true,
        message: 'Reserva confirmada exitosamente',
        reservation_id: Math.floor(Math.random() * 10000) + 5000
    });
});

// Manejo de errores 404
app.use((req, res) => {
    res.status(404).json({ error: 'Endpoint no encontrado' });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    console.log(`📁 Sirviendo archivos desde: ${__dirname}`);
    console.log(`🔧 Endpoints disponibles:`);
    console.log(`   - GET  /`);
    console.log(`   - GET  /php/get_menu.php`);
    console.log(`   - POST /php/auth.php`);
    console.log(`   - POST /php/orders.php`);
    console.log(`   - GET  /php/tracking.php`);
    console.log(`   - GET  /php/get_available_slots.php`);
    console.log(`   - POST /php/process_reservation.php`);
});

// Manejo de errores del servidor
process.on('uncaughtException', (err) => {
    console.error('Error no manejado:', err);
});

process.on('unhandledRejection', (reason, promise) => {
    console.error('Promesa rechazada:', reason);
});
