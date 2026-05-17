<?php
/**
 * CALLBACK: Marca tareas como exportadas
 */
$secret_token = '7b9f2c8a1e4d6b3c5a9f0e2d1c8b4a7f';

if (!isset($_GET['token']) || $_GET['token'] !== $secret_token) {
    die("Acceso denegado");
}

$task_id = isset($_GET['id']) ? (int)$_GET['id'] : 0;

if ($task_id > 0) {
    $host = "localhost";
    $user = "enzoravo_ruko194";
    $pass = "[0)-Ykp2SX4-y!TT";
    $db   = "enzoravo_ruko194";

    $pdo = new PDO("mysql:host=$host;dbname=$db;charset=utf8mb4", $user, $pass);
    
    // Actualizamos el campo 207 a '1' (True)
    $stmt = $pdo->prepare("UPDATE app_entity_22 SET field_207 = 'true' WHERE id = ?");
    $stmt->execute([$task_id]);
    
    echo "OK: Tarea $task_id marcada.";
}