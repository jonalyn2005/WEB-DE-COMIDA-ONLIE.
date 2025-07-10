-- sample_data.sql - Datos de ejemplo para el restaurante

USE restaurante_db;

-- Insertar elementos del menú de ejemplo
-- ENTRADAS
INSERT INTO menu_items (name, description, price, category, image_url, is_vegetarian, is_spicy, is_gluten_free, menu_order) VALUES
('Bruschetta Tradicional', 'Pan tostado con tomate fresco, albahaca y aceite de oliva extra virgen', 8.50, 'entradas', 'assets/images/bruschetta.jpg', TRUE, FALSE, FALSE, 1),
('Ceviche de Pescado', 'Pescado fresco marinado en limón con cebolla morada, cilantro y ají amarillo', 12.00, 'entradas', 'assets/images/ceviche.jpg', FALSE, TRUE, TRUE, 2),
('Tabla de Quesos', 'Selección de quesos artesanales con frutos secos, mermelada de higos y pan de nuez', 15.00, 'entradas', 'assets/images/quesos.jpg', TRUE, FALSE, FALSE, 3),
('Empanadas Caseras', 'Empanadas horneadas rellenas de carne, pollo o verduras (3 unidades)', 9.50, 'entradas', 'assets/images/empanadas.jpg', FALSE, FALSE, FALSE, 4),
('Sopa de Tortilla', 'Sopa tradicional con tortilla crujiente, aguacate, crema y queso fresco', 7.00, 'entradas', 'assets/images/sopa-tortilla.jpg', TRUE, TRUE, FALSE, 5);

-- PLATOS PRINCIPALES
INSERT INTO menu_items (name, description, price, category, image_url, is_vegetarian, is_spicy, is_gluten_free, menu_order) VALUES
('Paella Valenciana', 'Arroz tradicional con pollo, conejo, verduras verdes y azafrán auténtico', 18.50, 'principales', 'assets/images/paella.jpg', FALSE, FALSE, TRUE, 1),
('Salmón a la Plancha', 'Salmón fresco con verduras al vapor, quinoa y salsa de limón y eneldo', 22.00, 'principales', 'assets/images/salmon.jpg', FALSE, FALSE, TRUE, 2),
('Risotto de Hongos', 'Arroz cremoso con hongos silvestres, queso parmesano y trufa negra', 16.00, 'principales', 'assets/images/risotto.jpg', TRUE, FALSE, TRUE, 3),
('Lomo Saltado', 'Carne de res salteada con cebolla, tomate, cilantro y papas fritas', 19.50, 'principales', 'assets/images/lomo-saltado.jpg', FALSE, FALSE, TRUE, 4),
('Pasta Primavera', 'Penne con verduras frescas de temporada en salsa de tomate y albahaca', 14.50, 'principales', 'assets/images/pasta-primavera.jpg', TRUE, FALSE, FALSE, 5),
('Pollo a la Brasa', 'Pollo entero marinado en hierbas peruanas con papas doradas y ensalada', 17.00, 'principales', 'assets/images/pollo-brasa.jpg', FALSE, TRUE, TRUE, 6),
('Curry Vegetariano', 'Curry de verduras con leche de coco, servido con arroz basmati', 15.50, 'principales', 'assets/images/curry-vegetariano.jpg', TRUE, TRUE, TRUE, 7);

-- POSTRES
INSERT INTO menu_items (name, description, price, category, image_url, is_vegetarian, is_spicy, is_gluten_free, menu_order) VALUES
('Tiramisú Casero', 'Postre tradicional italiano con café, mascarpone y cacao en polvo', 7.50, 'postres', 'assets/images/tiramisu.jpg', TRUE, FALSE, FALSE, 1),
('Flan de Vainilla', 'Flan cremoso de vainilla con caramelo casero y crema batida', 6.00, 'postres', 'assets/images/flan.jpg', TRUE, FALSE, TRUE, 2),
('Helado Artesanal', 'Selección de helados caseros: vainilla, chocolate, fresa o mango', 5.50, 'postres', 'assets/images/helado.jpg', TRUE, FALSE, TRUE, 3),
('Cheesecake de Frutos Rojos', 'Tarta de queso cremosa con coulis de frutos rojos frescos', 8.00, 'postres', 'assets/images/cheesecake.jpg', TRUE, FALSE, FALSE, 4),
('Brownie con Helado', 'Brownie caliente de chocolate con helado de vainilla y salsa de chocolate', 7.00, 'postres', 'assets/images/brownie.jpg', TRUE, FALSE, FALSE, 5),
('Crème Brûlée', 'Crema quemada tradicional francesa con azúcar caramelizada', 8.50, 'postres', 'assets/images/creme-brulee.jpg', TRUE, FALSE, TRUE, 6);

-- BEBIDAS
INSERT INTO menu_items (name, description, price, category, image_url, is_vegetarian, is_spicy, is_gluten_free, menu_order) VALUES
('Vino Tinto de la Casa', 'Selección especial de vinos tintos de nuestras bodegas favoritas', 4.50, 'bebidas', 'assets/images/vino-tinto.jpg', TRUE, FALSE, TRUE, 1),
('Vino Blanco de la Casa', 'Vinos blancos frescos y afrutados, perfectos para mariscos', 4.50, 'bebidas', 'assets/images/vino-blanco.jpg', TRUE, FALSE, TRUE, 2),
('Limonada Artesanal', 'Limonada fresca con menta, hierbabuena y un toque de jengibre', 3.50, 'bebidas', 'assets/images/limonada.jpg', TRUE, FALSE, TRUE, 3),
('Café Expresso', 'Café de grano selecto, tostado en casa, preparado al momento', 2.50, 'bebidas', 'assets/images/cafe.jpg', TRUE, FALSE, TRUE, 4),
('Cappuccino', 'Café expresso con leche espumosa y un toque de canela', 3.50, 'bebidas', 'assets/images/cappuccino.jpg', TRUE, FALSE, TRUE, 5),
('Jugo Natural', 'Jugos frescos de naranja, manzana, zanahoria o mixtos', 3.00, 'bebidas', 'assets/images/jugo-natural.jpg', TRUE, FALSE, TRUE, 6),
('Agua Mineral', 'Agua mineral con o sin gas, nacional e importada', 2.00, 'bebidas', 'assets/images/agua-mineral.jpg', TRUE, FALSE, TRUE, 7),
('Coca Cola', 'Refrescos Coca Cola, Sprite, Fanta (lata o botella)', 2.50, 'bebidas', 'assets/images/coca-cola.jpg', TRUE, FALSE, TRUE, 8),
('Cerveza Nacional', 'Cervezas nacionales: Pilsen, Cristal, Cusqueña', 3.50, 'bebidas', 'assets/images/cerveza-nacional.jpg', TRUE, FALSE, TRUE, 9),
('Cerveza Importada', 'Cervezas importadas: Corona, Heineken, Stella Artois', 4.50, 'bebidas', 'assets/images/cerveza-importada.jpg', TRUE, FALSE, TRUE, 10),
('Pisco Sour', 'Cóctel tradicional peruano con pisco, limón, clara de huevo y amargo', 8.00, 'bebidas', 'assets/images/pisco-sour.jpg', TRUE, FALSE, TRUE, 11),
('Mojito', 'Cóctel refrescante con ron, menta, limón y agua con gas', 7.50, 'bebidas', 'assets/images/mojito.jpg', TRUE, FALSE, TRUE, 12);

-- Insertar reservas de ejemplo
INSERT INTO reservations (reservation_id, customer_name, customer_email, customer_phone, reservation_date, reservation_time, guest_count, special_requests, status, table_number) VALUES
('RES-20250107-ABC123', 'Juan Pérez', 'juan.perez@email.com', '+1234567890', '2025-01-08', '19:00:00', 4, 'Mesa cerca de la ventana', 'confirmed', 3),
('RES-20250107-DEF456', 'María García', 'maria.garcia@email.com', '+1234567891', '2025-01-08', '20:00:00', 2, 'Celebración de aniversario', 'confirmed', 1),
('RES-20250107-GHI789', 'Carlos López', 'carlos.lopez@email.com', '+1234567892', '2025-01-09', '18:30:00', 6, 'Cena de negocios', 'confirmed', 5),
('RES-20250107-JKL012', 'Ana Martínez', 'ana.martinez@email.com', '+1234567893', '2025-01-09', '19:30:00', 3, 'Una persona vegetariana', 'pending', 4),
('RES-20250107-MNO345', 'Luis Rodríguez', 'luis.rodriguez@email.com', '+1234567894', '2025-01-10', '20:30:00', 8, 'Cumpleaños, necesitamos mesa grande', 'confirmed', 7);

-- Insertar usuario administrador por defecto
-- Contraseña: admin123 (hasheada con password_hash())
INSERT INTO users (username, email, password_hash, full_name, role) VALUES
('admin', 'admin@saboryrtradicion.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Administrador del Sistema', 'admin'),
('manager', 'manager@saboryrtradicion.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Gerente del Restaurante', 'manager');

-- Insertar mensajes de contacto de ejemplo
INSERT INTO contact_messages (name, email, phone, subject, message, status) VALUES
('Pedro Sánchez', 'pedro.sanchez@email.com', '+1234567895', 'Consulta sobre catering', 'Hola, me gustaría saber si ofrecen servicio de catering para eventos empresariales. Necesitaríamos para 50 personas.', 'new'),
('Laura Fernández', 'laura.fernandez@email.com', '+1234567896', 'Felicitaciones por el servicio', 'Quería felicitarlos por la excelente atención y la deliciosa comida que tuvimos anoche en su restaurante.', 'read'),
('Miguel Torres', 'miguel.torres@email.com', '+1234567897', 'Pregunta sobre menú vegetariano', 'Me gustaría saber si tienen opciones veganas en su menú, ya que planeo hacer una reserva para este fin de semana.', 'replied');

-- Insertar pedidos de ejemplo (para funcionalidad futura)
INSERT INTO orders (order_number, customer_name, customer_email, customer_phone, order_type, total_amount, status, payment_status) VALUES
('ORD-20250107-001', 'Carmen Ruiz', 'carmen.ruiz@email.com', '+1234567898', 'pickup', 45.50, 'ready', 'paid'),
('ORD-20250107-002', 'Roberto Silva', 'roberto.silva@email.com', '+1234567899', 'delivery', 62.00, 'preparing', 'paid');

-- Insertar items de pedidos de ejemplo
INSERT INTO order_items (order_id, menu_item_id, quantity, unit_price, special_instructions) VALUES
(1, 1, 2, 8.50, 'Sin ajo'),
(1, 8, 1, 22.00, 'Término medio'),
(1, 13, 1, 7.50, ''),
(2, 3, 1, 15.00, ''),
(2, 10, 2, 16.00, 'Extra queso parmesano'),
(2, 15, 1, 8.00, ''),
(2, 19, 2, 3.50, 'Con hielo extra');

-- Insertar zonas de entrega de ejemplo
INSERT INTO delivery_zones (zone_name, delivery_fee, estimated_time_minutes) VALUES
('Centro', 0.00, 30),
('Zona Norte', 5.00, 35),
('Zona Sur', 5.00, 40),
('Zona Este', 7.00, 45),
('Zona Oeste', 7.00, 50);

-- Insertar clientes de ejemplo
INSERT INTO customers (customer_id, name, email, phone, address, password_hash) VALUES
('CUST-20250107-ABC123', 'Juan Pérez Cliente', 'juan.cliente@email.com', '+1234567800', 'Calle Falsa 123, Centro', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi'),
('CUST-20250107-DEF456', 'María García Cliente', 'maria.cliente@email.com', '+1234567801', 'Avenida Principal 456, Zona Norte', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi');

-- Insertar pedidos de ejemplo con seguimiento
INSERT INTO orders (order_number, customer_id, delivery_address, delivery_notes, subtotal_amount, delivery_fee, total_amount, payment_method, order_type, status, payment_status, estimated_delivery_time) VALUES
('ORD-20250107-LIVE01', 1, 'Calle Falsa 123, Centro', 'Portón azul, segundo piso', 35.50, 0.00, 35.50, 'cash', 'delivery', 'in_transit', 'pending', NOW() + INTERVAL 25 MINUTE),
('ORD-20250107-LIVE02', 2, 'Avenida Principal 456, Zona Norte', 'Casa con jardín', 48.00, 5.00, 53.00, 'card', 'delivery', 'preparing', 'paid', NOW() + INTERVAL 40 MINUTE);

-- Insertar items para los pedidos de ejemplo
INSERT INTO order_items (order_id, menu_item_id, quantity, unit_price, total_price) VALUES
-- Pedido 1
(1, 1, 2, 8.50, 17.00),  -- Bruschetta x2
(1, 8, 1, 18.50, 18.50), -- Paella x1
-- Pedido 2  
(2, 3, 1, 15.00, 15.00), -- Tabla de quesos x1
(2, 9, 1, 22.00, 22.00), -- Salmón x1
(2, 18, 2, 5.50, 11.00); -- Helado x2

-- Insertar seguimiento para pedidos de ejemplo
INSERT INTO order_tracking (order_id, status, message) VALUES
-- Pedido 1 (en tránsito)
(1, 'confirmed', 'Pedido confirmado y recibido'),
(1, 'preparing', 'Nuestros chefs están preparando tu pedido'),
(1, 'ready', 'Pedido listo para entrega'),
(1, 'in_transit', 'Repartidor Carlos Mendoza en camino'),
-- Pedido 2 (preparando)
(2, 'confirmed', 'Pedido confirmado y recibido'),
(2, 'preparing', 'Preparando tu delicioso pedido');

-- Insertar asignación de entrega para pedido en tránsito
INSERT INTO delivery_assignments (order_id, driver_name, driver_phone, vehicle_info, current_lat, current_lng, status) VALUES
(1, 'Carlos Mendoza', '+1234567890', 'Moto Honda CG125', 19.4320, -99.1330, 'active');

-- Crear triggers para auditoría
DELIMITER //

CREATE TRIGGER reservation_status_log 
AFTER UPDATE ON reservations
FOR EACH ROW
BEGIN
    IF OLD.status != NEW.status THEN
        INSERT INTO site_settings (setting_key, setting_value, description)
        VALUES (
            CONCAT('reservation_status_change_', NEW.id),
            CONCAT('Changed from ', OLD.status, ' to ', NEW.status, ' at ', NOW()),
            CONCAT('Status change for reservation ', NEW.reservation_id)
        );
    END IF;
END//

DELIMITER ;

-- Crear procedimiento almacenado para obtener disponibilidad
DELIMITER //

CREATE PROCEDURE GetAvailableSlots(IN check_date DATE)
BEGIN
    SELECT 
        TIME_FORMAT(t.slot_time, '%H:%i') as time_slot,
        CASE 
            WHEN r.reservation_time IS NULL THEN 'available'
            ELSE 'reserved'
        END as status
    FROM (
        SELECT TIME('11:00:00') as slot_time
        UNION SELECT TIME('11:30:00')
        UNION SELECT TIME('12:00:00')
        UNION SELECT TIME('12:30:00')
        UNION SELECT TIME('13:00:00')
        UNION SELECT TIME('13:30:00')
        UNION SELECT TIME('14:00:00')
        UNION SELECT TIME('14:30:00')
        UNION SELECT TIME('15:00:00')
        UNION SELECT TIME('15:30:00')
        UNION SELECT TIME('16:00:00')
        UNION SELECT TIME('16:30:00')
        UNION SELECT TIME('17:00:00')
        UNION SELECT TIME('17:30:00')
        UNION SELECT TIME('18:00:00')
        UNION SELECT TIME('18:30:00')
        UNION SELECT TIME('19:00:00')
        UNION SELECT TIME('19:30:00')
        UNION SELECT TIME('20:00:00')
        UNION SELECT TIME('20:30:00')
        UNION SELECT TIME('21:00:00')
        UNION SELECT TIME('21:30:00')
    ) t
    LEFT JOIN reservations r ON r.reservation_date = check_date 
        AND r.reservation_time = t.slot_time 
        AND r.status IN ('confirmed', 'pending')
    ORDER BY t.slot_time;
END//

DELIMITER ;
