<?php
// 1. CONFIGURACIÓN DE DB
$host = 'localhost';
$db   = 'enzoravo_ruko194';
$user = 'enzoravo_ruko194';
$pass = '[0)-Ykp2SX4-y!TT';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$db;charset=utf8mb4", $user, $pass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION
    ]);
} catch (Exception $e) {
    die("Error: " . $e->getMessage());
}

// 2. MAPEO DE IDs (AJUSTA ESTOS NÚMEROS SEGÚN TUS DROPDOWNS)
// Los IDs se encuentran en "Fields Configuration" haciendo clic en cada campo.
$map_type     = ['Task' => 1]; 
$map_status   = ['New' => 5];  
$map_priority = ['High' => 10, 'Medium' => 11];
$admin_id     = 1; // ID de 'enzoravo-admin' en la tabla 'app_entity_1'

$archivo = 'https://www.enzoravo.com/Gold_Rushers_Rukovoditel_Tasks_Import_v2.csv';

if (($handle = fopen($archivo, "r")) !== FALSE) {
    // Saltamos la fila de encabezados
    fgetcsv($handle); 

    $sql = "INSERT INTO app_entity_22 
            (parent_item_id, field_167, field_168, field_169, field_170, created_by, field_172, field_173, field_175, field_176, date_added, date_updated) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
    
    $stmt = $pdo->prepare($sql);

    while (($row = fgetcsv($handle, 1000, ",")) !== FALSE) {
        // Mapeo según el orden de tu imagen:
        // 0:Parent, 1:Type, 2:Name, 3:Status, 4:Priority, 5:Assigned, 6:Description, 7:EstTime, 8:Start, 9:End
        // Conversión a BIGINT para las fechas (field_175 y 176)
        // Si no hay fecha, enviamos 0 para evitar el "Integrity constraint violation"
        $startDate = (!empty($row[8])) ? strtotime($row[8]) : 0;
        $endDate   = (!empty($row[9])) ? strtotime($row[9]) : 0;
        $now = time();
        
        $stmt->execute([
            $row[0],                          // parent_item_id (Proyecto)
            $map_type[$row[1]] ?? 0,          // field_167 (Type)
            $row[2],                          // field_168 (Name)
            $map_status[$row[3]] ?? 0,        // field_169 (Status)
            $map_priority[$row[4]] ?? 0,      // field_170 (Priority)
            $admin_id,                        // created_by
            $row[6],                          // field_172 (Description)
            $row[7],                          // field_173 (Est. Time)
            $startDate,                       // field_175 (Start Date)
            $endDate,                         // field_176 (End Date)
            $now,                             // date_added (Timestamp actual)
            $now                              // date_updated
        ]);
    }
    fclose($handle);
    echo "Importación exitosa de todas las tareas.";
}