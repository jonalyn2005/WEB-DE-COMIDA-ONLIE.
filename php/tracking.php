<?php
// tracking.php - API para seguimiento de pedidos en tiempo real

require_once 'config.php';
require_once 'auth.php';

// Solo permitir métodos GET
if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    sendJsonResponse(['success' => false, 'message' => 'Método no permitido'], 405);
}

try {
    $pdo = getConnection();
    
    // Validar token
    $token = getBearerToken();
    $payload = validateJWT($token);
    
    if (!$payload) {
        sendJsonResponse(['success' => false, 'message' => 'Token inválido'], 401);
    }
    
    $orderNumber = sanitizeInput($_GET['order_number'] ?? '');
    $customerId = $payload['user_id'];
    
    if (empty($orderNumber)) {
        sendJsonResponse(['success' => false, 'message' => 'Número de pedido requerido'], 400);
    }
    
    // Obtener información del pedido
    $stmt = $pdo->prepare("
        SELECT 
            o.id,
            o.order_number,
            o.status,
            o.delivery_address,
            o.created_at,
            o.estimated_delivery_time,
            c.name as customer_name,
            c.phone as customer_phone
        FROM orders o
        JOIN customers c ON o.customer_id = c.id
        WHERE o.order_number = ? AND o.customer_id = ?
    ");
    
    $stmt->execute([$orderNumber, $customerId]);
    $order = $stmt->fetch();
    
    if (!$order) {
        sendJsonResponse(['success' => false, 'message' => 'Pedido no encontrado'], 404);
    }
    
    // Obtener historial de seguimiento
    $stmt = $pdo->prepare("
        SELECT status, message, created_at, location_lat, location_lng
        FROM order_tracking 
        WHERE order_id = ? 
        ORDER BY created_at ASC
    ");
    
    $stmt->execute([$order['id']]);
    $trackingHistory = $stmt->fetchAll();
    
    // Obtener información de entrega si está en camino
    $deliveryInfo = null;
    if ($order['status'] === 'in_transit') {
        $stmt = $pdo->prepare("
            SELECT 
                driver_name,
                driver_phone,
                vehicle_info,
                current_lat,
                current_lng,
                estimated_arrival
            FROM delivery_assignments 
            WHERE order_id = ? AND status = 'active'
        ");
        
        $stmt->execute([$order['id']]);
        $deliveryInfo = $stmt->fetch();
        
        if ($deliveryInfo) {
            // Calcular tiempo estimado de llegada
            $estimatedTime = calculateEstimatedArrival(
                $deliveryInfo['current_lat'],
                $deliveryInfo['current_lng'],
                $order['delivery_address']
            );
            
            $deliveryInfo['estimated_time'] = $estimatedTime;
        }
    }
    
    $trackingData = [
        'order_id' => $order['id'],
        'order_number' => $order['order_number'],
        'status' => $order['status'],
        'delivery_address' => $order['delivery_address'],
        'created_at' => $order['created_at'],
        'estimated_delivery_time' => $order['estimated_delivery_time'],
        'tracking_history' => $trackingHistory,
        'delivery_info' => $deliveryInfo
    ];
    
    sendJsonResponse([
        'success' => true,
        'tracking' => $trackingData
    ]);
    
} catch (Exception $e) {
    logError("Error en seguimiento: " . $e->getMessage());
    sendJsonResponse(['success' => false, 'message' => 'Error interno del servidor'], 500);
}

// Calcular tiempo estimado de llegada (simulado)
function calculateEstimatedArrival($currentLat, $currentLng, $deliveryAddress) {
    // En una implementación real, usarías una API de mapas como Google Maps
    // Por ahora, simulamos un tiempo entre 5-30 minutos
    $randomMinutes = rand(5, 30);
    $estimatedTime = date('H:i', strtotime("+{$randomMinutes} minutes"));
    
    return $estimatedTime;
}

// Función para actualizar ubicación del repartidor (para uso interno)
function updateDeliveryLocation($orderId, $lat, $lng) {
    try {
        $pdo = getConnection();
        
        $stmt = $pdo->prepare("
            UPDATE delivery_assignments 
            SET current_lat = ?, current_lng = ?, last_update = NOW() 
            WHERE order_id = ? AND status = 'active'
        ");
        
        $stmt->execute([$lat, $lng, $orderId]);
        
        // Insertar punto de seguimiento
        $stmt = $pdo->prepare("
            INSERT INTO order_tracking (order_id, status, message, location_lat, location_lng, created_at)
            VALUES (?, 'in_transit', 'Ubicación actualizada', ?, ?, NOW())
        ");
        
        $stmt->execute([$orderId, $lat, $lng]);
        
        return true;
    } catch (Exception $e) {
        logError("Error actualizando ubicación: " . $e->getMessage());
        return false;
    }
}

// Función para cambiar estado del pedido (para uso interno)
function updateOrderStatus($orderId, $newStatus, $message = '') {
    try {
        $pdo = getConnection();
        
        // Actualizar estado del pedido
        $stmt = $pdo->prepare("UPDATE orders SET status = ?, updated_at = NOW() WHERE id = ?");
        $stmt->execute([$newStatus, $orderId]);
        
        // Insertar registro de seguimiento
        if (empty($message)) {
            $statusMessages = [
                'confirmed' => 'Pedido confirmado',
                'preparing' => 'Preparando tu pedido',
                'ready' => 'Pedido listo para entrega',
                'in_transit' => 'Pedido en camino',
                'delivered' => 'Pedido entregado exitosamente',
                'cancelled' => 'Pedido cancelado'
            ];
            $message = $statusMessages[$newStatus] ?? 'Estado actualizado';
        }
        
        $stmt = $pdo->prepare("
            INSERT INTO order_tracking (order_id, status, message, created_at)
            VALUES (?, ?, ?, NOW())
        ");
        
        $stmt->execute([$orderId, $newStatus, $message]);
        
        // Si el pedido está listo, asignar repartidor (simulado)
        if ($newStatus === 'ready') {
            assignDeliveryDriver($pdo, $orderId);
        }
        
        return true;
    } catch (Exception $e) {
        logError("Error actualizando estado: " . $e->getMessage());
        return false;
    }
}

// Asignar repartidor (simulado)
function assignDeliveryDriver($pdo, $orderId) {
    // Lista simulada de repartidores
    $drivers = [
        ['name' => 'Carlos Mendoza', 'phone' => '+1234567890', 'vehicle' => 'Moto Honda'],
        ['name' => 'Ana García', 'phone' => '+1234567891', 'vehicle' => 'Bicicleta'],
        ['name' => 'Luis Rodríguez', 'phone' => '+1234567892', 'vehicle' => 'Moto Yamaha'],
        ['name' => 'María López', 'phone' => '+1234567893', 'vehicle' => 'Auto Nissan']
    ];
    
    $driver = $drivers[array_rand($drivers)];
    
    // Coordenadas simuladas del restaurante
    $restaurantLat = 19.4326; // Ciudad de México (ejemplo)
    $restaurantLng = -99.1332;
    
    try {
        $stmt = $pdo->prepare("
            INSERT INTO delivery_assignments (
                order_id, driver_name, driver_phone, vehicle_info,
                current_lat, current_lng, status, assigned_at
            ) VALUES (?, ?, ?, ?, ?, ?, 'active', NOW())
        ");
        
        $stmt->execute([
            $orderId,
            $driver['name'],
            $driver['phone'],
            $driver['vehicle'],
            $restaurantLat,
            $restaurantLng
        ]);
        
        // Actualizar estado a en tránsito
        updateOrderStatus($orderId, 'in_transit', 'Repartidor asignado: ' . $driver['name']);
        
    } catch (Exception $e) {
        logError("Error asignando repartidor: " . $e->getMessage());
    }
}

// Webhook para recibir actualizaciones de ubicación (para repartidores)
if (isset($_GET['webhook']) && $_GET['webhook'] === 'location_update') {
    $input = json_decode(file_get_contents('php://input'), true);
    
    if ($input && isset($input['order_id'], $input['lat'], $input['lng'])) {
        $success = updateDeliveryLocation(
            $input['order_id'],
            $input['lat'],
            $input['lng']
        );
        
        sendJsonResponse(['success' => $success]);
    } else {
        sendJsonResponse(['success' => false, 'message' => 'Datos inválidos'], 400);
    }
}

// Webhook para actualizar estado del pedido (para el restaurante)
if (isset($_GET['webhook']) && $_GET['webhook'] === 'status_update') {
    $input = json_decode(file_get_contents('php://input'), true);
    
    if ($input && isset($input['order_id'], $input['status'])) {
        $success = updateOrderStatus(
            $input['order_id'],
            $input['status'],
            $input['message'] ?? ''
        );
        
        sendJsonResponse(['success' => $success]);
    } else {
        sendJsonResponse(['success' => false, 'message' => 'Datos inválidos'], 400);
    }
}
?>
