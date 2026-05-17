<?php 
  // Headers
  header('Access-Control-Allow-Origin: *');
  header('Content-Type: application/json');

  include_once '../config/database.php';
  include_once '../models/cliente.php';

  // Instantiate DB & connect
  $database = new Database();
  $db = $database->connect();

  // Instantiate cliente object
  $cliente = new cliente($db);

  // Blog post query
  $result = $cliente->readAll();
  // Get row count
  $num = $result->rowCount();

  // Check if any clientes
  if($num > 0) {
    // Clientes array
    $cliente_arr = array();
    
    while($row = $result->fetch(PDO::FETCH_ASSOC)) {
      extract($row);

      $cliente_item = array(
        'cliente_id' => $cliente_id,
        'nombre' => $nombre,
        'direccion' => $direccion,
        'telefono' => $telefono,
        'edad' => $edad,
        'fecha_creacion' => $fecha_creacion,
        'mail' => $mail
      );

      // Push to "data"
      array_push($cliente_arr, $cliente_item);
    }

    // Turn to JSON & output
    echo json_encode($cliente_arr);

  } else {
    // No Posts
    echo json_encode(
      array('message' => 'No Posts Found')
    );
  }