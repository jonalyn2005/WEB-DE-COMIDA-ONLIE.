<?php
// auth.php - Sistema de autenticación

require_once 'config.php';

// Solo permitir métodos POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendJsonResponse(['success' => false, 'message' => 'Método no permitido'], 405);
}

// Obtener datos JSON
$input = json_decode(file_get_contents('php://input'), true);
if (!$input) {
    sendJsonResponse(['success' => false, 'message' => 'Datos inválidos'], 400);
}

$action = $input['action'] ?? '';

try {
    $pdo = getConnection();
    
    switch ($action) {
        case 'register':
            handleRegister($pdo, $input);
            break;
            
        case 'login':
            handleLogin($pdo, $input);
            break;
            
        case 'validate':
            handleValidateToken($pdo);
            break;
            
        default:
            sendJsonResponse(['success' => false, 'message' => 'Acción no válida'], 400);
    }
    
} catch (Exception $e) {
    logError("Error en autenticación: " . $e->getMessage());
    sendJsonResponse(['success' => false, 'message' => 'Error interno del servidor'], 500);
}

// Manejar registro de usuario
function handleRegister($pdo, $input) {
    $name = sanitizeInput($input['name'] ?? '');
    $email = sanitizeInput($input['email'] ?? '');
    $phone = sanitizeInput($input['phone'] ?? '');
    $address = sanitizeInput($input['address'] ?? '');
    $password = $input['password'] ?? '';
    
    // Validar datos requeridos
    $errors = [];
    
    if (empty($name)) {
        $errors[] = 'El nombre es obligatorio';
    }
    
    if (empty($email) || !validateEmail($email)) {
        $errors[] = 'Email inválido';
    }
    
    if (empty($phone) || !validatePhone($phone)) {
        $errors[] = 'Teléfono inválido';
    }
    
    if (empty($address)) {
        $errors[] = 'La dirección es obligatoria';
    }
    
    if (empty($password) || strlen($password) < 6) {
        $errors[] = 'La contraseña debe tener al menos 6 caracteres';
    }
    
    if (!empty($errors)) {
        sendJsonResponse([
            'success' => false,
            'message' => 'Errores de validación',
            'errors' => $errors
        ], 400);
    }
    
    // Verificar si el email ya existe
    $stmt = $pdo->prepare("SELECT id FROM customers WHERE email = ?");
    $stmt->execute([$email]);
    
    if ($stmt->fetch()) {
        sendJsonResponse([
            'success' => false,
            'message' => 'Este email ya está registrado'
        ], 400);
    }
    
    // Crear usuario
    $passwordHash = password_hash($password, PASSWORD_DEFAULT);
    $customerId = 'CUST-' . date('Ymd') . '-' . strtoupper(substr(uniqid(), -6));
    
    $stmt = $pdo->prepare("
        INSERT INTO customers (customer_id, name, email, phone, address, password_hash, created_at) 
        VALUES (?, ?, ?, ?, ?, ?, NOW())
    ");
    
    $stmt->execute([$customerId, $name, $email, $phone, $address, $passwordHash]);
    $userId = $pdo->lastInsertId();
    
    // Generar token JWT
    $token = generateJWT([
        'user_id' => $userId,
        'customer_id' => $customerId,
        'email' => $email
    ]);
    
    $user = [
        'id' => $userId,
        'customer_id' => $customerId,
        'name' => $name,
        'email' => $email,
        'phone' => $phone,
        'address' => $address
    ];
    
    sendJsonResponse([
        'success' => true,
        'message' => 'Usuario creado exitosamente',
        'user' => $user,
        'token' => $token
    ]);
}

// Manejar inicio de sesión
function handleLogin($pdo, $input) {
    $email = sanitizeInput($input['email'] ?? '');
    $password = $input['password'] ?? '';
    
    if (empty($email) || empty($password)) {
        sendJsonResponse([
            'success' => false,
            'message' => 'Email y contraseña son requeridos'
        ], 400);
    }
    
    // Buscar usuario
    $stmt = $pdo->prepare("
        SELECT id, customer_id, name, email, phone, address, password_hash, is_active 
        FROM customers 
        WHERE email = ?
    ");
    $stmt->execute([$email]);
    $user = $stmt->fetch();
    
    if (!$user) {
        sendJsonResponse([
            'success' => false,
            'message' => 'Credenciales inválidas'
        ], 401);
    }
    
    if (!$user['is_active']) {
        sendJsonResponse([
            'success' => false,
            'message' => 'Cuenta desactivada. Contacta al soporte'
        ], 401);
    }
    
    // Verificar contraseña
    if (!password_verify($password, $user['password_hash'])) {
        sendJsonResponse([
            'success' => false,
            'message' => 'Credenciales inválidas'
        ], 401);
    }
    
    // Actualizar último login
    $stmt = $pdo->prepare("UPDATE customers SET last_login = NOW() WHERE id = ?");
    $stmt->execute([$user['id']]);
    
    // Generar token JWT
    $token = generateJWT([
        'user_id' => $user['id'],
        'customer_id' => $user['customer_id'],
        'email' => $user['email']
    ]);
    
    $userData = [
        'id' => $user['id'],
        'customer_id' => $user['customer_id'],
        'name' => $user['name'],
        'email' => $user['email'],
        'phone' => $user['phone'],
        'address' => $user['address']
    ];
    
    sendJsonResponse([
        'success' => true,
        'message' => 'Login exitoso',
        'user' => $userData,
        'token' => $token
    ]);
}

// Validar token JWT
function handleValidateToken($pdo) {
    $token = getBearerToken();
    
    if (!$token) {
        sendJsonResponse(['success' => false, 'message' => 'Token requerido'], 401);
    }
    
    $payload = validateJWT($token);
    
    if (!$payload) {
        sendJsonResponse(['success' => false, 'message' => 'Token inválido'], 401);
    }
    
    // Verificar que el usuario existe y está activo
    $stmt = $pdo->prepare("SELECT id, is_active FROM customers WHERE id = ?");
    $stmt->execute([$payload['user_id']]);
    $user = $stmt->fetch();
    
    if (!$user || !$user['is_active']) {
        sendJsonResponse(['success' => false, 'message' => 'Usuario inválido'], 401);
    }
    
    sendJsonResponse([
        'success' => true,
        'message' => 'Token válido',
        'user_id' => $payload['user_id']
    ]);
}

// Generar JWT simple (en producción usar una librería como Firebase JWT)
function generateJWT($payload) {
    $header = json_encode(['typ' => 'JWT', 'alg' => 'HS256']);
    $payload['exp'] = time() + (24 * 60 * 60); // 24 horas
    $payload = json_encode($payload);
    
    $base64Header = str_replace(['+', '/', '='], ['-', '_', ''], base64_encode($header));
    $base64Payload = str_replace(['+', '/', '='], ['-', '_', ''], base64_encode($payload));
    
    $signature = hash_hmac('sha256', $base64Header . "." . $base64Payload, 'tu_clave_secreta', true);
    $base64Signature = str_replace(['+', '/', '='], ['-', '_', ''], base64_encode($signature));
    
    return $base64Header . "." . $base64Payload . "." . $base64Signature;
}

// Validar JWT
function validateJWT($token) {
    $parts = explode('.', $token);
    
    if (count($parts) !== 3) {
        return false;
    }
    
    list($base64Header, $base64Payload, $base64Signature) = $parts;
    
    $signature = hash_hmac('sha256', $base64Header . "." . $base64Payload, 'tu_clave_secreta', true);
    $base64SignatureCheck = str_replace(['+', '/', '='], ['-', '_', ''], base64_encode($signature));
    
    if ($base64Signature !== $base64SignatureCheck) {
        return false;
    }
    
    $payload = json_decode(base64_decode(str_replace(['-', '_'], ['+', '/'], $base64Payload)), true);
    
    if ($payload['exp'] < time()) {
        return false;
    }
    
    return $payload;
}

// Obtener token Bearer del header
function getBearerToken() {
    $headers = getallheaders();
    
    if (isset($headers['Authorization'])) {
        if (preg_match('/Bearer\s(\S+)/', $headers['Authorization'], $matches)) {
            return $matches[1];
        }
    }
    
    return null;
}
?>
