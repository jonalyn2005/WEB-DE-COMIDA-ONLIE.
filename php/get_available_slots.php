<?php
// get_available_slots.php - Obtener horarios disponibles para una fecha

require_once 'config.php';

// Solo permitir métodos GET
if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    sendJsonResponse(['success' => false, 'message' => 'Método no permitido'], 405);
}

try {
    // Obtener la fecha solicitada
    $date = sanitizeInput($_GET['date'] ?? '');
    
    if (empty($date)) {
        sendJsonResponse([
            'success' => false,
            'message' => 'Fecha requerida'
        ], 400);
    }

    // Validar formato de fecha
    if (!DateTime::createFromFormat('Y-m-d', $date)) {
        sendJsonResponse([
            'success' => false,
            'message' => 'Formato de fecha inválido'
        ], 400);
    }

    // Conectar a la base de datos
    $pdo = getConnection();

    // Obtener reservas existentes para la fecha
    $stmt = $pdo->prepare("
        SELECT reservation_time 
        FROM reservations 
        WHERE reservation_date = ? 
        AND status IN ('confirmed', 'pending')
    ");
    $stmt->execute([$date]);
    $reservedSlots = $stmt->fetchAll(PDO::FETCH_COLUMN);

    // Generar todos los horarios posibles del restaurante
    $allSlots = generateTimeSlots();

    // Filtrar horarios disponibles
    $availableSlots = array_diff($allSlots, $reservedSlots);

    // Filtrar horarios pasados para el día actual
    if ($date === date('Y-m-d')) {
        $currentTime = date('H:i');
        $availableSlots = array_filter($availableSlots, function($slot) use ($currentTime) {
            return $slot > $currentTime;
        });
    }

    // Reindexar el array
    $availableSlots = array_values($availableSlots);

    sendJsonResponse([
        'success' => true,
        'date' => $date,
        'slots' => $availableSlots,
        'total_slots' => count($allSlots),
        'available_count' => count($availableSlots),
        'reserved_count' => count($reservedSlots)
    ]);

} catch (PDOException $e) {
    logError("Error de base de datos en horarios disponibles: " . $e->getMessage());
    sendJsonResponse([
        'success' => false,
        'message' => 'Error al consultar disponibilidad'
    ], 500);

} catch (Exception $e) {
    logError("Error general en horarios disponibles: " . $e->getMessage());
    sendJsonResponse([
        'success' => false,
        'message' => 'Error interno del servidor'
    ], 500);
}

// Función para generar horarios del restaurante
function generateTimeSlots() {
    $slots = [];
    
    // Horario del restaurante: 11:00 AM a 9:30 PM
    // Reservas cada 30 minutos
    for ($hour = 11; $hour <= 21; $hour++) {
        for ($minute = 0; $minute < 60; $minute += 30) {
            // No permitir reservas después de las 9:30 PM
            if ($hour === 21 && $minute > 30) {
                break;
            }
            
            $timeSlot = sprintf('%02d:%02d', $hour, $minute);
            $slots[] = $timeSlot;
        }
    }
    
    return $slots;
}
?>
