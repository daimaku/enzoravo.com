<?php

// Put contacting email here
$php_main_email = "support@enzoravo.com";

// Sanitización y validación de datos
$php_name = filter_var($_POST['ajax_name'], FILTER_SANITIZE_STRING);
$php_email = filter_var($_POST['ajax_email'], FILTER_SANITIZE_EMAIL);
$php_message = filter_var($_POST['ajax_message'], FILTER_SANITIZE_STRING);

// Validación de campos vacíos
if(empty($php_name) || empty($php_email) || empty($php_message)) {
    echo "<span class='contact_error'>* Todos los campos son requeridos *</span>";
    exit();
}

// Validación de longitud máxima
if(strlen($php_name) > 100 || strlen($php_email) > 100 || strlen($php_message) > 1000) {
    echo "<span class='contact_error'>* Los campos exceden la longitud máxima permitida *</span>";
    exit();
}

// Validación de email
if (!filter_var($php_email, FILTER_VALIDATE_EMAIL)) {
    echo "<span class='contact_error'>* Email inválido *</span>";
    exit();
}

// Prevención de inyección SQL y XSS
$php_name = htmlspecialchars($php_name, ENT_QUOTES, 'UTF-8');
$php_message = htmlspecialchars($php_message, ENT_QUOTES, 'UTF-8');

// Configuración del correo
$php_subject = "Nuevo mensaje de contacto de " . $php_name;
$php_headers = 'MIME-Version: 1.0' . "\r\n";
$php_headers .= 'Content-type: text/html; charset=UTF-8' . "\r\n";
$php_headers .= 'From: ' . $php_email . "\r\n";
$php_headers .= 'Reply-To: ' . $php_email . "\r\n";

// Plantilla del correo
$php_template = '<div style="padding:50px; font-family: Arial, sans-serif;">
    <h2 style="color: #333;">Nuevo mensaje de contacto</h2>
    <p><strong>Nombre:</strong> ' . $php_name . '</p>
    <p><strong>Email:</strong> ' . $php_email . '</p>
    <p><strong>Mensaje:</strong><br>' . nl2br($php_message) . '</p>
    <hr>
    <p style="color: #666; font-size: 12px;">Este mensaje fue enviado desde el formulario de contacto de enzoravo.com</p>
</div>';

// Envío del correo
if(mail($php_main_email, $php_subject, $php_template, $php_headers)) {
    echo "";
} else {
    echo "<span class='contact_error'>* Error al enviar el mensaje. Por favor intente más tarde *</span>";
}

?>