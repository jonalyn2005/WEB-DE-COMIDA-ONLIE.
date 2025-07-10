<?php
// process_reservation.php - Procesar reservas del restaurante

require_once 'config.php';
require_once 'email_functions.php';

// Solo permitir métodos POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendJsonResponse(['success' => false, 'message' => 'Método no permitido'], 405);
}

try {
    // Obtener y sanitizar datos del formulario
    $name = sanitizeInput($_POST['name'] ?? '');
    $email = sanitizeInput($_POST['email'] ?? '');
    $phone = sanitizeInput($_POST['phone'] ?? '');
    $date = sanitizeInput($_POST['date'] ?? '');
    $time = sanitizeInput($_POST['time'] ?? '');
    $guests = intval($_POST['guests'] ?? 0);
    $message = sanitizeInput($_POST['message'] ?? '');

    // Validar datos requeridos
    $errors = [];

    if (empty($name)) {
        $errors[] = 'El nombre es obligatorio';
    }

    if (empty($email) || !validateEmail($email)) {
        $errors[] = 'El email es obligatorio y debe ser válido';
    }

    if (empty($phone) || !validatePhone($phone)) {
        $errors[] = 'El teléfono es obligatorio y debe ser válido';
    }

    if (empty($date)) {
        $errors[] = 'La fecha es obligatoria';
    }

    if (empty($time)) {
        $errors[] = 'La hora es obligatoria';
    }

    if ($guests < 1 || $guests > 20) {
        $errors[] = 'El número de personas debe estar entre 1 y 20';
    }

    // Validar fecha y hora
    if (!empty($date) && !empty($time)) {
        $reservationDateTime = DateTime::createFromFormat('Y-m-d H:i', "$date $time");
        $now = new DateTime();
        $minDateTime = $now->add(new DateInterval('PT2H')); // Mínimo 2 horas desde ahora

        if (!$reservationDateTime || $reservationDateTime < $minDateTime) {
            $errors[] = 'La reserva debe ser al menos 2 horas en el futuro';
        }

        // Validar horario del restaurante
        $hour = intval($time);
        if ($hour < 11 || $hour > 21) {
            $errors[] = 'El horario de reservas es de 11:00 AM a 9:30 PM';
        }
    }

    if (!empty($errors)) {
        sendJsonResponse([
            'success' => false,
            'message' => 'Errores de validación',
            'errors' => $errors
        ], 400);
    }

    // Conectar a la base de datos
    $pdo = getConnection();

    // Verificar disponibilidad
    $stmt = $pdo->prepare("
        SELECT COUNT(*) as count 
        FROM reservations 
        WHERE reservation_date = ? 
        AND reservation_time = ? 
        AND status = 'confirmed'
    ");
    $stmt->execute([$date, $time]);
    $existing = $stmt->fetch();

    if ($existing['count'] > 0) {
        sendJsonResponse([
            'success' => false,
            'message' => 'Lo sentimos, esa fecha y hora ya no están disponibles'
        ], 400);
    }

    // Generar ID único para la reserva
    $reservationId = 'RES-' . date('Ymd') . '-' . strtoupper(substr(uniqid(), -6));

    // Insertar la reserva
    $stmt = $pdo->prepare("
        INSERT INTO reservations (
            reservation_id, customer_name, customer_email, customer_phone,
            reservation_date, reservation_time, guest_count, special_requests,
            status, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'confirmed', NOW())
    ");

    $stmt->execute([
        $reservationId,
        $name,
        $email,
        $phone,
        $date,
        $time,
        $guests,
        $message
    ]);

    // Enviar email de confirmación al cliente
    $emailSent = sendReservationConfirmationEmail([
        'id' => $reservationId,
        'name' => $name,
        'email' => $email,
        'phone' => $phone,
        'date' => $date,
        'time' => $time,
        'guests' => $guests,
        'message' => $message
    ]);

    // Enviar notificación al restaurante
    sendReservationNotificationEmail([
        'id' => $reservationId,
        'name' => $name,
        'email' => $email,
        'phone' => $phone,
        'date' => $date,
        'time' => $time,
        'guests' => $guests,
        'message' => $message
    ]);

    // Respuesta exitosa
    sendJsonResponse([
        'success' => true,
        'message' => 'Reserva confirmada exitosamente',
        'reservation_id' => $reservationId,
        'email_sent' => $emailSent
    ]);

} catch (PDOException $e) {
    logError("Error de base de datos en reservas: " . $e->getMessage());
    sendJsonResponse([
        'success' => false,
        'message' => 'Error interno del servidor'
    ], 500);

} catch (Exception $e) {
    logError("Error general en reservas: " . $e->getMessage());
    sendJsonResponse([
        'success' => false,
        'message' => 'Error al procesar la reserva'
    ], 500);
}
?>
