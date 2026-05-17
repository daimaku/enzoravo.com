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

  // Get ID
  $cliente->cliente_id = isset($_GET['cliente_id']) ? $_GET['cliente_id'] : die();

  // Get post
  $cliente->read_single();

  // Create array
  $cliente_arr = array(
    'cliente_id' => $cliente->cliente_id,
    'nombre' => $cliente->nombre,
    'direccion' => $cliente->direccion,
    'telefono' => $cliente->telefono,
    'edad' => $cliente->edad,
    'fecha_creacion' => $cliente->fecha_creacion,
    'mail' => $cliente->mail
  );

  // Make JSON
  print_r(json_encode($cliente_arr));