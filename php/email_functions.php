<?php
// email_functions.php - Funciones para envío de emails

require_once 'config.php';

// Función para enviar email de confirmación de reserva al cliente
function sendReservationConfirmationEmail($reservationData) {
    $to = $reservationData['email'];
    $subject = "Confirmación de Reserva - " . SITE_NAME;
    
    $message = buildReservationConfirmationHtml($reservationData);
    
    $headers = [
        'MIME-Version: 1.0',
        'Content-type: text/html; charset=UTF-8',
        'From: ' . SITE_NAME . ' <' . SITE_EMAIL . '>',
        'Reply-To: ' . SITE_EMAIL,
        'X-Mailer: PHP/' . phpversion()
    ];
    
    return mail($to, $subject, $message, implode("\r\n", $headers));
}

// Función para enviar notificación de reserva al restaurante
function sendReservationNotificationEmail($reservationData) {
    $to = ADMIN_EMAIL;
    $subject = "Nueva Reserva - " . $reservationData['id'];
    
    $message = buildReservationNotificationHtml($reservationData);
    
    $headers = [
        'MIME-Version: 1.0',
        'Content-type: text/html; charset=UTF-8',
        'From: ' . SITE_EMAIL,
        'Reply-To: ' . $reservationData['email'],
        'X-Mailer: PHP/' . phpversion()
    ];
    
    return mail($to, $subject, $message, implode("\r\n", $headers));
}

// Crear HTML para email de confirmación del cliente
function buildReservationConfirmationHtml($data) {
    $formattedDate = formatDateForEmail($data['date']);
    $formattedTime = formatTimeForEmail($data['time']);
    
    return "
    <!DOCTYPE html>
    <html lang='es'>
    <head>
        <meta charset='UTF-8'>
        <meta name='viewport' content='width=device-width, initial-scale=1.0'>
        <title>Confirmación de Reserva</title>
        <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #d4af37; color: white; padding: 20px; text-align: center; }
            .content { background: #f9f9f9; padding: 30px; }
            .reservation-details { background: white; padding: 20px; border-radius: 5px; margin: 20px 0; }
            .detail-row { margin: 10px 0; padding: 10px; border-bottom: 1px solid #eee; }
            .label { font-weight: bold; color: #d4af37; }
            .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
            .button { background: #d4af37; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; display: inline-block; margin: 20px 0; }
        </style>
    </head>
    <body>
        <div class='container'>
            <div class='header'>
                <h1>" . SITE_NAME . "</h1>
                <p>Confirmación de Reserva</p>
            </div>
            
            <div class='content'>
                <h2>¡Hola {$data['name']}!</h2>
                <p>Gracias por elegir nuestro restaurante. Tu reserva ha sido confirmada exitosamente.</p>
                
                <div class='reservation-details'>
                    <h3>Detalles de tu Reserva</h3>
                    <div class='detail-row'>
                        <span class='label'>ID de Reserva:</span> {$data['id']}
                    </div>
                    <div class='detail-row'>
                        <span class='label'>Fecha:</span> $formattedDate
                    </div>
                    <div class='detail-row'>
                        <span class='label'>Hora:</span> $formattedTime
                    </div>
                    <div class='detail-row'>
                        <span class='label'>Número de Personas:</span> {$data['guests']}
                    </div>
                    " . (!empty($data['message']) ? "
                    <div class='detail-row'>
                        <span class='label'>Comentarios Especiales:</span> {$data['message']}
                    </div>
                    " : "") . "
                </div>
                
                <h3>Información Importante:</h3>
                <ul>
                    <li>Por favor llega 10 minutos antes de tu hora de reserva</li>
                    <li>Si necesitas cancelar o modificar tu reserva, contáctanos al menos 2 horas antes</li>
                    <li>Para grupos de más de 8 personas, se requiere confirmación telefónica</li>
                </ul>
                
                <div style='text-align: center;'>
                    <a href='tel:+15551234567' class='button'>Llamar al Restaurante</a>
                </div>
                
                <p>Esperamos verte pronto en " . SITE_NAME . ".</p>
                <p>¡Que tengas un excelente día!</p>
            </div>
            
            <div class='footer'>
                <p>" . SITE_NAME . " | Calle Principal 123, Centro, Ciudad</p>
                <p>Teléfono: +1 (555) 123-4567 | Email: " . SITE_EMAIL . "</p>
                <p>Horarios: Lun-Dom 11:00 AM - 10:00 PM</p>
            </div>
        </div>
    </body>
    </html>
    ";
}

// Crear HTML para notificación al restaurante
function buildReservationNotificationHtml($data) {
    $formattedDate = formatDateForEmail($data['date']);
    $formattedTime = formatTimeForEmail($data['time']);
    
    return "
    <!DOCTYPE html>
    <html lang='es'>
    <head>
        <meta charset='UTF-8'>
        <meta name='viewport' content='width=device-width, initial-scale=1.0'>
        <title>Nueva Reserva</title>
        <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #333; color: white; padding: 20px; text-align: center; }
            .content { background: #f9f9f9; padding: 30px; }
            .reservation-details { background: white; padding: 20px; border-radius: 5px; margin: 20px 0; border-left: 4px solid #d4af37; }
            .detail-row { margin: 10px 0; padding: 8px 0; border-bottom: 1px solid #eee; }
            .label { font-weight: bold; color: #333; width: 150px; display: inline-block; }
            .urgent { background: #fff3cd; border: 1px solid #ffeaa7; padding: 15px; border-radius: 5px; margin: 20px 0; }
        </style>
    </head>
    <body>
        <div class='container'>
            <div class='header'>
                <h1>Nueva Reserva Recibida</h1>
                <p>ID: {$data['id']}</p>
            </div>
            
            <div class='content'>
                <div class='reservation-details'>
                    <h3>Detalles del Cliente</h3>
                    <div class='detail-row'>
                        <span class='label'>Nombre:</span> {$data['name']}
                    </div>
                    <div class='detail-row'>
                        <span class='label'>Email:</span> {$data['email']}
                    </div>
                    <div class='detail-row'>
                        <span class='label'>Teléfono:</span> {$data['phone']}
                    </div>
                    
                    <h3>Detalles de la Reserva</h3>
                    <div class='detail-row'>
                        <span class='label'>Fecha:</span> $formattedDate
                    </div>
                    <div class='detail-row'>
                        <span class='label'>Hora:</span> $formattedTime
                    </div>
                    <div class='detail-row'>
                        <span class='label'>Personas:</span> {$data['guests']}
                    </div>
                    " . (!empty($data['message']) ? "
                    <div class='detail-row'>
                        <span class='label'>Comentarios:</span> {$data['message']}
                    </div>
                    " : "") . "
                </div>
                
                " . ($data['guests'] > 8 ? "
                <div class='urgent'>
                    <strong>⚠️ ATENCIÓN:</strong> Grupo grande ({$data['guests']} personas). 
                    Se recomienda confirmar telefónicamente.
                </div>
                " : "") . "
                
                <p><strong>Hora de la reserva:</strong> " . date('Y-m-d H:i:s') . "</p>
            </div>
        </div>
    </body>
    </html>
    ";
}

// Formatear fecha para email
function formatDateForEmail($date) {
    $dateObj = DateTime::createFromFormat('Y-m-d', $date);
    if ($dateObj) {
        return $dateObj->format('l, j \d\e F \d\e Y');
    }
    return $date;
}

// Formatear hora para email
function formatTimeForEmail($time) {
    $timeObj = DateTime::createFromFormat('H:i', $time);
    if ($timeObj) {
        return $timeObj->format('g:i A');
    }
    return $time;
}

// Función para enviar email de cancelación
function sendCancellationEmail($email, $reservationId, $customerName) {
    $to = $email;
    $subject = "Cancelación de Reserva - " . SITE_NAME;
    
    $message = "
    <!DOCTYPE html>
    <html lang='es'>
    <head>
        <meta charset='UTF-8'>
        <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #f44336; color: white; padding: 20px; text-align: center; }
            .content { background: #f9f9f9; padding: 30px; }
        </style>
    </head>
    <body>
        <div class='container'>
            <div class='header'>
                <h1>" . SITE_NAME . "</h1>
                <p>Cancelación de Reserva</p>
            </div>
            
            <div class='content'>
                <h2>Hola $customerName,</h2>
                <p>Tu reserva con ID <strong>$reservationId</strong> ha sido cancelada exitosamente.</p>
                <p>Esperamos verte pronto en nuestro restaurante.</p>
                <p>Para hacer una nueva reserva, puedes visitar nuestro sitio web o llamarnos.</p>
                
                <p>Gracias por elegir " . SITE_NAME . ".</p>
            </div>
        </div>
    </body>
    </html>
    ";
    
    $headers = [
        'MIME-Version: 1.0',
        'Content-type: text/html; charset=UTF-8',
        'From: ' . SITE_NAME . ' <' . SITE_EMAIL . '>',
        'Reply-To: ' . SITE_EMAIL,
        'X-Mailer: PHP/' . phpversion()
    ];
    
    return mail($to, $subject, $message, implode("\r\n", $headers));
}
?>
