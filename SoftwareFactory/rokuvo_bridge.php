<?php
// 1. Seguridad y Configuración
$secret_token = '7b9f2c8a1e4d6b3c5a9f0e2d1c8b4a7f';
if (!isset($_GET['token']) || $_GET['token'] !== $secret_token) {
    header('HTTP/1.0 403 Forbidden');
    die("Acceso denegado");
}

$host = "localhost";
$user = "enzoravo_ruko194";
$pass = "[0)-Ykp2SX4-y!TT";
$db   = "enzoravo_ruko194";

try {
    $pdo = new PDO("mysql:host=$host;dbname=$db;charset=utf8mb4", $user, $pass);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    die("Error: " . $e->getMessage());
}

$project_id = 1; 
$base_url = 'https://www.enzoravo.com/rukovoditel/uploads/attachments/';

/**
 * 1. OBTENER TAREAS
 */
$sql_tasks = "SELECT id, field_168 as title, field_172 as description, field_177 as task_files, date_updated 
              FROM app_entity_22 
              WHERE parent_item_id = ? 
              AND (field_207 IS NULL OR field_207 = '0' OR field_207 = '' OR field_207 = 'false')
              AND field_169 = 49
              ORDER BY date_updated DESC";

$stmt_tasks = $pdo->prepare($sql_tasks);
$stmt_tasks->execute([$project_id]);
$tasks = $stmt_tasks->fetchAll(PDO::FETCH_ASSOC);

$devlog_data = [];

foreach ($tasks as $task) {
    $task_id = $task['id'];
    $task_attachments = [];

    // --- PROCESAR ADJUNTOS DESDE FIELD_177 ---
    if (!empty($task['task_files'])) {
        // Separamos los nombres de archivo por coma
        $files_in_field = explode(',', $task['task_files']);
        
        foreach ($files_in_field as $raw_filename) {
            $fname = trim($raw_filename);
            if (empty($fname)) continue;

            // Buscamos el filename en la tabla app_attachments para validar que existe
            $sql_att = "SELECT filename FROM app_attachments WHERE filename = ? LIMIT 1";
            $stmt_att = $pdo->prepare($sql_att);
            $stmt_att->execute([$fname]);
            $attachment = $stmt_att->fetch(PDO::FETCH_ASSOC);

            if ($attachment) {
                // Si existe en la tabla, armamos la URL completa
                $task_attachments[] = $base_url . $attachment['filename'];
            }
        }
    }

    /**
     * 2. OBTENER COMENTARIOS (Solo Texto)
     */
    $sql_comments = "SELECT description as comment_text, date_added 
                     FROM app_comments 
                     WHERE entities_id = 22 AND items_id = ? 
                     ORDER BY date_added ASC";
    
    $stmt_comm = $pdo->prepare($sql_comments);
    $stmt_comm->execute([$task_id]);
    $comments = $stmt_comm->fetchAll(PDO::FETCH_ASSOC);

    $processed_comments = [];
    foreach ($comments as $com) {
        $processed_comments[] = [
            'text' => $com['comment_text'],
            'date' => date('Y-m-d H:i:s', $com['date_added'])
        ];
    }

    $devlog_data[] = [
        'task_id'     => $task_id,
        'title'       => $task['title'],
        'description' => $task['description'],
        'date'        => date('Y-m-d H:i:s', $task['date_updated']),
        'task_images' => $task_attachments, // Aquí van los archivos validados de la task
        'comments'    => $processed_comments
    ];
}

header('Content-Type: application/json');
echo json_encode($devlog_data, JSON_PRETTY_PRINT);