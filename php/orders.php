<?php
// orders.php - Gestión de pedidos

require_once 'config.php';
require_once 'auth.php';

$method = $_SERVER['REQUEST_METHOD'];

try {
    $pdo = getConnection();
    
    if ($method === 'POST') {
        handlePostRequest($pdo);
    } elseif ($method === 'GET') {
        handleGetRequest($pdo);
    } else {
        sendJsonResponse(['success' => false, 'message' => 'Método no permitido'], 405);
    }
    
} catch (Exception $e) {
    logError("Error en pedidos: " . $e->getMessage());
    sendJsonResponse(['success' => false, 'message' => 'Error interno del servidor'], 500);
}

// Manejar peticiones POST
function handlePostRequest($pdo) {
    $input = json_decode(file_get_contents('php://input'), true);
    if (!$input) {
        sendJsonResponse(['success' => false, 'message' => 'Datos inválidos'], 400);
    }
    
    $action = $input['action'] ?? '';
    
    // Validar token para todas las acciones POST
    $token = getBearerToken();
    $payload = validateJWT($token);
    
    if (!$payload) {
        sendJsonResponse(['success' => false, 'message' => 'Token inválido'], 401);
    }
    
    switch ($action) {
        case 'place_order':
            handlePlaceOrder($pdo, $input, $payload);
            break;
            
        default:
            sendJsonResponse(['success' => false, 'message' => 'Acción no válida'], 400);
    }
}

// Manejar peticiones GET
function handleGetRequest($pdo) {
    $action = $_GET['action'] ?? '';
    
    // Validar token
    $token = getBearerToken();
    $payload = validateJWT($token);
    
    if (!$payload) {
        sendJsonResponse(['success' => false, 'message' => 'Token inválido'], 401);
    }
    
    switch ($action) {
        case 'get_user_orders':
            handleGetUserOrders($pdo, $payload);
            break;
            
        case 'get_order_items':
            handleGetOrderItems($pdo, $_GET['order_id'] ?? '', $payload);
            break;
            
        default:
            sendJsonResponse(['success' => false, 'message' => 'Acción no válida'], 400);
    }
}

// Procesar nuevo pedido
function handlePlaceOrder($pdo, $input, $payload) {
    $items = $input['items'] ?? [];
    $deliveryAddress = sanitizeInput($input['delivery_address'] ?? '');
    $deliveryNotes = sanitizeInput($input['delivery_notes'] ?? '');
    $paymentMethod = sanitizeInput($input['payment_method'] ?? '');
    $customerId = $payload['user_id'];
    
    // Validar datos
    if (empty($items)) {
        sendJsonResponse(['success' => false, 'message' => 'No hay items en el pedido'], 400);
    }
    
    if (empty($deliveryAddress)) {
        sendJsonResponse(['success' => false, 'message' => 'Dirección de entrega requerida'], 400);
    }
    
    if (empty($paymentMethod)) {
        sendJsonResponse(['success' => false, 'message' => 'Método de pago requerido'], 400);
    }
    
    // Calcular total
    $subtotal = 0;
    $validItems = [];
    
    foreach ($items as $item) {
        // Verificar que el item existe en el menú y está disponible
        $stmt = $pdo->prepare("
            SELECT id, name, price, is_available 
            FROM menu_items 
            WHERE id = ? AND status = 'active'
        ");
        $stmt->execute([$item['id']]);
        $menuItem = $stmt->fetch();
        
        if (!$menuItem) {
            sendJsonResponse([
                'success' => false, 
                'message' => "Item no encontrado: {$item['name']}"
            ], 400);
        }
        
        if (!$menuItem['is_available']) {
            sendJsonResponse([
                'success' => false, 
                'message' => "Item no disponible: {$menuItem['name']}"
            ], 400);
        }
        
        $quantity = max(1, intval($item['quantity']));
        $itemTotal = $menuItem['price'] * $quantity;
        $subtotal += $itemTotal;
        
        $validItems[] = [
            'menu_item_id' => $menuItem['id'],
            'name' => $menuItem['name'],
            'quantity' => $quantity,
            'unit_price' => $menuItem['price'],
            'total_price' => $itemTotal
        ];
    }
    
    $deliveryFee = 5.00; // Fee fijo por ahora
    $totalAmount = $subtotal + $deliveryFee;
    
    // Generar número de orden
    $orderNumber = 'ORD-' . date('Ymd') . '-' . strtoupper(substr(uniqid(), -6));
    
    // Iniciar transacción
    $pdo->beginTransaction();
    
    try {
        // Insertar orden
        $stmt = $pdo->prepare("
            INSERT INTO orders (
                order_number, customer_id, delivery_address, delivery_notes,
                subtotal_amount, delivery_fee, total_amount, payment_method,
                order_type, status, payment_status, created_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'delivery', 'confirmed', 'pending', NOW())
        ");
        
        $stmt->execute([
            $orderNumber, $customerId, $deliveryAddress, $deliveryNotes,
            $subtotal, $deliveryFee, $totalAmount, $paymentMethod
        ]);
        
        $orderId = $pdo->lastInsertId();
        
        // Insertar items del pedido
        $stmt = $pdo->prepare("
            INSERT INTO order_items (order_id, menu_item_id, quantity, unit_price, total_price)
            VALUES (?, ?, ?, ?, ?)
        ");
        
        foreach ($validItems as $item) {
            $stmt->execute([
                $orderId,
                $item['menu_item_id'],
                $item['quantity'],
                $item['unit_price'],
                $item['total_price']
            ]);
        }
        
        // Crear registro de seguimiento inicial
        $stmt = $pdo->prepare("
            INSERT INTO order_tracking (order_id, status, message, created_at)
            VALUES (?, 'confirmed', 'Pedido confirmado y recibido', NOW())
        ");
        $stmt->execute([$orderId]);
        
        $pdo->commit();
        
        // Enviar email de confirmación (opcional)
        // sendOrderConfirmationEmail($orderNumber, $customerEmail, $validItems, $totalAmount);
        
        sendJsonResponse([
            'success' => true,
            'message' => 'Pedido realizado exitosamente',
            'order_id' => $orderId,
            'order_number' => $orderNumber,
            'total_amount' => $totalAmount
        ]);
        
    } catch (Exception $e) {
        $pdo->rollBack();
        throw $e;
    }
}

// Obtener pedidos del usuario
function handleGetUserOrders($pdo, $payload) {
    $customerId = $payload['user_id'];
    
    $stmt = $pdo->prepare("
        SELECT 
            o.id,
            o.order_number,
            o.total_amount,
            o.status,
            o.payment_status,
            o.created_at,
            o.delivery_address
        FROM orders o
        WHERE o.customer_id = ?
        ORDER BY o.created_at DESC
        LIMIT 50
    ");
    
    $stmt->execute([$customerId]);
    $orders = $stmt->fetchAll();
    
    // Obtener items para cada pedido
    foreach ($orders as &$order) {
        $stmt = $pdo->prepare("
            SELECT 
                oi.quantity,
                oi.unit_price,
                mi.name,
                mi.image_url
            FROM order_items oi
            JOIN menu_items mi ON oi.menu_item_id = mi.id
            WHERE oi.order_id = ?
        ");
        
        $stmt->execute([$order['id']]);
        $order['items'] = $stmt->fetchAll();
    }
    
    sendJsonResponse([
        'success' => true,
        'orders' => $orders
    ]);
}

// Obtener items de un pedido específico
function handleGetOrderItems($pdo, $orderId, $payload) {
    $customerId = $payload['user_id'];
    
    if (empty($orderId)) {
        sendJsonResponse(['success' => false, 'message' => 'ID de pedido requerido'], 400);
    }
    
    // Verificar que el pedido pertenece al usuario
    $stmt = $pdo->prepare("SELECT customer_id FROM orders WHERE id = ?");
    $stmt->execute([$orderId]);
    $order = $stmt->fetch();
    
    if (!$order || $order['customer_id'] != $customerId) {
        sendJsonResponse(['success' => false, 'message' => 'Pedido no encontrado'], 404);
    }
    
    // Obtener items del pedido
    $stmt = $pdo->prepare("
        SELECT 
            oi.menu_item_id,
            oi.quantity,
            oi.unit_price,
            mi.name,
            mi.image_url
        FROM order_items oi
        JOIN menu_items mi ON oi.menu_item_id = mi.id
        WHERE oi.order_id = ?
    ");
    
    $stmt->execute([$orderId]);
    $items = $stmt->fetchAll();
    
    sendJsonResponse([
        'success' => true,
        'items' => $items
    ]);
}
?>
