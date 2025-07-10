<?php
// get_menu.php - API para obtener el menú del restaurante

require_once 'config.php';

// Permitir CORS para desarrollo
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET");
header("Access-Control-Allow-Headers: Content-Type");

// Solo permitir métodos GET
if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    sendJsonResponse(['success' => false, 'message' => 'Método no permitido'], 405);
}

try {
    // Obtener parámetros opcionales
    $category = sanitizeInput($_GET['category'] ?? 'all');
    $vegetarian = isset($_GET['vegetarian']) ? (bool)$_GET['vegetarian'] : null;

    // Conectar a la base de datos
    $pdo = getConnection();

    // Construir consulta base
    $sql = "SELECT * FROM menu_items WHERE status = 'active'";
    $params = [];

    // Filtrar por categoría si se especifica
    if ($category !== 'all') {
        $sql .= " AND category = ?";
        $params[] = $category;
    }

    // Filtrar por vegetariano si se especifica
    if ($vegetarian !== null) {
        $sql .= " AND is_vegetarian = ?";
        $params[] = $vegetarian ? 1 : 0;
    }

    // Ordenar por categoría y luego por orden de menú
    $sql .= " ORDER BY category, menu_order, name";

    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);
    $menuItems = $stmt->fetchAll();

    // Organizar por categorías
    $organizedMenu = [
        'entradas' => [],
        'principales' => [],
        'postres' => [],
        'bebidas' => []
    ];

    foreach ($menuItems as $item) {
        $category = $item['category'];
        if (isset($organizedMenu[$category])) {
            // Formatear datos del item
            $organizedMenu[$category][] = [
                'id' => (int)$item['id'],
                'name' => $item['name'],
                'description' => $item['description'],
                'price' => (float)$item['price'],
                'image' => $item['image_url'] ?: 'assets/images/placeholder.jpg',
                'category' => $item['category'],
                'vegetarian' => (bool)$item['is_vegetarian'],
                'spicy' => (bool)$item['is_spicy'],
                'gluten_free' => (bool)$item['is_gluten_free'],
                'available' => (bool)$item['is_available']
            ];
        }
    }

    // Obtener estadísticas
    $totalItems = count($menuItems);
    $vegetarianCount = count(array_filter($menuItems, function($item) {
        return $item['is_vegetarian'];
    }));

    sendJsonResponse([
        'success' => true,
        'menu' => $organizedMenu,
        'stats' => [
            'total_items' => $totalItems,
            'vegetarian_items' => $vegetarianCount,
            'categories' => array_keys($organizedMenu)
        ],
        'last_updated' => date('Y-m-d H:i:s')
    ]);

} catch (PDOException $e) {
    logError("Error de base de datos en menú: " . $e->getMessage());
    sendJsonResponse([
        'success' => false,
        'message' => 'Error al cargar el menú'
    ], 500);

} catch (Exception $e) {
    logError("Error general en menú: " . $e->getMessage());
    sendJsonResponse([
        'success' => false,
        'message' => 'Error interno del servidor'
    ], 500);
}
?>
